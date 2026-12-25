"""Run with: python3 -m unittest -v   (no API key, no network, no Pi needed)"""
import json
import os
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from unittest import mock

import brain


def says(text):
    return {"role": "assistant", "content": text}


def wants(name, args, id="call_1"):
    return {"role": "assistant", "content": None, "tool_calls": [
        {"id": id, "type": "function", "function": {"name": name, "arguments": args}}]}


class FakeModel:
    """An OpenAI-compatible endpoint that replays a script."""

    def __init__(self, *script):
        self.script, self.seen = list(script), []
        outer = self

        class Handler(BaseHTTPRequestHandler):
            def do_POST(self):
                body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
                outer.seen.append((self.path, self.headers["Authorization"], body))
                step = outer.script.pop(0)
                code, data = step if isinstance(step, tuple) else (200, {"choices": [{"message": step}]})
                self.send_response(code)
                self.end_headers()
                self.wfile.write(json.dumps(data).encode())

            def log_message(self, *args):
                pass

        self.server = HTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()


class BrainTest(unittest.TestCase):
    def start(self, *script, **env):
        model = FakeModel(*script)
        self.addCleanup(model.server.server_close)
        self.addCleanup(model.server.shutdown)
        settings = {"BRAIN_BASE_URL": f"http://127.0.0.1:{model.server.server_port}/v1/",
                    "BRAIN_API_KEY": "sk-secret", "BRAIN_MODEL": "fake", "BRAIN_ALLOW": "", **env}
        patch = mock.patch.dict(os.environ, settings)
        patch.start()
        self.addCleanup(patch.stop)
        return model

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.state = Path(folder.name)
        for target in (mock.patch.object(brain, "STATE", self.state),
                       mock.patch.object(brain, "TOOLS", {}),
                       mock.patch.object(brain.time, "sleep")):
            target.start()
            self.addCleanup(target.stop)
        self.saved = []

        @brain.tool("Read the temperature.")
        def read_temp():
            return "24.5 C"

        @brain.tool("Switch the lamp.", {"on": {"type": "boolean"}}, touches=True)
        def lamp(on):
            self.saved.append(on)
            return "done"

    def test_tool_result_goes_back_to_the_model(self):
        model = self.start(wants("read_temp", "{}"), says("It is 24.5 C."))
        self.assertEqual(brain.ask("How warm is it?", brain.refuse), "It is 24.5 C.")
        path, auth, body = model.seen[1]
        self.assertEqual((path, auth), ("/v1/chat/completions", "Bearer sk-secret"))
        self.assertEqual(body["messages"][-1],
                         {"role": "tool", "tool_call_id": "call_1", "content": "24.5 C"})

    def test_touching_needs_a_yes(self):
        model = self.start(wants("lamp", '{"on": true}'), says("Not allowed."))
        brain.ask("Lamp on", brain.refuse)
        self.assertEqual(self.saved, [])
        self.assertIn("refused", model.seen[1][2]["messages"][-1]["content"])

    def test_approval_and_standing_permission(self):
        self.start(wants("lamp", '{"on": true}'), says("ok"), wants("lamp", '{"on": false}'), says("ok"))
        brain.ask("Lamp on", lambda name, args: True)
        os.environ["BRAIN_ALLOW"] = "lamp"
        brain.ask("Lamp off", brain.refuse)
        self.assertEqual(self.saved, [True, False])

    def test_bad_calls_are_reported_not_raised(self):
        model = self.start(wants("nope", "{}"), wants("lamp", "{oops"), wants("lamp", '{"off": 1}'), says("sorry"))
        brain.ask("Break it", lambda name, args: True)
        answers = [m["content"] for m in model.seen[-1][2]["messages"] if m["role"] == "tool"]
        self.assertEqual(len(answers), 3)
        self.assertTrue(all(a.startswith("error:") for a in answers))

    def test_a_loop_that_never_ends_is_stopped(self):
        self.start(*[wants("read_temp", "{}")] * 5, BRAIN_MAX_STEPS="3")
        self.assertIn("step limit", brain.ask("Loop", brain.refuse))

    def test_retries_when_busy_but_not_when_unauthorised(self):
        model = self.start((429, {}), (503, {}), says("hello"), (401, {"error": "bad key"}))
        self.assertEqual(brain.ask("Hi", brain.refuse), "hello")
        with self.assertRaisesRegex(RuntimeError, "401"):
            brain.ask("Hi", brain.refuse)
        self.assertEqual(len(model.seen), 4)

    def test_key_never_reaches_the_log(self):
        self.start(says("hi"))
        brain.ask("Hi", brain.refuse)
        self.assertNotIn("sk-secret", (self.state / "log.jsonl").read_text())

    def test_env_file_must_be_private(self):
        path = self.state / ".env"
        path.write_text("BRAIN_X='1'\n")
        path.chmod(0o644)
        with self.assertRaises(SystemExit):
            brain.load_env(path)
        path.chmod(0o600)
        with mock.patch.dict(os.environ):
            brain.load_env(path)
            self.assertEqual(os.environ["BRAIN_X"], "1")

    def test_served_brain_answers_and_refuses_to_touch(self):
        self.start(wants("lamp", '{"on": true}'), says("I may not."))
        server = brain.make_server(0)
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f"http://127.0.0.1:{server.server_port}/ask"

        def post(data, kind="application/json"):
            return urllib.request.urlopen(urllib.request.Request(url, data, {"Content-Type": kind}))

        self.assertEqual(json.load(post(b'{"text": "Lamp on"}')), {"answer": "I may not."})
        self.assertEqual(self.saved, [])
        for bad in ((b"{}",), (b"nope",), (b'{"text": "x"}', "text/plain")):
            with self.assertRaises(urllib.error.HTTPError) as caught:
                post(*bad)
            self.assertEqual(caught.exception.code, 400)
            caught.exception.close()


if __name__ == "__main__":
    unittest.main()
