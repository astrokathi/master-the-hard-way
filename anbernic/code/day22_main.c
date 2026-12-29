#include <gb/gb.h>
#include <gbdk/platform.h>
#include <stdint.h>
#include <stdio.h>

BANKREF_EXTERN(story_one)
BANKREF_EXTERN(story_two)
extern const char story_one[];
extern const char story_two[];

void main(void) {
    printf("BANK NOW %u\n\n", (unsigned int)CURRENT_BANK);
    SWITCH_ROM(BANK(story_one));          // slide shelf 2 into view
    printf("BANK %u:\n%s\n\n", (unsigned int)CURRENT_BANK, story_one);
    SWITCH_ROM(BANK(story_two));          // slide shelf 3 into view
    printf("BANK %u:\n%s\n", (unsigned int)CURRENT_BANK, story_two);
    while (1) vsync();
}
