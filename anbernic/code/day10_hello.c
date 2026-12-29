#include <gb/gb.h>
#include <stdio.h>

void main(void) {
    printf("HELLO RG35XX!\n\n");
    printf("MADE BY ME\n");
    while (1) {
        vsync();            // wait for the next frame, 59.7 times a second
    }
}
