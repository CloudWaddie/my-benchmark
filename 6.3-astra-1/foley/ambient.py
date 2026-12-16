"""The Long Way Home — original synthesized effects, no samples.
Run with Python 3, NumPy, SciPy and ffmpeg (libmp3lame) on PATH.
"""
import csv
import re
import subprocess
from pathlib import Path

import numpy as np
from scipy import signal

ROOT = Path(__file__).resolve().parent
R = 32000
N = 396 * R
rng = np.random.default_rng(1683)
u = rng.uniform
tau = 2 * np.pi
bed = np.zeros((2, N), np.float32)
close = np.zeros_like(bed)
cues = []


def time(d):
    return np.arange(round(d * R)) / R


def curve(t, points):
    xp, yp = np.array(points).T
    return np.interp(t, xp, yp)


def wander(t, rate):
    xp = np.arange(0, t[-1] + 2 / rate, 1 / rate)
    return np.interp(t, xp, rng.normal(size=len(xp)))


def noise(t, lo, hi):
    b = signal.butter(2, (lo, hi), fs=R, btype="bandpass", output="sos")
    x = signal.sosfilt(b, rng.standard_normal(len(t) + 500))[500:]
    return x / np.std(x)


def put(at, x, pan=0, dest=close):
    i = round(at * R)
    j = min(i + len(x), N)
    for ch, p in enumerate((1 - pan, 1 + pan)):
        dest[ch, i:j] += (x * np.sqrt(p))[:j-i]


def pulse(t, rise, fall):
    return (1 - np.exp(-t / rise)) * np.exp(-t / fall)


def impulse(at, gain, p, modes, click=(900, 6500), grit=.35, stretch=1, reverse=False):
    t = time(6 * stretch * max(m[2] for m in modes))
    x = noise(t, *click) * grit * np.exp(-t / (.006 * stretch))
    for freq, amp, decay in modes:
        x += amp * np.sin(tau * freq * t / stretch) * np.exp(-t / (decay * stretch))
    x *= np.minimum(1, t / .0004) * gain
    put(at - len(t) / R if reverse else at, x[::-1] if reverse else x, p)


def cloth(at, d, gain, p, hard=0):
    t = time(d)
    env = np.sin(np.pi * t / d) ** 1.6
    env *= np.clip(.73 + .36 * wander(t, 12) + .14 * wander(t, 85), 0, 1.8)
    x = .8 * noise(t, 130, 630) + .42 * noise(t, 660, 2100)
    x += (.18 + .2 * hard) * noise(t, 2750, 7600)
    put(at, gain * x * env, p)


def weight(at, gain, p):
    cues.append((at, "seat takes weight", "soft"))
    cloth(at - .25, .56, gain * .57, p)
    cloth(at + .19, .27, gain * .35, p + .06)
    t = time(.61)
    f = 103 + curve(t, [(0, 0), (.08, 60), (.14, 48), (.4, -22)]) + 6 * wander(t, 55)
    phase = tau * np.cumsum(f) / R
    creak = np.sin(phase) + .44 * np.sin(2.04 * phase) + .19 * np.sin(3.71 * phase)
    env = pulse(t, .061, .125) * np.clip(.7 + wander(t, 87), 0, 1.1)
    put(at + .02, gain * creak * env, p)
    impulse(at, gain, p, [(79, 1.65, .068), (161, .8, .043)], (65, 310), .48)


def keys(at, g, p, rev=False):
    cues.append((at, "keys" if not rev else "keys reversed", "light"))
    for offset in (0, .036, .074, .158, .181, .28, .45):
        k = rng.choice([.87, 1, 1.23]) * u(.98, 1.02)
        impulse(at + offset, u(.31, 1) * g, p,
                [(1863, .39, .024), (3194, .42, .057), (5485, .37, .041),
                 (8654, .18, .025), (782, .45, .009)], (1600, 9900), .41, k, rev)


def latch(at, g, p, shut=False):
    cues.append((at, "door closes" if shut else "latch", "firm" if shut else "medium"))
    impulse(at - .064, g, p, [(523, .92, .01), (1262, .39, .022)], (480, 3300))
    impulse(at, g, p, [(159, 1.45, .044), (353, .92, .029), (834, .44, .02)])
    impulse(at + .028, .68 * g, p, [(267, .9, .052), (1510, .52, .015)])
    if shut:
        cloth(at - .31, .39, .51 * g, p)
        impulse(at + .006, g, p, [(51, 2.3, .103), (94, 2.63, .086),
                                   (132, 1.12, .056)], (50, 415), 1.35)
        impulse(at + .077, g, p, [(256, .49, .07), (1136, .11, .074)])


def relay(at, g, p, tock=False):
    k = 1.32 if tock else 1
    impulse(at, g, p, [(416, .87, .015), (964, .91, .01), (2390, .39, .012)],
            (600, 5500), .45, k)
    impulse(at + .012, .47 * g, p, [(721, .94, .012), (2424, .45, .01)])


def indicator(at, count, g=1.3, p=.38):
    for n in range(count):
        a = at + .734 * n
        cues.append((a, "indicator (+ tock 0.317s later)", "light"))
        relay(a, g, p)
        relay(a + .317, .66 * g, p, True)


def joint(at, speed, g):
    dt = 2.34 / speed
    cues.append((at, f"bridge joint (+ rear axle {dt:.3f}s later)", "medium"))
    for i in (0, 1):
        p = -.18 + .33 * i
        a = at + i * dt
        impulse(a, g * (1 - i * .16), p,
                [(48, 2.4, .074), (87, 1.47, .042), (208, .42, .025)],
                (54, 460), 1.03, u(.93, 1.05))
        impulse(a + .018, g * .45, p, [(390, .57, .033), (710, .27, .029)],
                (250, 1250), .5)
        cloth(a - .057, .135, g * .24, p)


def step(at, g, p):
    cues.append((at, "footfall", "soft"))
    impulse(at, g, p, [(92, 1.6, .045), (161, .68, .024)], (72, 570), 1.4, u(.93, 1.12))
    cloth(at + .01, u(.1, .16), g * .45, p, 1)
    impulse(at + u(.08, .13), .47 * g, p, [(103, .84, .031)], (134, 1240), 1)


def coast():
    opening = [(0, .05), (4, .88), (7.2, .94), (7.33, .22), (15, .05),
               (39, .12), (52, .045), (68, .09), (70, .67), (82, .97),
               (107, .75), (115, .17), (123, .25), (129, .07), (138, .32),
               (141, .09), (154, .11), (160, .48), (166.1, .48), (166.4, .055),
               (187, .08), (219, .06), (256, .24), (274.95, .48), (275, 0),
               (279, .01), (285, .035), (301, .054), (316, .022), (339, .043),
               (354, .064), (368, .38), (381, .51), (391, .33), (396, 0)]
    for p in (-.88, .87, .04):
        at = u(-6, -2)
        while at < 396:
            d = u(6, 12)
            t = time(d)
            rise = u(.18, .43)
            surf = curve(t / d, [(0, 0), (rise * .7, .42), (rise, .96),
                                (rise + .13, .82), (.87, .16), (1, 0)])
            env = curve(at + t, opening) * surf * u(.25, .59)
            x = noise(t, 63, 420) * .88 + noise(t, 410, 1650) * .48
            x += np.clip(.41 + .27 * wander(t, 2), 0, 1) * noise(t, 1390, 6450) * surf * .51
            x *= env * np.clip(1 + .19 * wander(t, 1.4) + .05 * wander(t, 16), .24, 1.6)
            put(max(0, at), x[max(0, round(-at * R)):], p, bed)
            at += u(4.2, 7.9)
    for p in (-.95, .91):
        for at in range(0, 396, 12):
            t = time(13)
            env = curve(t, [(0, 0), (1, 1), (12, 1), (13, 0)])
            x = .12 * noise(t, 81, 550) + .04 * noise(t, 555, 3300)
            env *= np.clip(.78 + .16 * wander(t, .67), .1, 1.3)
            put(at, x * env * (.3 + curve(at + t, opening)), p, bed)
    for start, end, level in [(0, 8, .09), (69, 114, .074), (131, 139, .044),
                              (158, 166.4, .05), (280, 354, .009), (356, 394, .041)]:
        for p in (-.8, .59, -.12):
            a = start + u(0, 2)
            while a < end - .38:
                d = min(u(3, 7), end - a)
                t = time(d)
                f = u(3450, 5170)
                buzz = noise(t, f * .9, f * 1.08) + .48 * noise(t, 5400, 7550)
                phase = tau * np.cumsum(u(48, 83) + wander(t, 13) * 8) / R
                env = np.sin(np.pi * t / d) ** .8 * (.65 + .31 * np.sin(phase))
                env *= np.clip(.69 + .23 * wander(t, 3), .26, 1.2)
                put(a, level * buzz * env, p, bed)
                a += d + u(.25, 3)
        a = start + u(.15, 3)
        while a < end - 1:
            f, p = u(3070, 4130), u(-.93, .93)
            for i in range(rng.integers(2, 6)):
                t = time(u(.081, .134))
                x = np.sin(tau * ((f + u(-13, 13)) * t + 430 * t ** 2))
                env = np.sin(np.pi * t / t[-1]) * (.56 + .44 * np.sin(2 * np.pi * 65 * t))
                put(a + i * .151, level * u(.58, 1.5) * x * env, p, bed)
            a += u(1.9, 6.5)


def drive(speed, rpm, intensity):
    begin, end = rpm[0][0], rpm[-1][0]
    phase = 0
    for at in range(begin, end, 10):
        t = time(min(10, end - at))
        tt = at + t
        power = curve(tt, intensity)
        rpm0 = curve(tt, rpm)
        rate = rpm0 / 60 * (1 + .008 * wander(t, 4) + .005 * wander(t, 26))
        ph = phase + tau * np.cumsum(rate) / R
        phase = ph[-1]
        motor = (np.sin(2 * ph) + .39 * np.sin(ph + .3) + .38 * np.sin(4 * ph + .14)
                 + .17 * np.sin(6 * ph + .7) + .13 * np.sin(3 * ph + .46)
                 + .08 * np.sin(8 * ph + .3))
        env = np.clip(1 + .094 * wander(t, 8) + .058 * wander(t, 22), .51, 1.49)
        firing = np.maximum(0, np.sin(2 * ph + .9)) ** 3
        chuff = noise(t, 104, 350) * .38 + noise(t, 410, 910) * .18
        chuff += noise(t, 1250, 2320) * .044
        put(at, (motor * .49 + chuff * (.32 + firing)) * power * env, 0, bed)
    for at in range(begin, end, 8):
        t = time(9)
        tt = at + t
        env = curve(t, [(0, 0), (1, 1), (8, 1), (9, 0)]) * curve(tt, intensity)
        speed0 = curve(tt, speed)
        x = noise(t, 57, 163) * .69 + noise(t, 174, 440) * .21
        put(at, x * env * (.54 + .47 * speed0), -.05, bed)
        for p in (-.81, .84):
            tyre = .31 * noise(t, 108, 504) + .23 * noise(t, 498, 1050)
            tyre += .084 * noise(t, 1350, 4110)
            wind = .31 * noise(t, 42, 188) + .21 * noise(t, 219, 915)
            texture = np.clip(1 + .17 * wander(t, 1.8) + .094 * wander(t, 19), .36, 1.6)
            put(at, (tyre * texture + wind * speed0) * env * speed0, p, bed)


def passing(at, d, g, side):
    cues.append((at, "passing car", "soft"))
    t = time(d)
    q = (t - .56 * d) / d
    dist = np.sqrt(.003 + q ** 2)
    env = (.055 / dist) ** 1.25 * np.sin(t * np.pi / d)
    f = u(93, 138) * (1 - .13 * q / dist)
    ph = tau * np.cumsum(f) / R
    x = .42 * np.sin(ph) + .15 * np.sin(2 * ph) + .25 * np.sin(3 * ph + .6)
    x += .84 * noise(t, 70, 370) + .47 * noise(t, 426, 1080) + env * .16 * noise(t, 930, 4120)
    put(at - .56 * d, x * g * env, side * q / dist, bed)


def memories():
    for a, g, p in [(2.54, 1.19, -.55), (68.41, 1.44, .36), (99.76, 1.03, -.3),
                    (126.13, .74, .44), (139.11, .76, -.28), (161.61, .93, .32),
                    (359.15, .42, .17)]:
        keys(a, g, p)
    for a, g, p in [(5.3, 1.27, -.35), (17.4, .76, -.4), (45.8, .94, -.45),
                    (75.86, 1.48, -.33), (79.08, 1.03, -.13), (135.12, .92, .11),
                    (163.48, 1.15, .36), (180.87, .75, -.31), (205.32, 1.16, -.39),
                    (225.68, 1.13, -.51), (281.05, .83, .37), (287.39, 1.34, .15),
                    (290.08, 1.57, -.24), (294.71, .91, -.43), (300.64, .67, -.35),
                    (313.54, .52, .06), (328.83, .54, -.28), (343.34, .41, -.07)]:
        weight(a, g, p)
    for a, d, g, p in [(13.9, .73, .52, -.4), (26, .62, .49, -.4), (42.3, 1.1, .54, -.4),
                       (47, .5, .53, -.4), (62, .47, .5, .31), (74, 1.1, .57, -.34),
                       (77, 1.35, .88, -.3), (105, .59, .51, -.2), (110, .44, .42, -.13),
                       (197, .76, .43, -.4), (211, 1.23, .67, -.4), (228, .6, .74, -.47),
                       (279.34, .48, .29, .32), (282.7, 1.31, .42, .29), (285.23, .87, .63, .32),
                       (288.01, 1.62, .53, .03), (292.1, .72, .43, -.23), (296, 1.24, .32, -.39),
                       (302, .92, .25, -.43), (310.93, .61, .19, -.39), (318.52, .75, .19, -.07),
                       (326, 1.04, .23, -.22), (334, .84, .22, -.13), (348.27, .91, .16, -.31),
                       (354.53, 1.04, .24, -.29)]:
        cloth(a, d, g, p)
    for a, g, p, shut in [(7.27, 1.62, -.55, True), (69.42, 1.06, .52, False),
                           (72.08, 1.38, .6, True), (73.56, 1.46, -.58, False),
                           (82.18, 1.19, -.55, True), (101.26, .84, -.17, False),
                           (108.13, 1.17, -.17, False), (115.48, 1.2, -.11, True),
                           (127.33, 1.2, -.36, True), (142.29, 1.1, -.42, True),
                           (152.63, 1.14, .32, True), (166.2, 1.63, .45, True)]:
        latch(a, g, p, shut)
    for a, n, g in [(56, 7, 1.53), (130, 3, 1.21), (174.4, 5, 1.22),
                    (199.4, 5, 1.08), (219.8, 7, 1.45), (245, 6, 1.69)]:
        indicator(a, n, g)
    for a, n, sep, v, g in [(30.17, 6, 1.54, 15, 1.02), (122.8, 2, 1.32, 16, .98),
                             (146.7, 4, .86, 19, .99), (155.1, 5, .6, 21, 1.05),
                             (187.25, 5, 1.68, 14, .94), (232.6, 5, 1.34, 17, 1.31),
                             (254.62, 4, .92, 21, 1.48)]:
        for j in range(n):
            joint(a + j * sep, v, g * u(.92, 1.15))
    for j in range(24):
        step(83.24 + .648 * j + u(-.05, .05), u(.72, 1.01), -.27 + .1 * (j % 2))
    for j in range(5):
        step(111.08 + .69 * j, .6 - .08 * j, -.2)
    for a, g, p in [(9.15, 1, .34), (67.27, 1.02, .36), (165.51, 1.19, .31),
                    (167.2, .96, .34), (280.1, 1.09, .28), (315.21, .41, .08),
                    (378.13, .56, -.18)]:
        relay(a, g, p)
        if a not in (9.15, 167.2):
            cues.append((a, "small mechanical click", "light"))
    for at, d, g, p in [(22.5, 3.8, .89, .73), (38.91, 3.28, 1.04, -.61),
                         (128.8, 2.57, .93, .65), (137, 2.9, 1.06, -.73),
                         (144.2, 2.73, .95, .8), (150.28, 2.19, 1.17, -.74),
                         (157.53, 2.9, 1.31, .78), (182.4, 3.2, .93, -.73),
                         (209.6, 3.22, .98, .8), (223.74, 3.1, 1.16, .71),
                         (241.3, 3.5, 1.87, -.81), (248.1, 2.84, 1.53, .74),
                         (259.3, 3.1, 1.92, -.7), (263.5, 2.9, 1.63, .74),
                         (267.5, 2.3, 1.85, -.78), (270.4, 1.95, 1.78, .74),
                         (272.3, 1.8, 1.67, -.56), (273.8, 1.4, 1.63, .7),
                         (371.5, 6.5, .23, -.57)]:
        passing(at, d, g, p)


def storm():
    for a, g, p in [(230.9, .53, .67), (243.4, .62, -.73), (253.71, .88, .81),
                    (261.5, 1.12, -.75), (265.3, 1.12, .69), (268.6, 1.32, -.61),
                    (271.16, 1.42, .67), (273.25, 1.48, -.82), (274.42, 1.44, .61)]:
        keys(a, g, p, True)
    a = 259.9
    i = 0
    while a < 274.9:
        relay(a, u(1.39, 2.37), .49 * np.cos(i * 1.63), i % 2)
        a += (.06 + (275 - a) * .041) * u(.91, 1.17)
        i += 1
    for a in (261.9, 264.4, 266.75, 268.69, 270.37, 271.74, 272.8, 273.64, 274.31, 274.82):
        joint(a, 22, u(1.32, 1.66))
    for p in (-.76, .77):
        t = time(30)
        env = curve(t, [(0, 0), (11, .3), (14, .19), (22, .74), (25, .49), (30, 1.38)])
        x = .74 * noise(t, 43, 117) + .43 * noise(t, 320, 870) + .24 * noise(t, 1300, 2400)
        x += .12 * env * noise(t, 2750, 7450)
        put(245, x * env * np.clip(.9 + .27 * wander(t, 3.5), .35, 1.47), p, bed)
    cues.append((275., "hard cut to stillness", "stop"))


def details():
    for at in (9.15, 167.2):
        cues.append((at, "starter motor", "medium"))
        t = time(.66)
        k = curve(t, [(0, 0), (.046, .86), (.124, .79), (.19, .95),
                      (.292, .86), (.354, 1.13), (.482, 1.19), (.66, .55)])
        ph = tau * np.cumsum(k * 196) / R
        env = curve(t, [(0, 0), (.043, .88), (.32, 1), (.46, .58), (.55, .08), (.66, 0)])
        whir = np.sin(ph) * .29 + np.sin(ph * 2) * .16 + np.sin(ph * 4.73) * .1
        whir += noise(t, 270, 1760) * .27 + noise(t, 95, 331) * .41
        put(at, whir * env, .08)
        for off in (.066, .204, .341):
            impulse(at + off, .72, .11, [(88, 1.16, .048), (146, .74, .029)], (84, 575), .66)
    for at, g in ((28.3, .39), (41.2, .43), (53.2, .46), (154.1, .58),
                  (183.8, .41), (204.7, .43), (227.4, .61), (251.3, .71)):
        d = u(.41, 1.07)
        t = time(d)
        p = u(-.8, .8)
        road = .65 * noise(t, 64, 287) + .37 * noise(t, 330, 930) + .17 * noise(t, 1180, 3180)
        put(at, g * road * np.sin(np.pi * t / d), p, bed)
        for a in sorted(u(at, at + d, 23)):
            impulse(a, u(.1, .55) * g, p, [(318, 1, .009), (540, .52, .011)],
                    (750, 2100), .45, u(.78, 1.35))
    for at, p, g in ((75.29, -.36, .81), (164.91, .4, .67), (280.17, .28, .62)):
        t = time(.57)
        reel = .16 * noise(t, 660, 3120) + .31 * noise(t, 300, 1070)
        reel *= .84 + .16 * np.sin(tau * (33 * t + 93 * t * t))
        put(at, g * reel * np.sin(np.pi * t / .57), p)
        relay(at + .47, g, p)
    for at in (100.49, 100.546, 100.589, 100.62):
        impulse(at, .51, -.16, [(820, .74, .016), (2467, .42, .016),
                                (3915, .24, .024)], (650, 4900), .53, u(.93, 1.14))
    t = time(1.66)
    slide = .34 * noise(t, 90, 390) + .13 * noise(t, 430, 1360)
    slide *= np.clip(.85 + .26 * wander(t, 19), .32, 1.29)
    put(108.21, slide * np.sin(t * np.pi / 1.66), -.15 - .31 * t)
    for at in (108.5, 108.93, 109.16, 109.58, 109.86):
        impulse(at, .61, -.39, [(126, 1.22, .041), (281, .54, .032)], (160, 860), .54)
    for at, g in [(277.96, .1), (284.31, .11), (298.23, .08), (323.71, .07), (352.61, .061)]:
        impulse(at, g, -.09, [(760, .87, .016), (1321, .61, .026), (2443, .53, .024)])


def cars():
    drive([(9, 0), (11, 0), (19, .83), (31, .95), (39, .97), (52, .74), (62, .21),
           (65, 0)], [(9, 320), (9.49, 1400), (10.8, 913), (15.3, 2290), (15.76, 1540),
           (19.7, 2270), (20.2, 1640), (27, 1840), (33, 2030), (44, 1780), (48, 1960),
           (55, 1430), (58, 1330), (58.5, 1690), (64, 840), (67.24, 803), (68, 180)],
          [(9, 0), (9.5, .93), (10.8, .57), (15, .78), (26, .64), (34, .78), (46, .6),
           (55, .68), (65, .48), (67.28, .48), (67.65, 0), (68, 0)])
    drive([(119, .58), (133, .82), (159, 1.12)], [(119, 1530), (127, 2120), (130, 1470),
           (139, 2210), (141, 1670), (146, 2490), (147, 1900), (153, 2830), (154, 1930),
           (159, 2870), (160, 2000)], [(119, 0), (122, .62), (130, .46), (157, .88),
           (159.7, .71), (160, 0)])
    drive([(167, 0), (171, .07), (180, .72), (191, .93), (202, .38), (215, .69),
           (221, .51), (233, .92), (243, 1), (249, .71), (261, 1.08), (275, 1.22)],
          [(167, 250), (167.51, 1320), (169, 817), (171, 913), (174, 1990), (174.5, 1340),
           (180, 2230), (180.41, 1540), (192, 1920), (201, 1270), (202, 1590),
           (212, 2240), (213, 1510), (221, 1240), (222, 1870), (228, 2700), (228.5, 1920),
           (239, 2560), (248, 1740), (249, 2530), (256, 3070), (257, 2130), (268, 3090),
           (274.8, 3660), (275, 3520)], [(167, 0), (167.64, .7), (169, .38), (176, .64),
           (188, .72), (199, .48), (212, .61), (217, .54), (229, .83), (242, .96),
           (248, .81), (255, 1.11), (265, 1.19), (272, 1.47), (275, 1.66), (275.001, 0)])


def mix():
    for delay, gain in ((.0063, .132), (.0138, .097), (.0244, .064),
                        (.0372, -.054), (.0586, .038), (.0794, .024), (.107, .017)):
        n = round(R * delay)
        bed[:, n:] += gain * close[::-1, :-n]
    bed[:] += close
    cut = 275 * R
    bed[:, cut-480:cut] *= np.linspace(1, 0, 480)
    bed[:, cut:cut+R] *= np.linspace(0, 1, R)
    bed[:, :R] *= np.linspace(0, 1, R)
    bed[:, -4*R:] *= np.linspace(1, 0, 4*R)
    hp = signal.butter(2, 35, fs=R, btype="highpass", output="sos")
    for channel in bed:
        channel[:] = signal.sosfilt(hp, channel)
    pcm = bed.T.tobytes()
    cmd = ["ffmpeg", "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(R),
           "-ac", "2", "-i", "pipe:0"]
    probe = subprocess.run(cmd + ["-af", "ebur128=framelog=verbose", "-f", "null", "-"],
                           input=pcm, capture_output=True, check=True)
    loudness = float(re.findall(r"I:\s+([-\d.]+) LUFS", probe.stderr.decode())[-1])
    gain = min(-30.5 - loudness, -6 - 20 * np.log10(np.max(np.abs(bed))))
    print(f"Source {loudness:.1f} LUFS, gain {gain:+.2f} dB")
    subprocess.run(cmd + ["-y", "-loglevel", "error", "-af", f"volume={gain}dB", "-ar", "48000",
                         "-codec:a", "libmp3lame", "-b:a", "224k", "-metadata",
                         "title=The Long Way Home - effects stem", str(ROOT / "ambient.mp3")],
                   input=pcm, check=True)
    with (ROOT / "cues.csv").open("w", newline="") as out:
        writer = csv.writer(out)
        writer.writerow(["seconds", "effect", "strength"])
        for at, effect, strength in sorted(cues):
            writer.writerow([f"{at:.3f}", effect, strength])


if __name__ == "__main__":
    coast()
    cars()
    memories()
    storm()
    details()
    mix()
