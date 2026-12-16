from duet import *


def gliss(t,d,ch,v,down=False):
    values=voicings[ch]
    base=[n for n in values if all((m-n)%12!=1 for m in values)]
    seq=sorted(set(base+[n+12 for n in base]+[n+24 for n in base]))
    seq=[n for n in seq if 49<=n<=97]
    if down:
        seq=seq[::-1]
    for j,n in enumerate(seq):
        u=j/len(seq)
        put(t+d*(.73*u+.27*u*u),'harp',n,d*(1-u)+.42,v*(.74+.27*u),lock=True)


def bow_pulse(t,d,ch,v,kind):
    bass=voicings[ch][0]
    tone=voicings[ch]
    if bass<36:
        bass+=12
    steps = [[(0,bass),(3,tone[1])],[(0,bass),(2,tone[1]),(3,tone[2]),(5,tone[1])],
             [(0,bass),(1,tone[1]),(3,bass),(4,tone[2]),(5,tone[1])]][kind]
    for u,n in steps:
        put(t+d*u/6,'cp' if kind==0 else 'cs',n,.28 if kind else .57,v*(1 if u==0 else .74))


def swell(t,vel):
    put(t-1.52,'cym',60,3.65,vel)


def montage():
    scene('again')
    for j in range(3):
        put(150+.48*j,'tap',60+j,.23,51-j*2,'tap',True)
    t=[151.44,153.42,155.33,157.22,159.17,160.95,162.69,164.36,166.02,167.63,
       169.20,170.71,172.18,173.61,175.07]
    seq=[0,1,2,3,0,1,2,3,0,1,4,5,6,7]
    for i,idx in enumerate(seq):
        ch,v,line=HEAD[idx]
        d=t[i+1]-t[i]
        keys(t[i],d,ch,54+i*.85,MOTHER[idx])
        if i not in (3,7,13):
            phrase(t[i],d,line if i<6 else SECOND[idx],v*.95)
        elif i==3:
            phrase(t[i],d,'0C#5. 1E5.',58)
        elif i==7:
            phrase(t[i],d,'0C#5. 1E5. 2G5.',64)
        if i>=3:
            bow_pulse(t[i],d,ch,49+i*1.36,min(2,(i-3)//4))
            put(t[i]+d*.666,'vp',voicings[ch][4],.48,48)
        if i in (4,6,8,9,10,11,12):
            keys(t[i],d,ch,49,'0:1 1.5:3 2:5 3:7 4:6 5:5','mar')
        if i>7:
            keys(t[i],d,ch,48,'0:1 1:2 2:3 3:4 4:5 5:6','harp')
    for i,inst,shift,v in [(3,'cl',-12,50),(5,'fl',0,54),(7,'cl',-12,58),(9,'fl',0,57)]:
        phrase(t[i]-.51,t[i+1]-t[i]+.32,HEAD[0][2],v,inst,shift)
        phrase(t[i+1]-.19,t[i+2]-t[i+1],HEAD[1][2],v*.91,inst,shift)
    for j in (158.61,165.48):
        for k in range(3):
            put(j+k*.253,'tap',60+k,.22,43,'tap',True)
    lines(t[4:],[
        ('c','D3:36 G3:40 E3:39 A3:44 F#3:45 G3:44 B3:47 A3:45 G3:48 F#3:43'),
        ('a','- - G4:37 E4:34 F#4:42 D4:38 F#4:42 C#4:46 Bb3:43 A3:39'),
        ('v','- - - - D5:43 B4:48 A5:52 E5:46 D5:53 A4:41')
    ])
    scene('a_room_full_of_us')
    t=grid(175.07,190,[1.52,1.45,1.39,1.33,1.3,1.29,1.28,1.26,1.19,1.14,1.12,1.18])
    gliss(174.35,.7,'A7',46)
    for i,(ch,v,line) in enumerate(HEAD):
        d=t[i+1]-t[i]
        ch={'Dh':'D','Bmh':'Bm'}.get(ch,ch)
        keys(t[i],d,ch,63+i*1.29,'0:0 1:1 2:2 3:3 4:4 5:6' if i<11 else MOTHER[11])
        bow_pulse(t[i],d,ch,61+i,2)
        phrase(t[i],d,line,v+i*1.29)
        if i%2==0:
            gliss(t[i],d*.91,ch,44+i*.76,i in (2,6))
        if i in [0,2,4,8,9,10]:
            put(t[i],'bell',voicings[ch][4]+24,.91,50)
        if i>=8:
            phrase(t[i],d,line,54+i*1.4,'fl')
    lines(t,[
        ('db','D2:46 G2:48 E2:48 A1:50 B1:56 F#2:53 G2:57 F#2:50 E2:57 F#2:59 G2:62 A2:69'),
        ('c','D3:53 B2:49 G3:54 A3:52 B3:58 A3:55 G3:55 F#3:50 E3:55 F#3:61 G3:62 A3:67'),
        ('a','A3:48 G3:45 B3:50 C#4:51 D4:56 C#4:54 Bb3:53 A3:50 B3:53 D4:60 G4:63 E4:64'),
        ('v','F#5:57 D5:53 G5:59 E5:52 F#5:63 E5:57 D5:60 A4:56 B4:64 A5:67 B5:70 C#6:74'),
        ('hn','- - - C#4:45 D4:51 C#4:47 D4:55 ~ E4:53 F#4:59 G4:62 A4:67')
    ])
    for i,line in enumerate([
        '0D4 1F#4 2A4 3B4 4D5 5A4','0B4 2G4 3D4 4B3 5D4',
        '0G4 1B4 2D5 3E5 4D5 5B4','0A4 1E4 2G4 3A4 4C#5 5E5',
        '0D5 3B4 4F#4 5D4','0C#4 1F#4 2A4 3C#5 4E5 5F#5',
        '0G5 2D5 3Bb4 4A4 5G4','0F#4 1A4 2D5 3F#5 4E5 5D5'
    ]):
        phrase(t[i],t[i+1]-t[i],line,56,'cl')
    swell(189.54,55)
    miss(190)


def swimming():
    scene('headlong')
    t=[224,227.43,230.57,233.63,236.57,239.52,242.23,245.01,248]
    for i,(ch,v,mel) in enumerate([
        ('G',47,'0B4 3A4 4D5'),
        ('A',50,'0C#5 2E5 4B4 5A4'),
        ('D9',55,'0F#5 1E5 2A4 5C#5'),
        ('DC',54,'0D5 3A4 4B4 5C#5'),
        ('Bm',58,'0F#5 2E5 3D5 4C#5 5B4'),
        ('BmA',56,'0A4 1D5 2F#5 4A5'),
        ('G',61,'0B5 2A5 3F#5 4E5 5D5'),
        ('As',64,'0G5 2F#5 3E5 4D5 5A5')
    ]):
        d=t[i+1]-t[i]
        keys(t[i],d,ch,v*.95,'0:0 1:1 2:2 3:3 4:4 5:6','harp')
        phrase(t[i],d,mel,v,'cl' if i<2 else 'fl')
        if i>=2:
            bow_pulse(t[i],d,ch,v,0 if i<5 else 1)
            keys(t[i],d,ch,v*.86,'0:0 1.5:24 3:1 4.49:35')
            phrase(t[i],d,mel,v*.87,'v')
        if i>=4:
            keys(t[i],d,ch,v*.74,'0:2 .99:3 2:4 3:6 4:3 5:4','mar')
        if i in (0,2,6):
            put(t[i],'bell',voicings[ch][4]+24,2.68,40)
    lines(t,[
        ('c','G3:30 A3:35 F#3:36 E3:40 D3:46 F#3:46 G3:53 A3:57'),
        ('a','B3:24 C#4:28 A3:33 A3:39 B3:42 D4:44 B3:52 E4:55'),
        ('hn','- - - - F#4:34 D4:42 G4:48 A4:54'),
        ('db','- - D2:34 C#2:34 B1:39 A1:39 G1:48 A1:52')
    ])
    gliss(247.01,.97,'AB',57)
    swell(248,57)
    scene('jump')
    t=[248,250.85,253.78,257]
    for i,(ch,mel) in enumerate([
        ('D','0F#5 1E5 2A4 4C#5 5D5'),
        ('D7C','0A5 2F#5 3E5 4D5 5A4'),
        ('G','0B4 1D5 2G5 3A5 4F#5 5D5')
    ]):
        d=t[i+1]-t[i]
        keys(t[i],d,ch,67,'0:01 1:2 2:3 3:4 4:5 5:6')
        phrase(t[i],d,mel,74,'v')
        phrase(t[i],d,mel,53,'cl',-12)
        bow_pulse(t[i],d,ch,63,1)
        gliss(t[i]+.04,d*.9,ch,51,i==1)
    put(248,'bell','D6',3.74,58,lock=True)
    put(248,'shimmer',60,4.35,46,lock=True)
    lines(t,[
        ('db','D2:62 C2:53 G1:49'),('c','D3:58 F#3:51 G3:54'),
        ('hn','F#4:56 A4:53 B4:50'),('a','A3:58 C4:52 B3:46'),
        ('fl','A5:61 ~ G5:53')
    ])


def submerged():
    scene('green_below')
    t=[257,260,263.21,266.4,269.32,272.13,275]
    for i,(ch,line,v) in enumerate([
        ('Gm6','0Bb4 1A4 2D4 5E4',55),('Dm','0F4 3A4 4D5 5C5',53),
        ('Bb','0A4 1F4 2D4 5C4',56),('F','0A3 3C4 4E4 5F4',53),
        ('Em','0G4 1F#4 2B3 4E4 5F#4',55),('A7','0G4 2E4 3C#4 4D4 5E4',57)
    ]):
        d=t[i+1]-t[i]
        phrase(t[i],d,line,v,'cl')
        keys(t[i],d,ch,51,'0:0 1.09:1 2:2 3.46:3 4:4 5.19:5','harp')
        keys(t[i],d,ch,46,'0:3 2:1 3:4 5:3','mar')
        if i in (0,1,4):
            put(t[i]+.31,'bell',voicings[ch][4]+24,3.56,42)
        if i>=3:
            phrase(t[i],d,line,v*.88,'fl',12)
    lines(t,[
        ('c','G3:39 F3:42 D3:40 C3:43 B2:48 E3:50'),
        ('a','D4:40 C4:35 F3:39 C4:41 D4:44 C#4:47'),
        ('v','G4:41 A4:39 F4:41 ~ B4:47 G4:49'),
        ('db','- D2:31 Bb1:38 F2:35 E2:38 A1:44')
    ])
    gliss(273.83,1.19,'A7',55)


def sunlight():
    scene('the_top_board')
    t=grid(275,302,[2.74,2.69,2.61,2.53,2.46,2.38,2.28,2.23,2.13,2.07,1.97,2.23])
    sheet=[
        ('D','0F#5 1E5 2A4 4.92C#5','0A4 2D5 4E5 5F#5'),
        ('G','0D5 3B4 4A4 5F#4','0B5 2A5 3F#5 4E5 5D5'),
        ('Em','0G4 1B4 2F#5 4E5 5D5','0B4 2D5 3G5 4A5 5B5'),
        ('A7','0C#5 2E5 3A5 5G5','0A5 2C#6 4B5 5A5'),
        ('F','0F5 2E5 3C5 4A4 5C5','0A5 3G5 4F5'),
        ('Bb','0D5 1F5 2A5 4G5 5F5','0F5 1D5 2Bb4 4D5 5F5'),
        ('C','0E5 1G5 2C6 4B5 5G5','0C5 1D5 2E5 3G5 4C6 5E6'),
        ('G','0B5 2A5 3G5 4D5 5E5','0D6 2B5 3G5 4F#5 5A5'),
        ('Em','0B5 2G5 3F#5 4E5 5D5','0G5 1B5 2D6 4E6'),
        ('DF','0A5 2F#5 3D5 4E5 5F#5','0F#6 2E6 3D6 4A5 5F#5'),
        ('G','0G5 1A5 2B5 3D6 4B5 5A5','0B5 2D6 3G6 4F#6 5D6'),
        ('As','0G5 1D5 2E5 3G5 4A5 5C#6','0E6 2D6 3B5 4A5 5E6')
    ]
    for i,(ch,line,answer) in enumerate(sheet):
        d=t[i+1]-t[i]
        v=[58,57,60,65,64,66,70,68,72,74,77,81][i]
        phrase(t[i],d,line,v,'v')
        phrase(t[i],d,answer,v*.82,'fl')
        phrase(t[i],d,line,v*.74,'cl',-12)
        keys(t[i],d,ch,v*.88,'0:0 1:1 2:2 3:34 4:2 5:1' if i%2==0 else '0:01 1:2 2:3 3:5 4:4 5:2')
        keys(t[i],d,ch,v*.72,'0:1 .5:2 1:3 1.5:4 2:5 2.5:7 3:6 3.5:4 4:5 4.5:3 5:2 5.5:1','harp')
        bow_pulse(t[i],d,ch,v*.89,1 if i<6 else 2)
        if i in (0,4,6,8,10,11):
            put(t[i],'bell',voicings[ch][4]+24,d,48+i)
    lines(t,[
        ('db','D2:46 G2:43 E2:47 A1:46 F2:50 Bb1:51 C2:54 G1:53 E2:57 F#2:62 G2:63 A1:67'),
        ('c','F#3:44 G3:45 B3:48 A3:47 C4:52 D4:55 E4:57 D4:55 B3:60 A3:58 B3:62 E4:65'),
        ('a','D4:42 B3:44 G3:46 C#4:49 A3:52 F3:55 C4:54 B3:54 G4:57 F#4:58 D4:63 E4:65'),
        ('hn','- - E4:39 A4:46 F4:51 D4:50 G4:55 D4:56 E4:57 F#4:63 G4:64 A4:72'),
        ('vt','- - - - - - - - B4:36 A4:38 B4:46 D5:52')
    ])
    swell(t[4],44)
    swell(302,73)
    gliss(300.77,1.22,'AB',64)
    scene('the_sun')
    for inst,n,v in [('db','D2',76),('c','D3',78),('a','F#4',72),('v','A5',84),('hn','D4',78),('fl','F#6',67),('vt','D5',59)]:
        put(302,inst,n,4,v,'swell',True)
    keys(302,4,'D',84,'0:01 .65:2 1.36:3 2:4 3:5 4:6 5:7',locked=True)
    put(302,'bell','D6',4.73,70,lock=True)
    put(302,'shimmer',60,5.71,67,lock=True)
    gliss(302.09,1.97,'D',61)
    phrase(302,4,'0F#5 1E5 2A4 5C#5',66,'cl')
    scene('a_body_in_air')
    t=[306,310.15,314.45,318.41,322.34,326]
    for i,(ch,line) in enumerate([
        ('G','0D5 3B4 4A4 5F#4'),('Gm6','0G4 2D4 4E4'),
        ('Dm','0F4 1E4 2A3 5C4'),('Bb','0D4 3A3 5F3'),('A7','0E4 4C#4')
    ]):
        d=t[i+1]-t[i]
        phrase(t[i],d,line,59-i*3,'cl')
        keys(t[i],d,ch,52-i,'0:0 1:1 2:2 3:3 4:4 5:6','harp')
        if i<3:
            gliss(t[i],d*.97,ch,43-i*2,True)
    lines(t,[
        ('c','B3:50 G3:46 F3:45 D3:38 E3:41'),
        ('a','D4:46 Bb3:44 A3:40 F3:38 G3:39'),
        ('v','G4:55 D5:54 A4:49 F4:44 E4:45'),
        ('db','G2:44 ~ D2:42 Bb1:41 A1:39')
    ])
