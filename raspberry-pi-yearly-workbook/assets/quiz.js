// Quiz component. <div class="quiz" data-quiz='[{"q":"…","a":["…","…","…"],"right":1,"why":"…"}]'></div>
document.querySelectorAll('[data-quiz]').forEach(box => {
  JSON.parse(box.dataset.quiz).forEach(item => {
    const q = document.createElement('div'), title = document.createElement('p'), note = document.createElement('p');
    title.innerHTML = '<b></b>'; title.firstChild.textContent = item.q;
    note.setAttribute('aria-live', 'polite');
    q.append(title, ...item.a.map((text, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = text;
      b.addEventListener('click', () => {
        b.className = i === item.right ? 'right' : 'wrong';
        note.textContent = i === item.right ? 'Yes. ' + item.why : 'Not that one. Think again, then try another.';
      });
      return b;
    }), note);
    box.append(q);
  });
});
