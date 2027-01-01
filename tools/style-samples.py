import numpy as np, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
from scipy import ndimage as nd
W,H=1080,640
F='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
font=lambda s:ImageFont.truetype(F,s,index=1)
def load(k,w,flip=False):
    im=Image.open(k+'.png').convert('RGBA')
    if flip:im=im.transpose(0)
    return im.resize((w,int(w*856/864)),Image.LANCZOS)
P=('drake3',420,True,(40,215));E_=('rex2',400,False,(630,60))
def grad(cs,w=W,h=H):
    a=np.zeros((h,w,3));ys=np.linspace(0,1,h);st=[c[0] for c in cs];col=np.array([[int(c[1][i:i+2],16) for i in(1,3,5)] for c in cs],float)
    for i in range(3):a[...,i]=np.interp(ys,st,col[:,i])[:,None]
    return a
def im_(a):return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def glow(a,x,y,r,c,s=1):
    yy,xx=np.mgrid[0:H,0:W];d=np.exp(-((xx-x)**2+(yy-y)**2)/(2*r*r))*s
    return a+d[...,None]*np.array(c)
def paste(bg,sp,xy):
    bg.paste(sp.convert('RGB'),xy,sp.getchannel('A'))
def label(im,n,t,s,fg='#ffffff',bg=(12,10,30,225)):
    o=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(o);w=max(d.textlength(t,font(40))+92,d.textlength(s,font(23))+34)
    d.rounded_rectangle((16,16,16+w,128),16,fill=bg);d.ellipse((28,26,82,80),fill='#ffd84a');d.text((55,53),str(n),font=font(36),fill='#1d1a38',anchor='mm');d.text((94,53),t,font=font(40),fill=fg,anchor='lm');d.text((32,104),s,font=font(23),fill='#cfd3ee',anchor='lm')
    return Image.alpha_composite(im.convert('RGBA'),o).convert('RGB')
def parts(sp):
    a=np.asarray(sp).astype(float);rgb=a[...,:3];m=a[...,3]>128;lum=rgb@[.3,.59,.11];sat=rgb.max(-1)-rgb.min(-1)
    dark=m&(lum<46)&(sat<60);return rgb,m,dark,m&~dark
def rock(d,x,y,w,h,c1,c2,c3):
    d.polygon([(x-w,y),(x-w*.62,y-h*.5),(x-w*.2,y-h),(x+w*.25,y-h*.8),(x+w*.6,y-h*.42),(x+w,y)],fill=c1);d.polygon([(x-w*.62,y-h*.5),(x-w*.2,y-h),(x-w*.05,y-h*.45),(x-w*.4,y)],fill=c3);d.polygon([(x+w*.25,y-h*.8),(x+w*.6,y-h*.42),(x+w,y),(x+w*.3,y),(x+w*.1,y-h*.4)],fill=c2)
# ───────── 1 3D
def relief(sp,R=30):
    rgb,m,dk,sg=parts(sp);big=nd.binary_opening(dk,iterations=1)|dk
    di,ix=nd.distance_transform_edt(~sg,return_indices=True);base=rgb.copy();col=rgb[ix[0],ix[1]]
    inner=nd.distance_transform_edt(sg);outer=nd.distance_transform_edt(m)
    f=lambda d,r:r*np.sqrt(np.clip(1-(1-np.clip(d/r,0,1))**2,0,1))
    h=nd.gaussian_filter(f(inner,R)*.9+f(outer,95)*1.0,2.2);gy,gx=np.gradient(h);n=np.dstack([-gx,-gy,np.ones_like(h)*.95]);n/=np.linalg.norm(n,axis=-1,keepdims=True)
    L=np.array([-.45,-.72,.55]);L/=np.linalg.norm(L);hv=L+[0,0,1];hv/=np.linalg.norm(hv)
    df=np.clip(n@L*.62+.42,0,1.15);sp_=np.clip(n@hv,0,1)**42;rim=np.clip(1-n[...,2],0,1)**2.2*np.clip(n[...,0]*.8+.2,0,1)
    b=np.where(dk[...,None],col*.28,base);blk=dk&(nd.distance_transform_edt(dk)>7);b[blk]=[22,18,36]
    o=b*(df[...,None]*np.array([1.08,1.02,.95])+.16)+sp_[...,None]*150+rim[...,None]*np.array([255,120,50])*.75
    o=nd.gaussian_filter(o,(.6,.6,0));al=nd.gaussian_filter(m.astype(float),.8)
    return Image.fromarray(np.dstack([np.clip(o,0,255),al*255]).astype('uint8'),'RGBA')
def s1():
    a=grad([(0,'#1a1030'),(.45,'#7a2a2c'),(.66,'#ff9a4a'),(1,'#3a2230')]);a=glow(a,820,330,210,(150,80,20));bg=im_(a);ImageDraw.Draw(bg).rectangle((0,430,W,H),fill='#6a4348')
    far=Image.new('RGBA',(W,H));d=ImageDraw.Draw(far)
    for x,w,h in[(120,190,260),(430,170,330),(760,210,240),(1010,190,350)]:rock(d,x,430,w,h,'#5b3340','#3a2030','#8a4a48')
    far=far.filter(ImageFilter.GaussianBlur(7));bg.paste(far.convert('RGB'),(0,0),far.getchannel('A'))
    g=grad([(0,'#8a5a50'),(.25,'#6a4348'),(1,'#241626')],W,250);yy,xx=np.mgrid[0:250,0:W];rng=np.random.default_rng(3);nz=sum(nd.zoom(rng.random((int(6*k),int(10*k))),(250/int(6*k),W/int(10*k)),order=1)*(1/k) for k in(1,3,8));nz=(nz-nz.mean())/nz.std();gy,gx=np.gradient(nd.gaussian_filter(nz,2));g=g*(1+.08*nz+np.clip(-gy-gx,-.1,.1)*3.5)[...,None];crack=np.exp(-np.abs(nd.gaussian_filter(rng.standard_normal((250,W)),(10,34))*14)/.035)*(yy/250)**.3;g=g+crack[...,None]*np.array([255,110,20])+nd.gaussian_filter(crack,9)[...,None]*np.array([220,80,10])
    bg.paste(im_(g),(0,390),Image.fromarray((np.clip(yy/55,0,1)*255).astype('uint8')))
    rocks=Image.new('RGBA',(W,H));d=ImageDraw.Draw(rocks);rock(d,40,470,120,190,'#70505c','#4a303e','#a87a78');rock(d,1060,520,90,150,'#70505c','#4a303e','#a87a78');r=relief(rocks,40);bg.paste(r.convert('RGB'),(0,0),r.getchannel('A'))
    def sh(x,y,w,h,s):
        o=Image.new('L',(W,H));ImageDraw.Draw(o).ellipse((x-w,y-h,x+w,y+h),fill=s);return o.filter(ImageFilter.GaussianBlur(13))
    for q in[(830,440,190,26,215),(245,612,200,26,225)]:bg.paste((14,6,20),(0,0),sh(*q))
    for k,w,f,xy in(E_,P):paste(bg,relief(load(k,w,f),30*w/420),xy)
    a=np.asarray(bg).astype(float);x,y=545,330;a=glow(a,x,y,90,(20,110,210),.9);yy,xx=np.mgrid[0:H,0:W];R=50;u,v=(xx-x)/R,(yy-y)/R;q=u*u+v*v;z=np.sqrt(np.clip(1-q,0,1));l=np.clip(-.45*u-.72*v+.55*z,0,1);sph=np.array([40,140,255])*(.45+.7*l)[...,None]+(np.clip(1-z,0,1)**2*200*(q<1))[...,None]+(l**30*230)[...,None];al=np.clip((1-q)*12,0,1)[...,None];a=a*(1-al)+sph*al
    rnd=random.Random(4);o=Image.new('RGB',(W,H));d=ImageDraw.Draw(o)
    for i in range(70):x=rnd.random()*W;y=rnd.random()*H;s=rnd.random()*3+1;d.ellipse((x-s,y-s,x+s,y+s),fill=(255,150,50))
    o=np.asarray(o).astype(float);a=a+o*.9+nd.gaussian_filter(o,(6,6,0))*3
    hi=np.clip(a-190,0,80);a=a+nd.gaussian_filter(hi,(14,14,0))*1.1
    return label(im_(a),1,'3D 피규어','빛과 그림자로 빚은 입체 괴물')
# ───────── 2 블록
def cube(d,x,y,s,c,top=True,side=True):
    dx,dy=s*.5,s*.36;c=np.array(c,float);f=lambda k:tuple(int(min(255,v)) for v in c*k+(12 if k>1 else 0))
    d.polygon([(x,y),(x+dx,y-dy),(x+dx+s,y-dy),(x+s,y)],fill=f(1.2));d.polygon([(x+s,y),(x+s+dx,y-dy),(x+s+dx,y-dy+s),(x+s,y+s)],fill=f(.58));d.rectangle((x,y,x+s,y+s),fill=f(.94))
def vox(d,sp,N,s,X,Y):
    a=np.asarray(sp.resize((N,N),Image.BOX)).astype(float);rgb,m0,dk,_=parts(sp);big=np.asarray(sp).astype(float);n=big.shape[0]//N
    big=np.asarray(sp.resize((N*12,N*12),Image.LANCZOS)).astype(float);m=np.zeros((N,N),bool);col=np.zeros((N,N,3))
    for j in range(N):
        for i in range(N):
            b=big[j*12:j*12+12,i*12:i*12+12].reshape(-1,4);o=b[:,3]>128
            if o.mean()<.42:continue
            m[j,i]=1;c=b[o][:,:3];l=c@[.3,.59,.11];br=c[l>46];col[j,i]=np.median(br,0) if len(br)>len(c)*.34 else np.array([36,30,58])
    dist=nd.distance_transform_edt(np.pad(m,1))[1:-1,1:-1];dep=np.where(m,1+np.minimum(5,(dist*.85)).astype(int),0);dep=np.where(m&(col.sum(-1)<140),np.maximum(1,dep-1),dep)
    for z in range(-5,6):
        for j in range(N-1,-1,-1):
            for i in range(N):
                if not m[j,i] or abs(z)>dep[j,i]-1:continue
                g=lambda jj,ii:0<=jj<N and 0<=ii<N and m[jj,ii] and dep[jj,ii]-1>=abs(z)
                if z<dep[j,i]-1 and z>=0 and g(j-1,i) and g(j,i+1):continue
                k=1+((i*7+j*13)%5-2)*.018;cube(d,X+i*s-z*s*.5,Y+j*s+z*s*.36,s,col[j,i]*k)
def s2():
    bg=im_(grad([(0,'#4fb4f0'),(.5,'#aee4ff'),(.62,'#ffe0a8'),(1,'#ffe0a8')]));d=ImageDraw.Draw(bg);rnd=random.Random(5)
    for x,y,n in[(620,60,5),(300,160,4),(940,120,4)]:
        for i in range(n):
            for j in range(2 if 0<i<n-1 else 1):cube(d,x+i*26,y-j*26,26,(246,250,255))
    for x in range(-2,30):
        h=int(3+3*math.sin(x*.55)+2.2*math.sin(x*1.3+1));
        for j in range(h):cube(d,x*40,400-j*40,40,(104,128,170) if j<h-1 else (236,244,252))
    S=48
    for r in range(8):
        for i in range(-6,26):
            x=i*S-r*S*.5+120;y=392+r*S*.72;lava=(r in(2,3) and 9<=i-r//2<=12)
            c=(255,140+rnd.randint(-25,25),30) if lava else [(104,176,74),(96,166,70),(116,188,82)][rnd.randint(0,2)]
            cube(d,x,y+(10 if lava else 0),S,c)
            if not lava:d.rectangle((x,y+S*.3,x+S,y+S),fill=(132,92,62))
        if r==1:
            for X in(470,):
                for j in range(4):cube(d,X,380-j*26,26,(122,84,52))
                for j,w in((0,4),(1,4),(2,2)):
                    for i in range(w):cube(d,X-39+i*26+(26 if w==2 else 0),276-j*26,26,(58+rnd.randint(0,20),140+rnd.randint(0,20),62))
    for x,y,w in((838,452,170),(250,606,180)):
        o=Image.new('L',(W,H));ImageDraw.Draw(o).polygon([(x-w,y+18),(x-w+40,y-16),(x+w+30,y-16),(x+w-10,y+18)],fill=110);bg.paste((20,40,20),(0,0),o)
    d=ImageDraw.Draw(bg);vox(d,load(E_[0],600),46,8.6,636,62);vox(d,load(P[0],600,True),46,9.2,46,196)
    for i,j,c in[(a,b,1) for a in range(5) for b in range(5) if abs(a-2)+abs(b-2)<4]:cube(d,500+i*15,300+j*15,15,(70,170,255) if (i+j)%3 else (190,236,255))
    for x,y in((470,330),(452,300),(596,290),(610,350)):cube(d,x,y,11,(120,205,255))
    return label(bg,2,'블록 월드','네모 블록을 쌓아 만든 3D 세상')
# ───────── 3 도트
def s3():
    w,h,k=216,128,5;a=grad([(0,'#141040'),(.3,'#4a1f6a'),(.5,'#c23a5a'),(.64,'#ffb04a'),(1,'#ffb04a')],w,h);B=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5
    yy,xx=np.mgrid[0:h,0:w];a=a+B[yy%4,xx%4][...,None]*30;a=np.round(a/30)*30;bg=im_(a);d=ImageDraw.Draw(bg);rnd=random.Random(2)
    for i in range(40):bg.putpixel((rnd.randrange(w),rnd.randrange(38)),(255,255,230))
    d.ellipse((92,36,126,70),fill='#ffe27a');d.ellipse((96,40,122,66),fill='#fff3b8')
    for x,ww,hh in((10,40,46),(56,34,34),(100,40,40),(150,44,56),(200,34,38)):
        d.polygon([(x-ww,86),(x-6,86-hh),(x+6,86-hh),(x+ww,86)],fill='#3a1a4a');d.polygon([(x-ww,86),(x-6,86-hh),(x-2,86-hh),(x-10,86)],fill='#5a2a5e')
        d.polygon([(x-6,86-hh),(x+6,86-hh),(x+9,92-hh),(x+2,90-hh),(x-3,95-hh),(x-9,91-hh)],fill='#ff7a2a')
    d.rectangle((0,84,w,h),fill='#4a2a3e')
    for y in range(84,h,3):
        for x in range(0,w,4):
            if rnd.random()<.33:d.rectangle((x,y,x+rnd.randint(1,7),y),fill=rnd.choice(['#5e3848','#392034','#6e4452']))
    for X,Y in((118,104),(60,92),(190,118),(135,122)):
        d.line([(X,Y),(X+5,Y-2),(X+9,Y+1),(X+15,Y-1)],fill='#ff7a2a');d.point([(X+3,Y-1),(X+10,Y)],fill='#ffe27a')
    d.ellipse((128,80,204,91),fill='#26142a');d.ellipse((10,114,90,125),fill='#26142a')
    def spr(k_,n,f):
        big=load(k_,n*8,f);b=np.asarray(big).astype(float);hh=b.shape[0]//8;o=np.zeros((hh,n,4),'uint8')
        for j in range(hh):
            for i in range(n):
                q=b[j*8:j*8+8,i*8:i*8+8].reshape(-1,4);m=q[:,3]>128
                if m.mean()<.4:continue
                c=q[m][:,:3];l=c@[.3,.59,.11];dk=l<46;v=np.array([22,16,40]) if dk.mean()>.42 else np.median(c[~dk],0);o[j,i]=[*np.clip(np.round(v/24)*24,0,255),255]
        # 위쪽 가장자리 빛, 아래쪽 그늘
        al=o[...,3]>0;lumi=o[...,:3]@np.array([.3,.59,.11]);body=al&(lumi>50);up=np.roll(body,2,0);hi=body&~up;up2=np.roll(body,-2,0);lo=body&~up2
        o[hi,:3]=np.clip(o[hi,:3]*1.25+22,0,255);o[lo,:3]=o[lo,:3]*.68
        im=Image.fromarray(o,'RGBA');return im
    paste(bg,spr(E_[0],82,False),(126,8));paste(bg,spr(P[0],86,True),(8,40))
    d=ImageDraw.Draw(bg);X,Y=109,66
    for r,c in((11,'#1a4fd0'),(8,'#3a9aff'),(5,'#9fe4ff'),(2,'#ffffff')):d.ellipse((X-r,Y-r,X+r,Y+r),fill=c)
    for x,y in((95,70),(91,76),(98,58),(122,60),(125,70)):d.rectangle((x,y,x+1,y+1),fill='#9fe4ff')
    return label(bg.resize((w*k,h*k),0),3,'레트로 도트','오락실 게임 같은 픽셀 그림')
# ───────── 4 네온
def s4():
    a=grad([(0,'#04030f'),(.5,'#150a3a'),(.66,'#3a0f5a'),(.67,'#0a0620'),(1,'#050312')]);l=Image.new('RGB',(W,H));d=ImageDraw.Draw(l);hz=425
    for i in range(-16,17):d.line([(540+i*26,hz),(540+i*230,H)],fill='#b02aff',width=2)
    for i in range(12):y=hz+(H-hz)*(i/11)**2.1;d.line([(0,y),(W,y)],fill='#b02aff',width=2)
    for x,w,h in((90,200,210),(390,170,290),(720,200,230),(1000,180,300)):
        P_=[(x-w,hz),(x-w*.5,hz-h*.55),(x-w*.1,hz-h),(x+w*.15,hz-h*.9),(x+w*.55,hz-h*.5),(x+w,hz)];ImageDraw.Draw(im_(a));d.polygon(P_,fill='#08051c');d.line(P_,fill='#ff3a7a',width=3);d.line([P_[2],(x+w*.05,hz-h*.45),(x-w*.1,hz)],fill='#7a1f6a',width=2)
    rnd=random.Random(8)
    for i in range(70):x=rnd.random()*W;y=rnd.random()*380;d.point((x,y),fill='#ffffff')
    L=np.asarray(l).astype(float);a=np.maximum(a,0);m=L.sum(-1)>0;a[m]=L[m];bl=L.copy();
    G=nd.gaussian_filter(bl,(5,5,0))*1.2+nd.gaussian_filter(bl,(18,18,0))*1.3;a=a+G
    for k,w,f,xy in(E_,P):
        rgb,mk,dk,sg=parts(load(k,w,f));ix=nd.distance_transform_edt(~sg,return_indices=True)[1];col=rgb[ix[0],ix[1]];mx=col.max(-1,keepdims=True)+1;ne=(col/mx)**1.7*255;ne=nd.gaussian_filter(ne,(2,2,0))
        di=nd.distance_transform_edt(sg);edge=np.exp(-((di-3.2)/1.5)**2)*sg;soft=np.exp(-di/9)*sg;body=(rgb*.16+np.array([8,5,28]))
        hh=mk.shape[0];sh=a[xy[1]:xy[1]+hh,xy[0]:xy[0]+w];M=mk[:sh.shape[0]][...,None];hh=sh.shape[0]
        sh[:]=np.where(M,(body+ne*soft[...,None]*.5)[:hh],sh);e=(ne*1.05+60)*edge[...,None];full=np.zeros_like(a);full[xy[1]:xy[1]+hh,xy[0]:xy[0]+w]=e[:hh]
        a=a+full+nd.gaussian_filter(full,(5,5,0))*1.5+nd.gaussian_filter(full,(20,20,0))*2.0
    o=Image.new('RGB',(W,H));d=ImageDraw.Draw(o);pt=[(425,395),(462,352),(478,372),(520,318),(540,344),(590,272),(610,296),(660,236)];d.line(pt,fill='#58e0ff',width=9,joint='curve');d.line(pt,fill='#ffffff',width=4);
    for q in((520,318,500,270),(590,272,628,330),(478,372,500,410)):d.line(q,fill='#58e0ff',width=4)
    o=np.asarray(o).astype(float);a=a+o+nd.gaussian_filter(o,(7,7,0))*2.2+nd.gaussian_filter(o,(30,30,0))*2.2
    a[::4]*=.86
    return label(im_(a),4,'네온 사이버','어둠 속에서 빛나는 미래 전투')
# ───────── 5 만화책
def s5():
    a=grad([(0,'#ffd21c'),(.62,'#ff8a1f'),(1,'#ff8a1f')]);yy,xx=np.mgrid[0:H,0:W];bg=im_(a);d=ImageDraw.Draw(bg);rnd=random.Random(6);cx,cy=560,320
    for i in range(46):
        t=i/46*2*math.pi+rnd.random()*.05;w=.022+rnd.random()*.035;R=1300;r0=170+rnd.random()*90
        d.polygon([(cx+math.cos(t)*r0,cy+math.sin(t)*r0),(cx+math.cos(t-w)*R,cy+math.sin(t-w)*R),(cx+math.cos(t+w)*R,cy+math.sin(t+w)*R)],fill='#e8321f' if i%2 else '#fff6d8')
    d.polygon([(0,470),(180,440),(400,462),(660,430),(880,452),(W,432),(W,H),(0,H)],fill='#4a2a4a');d.line([(0,470),(180,440),(400,462),(660,430),(880,452),(W,432)],fill='#150f24',width=8)
    def dots(img,mask,c,s=9,ang=.5,k=1.0):
        u=(xx*math.cos(ang)+yy*math.sin(ang))%s-s/2;v=(-xx*math.sin(ang)+yy*math.cos(ang))%s-s/2;o=(np.sqrt(u*u+v*v)<s*.56*np.sqrt(np.clip(mask,0,1))*k);ar=np.asarray(img).copy();ar[o]=c;return Image.fromarray(ar)
    bg=dots(bg,np.where(yy>440,(yy-440)/260,0),(24,14,40),10);bg=dots(bg,np.clip((170-yy)/260,0,1),(230,50,30),10)
    d=ImageDraw.Draw(bg);st=[]
    for i in range(28):r=(118 if i%2 else 74)+rnd.randint(-8,8);t=i/28*2*math.pi;st.append((548+math.cos(t)*r*1.15,300+math.sin(t)*r))
    d.polygon(st,fill='#fff',outline='#150f24',width=8);st2=[(548+(x-548)*.7,300+(y-300)*.7) for x,y in st];d.polygon(st2,fill='#58c8ff')
    for k,w,f,xy in(E_,P):
        sp=load(k,w,f);rgb,mk,dk,sg=parts(sp);hh=mk.shape[0];M=np.zeros((H+60,W+60),bool);M[xy[1]:xy[1]+hh,xy[0]:xy[0]+w]=mk;M=M[:H,:W];white=nd.distance_transform_edt(~M)
        ar=np.asarray(bg).copy();ar[(white<16)]=[255,255,255];ar[white<9]=[21,15,36];full=np.zeros((H+60,W+60,3));full[xy[1]:xy[1]+hh,xy[0]:xy[0]+w]=rgb;full=full[:H,:W]
        g=full.mean(-1,keepdims=True);full=np.clip(g+(full-g)*1.35+14,0,255);D=np.zeros((H+60,W+60),bool);D[xy[1]:xy[1]+hh,xy[0]:xy[0]+w]=dk;D=nd.binary_dilation(D[:H,:W],iterations=1)&M;ar[M]=full[M];ar[D]=[21,15,36];bg=Image.fromarray(ar.astype('uint8'))
        S=M&~D;gx=np.zeros(M.shape);xs=np.where(M.any(0))[0];ys=np.where(M.any(1))[0];sh=np.clip(((xx-xs[0])/(xs[-1]-xs[0])*.55+(yy-ys[0])/(ys[-1]-ys[0])*.75-.62)*1.0,0,.55)*S
        dk_=(np.asarray(bg)*.42);u=(xx*.8+yy*.6)%7-3.5;v=(-xx*.6+yy*.8)%7-3.5;o=(np.sqrt(u*u+v*v)<7*.56*np.sqrt(sh))&S;ar=np.asarray(bg).copy();ar[o]=dk_[o];bg=Image.fromarray(ar)
    t=Image.new('RGBA',(520,230));d=ImageDraw.Draw(t);d.text((260,115),'콰앙!',font=font(128),fill='#ffe21c',anchor='mm',stroke_width=17,stroke_fill='#150f24');d.text((260,115),'콰앙!',font=font(128),fill='#ffe21c',anchor='mm',stroke_width=6,stroke_fill='#e8321f');t=t.rotate(9,expand=True,resample=3);bg.paste(t.convert('RGB'),(470,385),t.getchannel('A'))
    d=ImageDraw.Draw(bg);d.rectangle((0,0,W-1,H-1),outline='#150f24',width=14)
    return label(bg,5,'액션 만화책','굵은 먹선과 효과음, 만화 속 한 장면')
import sys
o=Image.new('RGB',(W,H*5+12*4),'#ffffff')
for i,f in enumerate((s1,s2,s3,s4,s5)):
    im=f().resize((W,H));im.save(f'g{i+1}.png');o.paste(im,(0,i*(H+12)))
o.save('game-style-samples.png')
