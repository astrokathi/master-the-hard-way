// Paint straight onto the screen's own memory, then report the RAM used.
#include <fcntl.h>
#include <linux/fb.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <sys/ioctl.h>
#include <sys/mman.h>
#include <unistd.h>

int main(void) {
    struct fb_var_screeninfo v;
    struct fb_fix_screeninfo f;
    int fd = open("/dev/fb0", O_RDWR);
    if (fd < 0) { perror("open /dev/fb0"); return 1; }
    if (ioctl(fd, FBIOGET_VSCREENINFO, &v) || ioctl(fd, FBIOGET_FSCREENINFO, &f)) {
        perror("ioctl"); return 1;
    }
    printf("%ux%u, %u bits, %u bytes per line\n",
           v.xres, v.yres, v.bits_per_pixel, f.line_length);

    uint8_t *screen = mmap(0, f.smem_len, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
    if (screen == MAP_FAILED) { perror("mmap"); return 1; }

    unsigned bytes = v.bits_per_pixel / 8;
    for (int t = 0; t < 180; t++) {                    // about 3 seconds
        for (unsigned y = 0; y < v.yres; y++) {
            uint8_t *row = screen + (size_t)(y + v.yoffset) * f.line_length;
            for (unsigned x = 0; x < v.xres; x++) {
                uint32_t r = (x + t) & 255, g = (y + t) & 255, b = 128, c;
                if (bytes == 2) c = (r >> 3) << 11 | (g >> 2) << 5 | b >> 3;
                else            c = 0xFF000000u | r << 16 | g << 8 | b;
                memcpy(row + (x + v.xoffset) * bytes, &c, bytes);
            }
        }
        usleep(16000);
    }

    char line[128];                                    // how much RAM did we use?
    FILE *s = fopen("/proc/self/status", "r");
    while (s && fgets(line, sizeof line, s))
        if (!strncmp(line, "VmHWM", 5)) fputs(line, stdout);
    return 0;
}
