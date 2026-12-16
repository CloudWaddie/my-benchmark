import os
os.environ['OPENBLAS_NUM_THREADS']='1'
from pathlib import Path
import argparse, tempfile
from score import compose, save
from engine import segment, R

cuts=[0,128,268,430,466,498,540]

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--staging',type=Path)
    parser.add_argument('--only',nargs='+',type=int)
    parser.add_argument('--mix-only',action='store_true')
    parser.add_argument('--no-master',action='store_true')
    args=parser.parse_args()
    data=compose()
    save(data)
    print(len(data),'scheduled events',flush=True)
    with tempfile.TemporaryDirectory() as tmp:
        out=args.staging or Path(tmp)
        out.mkdir(parents=True,exist_ok=True)
        if not args.mix_only:
            for i,(a,b) in enumerate(zip(cuts,cuts[1:])):
                if args.only and i not in args.only:continue
                segment(data,a,b,i,out)
        if not args.no_master:
            from master import master
            master(out)

if __name__=='__main__':main()
