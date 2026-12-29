#include <gb/gb.h>
#include <stdint.h>
#include "art.h"

uint8_t x = 84, y = 88;

// Is the background tile under this pixel a brick?
uint8_t solid(uint8_t px, uint8_t py) {
    return get_bkg_tile_xy((px - 8) >> 3, (py - 16) >> 3) == BRICK;
}

// Would an 8x8 hero at this place touch a brick with any corner?
uint8_t blocked(uint8_t nx, uint8_t ny) {
    return solid(nx, ny) || solid(nx + 7, ny) ||
           solid(nx, ny + 7) || solid(nx + 7, ny + 7);
}

void main(void) {
    uint8_t i;
    set_sprite_data(0, 4, sprites);
    set_bkg_data(BRICK, 1, bricks);
    set_sprite_tile(0, HERO);

    for (i = 0; i < 20; i++) {                 // top and bottom walls
        set_bkg_tile_xy(i, 0, BRICK);
        set_bkg_tile_xy(i, 17, BRICK);
    }
    for (i = 0; i < 18; i++) {                 // side walls
        set_bkg_tile_xy(0, i, BRICK);
        set_bkg_tile_xy(19, i, BRICK);
    }
    for (i = 5; i < 15; i++) set_bkg_tile_xy(i, 6, BRICK);   // a shelf

    SHOW_BKG;
    SHOW_SPRITES;
    while (1) {
        uint8_t keys = joypad();
        uint8_t nx = x, ny = y;
        if (keys & J_LEFT)  nx--;
        if (keys & J_RIGHT) nx++;
        if (!blocked(nx, y)) x = nx;           // test sideways first
        if (keys & J_UP)    ny--;
        if (keys & J_DOWN)  ny++;
        if (!blocked(x, ny)) y = ny;           // then up and down
        move_sprite(0, x, y);
        vsync();
    }
}
