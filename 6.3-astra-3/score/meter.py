import sys
import numpy as np
import soundfile as sf
import pyloudnorm as pyln
from scipy import signal

def db(x):
    return 20*np.log10(np.maximum(1e-9,x))

def kweight(x,sr):
    y=x.copy()
    for f in pyln.Meter(sr)._filters.values():
        y=signal.lfilter(f.b,f.a,y,axis=0).astype('f')
    return y

def scan(x,sr,step=2,base=0):
    z=kweight(x,sr)
    for i in range(0,len(z),int(step*sr)):
        a=x[i:i+int(step*sr)]
        y=z[i:i+int(step*sr)]
        l=db(np.sqrt((y*y).sum(1).mean()))-.691
        p=db(abs(a).max())
        w=db(np.sqrt(((a[:,0]-a[:,1])**2).mean())/max(1e-8,np.sqrt(((a[:,0]+a[:,1])**2).mean())))
        f,P=signal.welch(a.mean(1),sr,nperseg=min(8192,len(a)))
        bands=[(26,80),(80,180),(180,460),(460,850),(850,1650),(1650,3500),(3500,7300),(7300,16000)]
        powers=[db(np.sqrt(P[(f>=lo)&(f<hi)].sum()/max(P.sum(),1e-16))) for lo,hi in bands]
        print('%6.2f   %+5.1f LU   pk %+5.1f   side %+5.1f   '%(base+i/sr,l,p,w)+' '.join('%3d'%j for j in powers))

if __name__=='__main__':
    x,sr=sf.read(sys.argv[1],dtype='float32',always_2d=True)
    scan(x,sr,*map(float,sys.argv[2:]))
