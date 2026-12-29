#include <gb/gb.h>
#include <stdint.h>
#include <stdio.h>
#include <gbdk/console.h>

volatile uint8_t sink;
uint8_t load = 1;

void main(void) {
    while (1) {
        uint8_t i, j, start, end, keys;
        vsync();
        start = LY_REG;                     // which line is the screen on?
        for (i = 0; i < load; i++)          // pretend game work
            for (j = 0; j < 50; j++) sink += j;
        end = LY_REG;

        gotoxy(0, 2); printf("LOAD  %u   ", (unsigned int)load);
        gotoxy(0, 4); printf("LINES %u   ",
            (unsigned int)(end >= start ? end - start : end + 154 - start));
        gotoxy(0, 6); printf("OF 154 PER FRAME");
        keys = joypad();
        if ((keys & J_UP)   && load < 18) load++;
        if ((keys & J_DOWN) && load > 1)  load--;
        delay(100);
    }
}
