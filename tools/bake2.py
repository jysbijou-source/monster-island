from bake1 import *
import math
from PIL import ImageDraw,ImageFilter
H_='/home/claude/monster-island/hunt.js'
rng=np.random.default_rng(7)
def fbm(h,w,base=4,o=5,seed=0,asp=1):
    r=np.random.default_rng(seed);a=np.zeros((h,w))
    for i in range(o):
        k=base*2**i;s=r.random((int(k*h/w*asp)+3,k+3));z=nd.zoom(s,(h/(s.shape[0]-2),w/(s.shape[1]-2)),order=3 if i<3 else 1)[:h,:w];a+=np.pad(z,((0,h-z.shape[0]),(0,w-z.shape[1])),mode='edge')*.55**i
    return (a-a.mean())/a.std()
def light(h,k=1.0):
    gy,gx=np.gradient(h);return np.clip(1+(gx*.5+gy*.8)*k*1.0,.45,1.7)
def veins(h,w,seed,sc=26,th=.05):
    r=np.random.default_rng(seed);n=nd.gaussian_filter(r.standard_normal((h,w)),sc);n/=n.std();return np.exp(-np.abs(n)/th)
if __name__=='__main__':
    src=open(H_).read() if 'c.width=170;c.height=210;' in open(H_).read() else open('/tmp/hunt_flat.js').read()
    open('/tmp/hunt_flat.js','w').write(src)
    with sync_playwright() as p:
        pg=browser(p);pg.add_script_tag(path=G+'mons.js')
        pg.add_script_tag(content=open('hero.js').read().replace('const K=','{const K=',1)+'}')
        for k in(1,4,7):
            for ps in('s','w1','w2','b1','b2'):save(relief(shot(pg,pg.evaluate("([g,q])=>HERO.body(g,q)",[k,ps]),750,1044),26,60,(190,210,255)),f'h{k}{ps}',250,86)
            save(relief(shot(pg,pg.evaluate("g=>HERO.cap(g)",k),750,1044),26,60,(190,210,255)),f'h{k}c',250,86)
        shot(pg,pg.evaluate("HERO.face()"),750,1044).resize((250,348),Image.LANCZOS).save(OUT+'hface.webp',quality=86)
        for n,(w,h) in dict(pool=(130,60),gem=(50,80),chest=(70,62),chesto=(70,62),gate=(190,180),port=(100,130)).items():save(relief(shot(pg,pg.evaluate("n=>PROP[n]",n),w*5,h*5),26 if n!='gate' else 40,70),n,w*2)
        # 나무와 지도 정보
        s=src.replace("c.width=170;c.height=210;const g=c.getContext('2d');","c.width=680;c.height=840;const g=c.getContext('2d');g.scale(4,4);").replace("get dbg(){return{","get dbg(){return{setReg,mkMap,mkTrees,get trees(){return trees},hot,")
        pg.add_script_tag(content=s);pg.evaluate("HUNT.dbg.mkTrees()")
        import base64
        for v in range(15):
            d=pg.evaluate("v=>HUNT.dbg.TR[v].toDataURL()",v);open('/tmp/t.png','wb').write(base64.b64decode(d.split(',')[1]));im=Image.open('/tmp/t.png').convert('RGBA');a=np.asarray(im).copy();sh=a.copy();
            a2=a.copy();a2[a[...,3]<200]=0
            # 테두리 #0e2a26 을 공통 테두리색으로
            e=(np.abs(a2[...,:3].astype(int)-[14,42,38]).sum(-1)<40)&(a2[...,3]>200);a2[e,:3]=[19,15,38]
            t=relief(Image.fromarray(a2,'RGBA'),44,110,(210,225,255),.34);S=Image.new('L',im.size);ImageDraw.Draw(S).ellipse((90,735,590,830),fill=150);S=S.filter(ImageFilter.GaussianBlur(20));o=Image.new('RGBA',im.size,(8,6,20,0));o.putalpha(S);o.alpha_composite(t);save(o,f't{v}',272,86)
        J=[]
        for n in(1,2,3,4):
            J.append(pg.evaluate("n=>{HUNT.dbg.setReg(n);HUNT.dbg.mkMap();const d=HUNT.dbg;return{M:d.M.map(r=>r.join('')),hot:d.M.map((r,y)=>r.map((_,x)=>d.hot((x+.5)*64,(y+.5)*64)?1:0)),bd:d.REG[n].bd||null}}",n))
        json.dump(J,open('map.json','w'))
    print(sum(os.path.getsize(OUT+f) for f in os.listdir(OUT))//1024,'KB')
