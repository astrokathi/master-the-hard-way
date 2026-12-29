#include <gb/gb.h>
#include <stdint.h>
#include "art.h"

uint8_t frame;                         // counts 0..255 and wraps, for free
int16_t y  = 120 << 4;                 // fixed point: 16 steps per pixel
int16_t vy = 0;

void main(void) {
    set_sprite_data(0, 4, sprites);
    SHOW_SPRITES;
    while (1) {
        uint8_t keys = joypad();
        if ((keys & J_A) && y == (120 << 4)) vy = -56;   // jump
        vy += 3;                                         // gravity
        y  += vy;
        if (y > (120 << 4)) { y = 120 << 4; vy = 0; }    // land

        frame++;
        set_sprite_tile(0, (frame & 63) < 6 ? BLINK : HERO);
        move_sprite(0, 84, (uint8_t)(y >> 4));
        vsync();
    }
}
