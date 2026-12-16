import argparse
import numpy as np
from scipy.ndimage import maximum_filter1d,uniform_filter1d
import soundfile as sf
from perform import SR, TMP, perform
from notation import finalize
from air import ripples,swimsuit,argument,autumn
from duet import takes,playback,both_parts,coda
from orchestra import montage,swimming,submerged,sunlight
from last import reply,together


def write():
    for cue in (ripples,swimsuit,takes,montage,argument,swimming,submerged,
                sunlight,autumn,playback,both_parts,reply,together,coda):
        cue()
    return finalize()


automation = [
    (0,1.9),(9,1.6),(22,.3),(32,.1),(37,1),(64,1.3),(75,1.6),
    (78,.9),(80,.5),(103,.6),(104,0),(107,0),(114,.7),(116,.6),(126,.15),(144,0),
    (147,0),(150,.4),(158,.05),(166,-1.1),(175,-2.4),(182,-2.6),(189.94,-2.4),(190,0),
    (193,.55),(200,1.35),(212,1.1),(224,1.12),(232,-.25),(240,-1.2),
    (247.75,-1.3),(247.958,-5.4),(248.012,-.24),(255,-.45),(259,.15),(268,.5),(274,-.45),
    (275,-1),(291,-1.2),(298,-1.25),(301.68,-1.2),(301.941,-10),(301.987,-10),
    (302.008,.2),(302.7,-.28),(305.7,-1.37),
    (307,.2),(316,1.12),(326,.64),(330,1.76),(350,1.6),(360,3.0),(378,3),
    (387,.7),(390,1.32),(414,1.33),(429,1.45),(444,1.16),(456,.96),
    (460,.95),(467,.08),(475,-.61),(478,.51),(480,-1.22),(490,-1.0),
    (495,-.88),(499,-.53),(503.95,-.04),(504.025,.02),(505,1.02),(516,1.47),(528,1.47)
]


def master(x,trim):
    points=np.array(automation)
    factor=np.interp(np.arange(len(x))/SR,points[:,0],points[:,1]).astype('f')
    x*=np.power(10.,(trim+factor[:,None])/20)
    peak=np.max(np.abs(x),axis=1)
    envelope=maximum_filter1d(peak,11601,origin=4180)
    reduction=uniform_filter1d(uniform_filter1d(np.maximum(1,envelope/.728),1301),1511)
    x/=reduction[:,None]
    print('Peak dBFS:',20*np.log10(np.max(abs(x))))
    print('Limited:',100*np.mean(reduction>1.002),'percent')
    print('Max reduction:',20*np.log10(reduction.max()),'dB')
    for a,b in [(0,36),(36,76),(76,104),(104,105),(116,144),(151,175),
                (175,190),(190,191),(192,222),(224,248),(248,257),(257,275),
                (275,302),(302,306),(306,326),(326,360),(360,384),(390,414),
                (414,430),(430,460),(460,480),(480,490),(490,496),(496,504),
                (504,505),(505,518.5),(518.5,528)]:
        part=x[int(a*SR):int(b*SR)]
        print(f'{a:6}–{b:6}: RMS {20*np.log10(np.sqrt(np.mean(part**2))+1e-9):7.2f} dB')
    sf.write('score.flac',x,SR,subtype='PCM_24')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--trim',type=float,default=-.45)
    parser.add_argument('--mix-only',action='store_true')
    parser.add_argument('--events-only',action='store_true')
    args=parser.parse_args()
    notes=write()
    if not args.events_only:
        raw=sf.read(TMP/'mix.wav',dtype='float32')[0] if args.mix_only else perform(notes)
        master(raw,args.trim)
