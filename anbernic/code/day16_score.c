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
                if (score % 20 == 0 && speed < 4) speed++;
            } else {
                if (lives) lives--;
            }
            drop(i);
            hud();
        } else if (ty[i] > 160) {
            drop(i);
        }
        move_sprite(i + 1, tx[i], ty[i]);
    }
}

void main(void) {
    set_sprite_data(0, 4, sprites);
    set_sprite_tile(0, HERO);
    start_game();
    while (1) {
        if (lives) play_frame();    // 0 lives: everything freezes
        vsync();
    }
}
