from orchestra import *


def reply():
    scene('listening_for_her')
    t=[460,462.28,464.39,466.43,468.57,470.55,472.34,474.28,476.15,478.02,480]
    sheet=[
        ('Bm',52,'0D5 2C#5 3B4 4F#4 5A4','0F#4^ 3E4~:.76 4D4:.91'),
        ('BmA',56,'0F#5 1E5 2A4 5C#5','0A3^ 4F#4 5A4'),
        ('G',59,'0D5 3B4 4A4 5F#4','0B4^ 3A4~ 4G4 5F#4'),
        ('DF',62,'0A4 1F#4 2D4 4F#4 5A4','0A4~ 2D5^:1.06 4C#5 5A4'),
        ('Em',65,'0B4 1G4 2E4 3B4 4D5 5E5','0G4 1B4 2F#5^:1.09 4E5 5D5'),
        ('A7',64,'0C#5 2A4 4E4 5G4','0C#5^ 3E5 4A5 5G5'),
        ('D7',70,'0F#4 1A4 2D5 4C5 5A4','0F#5 1E5 2A4 4C5 5D5'),
        ('G',73,'0B4 2G4 3A4 4D5 5F#5','0G5~ 2F#5 3B4 4A4 5B4'),
        ('Gm6',66,'0E5 2D5 3Bb4 4G4','0Bb4^ 2A4 3G4 4D5'),
        ('As',58,'0A4 2G4 3E4 4D4 5C#4','0D5^ 2C#5 4-')
    ]
    for i,(ch,v,top,solo) in enumerate(sheet):
        d=t[i+1]-t[i]
        keys(t[i],d,ch,40+i*.42,'0:0 1:1 2:2 3:1 4:2 5:3' if i<9 else '0:0 1:1 2:2 3:3')
        phrase(t[i],d,top,55-i*.31,'p')
        phrase(t[i],d,solo,v)
    lines(t[3:],[
        ('c','A3:24 G3:32 E3:35 F#3:40 G3:45 E3:42 A2:31'),
        ('a','- B3:26 C#4:31 D4:35 B3:38 Bb3:36 A3:28'),
        ('v','- - - - D5:32 E5:29 -')
    ])
    put(475.06,'harp','D6',3.43,35)
    put(476.18,'harp','Bb4',2.24,38)
    put(478.19,'harp','E4',1.68,33)


def together():
    scene('as_long_as_you_want')
    t=[480,482.07,484.16,486.09,488.21,490.19,492.18,494.29,496.32,498.17,500.02,501.82,504]
    adult=[
        '0F#5. 1E5. 2A4~ 4.93C#5',
        '0D5^ 2F#5 3B5:1.09 4A5 5F#5',
        '0G5 1B5 2F#6^:1.08 4E6 5D6',
        '0C#6 2A5 3G5 4E5. 5E5.',
        '0A5^ 2F#5 3D5 4D6 5C#6',
        '0A5 1F#5 2C#5 3A4 4B4 5C#5',
        '0D5^ 2E5 3G5 4Bb5:1.08 5A5',
        '0F#5 2D5 3A4 4F#4 5A4',
        '0B4 1D5 2G5 3B5 4E6:1.11 5D6',
        '0A5 1D6 2F#6^:1.08 4E6 5D6',
        '0B5. 1B5. 2E6 3D6 4A5 5B5',
        '0C#6! 1E6 2G6!:1.06 3.93D6 5C#6'
    ]
    wind=[
        '0A4 2D5 4E5 5F#5','0B5 2A5 3F#5 4E5 5D5',
        '0B4 2D5 3G5 4A5 5B5','0A5 2C#6 4B5 5A5',
        '0F#5 2E5 3D5 4C#5 5B4','0A4 1C#5 2F#5 4E5 5C#5',
        '0D5 2G5 3A5 4Bb5 5G5','0A5 1F#5 2E5 3D5 4A4 5F#4',
        '0G4 2B4 3D5 4F#5 5G5','0A5 2F#5 3D5 4E5 5F#5',
        '0G5 1A5 2B5 3D6 4B5 5A5','0G5 1D5 2E5 3G5 4A5 5C#6'
    ]
    for i,(symbol,vel,part) in enumerate(HEAD):
        d=t[i+1]-t[i]
        ch={'Dh':'D','Bmh':'Bm'}.get(symbol,symbol)
        v=[72,74,79,75,81,72,80,74,84,87,92,97][i]
        pattern='0:0 1:1 2:2 3:3 4:1 5:2' if i<11 else MOTHER[11]
        keys(t[i],d,ch,vel*.68,pattern)
        phrase(t[i],d,part,vel*.92,'p')
        phrase(t[i],d,adult[i],v,'vi')
        phrase(t[i],d,wind[i],v*.73,'fl')
        if i in (0,1,4,6,8,9,10,11):
            phrase(t[i],d,part,v*.75,'v')
        if i>=4:
            phrase(t[i],d,wind[i],v*.64,'cl',-12)
        if i not in (3,7):
            bow_pulse(t[i],d,ch,v*.78,1 if i<9 else 2)
        if i in (0,2,4,6,8,10):
            put(t[i],'bell',voicings[ch][4]+24,d*.89,v*.62)
        if i in (0,2,4,8,9,10,11):
            gliss(t[i],.85*d,ch,v*.60,i in (2,9))
        elif i not in (3,7):
            keys(t[i],d,ch,v*.65,'0:1 1:2 2:4 3:5 4:6 5:7','harp')
    lines(t,[
        ('db','D2:39 G2:45 E2:46 A1:47 B1:53 F#2:49 G2:52 F#2:51 E2:59 F#2:63 G2:68 A1:72'),
        ('c','F#3:47 G3:48 B3:57 A3:51 B3:57 A3:53 G3:56 F#3:56 E3:61 F#3:66 G3:72 A3:78'),
        ('a','D4:43 B3:46 G3:48 C#4:50 D4:53 F#4:52 Bb3:55 A3:53 B3:59 D4:62 B3:67 C#4:72'),
        ('v','A4:46 F#4:48 B4:49 E5:53 F#5:57 C#5:51 G4:54 F#4:50 G4:58 A4:63 D5:66 E5:72'),
        ('hn','D4:38 G4:41 E4:47 A4:47 F#4:54 E4:48 D4:54 ~ E4:60 F#4:66 G4:70 A4:77'),
        ('vt','- - - - A4:29 ~ D5:35 ~ B4:42 D5:44 B5:52 G5:56')
    ])
    swell(480,47)
    swell(488.21,53)
    swell(503.79,74)

