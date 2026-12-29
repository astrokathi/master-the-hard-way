#include <gb/gb.h>
#include <stdint.h>
#include <rand.h>
#include "art.h"

#define THINGS 5                    // the pool never grows, never shrinks
uint8_t tx[THINGS], ty[THINGS], kind[THINGS];
uint8_t x = 84;

void drop(uint8_t i) {              // recycle one slot
    tx[i] = 8 + (rand() & 127);
    ty[i] = 0;
    kind[i] = (rand() & 3) ? STAR : ROCK;   // 3 in 4 are stars
    set_sprite_tile(i + 1, kind[i]);
}

void main(void) {
    uint8_t i;
    set_sprite_data(0, 4, sprites);
    set_sprite_tile(0, HERO);
    initrand(DIV_REG);
    for (i = 0; i < THINGS; i++) {
        drop(i);
        ty[i] = i * 30;             // spread the first wave out
    }
    SHOW_SPRITES;

    while (1) {
        uint8_t keys = joypad();
        if ((keys & J_LEFT)  && x > 8)   x -= 2;
        if ((keys & J_RIGHT) && x < 160) x += 2;
        move_sprite(0, x, 144);
        for (i = 0; i < THINGS; i++) {
            ty[i]++;
            if (ty[i] > 160) drop(i);
            move_sprite(i + 1, tx[i], ty[i]);
        }
        vsync();
    }
}
