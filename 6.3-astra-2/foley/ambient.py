"""ONE MORE TAKE | effects negative, 00:08:48 at 48 kHz.

Original synthesis only. Run `python ambient.py` with NumPy, SciPy and ffmpeg.
ambient.flac is a 24-bit stereo stem; cues.csv is in elapsed seconds.
"""
from pathlib import Path
import csv
import subprocess
import re

import numpy as np
from scipy import signal, ndimage

HERE = Path(__file__).resolve().parent
SR = 48000
LENGTH = 528
N = LENGTH * SR
TAU = np.pi * 2
rng = np.random.default_rng(19850819)
u = rng.uniform
out = np.zeros((2, N), np.float32)
flat = np.zeros_like(out)
pool = np.zeros((2, 103 * SR), np.float32)
cues = []


def cue(at, event, weight="light"):
    cues.append((at, event, weight))


def clock(length):
    return np.arange(round(SR * length)) / SR


def line(t, *points):
    xp, yp = np.array(points).T
    return np.interp(t, xp, yp)


def flutter(t, rate):
    k = np.arange(0, t[-1] + 2 / rate, 1 / rate)
    return np.interp(t, k, rng.standard_normal(len(k)))


def integrate(hz):
    return (TAU / SR) * np.cumsum(hz)


def burst(t, rise, decay):
    return -np.expm1(-t / rise) * np.exp(-t / decay)


def gate(t, rise, fall):
    x = np.minimum(t / rise, (t[-1] - t) / fall)
    return np.sin(np.minimum(x, 1) * (np.pi * .5)) ** 2


def band(x, low, high, order=2):
    sos = signal.butter(order, (low, high), btype="bandpass", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def air(t, low, high):
    x = band(rng.standard_normal(len(t) + 1450), low, high)[1450:]
    return x / max(.0001, x.std())


def add(at, x, pan=0, bus=flat):
    at = round(SR * (at - (224 if bus is pool else 0)))
    for ch, side in enumerate((1, -1)):
        j = at + round(24 * max(0, side * float(np.mean(pan))))
        a = max(0, -j)
        b = min(len(x), bus.shape[1] - j)
        if b > a:
            bus[ch, j+a:j+b] += (x * np.sqrt(1 - side * pan))[a:b]


def segments(start, end, span=9):
    at = start
    while at < end:
        t = clock(min(span + 1, end - at))
        yield at, t, gate(t, .85 if at == start else 1, 1)
        at += span


def impulse_response(open_air, channel):
    if open_air:
        early = [(.009, .13), (.022, .19), (.041, .15), (.078, .11), (.118, .07)]
        rt, predelay, tail = 1.12, .038, .31
    else:
        early = [(.003, .14), (.006, .18), (.011, .16), (.016, .12), (.026, .08)]
        rt, predelay, tail = .54, .012, .265
    t = clock(rt)
    ir = np.zeros_like(t)
    for i, (delay, vol) in enumerate(early):
        shift = u(.0003, .0016) * (-1) ** (i + channel)
        ir[round((delay + shift) * SR)] = vol * (1 if i % 3 else -1)
    env = (t > predelay) * np.exp(-6.91 * t / rt)
    late = air(t, 87, 2330) + .51 * air(t, 2110, 8350) * np.exp(-11 * t / rt)
    late *= env
    ir += late * tail / np.linalg.norm(late)
    return ir.astype(np.float32)


def space(bus, open_air):
    for ch in range(2):
        ir = impulse_response(open_air, ch)
        dry = .35 * bus[ch] + .65 * bus[1-ch]
        wet = signal.oaconvolve(dry, ir)[:len(dry)]
        if open_air:
            wet = band(wet, 83, 7400)
        else:
            wet = band(wet, 61, 9100)
        bus[ch] += wet


def resonance(modes, gain=1, scale=1, grit=(360, 5900, .44, .005), length=None):
    if length is None:
        length = max(max(d for f, a, d in modes), grit[3]) * 6
    t = clock(length * scale)
    lo, hi, level, decay = grit
    x = air(t, lo, hi) * level * np.exp(-t / (decay * scale))
    for hz, amp, fall in modes:
        x += np.sin(TAU * hz / scale * t) * np.exp(-t / (fall * scale)) * amp
    return x * np.minimum(1, t / .00028) * gain


ABS = [(312, .87, .021), (705, .58, .011), (1224, .54, .013), (2561, .27, .007)]
SWITCH = [(638, .84, .011), (1238, .53, .012), (2712, .38, .008), (4090, .21, .009)]
WOOD = [(111, .94, .054), (169, .63, .041), (297, .38, .026), (734, .24, .024)]
DECK = [(138, .82, .046), (242, .63, .031), (305, .61, .016), (603, .41, .017)]
CHROME = [(464, .56, .04), (1361, .69, .029), (3253, .42, .021), (5706, .24, .012)]


def hit(at, level, pan, modes, scale=1, grit=(360, 5900, .44, .005), bus=flat):
    add(at, resonance(modes, level, scale, grit), pan, bus)


def rustle(at, duration, level, pan, kind="cotton", bus=flat):
    t = clock(duration)
    weights = {"cotton": (.74, .41, .19), "paper": (.41, .7, .4),
               "foot": (.98, .33, .09), "silk": (.33, .52, .34)}
    a, b, c = weights[kind]
    x = a * air(t, 131, 590) + b * air(t, 660, 2200) + c * air(t, 2380, 8300)
    shape = np.sin(np.pi * t / duration) ** u(.72, 2)
    shape *= np.clip(.72 + .33 * flutter(t, 11) + .18 * flutter(t, 67), .07, 1.7)
    add(at, x * shape * level, pan, bus)


def flex(at, length, level, pan, f):
    t = clock(length)
    pressure = line(t / length, (0, .57), (.26, .78), (.62, 1.31), (1, .82))
    pressure += .095 * flutter(t, 29)
    slip = integrate(f * pressure)
    x = .83 * np.sin(slip) + .46 * np.sin(2.09 * slip) + .32 * np.sin(3.26 * slip)
    x += .47 * air(t, f, f * 4)
    x *= np.clip(.45 + flutter(t, 110), 0, 1.5)
    add(at, level * x * np.sin(np.pi * t / length) ** 2, pan)


def foot(at, level, pan, tiles=False):
    bus = pool if tiles else flat
    hit(at, level, pan, [(74, 1.33, .045), (118, .88, .033), (212, .44, .019)],
        u(.9, 1.11), (114, 950, .66, .012), bus)
    hit(at + u(.04, .088), level * .72, pan, WOOD, u(.79, 1.08),
        (360, 2550 if tiles else 1170, .69, .009), bus)
    rustle(at + .02, u(.088, .16), .44 * level, pan, "silk" if tiles else "foot", bus)
    cue(at, "bare foot / tiles" if tiles else "footstep", "soft")


def recorder(at, action, gain=1, pan=-.25):
    cue(at, "cassette " + action, "firm" if action == "auto-stop" else "medium")
    release = action in ("stop", "auto-stop", "eject")
    throw = {"record": 1.07, "play": 1.02, "stop": .91, "rewind": .84,
             "eject": 1.23, "auto-stop": 1.31}[action]
    if not release:
        rustle(at - .105, .14, .19 * gain, pan, "silk")
    hit(at, 1.17 * gain, pan, ABS, throw)
    hit(at + .009, .72 * gain, pan, SWITCH, .83 * throw, (1840, 8700, .62, .003))
    hit(at + .024, 1.37 * gain, pan, DECK, throw, (156, 2010, .71, .007))
    hit(at + .031, .73 * gain, pan, CHROME, 1.51 * throw)
    if action == "record":
        hit(at + .038, .72 * gain, pan - .07, ABS, 1.19)
    if release:
        hit(at + .061, gain, pan, ABS, .89)
        hit(at + .084, .52 * gain, pan, SWITCH, 1.46)
    if action == "eject":
        flex(at + .069, .3, .46 * gain, pan, 228)
        hit(at + .328, .86 * gain, pan, ABS, 1.34)


def cassette(at, gain, pan):
    cue(at, "cassette into well", "medium")
    rustle(at - .34, .49, .31 * gain, pan)
    for offset in (0, .031, .053, .141, .186):
        hit(at + offset, gain * u(.32, .81), pan, ABS, u(.71, 1.27))
    hit(at + .732, gain * 1.13, pan, ABS, 1.14)
    hit(at + .757, gain, pan, SWITCH)
    hit(at + .78, gain * 1.21, pan, DECK)
    cue(at + .732, "cassette lid", "medium")


def rewind(at, stop, gain, pan):
    recorder(at, "rewind", gain, pan)
    recorder(stop, "stop", gain, pan)
    t = clock(stop - at + .47)
    roll = line(t, (0, .04), (.12, .42), (.44, 1), (stop-at-.24, 1),
                (stop-at+.028, .92), (stop-at+.21, .33), (stop-at+.47, 0))
    drive = u(.92, 1.06) * (1 + t / t[-1] * (.32 if stop - at > 5 else .093))
    spool = integrate(18.35 * drive * roll)
    ragged = .006 * flutter(t, 10) + .005 * flutter(t, 48)
    gears = integrate(18.35 * drive * roll * (1 + ragged))
    whine = .22 * np.sin(gears * 26) + .12 * np.sin(gears * 51.3) + .043 * np.sin(gears * 77)
    motor = .25 * np.sin(spool * 4.73) + .12 * np.sin(spool * 8.27 + .41)
    grind = .21 * air(t, 363, 2150) + .14 * air(t, 2150, 6790) + .32 * air(t, 135, 410)
    grind *= .72 + .17 * np.sin(spool) + .18 * flutter(t, 82)
    add(at, gain * (motor + whine + grind) * roll * gate(t, .083, .19), pan)


def transport(start, end, gain, pan, playback=False):
    for at, t, edge in segments(start, end, 11):
        dt = t + at - start
        if at == start:
            edge = gate(t, .093, 1)
        if at + t[-1] > end - .001:
            edge = gate(t, .093 if at == start else 1, .046)
        slow = TAU * (dt * .76 + .016 * np.sin(.69 * dt))
        gear = TAU * (dt * 82.2 + .15 * np.sin(slow) + .31 * np.sin(dt * 1.41))
        gear += 1.63 * np.sin(dt * 3.33 + np.sin(dt * .94)) + .32 * np.sin(dt * 19.7)
        motor = .138 * np.sin(gear) + .061 * np.sin(2 * gear) + .023 * np.sin(6 * gear)
        grind = .27 * air(t, 133, 420) + .12 * air(t, 560, 1650) + .078 * air(t, 2040, 5120)
        grind *= 1 + .18 * np.sin(slow) + .09 * np.sin(.51 * gear)
        distance = line(at+t, (0, 1), (384, 1), (390, .78), (503, .73), (518, .9), (522, 1.06))
        add(at, (motor + grind) * edge * gain * distance, pan)
        if playback:
            focus = line(at+t, (0, .82), (383.93, .82), (384.04, 1.08), (395, .64),
                         (450, .59), (502, .58), (514, .73), (518.5, .92), (521, 1.3),
                         (525.8, 1.33), (526.05, .59), (526.3, .57))
            for dropout in (388.175, 431.76, 477.12, 520.95, 523.39):
                if at < dropout < at + t[-1]:
                    focus *= 1 - .54 * np.exp(-((at + t - dropout) / .026) ** 2)
            for p, vol in ((-.04, .35), (-.85, .125), (.84, .125)):
                hiss = .88 * air(t, 1880, 9710) + .46 * air(t, 600, 2060) + .19 * air(t, 9840, 14510)
                hiss *= np.clip(.93 + .038 * flutter(t, 17) + .026 * flutter(t, 3), .73, 1.23)
                add(at, hiss * vol * edge * gain * focus, p, out)


def machines():
    recorder(.89, "eject", .76)
    cassette(3.17, .84, -.25)
    recorder(6.28, "play", .8)
    transport(6.31, 13.25, .47, -.25, True)
    recorder(13.25, "stop", .49)
    recorder(39.51, "eject", .93)
    cassette(45.82, .95, -.26)
    rewind(49.65, 52.21, .65, -.26)
    for start, end, gain in [(74.82, 106.93, .97), (111.17, 146.14, .88),
                             (149.4, 157.72, .74), (158.28, 165.05, .69),
                             (165.44, 171.73, .6), (172.03, 176.52, .55),
                             (176.77, 180.28, .5), (180.53, 190.99, .44)]:
        recorder(start, "record", gain)
        transport(start + .034, end, .32 * gain, -.25)
        recorder(end, "stop", .8 * gain)
    rewind(107.58, 109.73, .48, -.25)
    rewind(146.48, 148.46, .46, -.25)
    recorder(220.04, "record", .66)
    transport(220.07, 223.9, .28, -.25)
    recorder(366.48, "eject", .89, .25)
    cassette(368.36, .92, .24)
    rewind(371.12, 380.79, .85, .25)
    recorder(382.37, "play", .96, .25)
    transport(382.405, 526.30, .359, .21, True)
    for at in (383.54, 394.85, 424.87, 447.5, 469.27, 521.77, 525.96):
        hit(at, .075, .06, SWITCH, u(.73, 1.19), (870, 4920, .53, .002), out)
    recorder(526.30, "auto-stop", 1.02, .21)
    t = clock(.44)
    coast = np.exp(-t / .109)
    add(526.3, coast * (.16 * air(t, 119, 599) + .127 * np.sin(integrate(137 * coast))), .21)


def street(at, seconds, weight, direction):
    t = clock(seconds)
    pos = (t / seconds - .52) * 8
    q = np.sqrt(1 + pos ** 2)
    pan = direction * .83 * pos / q
    ph = integrate((u(74, 101) + 2 * flutter(t, 1.2)) * (1 - .072 * pos / q))
    x = air(t, 74, 290) * .66 + .42 * air(t, 280, 990) + .12 * air(t, 1040, 2450)
    x += .31 * np.sin(ph) + .16 * np.sin(2 * ph) + .091 * np.sin(4 * ph)
    add(at - seconds * .52, x * weight * np.sin(np.pi * t / seconds) / q, pan)


def apartment():
    for start, end in [(0, 224.3), (326.26, 504)]:
        for at, t, edge in segments(start, end, 11):
            tt = at + t
            level = line(tt, (0, .33), (6, .29), (19, .51), (34, .66), (42, .31),
                         (58, .32), (70, .47), (76, .22), (102, .21), (105, .36),
                         (112, .23), (144, .23), (148, .37), (152, .21), (188, .16),
                         (191, .18), (194, .39), (215, .35), (222, .39), (224.29, .03),
                         (326, .04), (332, .3), (347, .21), (358, .14), (365, .18),
                         (383, .13), (385, .064), (451, .054), (461, .084), (500, .05), (504, 0))
            for p in (-.92, .85):
                x = .74 * air(t, 54, 267) + .33 * air(t, 251, 741) + .091 * air(t, 930, 3620)
                x *= np.clip(.69 + .18 * flutter(t, .63) + .052 * flutter(t, 7), .23, 1.28)
                add(at, x * level * edge, p, out)
            if at >= 326:
                continue
            sweep = np.sin(TAU * tt / 6.74)
            ph = TAU * tt * 19.06 + .38 * np.sin(tt * 2.47)
            fan = .27 * np.sin(3 * ph) + .086 * np.sin(6 * ph) + .051 * np.sin(2 * TAU * 50 * tt)
            fan += (.45 * air(t, 82, 333) + .12 * air(t, 418, 1330)) * (1 + .16 * np.sin(3 * ph))
            fan *= .49 + .35 * sweep + .031 * flutter(t, 17)
            add(at, edge * fan * (.25 + level * .76), .43 + sweep * .16)
    for at, span, level, direction in [(21, 7.4, .41, 1), (57.91, 8, .36, -1),
                                       (98, 6.84, .28, 1), (129, 7, .24, -1),
                                       (202, 8.21, .36, 1), (214, 6.28, .26, -1),
                                       (334.86, 10.41, .32, -1), (355.4, 9.1, .18, 1)]:
        street(at, span, level, direction)
    for at in (19.12, 31.84, 55.75, 69.32, 105.55, 195.77, 209.73):
        for n in range(rng.integers(2, 5)):
            t = clock(u(.084, .16))
            freq = line(t / t[-1], (0, 2840), (.3, 4079), (.55, 3660), (.89, 2642), (1, 3133))
            phase = integrate(freq * u(.94, 1.19) + 86 * flutter(t, 55))
            chirp = np.sin(phase) + .21 * np.sin(2.01 * phase) + .31 * air(t, 2520, 4660)
            add(at + .227 * n + u(0, .032), .069 * chirp * gate(t, .031, .073), -.68)
    for at, t, edge in segments(327.6, 358.1):
        env = line(at+t, (327.6, .01), (337, .76), (345, .69), (354, .31), (358, .01))
        for p in (.86, -.61):
            rain = .21 * air(t, 168, 560) + .16 * air(t, 616, 2120) + .081 * air(t, 2201, 6470)
            add(at, rain * edge * env, p)
            for dt in u(.001, t[-1], int(4 * t[-1])):
                hit(at + dt, u(.021, .21) * env[int(dt * SR)], p, CHROME,
                    u(1.24, 2.66), (640, 3900, .72, .005))


def front_door():
    dry = np.zeros(round(SR * 1.6), dtype=np.float32)
    for offset, level, modes, grit in [
            (0, 1.44, [(158, 1, .059), (246, .72, .024), (475, .6, .034)], (104, 2230, .82, .01)),
            (.009, 1.71, [(49, 1.53, .118), (80, 1.1, .097), (106, 1, .083)], (47, 352, .94, .026)),
            (.019, .92, CHROME, (512, 4860, .71, .009)),
            (.037, 1.24, DECK, (180, 1220, .66, .012)),
            (.071, .95, SWITCH, (860, 5350, .84, .005)),
            (.116, .59, WOOD, (120, 1230, .41, .008)),
            (.172, .41, CHROME, (730, 3910, .4, .003))]:
        a = round(SR * offset)
        x = resonance(modes, level, grit=grit)
        dry[a:a+len(x)] += x
    t = clock(.83)
    frame = .24 * air(t, 130, 690) + .087 * air(t, 1450, 3900)
    dry[:len(t)] += frame * burst(t, .057, .21)
    stereo = []
    for ch in range(2):
        ir = impulse_response(False, ch)
        stereo.append(dry + signal.oaconvolve(dry, ir)[:len(dry)])
    slam = np.array(stereo)
    start = 222 * SR
    out[:, start:start+len(dry)] += slam * np.array([[.81], [1.12]])
    print_through = band(slam.mean(axis=0), 139, 5270, 3)
    replay = 2.81 * np.tanh(print_through / 3.14)
    add(384, replay, .04, out)
    cue(222, "front door / live", "firm")
    cue(384, "same front door / tape", "medium")


def gestures():
    for a, d, g, p, fabric in [
            (11.34, 1.14, .48, .51, "cotton"), (16.71, .61, .44, .18, "silk"),
            (25.19, 1.36, .41, .27, "cotton"), (32.11, .87, .45, -.14, "silk"),
            (37.11, .63, .46, -.29, "cotton"), (42.61, 1.11, .41, -.19, "paper"),
            (54.12, .51, .41, .44, "silk"), (54.63, .35, .5, .37, "silk"),
            (60.39, .61, .48, .31, "cotton"), (63.02, 1.18, .49, -.31, "paper"),
            (68.86, 1.01, .38, -.23, "cotton"), (73.19, .65, .34, .27, "silk"),
            (105.02, .84, .34, .34, "cotton"), (105.89, .63, .5, -.32, "cotton"),
            (145.02, .7, .43, .44, "silk"), (154.43, .5, .33, -.22, "paper"),
            (164.56, .51, .33, -.41, "paper"), (171.35, .61, .37, -.31, "paper"),
            (193.42, 1.13, .62, .26, "cotton"), (197.38, .79, .71, .24, "paper"),
            (198.28, 1.13, .53, .18, "paper"), (205.63, .78, .4, .28, "cotton"),
            (211.57, .81, .62, .21, "silk"), (217.28, .56, .61, .28, "cotton"),
            (221.56, .53, .75, .36, "foot"), (346.28, .82, .24, -.31, "paper"),
            (361.3, .92, .42, .2, "paper"), (363.41, .69, .31, .16, "cotton"),
            (365.14, .31, .29, .21, "paper"), (450.46, .88, .23, .25, "cotton"),
            (454.26, .62, .28, .28, "silk"), (458.31, .73, .27, .21, "cotton")]:
        rustle(a, d, g, p, fabric)
    for a, p, g in [(14.99, .34, .74), (28.51, .39, .65), (29.03, .29, .62),
                    (34.12, -.17, .72), (34.53, -.22, .75), (58.83, .37, .62),
                    (59.32, .32, .77), (72.16, .35, .51), (194.4, .28, .92),
                    (200.3, .38, .69), (206.23, .43, .77), (213.68, .31, .81)]:
        foot(a, g, p)
    for i, at in enumerate((216.98, 217.31, 217.62, 217.9, 218.14, 218.37, 218.61,
                            218.86, 219.13, 219.38, 219.68, 219.99, 220.63, 220.94, 221.29)):
        foot(at, u(.89, 1.2) * (1 - .033 * i), .07 + .047 * i)
    for a, p, g in [(23.91, .39, .42), (42.12, -.26, .61), (63.69, -.19, .42),
                    (69.16, -.31, .87), (105.36, -.27, .63), (145.04, .38, .53),
                    (194.36, .32, .98), (212.08, .39, .8), (335.71, -.22, .3),
                    (361.13, -.1, .43), (456.12, .13, .45)]:
        flex(a, u(.24, .62), g, p, u(78, 157))
        hit(a + .049, .68 * g, p, WOOD, 1.06, (102, 740, .55, .013))
    hit(37.61, .93, -.29, SWITCH)
    flex(38.02, .62, .36, -.26, 242)
    hit(38.65, .44, -.28, CHROME, 1.51)
    cue(37.61, "lamp switch")
    hit(55.01, .83, .41, [(334, .91, .024), (724, .45, .014)], grit=(240, 3270, .61, .009))
    cue(55.01, "elastic snap")
    for t, level, pan in [(60.03, .45, .25), (70.89, .34, -.17), (191.84, .58, .32),
                          (212.35, .89, .37), (214.7, .57, .29), (455.78, .34, .19)]:
        hit(t, level, pan, WOOD, .83)
    stand = [(147, .69, .125), (346, .64, .218), (814, .71, .244), (1481, .37, .134),
             (2272, .31, .29), (3461, .24, .16), (5124, .13, .086)]
    hit(198, 1.37, .28, stand, 1, (660, 9190, .87, .007))
    hit(198.016, .85, .29, WOOD, .47)
    for d, g in [(.056, .44), (.157, .47), (.219, .34), (.271, .19), (.293, .12)]:
        hit(198+d, g, .3, stand, 1.022)
    cue(198, "bow strikes music stand", "firm")
    for at, g, p in [(220.32, .97, .65), (220.47, .83, .69), (363.72, .72, .21),
                     (364.61, .67, .28), (452.36, .43, .31), (452.98, .38, .29)]:
        hit(at, g, p, CHROME, 1.46)
        hit(at + .016, g, p, ABS, 1.24)
    for at in (452.36, 452.98):
        cue(at, "violin case catch")
    flex(220.67, .43, .33, .67, 217)
    t = clock(1.61)
    x = air(t, 59, 292) + .43 * air(t, 313, 1140)
    add(359.8, .39 * x * gate(t, .43, .56), .11)
    hit(361.32, .84, .14, WOOD)
    cue(361.32, "drawer reaches stop", "medium")
    for dt in (.0, .06, .094, .153, .225, .464):
        hit(362.43 + dt, u(.29, .61), .17, ABS, u(.87, 1.34))
    cue(362.43, "cassette case")
    front_door()


def bubbles(seconds, count, median, scatter, decay, rise):
    x = np.zeros(round(seconds * SR))
    freqs = np.clip(rng.lognormal(np.log(median), scatter, count), 125, 11800)
    times = rng.exponential(decay, count) + rng.exponential(rise, count)
    for freq, onset in zip(freqs, times):
        i = round(onset * SR)
        if i >= len(x) - 8:
            continue
        damping = u(.57, 1.38) * (.0016 + 6.7 / freq)
        size = min(round(5 * damping * SR), len(x) - i)
        t = np.arange(size) / SR
        sweep = u(.025, .29) * damping
        phase = TAU * freq * (t - sweep * (1 - np.exp(-t / damping)))
        shape = burst(t, u(.00009, .00052), damping)
        x[i:i+size] += u(.14, 1) ** 2 * shape * (np.sin(phase) + .14 * np.sin(1.68 * phase))
    t = clock(seconds)
    x *= gate(t, .001, .062)
    return x


def splash(seconds, big, drops):
    t = clock(seconds)
    d = seconds / 1.72
    first = .7 * air(t, 82, 327) + .45 * air(t, 367, 1520) + .17 * air(t, 1740, 8200)
    first *= 1.34 * burst(t, .003, .081 * d)
    body = .86 * air(t, 84, 377) + .48 * air(t, 297, 881) + .24 * air(t, 950, 2540)
    body *= burst(t, .043 * d, .329 * d) * np.clip(.9 + .17 * flutter(t, 14), .3, 1.3)
    if big:
        first += np.sin(TAU * (58 * t - .86 * np.exp(-74*t))) * burst(t, .014, .125) * 1.6
        body += .52 * air(t, 42, 159) * burst(t, .015, .46)
    foam = .43 * air(t, 1030, 3600) + .27 * air(t, 3550, 9410)
    foam += .13 * air(t, 9710, 15210)
    foam *= burst(t, .134 * d, .37 * d) * np.clip(.91 + .26 * flutter(t, 25), .11, 1.39)
    crown = bubbles(seconds, drops, 1720 if big else 2950, .84, .247 * d, .074 * d)
    boil = bubbles(seconds, max(5, drops // 3), 684 if big else 1250, .65, .173 * d, .049 * d)
    shower = bubbles(seconds, drops, 4160, .53, .219 * d, .135 * d)
    return (first + body + foam + .69 * crown + .51 * boil + .57 * shower) * gate(t, .001, .19*d)


def distant_lido():
    for at, pan, gain in [(4.45, .4, .35), (8.12, -.47, .48), (12.44, .58, .61),
                          (15.26, -.61, .52), (18.61, .64, .53), (20.07, .19, .31),
                          (24.08, -.57, .48), (27.64, -.22, .64), (30.81, .51, .73),
                          (32.5, .27, .38), (35.35, -.62, .42), (43.8, -.33, .33),
                          (53.36, .29, .54), (56.76, -.18, .42), (61.9, .46, .31),
                          (65.4, .56, .48), (71.35, -.64, .31), (88.2, .47, .24),
                          (104.96, -.68, .31), (118.37, .48, .22), (139.3, -.27, .21),
                          (148.97, .61, .26), (160.29, .32, .23), (192.18, -.31, .36),
                          (196.2, .26, .41), (204.8, -.62, .47), (208.59, .5, .37),
                          (213.63, .53, .46), (218.6, -.34, .41)]:
        x = splash(u(1.7, 2.53), True, 133)
        distant = band(x, 107, u(1430, 3300), 3)
        add(at, gain * distant, pan)
        add(at + .058, gain * .31 * distant, -.63 * pan)
    for at, gain, pan in [(1.98, .41, .67), (5.57, .32, -.41), (9.6, .37, .54),
                          (13.39, .54, -.45), (17.05, .35, -.26), (31.15, .23, .62),
                          (54.28, .19, -.47), (65.87, .15, .45), (210.82, .25, -.57)]:
        x = bubbles(1.84, 146, 1840, .83, .36, .21)
        add(at, gain * x, pan)
    for at in (11.2, 26.31, 63.96, 203.69):
        board(at, .24, -.41, True)


def board(at, gain, pan, distant=False):
    bus = flat if distant else pool
    modes = [(46, .97, .16), (79, .81, .19), (143, .63, .21), (310, .39, .109), (493, .34, .09)]
    hit(at, 1.21 * gain, pan, modes, 1.02, (110, 1390, .88, .024), bus)
    hit(at + .031, gain, pan, DECK, 1.46, (116, 2230, .61, .018), bus)
    for dt, g in [(.167, .92), (.321, .56), (.49, .29), (.64, .14)]:
        hit(at + dt, gain * g, pan, modes, 1.054, (200, 1700, .57, .012), bus)
    t = clock(1.52)
    spring = np.sin(integrate(202 + 16 * np.sin(37 * t) + flutter(t, 51) * 4))
    spring += .26 * air(t, 290, 975)
    add(at, gain * .44 * spring * burst(t, .059, .32), pan, bus)
    if not distant:
        cue(at, "springboard takeoff", "firm")


def plunge(at, gain):
    cue(at, "water entry / below surface" if at == 306 else "water entry", "firm")
    add(at, gain * splash(3.24, True, 872), -.04, pool)
    for pan in (-.83, .84):
        x = splash(2.52, False, 431)
        add(at + u(.039, .092), gain * .57 * x, pan, pool)
        t = clock(3.25)
        env = burst(t, .19, .63)
        h = .41 * air(t, 1920, 5930) + .27 * air(t, 6520, 12530)
        add(at, gain * h * env, pan, pool)
        add(at + .05, gain * .49 * bubbles(3.46, 425, 385, .67, .57, .19), pan, out)


def wake(at, duration, gain, side, deep=False):
    t = clock(duration)
    q = (t / duration - .45) * 2
    x = .66 * air(t, 39, 151) + .56 * air(t, 158, 385)
    x += .33 * air(t, 397, 900) + .23 * air(t, 930, 1970)
    if not deep:
        x += .16 * air(t, 2200, 6270)
    env = np.exp(-q**2 * 5.6) * np.clip(1 + .12 * flutter(t, 26), .47, 1.6)
    add(at, gain * x * env * gate(t, .14, .14), side * np.tanh(q * 3), out if deep else pool)


def submerge(at, seconds, gain):
    t = clock(seconds)
    env = line(t / seconds, (0, 0), (.04, .92), (.18, .85), (.37, .53),
               (.72, .45), (.88, .67 if at < 300 else .24), (1, .31))
    if at > 300:
        env *= line(t / seconds, (0, 1), (.65, .83), (.92, .78), (1, .92))
    env *= gain * gate(t, .14, .7 if at < 300 else .009)
    for pan in (-.87, .74):
        x = .72 * air(t, 38, 129) + .36 * air(t, 156, 296) + .14 * air(t, 279, 670)
        x *= np.clip(.84 + .19 * flutter(t, 1.6), .19, 1.26)
        add(at, env * x, pan, out)
        for offset in u(.01, seconds - 2.85, 11):
            d = u(1.76, 2.74)
            start = round(offset * SR)
            bubbles1 = bubbles(d, rng.integers(86, 169), u(337, 671), .58, .37, .23)
            bubbles2 = bubbles(d, rng.integers(72, 163), u(910, 2370), .65, .46, .12)
            stream = .47 * bubbles1 + .43 * bubbles2
            add(at + offset, env[start:start+len(stream)] * stream, pan * u(.49, 1.04), out)
    if at == 257:
        cue(at, "below surface", "soft")


def swimming():
    for at, t, edge in segments(224, 326.12):
        for p in (-.94, .93):
            x = .43 * air(t, 102, 763) + .38 * air(t, 716, 2100)
            x += .22 * air(t, 2200, 6140) + .081 * air(t, 5330, 12800)
            x *= .84 + .16 * flutter(t, 1.81) + .093 * flutter(t, 10)
            add(at, edge * .52 * x, p, pool)
    for at in np.sort(u(224, 323, 120)):
        pan = u(-.91, .91)
        g = u(.16, .43)
        x = splash(u(.61, 1.93), False, 52)
        add(at, g * x, pan, pool)
    for at in (225.61, 229.47, 235.45, 243.79, 252.23, 266.52, 274.32, 279.94, 283.57,
               290.73, 294.86, 301.07):
        x = splash(u(1.5, 2.68), True, 326)
        add(at, u(.59, .86) * x, u(-.83, .83), pool)
    for i, at in enumerate((225.32, 225.66, 226, 226.29, 226.56, 226.82, 227.08,
                            227.35, 227.64, 228, 228.28, 228.56, 228.81)):
        foot(at, u(.71, 1.13), -.43 + i * .063, True)
    for at in (231.55, 232.11, 232.71, 233.32, 233.9, 234.47, 235.04, 237.8,
               238.42, 239.07, 250.65, 251.21, 251.79, 252.34, 253.01, 253.64,
               254.22, 254.8, 255.29, 255.81, 256.51, 275.21, 275.83, 276.47,
               277.07, 277.63, 278.17, 279.34, 280.52, 281.19, 281.78):
        pan = u(-.57, .54)
        add(at, u(.54, .91) * splash(u(.84, 1.63), False, 151), pan, pool)
        add(at + .063, u(.29, .69) * bubbles(1.7, 229, 2050, .71, .32, .16), -pan, pool)
    for at in (245.82, 246.41, 247.03, 247.58, 298.84, 299.53, 300.16, 300.81, 301.38):
        foot(at, .9, .17, True)
    for at in (288.72, 289.54, 290.3, 290.94, 291.62, 292.3):
        hit(at, .67, .31, [(144, 1.34, .127), (422, .77, .16), (1590, .39, .039)],
            1.01, (144, 2350, .61, .011), pool)
        foot(at + .027, .53, .34, True)
    board(248, 1.04, -.09)
    wake(248, 1.64, .72, -.78)
    plunge(249.41, 1.23)
    plunge(256.95, 1.09)
    submerge(257, 18.16, .86)
    for at, secs, g, pan in [(259, 2.7, .57, -.81), (262.7, 2.43, .67, .84),
                             (266.08, 2.38, .52, -.64), (270.14, 3.44, .61, .74),
                             (273.31, 2.06, .78, -.42), (309.9, 3.3, .51, .64),
                             (314.84, 3.77, .35, -.59), (319.47, 4.04, .21, .74)]:
        wake(at, secs, g, pan, True)
    cue(275, "surface breaks", "medium")
    add(274.92, splash(1.77, True, 516), .04, pool)
    board(302, 1.27, .01)
    wake(302.02, 4.71, 1.04, .67)
    plunge(306, 1.46)
    submerge(306, 20, 1.1)
    cue(326, "cut to autumn", "stop")
    space(pool, True)
    t = clock(103) + 224
    gain = line(t, (224, 0), (224.73, .89), (231, 1.09), (238, 1), (240.47, .79),
                (241.01, .29), (242.3, .31), (243.53, .91), (248, 1.12), (248.4, .57),
                (249.33, .49), (249.41, 1.16), (257.36, 1.09), (259, .59), (273.69, .49),
                (275, 1.1), (283.4, 1.03), (284.51, .24), (286, .34), (287.7, .95),
                (292, .84), (299, 1.09), (302, 1.18), (302.61, .41), (305.6, .31),
                (306, 1.14), (306.55, 1.07), (309.03, .42), (318.05, .31),
                (325.986, .24), (326, 0))
    surface = line(t, (224, 1), (257.02, 1), (257.35, .043), (258.11, 0), (273.99, .018),
                   (274.84, .24), (275.08, 1), (306.04, 1), (306.37, .035), (307.61, 0))
    for ch, x in enumerate(pool):
        filtered = band(x, 36, 584, 4)
        out[ch, 224*SR:327*SR] += gain * (surface * x + .81 * (1 - surface) * filtered)


def closeups():
    for at, length in ((240.42, 2.62), (284.02, 2.98)):
        t = clock(length)
        rotor = TAU * 19.06 * (at + t)
        airwash = .41 * air(t, 72, 240) + .22 * air(t, 260, 890)
        blade = .23 * np.sin(3 * rotor) + .06 * np.sin(6 * rotor)
        add(at, .58 * gate(t, .53, .61) * (airwash + blade), .41)
        rustle(at + .42, .62, .17, -.27, "cotton")
    for at in (225.32, 226.29, 226.82, 227.35, 228, 228.56, 288.75, 289.57, 290.33):
        t = clock(.24)
        wet = air(t, 724, 4130) * burst(t, .004, .024)
        wet += bubbles(.24, 36, 2480, .65, .042, .019)
        add(at + .024, .62 * wet, u(-.32, .46))
    t = clock(2.95)
    swirl = bubbles(2.95, 362, 434, .68, .49, .38)
    swirl += .58 * bubbles(2.95, 172, 1510, .82, .53, .41)
    add(323.05, .53 * swirl, .57 - .38 * t, out)
    for at, g, p in [(6.325, .15, -.23), (382.39, .19, .21), (525.973, .12, .19)]:
        t = clock(.32)
        friction = .64 * air(t, 178, 971) + .58 * air(t, 1010, 4830)
        friction *= burst(t, .017, .091) * np.clip(.81 + .31 * flutter(t, 60), .21, 1.19)
        add(at, g * friction, p)
    for at in (519.66, 520.87, 522.03, 523.23, 524.4, 525.59):
        t = clock(.21)
        rub = .65 * air(t, 530, 1460) + .32 * air(t, 1920, 4720)
        add(at, .073 * rub * gate(t, .069, .127), .2)


def master():
    space(flat, False)
    out[:] += flat
    for ch in out:
        hp = signal.butter(2, 32, fs=SR, btype="highpass", output="sos")
        ch[:] = signal.sosfilt(hp, ch)
    out[:, :SR//3] *= np.linspace(0, 1, SR//3)
    out[:, -SR//2:] *= np.linspace(1, 0, SR//2)
    return out.T.copy()


def loudness(pcm):
    cmd = ["ffmpeg", "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(SR),
           "-ac", "2", "-i", "pipe:0", "-af", "ebur128=framelog=verbose",
           "-f", "null", "-"]
    p = subprocess.run(cmd, input=pcm.tobytes(), capture_output=True, check=True)
    return float(re.findall(r"I:\s+([-\d.]+) LUFS", p.stderr.decode())[-1])


def deliver(pcm):
    assert len(pcm) == N and np.isfinite(pcm).all()
    initial = loudness(pcm)
    gain = -31 - initial
    print(f"Integrated {initial:.1f} LUFS, applying {gain:+.1f} dB")
    pcm *= 10 ** (gain / 20)
    maxlevel = np.max(np.abs(pcm), axis=1)
    if maxlevel.max() > .45:
        envelope = ndimage.maximum_filter1d(maxlevel, size=3072)
        reduction = np.minimum(1, .45 / np.maximum(.01, envelope))
        pcm *= ndimage.uniform_filter1d(reduction, size=2048)[:, None]
        pcm *= 10 ** ((-31 - loudness(pcm)) / 20)
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "f32le",
           "-ar", str(SR), "-ac", "2", "-i", "pipe:0", "-c:a", "flac", "-sample_fmt",
           "s32", "-compression_level", "8", "-metadata", "title=One More Take / Foley",
           str(HERE / "ambient.flac")]
    subprocess.run(cmd, input=pcm.tobytes(), check=True)
    with (HERE / "cues.csv").open("w", newline="") as out_csv:
        writer = csv.writer(out_csv)
        writer.writerow(["seconds", "effect", "strength"])
        for at, effect, strength in sorted(cues):
            writer.writerow([f"{at:.3f}", effect, strength])


if __name__ == "__main__":
    machines()
    apartment()
    gestures()
    distant_lido()
    swimming()
    closeups()
    deliver(master())
