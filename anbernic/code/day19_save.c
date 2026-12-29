#include <gb/gb.h>
#include <stdint.h>
#include <stdio.h>
#include <rand.h>
#include <gbdk/console.h>
#include "art.h"

#define THINGS 5
uint8_t tx[THINGS], ty[THINGS], kind[THINGS];
uint8_t x, lives, speed;
uint16_t score;
enum { TITLE, PLAY, OVER };
uint8_t state;

// These live at 0xA000, in battery-backed cartridge RAM.
uint8_t  __at(0xA000) save_mark;
uint16_t __at(0xA001) save_best;

void load_best(void) {
    ENABLE_RAM;
    SWITCH_RAM(0);
    if (save_mark != 0x42) {        // first boot: memory is garbage
        save_best = 0;
        save_mark = 0x42;
    }
    DISABLE_RAM;
}

uint16_t best(uint16_t candidate) { // keep the bigger one, return it
    uint16_t b;
    ENABLE_RAM;
    if (candidate > save_best) save_best = candidate;
    b = save_best;
    DISABLE_RAM;
    return b;
}

void beep_star(void) {              // channel 1: a rising chirp
    NR10_REG = 0x16;
    NR11_REG = 0x40;
    NR12_REG = 0x73;
    NR13_REG = 0x00;
    NR14_REG = 0xC3;
}

void crash_rock(void) {             // channel 4: noise
    NR41_REG = 0x1F;
    NR42_REG = 0xF1;
    NR43_REG = 0x30;
    NR44_REG = 0xC0;
}

void hud(void) {
    gotoxy(0, 0);
    printf("SCORE %u  ", score);
    gotoxy(13, 0);
    printf("LIVES %u", (unsigned int)lives);
}

void drop(uint8_t i) {
    tx[i] = 8 + (rand() & 127);
    ty[i] = 0;
    kind[i] = (rand() & 3) ? STAR : ROCK;
    set_sprite_tile(i + 1, kind[i]);
}

uint8_t touching(uint8_t i) {       // two 8x8 boxes overlap
    return ty[i] > 136 && ty[i] < 152 &&
           tx[i] + 7 > x && x + 7 > tx[i];
}

void start_game(void) {
    uint8_t i;
    cls();
    x = 84; lives = 3; score = 0; speed = 1;
    initrand(DIV_REG);
    for (i = 0; i < THINGS; i++) { drop(i); ty[i] = i * 28; }
    SHOW_SPRITES;
    hud();
}

void play_frame(void) {
    uint8_t i, keys = joypad();
    if ((keys & J_LEFT)  && x > 8)   x -= 2;
    if ((keys & J_RIGHT) && x < 160) x += 2;
    move_sprite(0, x, 144);

    for (i = 0; i < THINGS; i++) {
        ty[i] += speed;
        if (touching(i)) {
            if (kind[i] == STAR) {
                score++;
                beep_star();
                if (score % 20 == 0 && speed < 4) speed++;
            } else {
                if (lives) lives--;
                crash_rock();
            }
            drop(i);
            hud();
        } else if (ty[i] > 160) {
            drop(i);
        }
        move_sprite(i + 1, tx[i], ty[i]);
    }
}

void show_title(void) {
    HIDE_SPRITES;
    cls();
    gotoxy(4, 5);  printf("STAR CATCHER");
    gotoxy(4, 9);  printf("PRESS START");
    gotoxy(4, 13); printf("BEST %u", best(0));
}

void show_over(void) {
    HIDE_SPRITES;
    cls();
    gotoxy(5, 5);  printf("GAME OVER");
    gotoxy(5, 8);  printf("SCORE %u", score);
    gotoxy(5, 10); printf("BEST  %u", best(score));
    gotoxy(4, 13); printf("PRESS START");
}

void main(void) {
    NR52_REG = 0x80;                // sound on
    NR50_REG = 0x77;                // full volume
    NR51_REG = 0xFF;                // both speakers
    set_sprite_data(0, 4, sprites);
    set_sprite_tile(0, HERO);
    load_best();
    state = TITLE;
    show_title();

    while (1) {
        if (state == PLAY) {
            play_frame();
            if (lives == 0) { state = OVER; show_over(); }
        } else if (joypad() & J_START) {
            waitpadup();            // wait until the finger lifts
            if (state == TITLE) { state = PLAY;  start_game(); }
            else                { state = TITLE; show_title(); }
        }
        vsync();
    }
}
