#include <gb/gb.h>
#include "art.h"

void main(void) {
    set_sprite_data(0, 4, sprites);   // copy 4 tiles into video memory
    set_sprite_tile(0, HERO);         // sprite 0 wears the hero tile
    move_sprite(0, 84, 88);           // x, y (screen starts at 8, 16)
    set_sprite_tile(1, STAR);
    move_sprite(1, 84, 60);
    set_sprite_tile(2, ROCK);
    move_sprite(2, 110, 60);
    SHOW_SPRITES;
    while (1) vsync();
}
