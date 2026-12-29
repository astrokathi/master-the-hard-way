#include <gb/gb.h>
#include <stdint.h>
#include "art.h"

uint8_t x = 84, y = 88;

void main(void) {
    set_sprite_data(0, 4, sprites);
    set_sprite_tile(0, HERO);
    SHOW_SPRITES;

    while (1) {
        uint8_t keys = joypad();                      // 1. read
        if ((keys & J_LEFT)  && x > 8)   x--;         // 2. think
        if ((keys & J_RIGHT) && x < 160) x++;
        if ((keys & J_UP)    && y > 16)  y--;
        if ((keys & J_DOWN)  && y < 152) y++;
        move_sprite(0, x, y);                         // 3. draw
        vsync();                                      // 4. wait
    }
}
