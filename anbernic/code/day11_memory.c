#include <gb/gb.h>
#include <stdint.h>
#include <stdio.h>

const uint8_t in_rom[100] = {1, 2, 3};   // const = lives in ROM, costs 0 RAM
uint8_t in_ram[100];                     // no const = eats 100 bytes of RAM

void main(void) {
    uint8_t lives = 255;                 // the biggest number a byte can hold
    printf("ROM AT %x\n", (unsigned int)in_rom);
    printf("RAM AT %x\n", (unsigned int)in_ram);
    printf("INT  = %u BYTES\n", (unsigned int)sizeof(int));
    printf("BYTE = %u BYTE\n\n", (unsigned int)sizeof(uint8_t));
    printf("LIVES    = %u\n", (unsigned int)lives);
    lives++;                             // one too many
    printf("LIVES+1  = %u\n", (unsigned int)lives);
    in_ram[0] = in_rom[0];
    while (1) vsync();
}
