from bake2 import *
from scipy.spatial import cKDTree
V=lambda *c:np.array(c,float)
def cobble(h,w,seed,sz=30):
    r=np.random.default_rng(seed);gy,gx=np.mgrid[-1:h//sz+2,-1:w//sz+2];pt=np.c_[(gy+r.random(gy.shape)*.8).ravel()*sz,(gx+r.random(gx.shape)*.8).ravel()*sz];yy,xx=np.mgrid[0:h,0:w]
    wy=nd.gaussian_filter(r.standard_normal((h,w)),9)*60;d,i=cKDTree(pt).query(np.c_[(yy+wy).ravel(),(xx-wy).ravel()],k=2);e=(d[:,1]-d[:,0]).reshape(h,w);tone=r.random(len(pt))[i[:,0]].reshape(h,w)
    return np.sqrt(np.clip(e/13,0,1)),tone
def mat(k,h,w,sd=1):
    A=fbm(h,w,3,4,sd);B=fbm(h,w,24,4,sd+1);yy,xx=np.mgrid[0:h,0:w];em=np.zeros((h,w,3))
    rock=lambda c,ec,ec2,dens:(0,)
    if k=='grass':
        r=np.random.default_rng(sd);bl=nd.gaussian_filter(r.standard_normal((h,w)),(3.2,.9));bl/=bl.std();c=V(52,122,68)+A[...,None]*V(9,13,6)+bl[...,None]*V(10,16,8);hh=B*1.1+bl*.9
    elif k=='snow':c=V(208,228,243)+A[...,None]*V(10,7,4);hh=nd.gaussian_filter(A,6)*9+B*.9;sp=np.random.default_rng(sd).random((h,w))>.9993;c=c+nd.gaussian_filter(sp*1.,1)[...,None]*900
    elif k in('ash','deep','storm'):
        b,v,cc,cc2,sc={'ash':(V(80,58,68),V(16,11,11),V(255,96,16),V(255,214,110),30),'deep':(V(30,50,98),V(7,11,18),V(30,120,255),V(140,240,255),34),'storm':(V(80,74,128),V(12,11,16),V(140,100,255),V(240,225,255),34)}[k]
        c=b+A[...,None]*v+B[...,None]*v*.55;hh=B*2.6+A*2;gate=np.clip(fbm(h,w,3,2,sd+9)*1.3-.75,0,1);ve=veins(h,w,sd+5,sc,.035)*gate;em=ve[...,None]**2*cc2*.8+ve[...,None]*cc*.9+nd.gaussian_filter(ve,11)[...,None]*cc*1.5;c=c*(1-.6*nd.gaussian_filter(ve,3)[...,None]);hh=hh-ve*4
    elif k=='reef':c=V(70,166,176)+A[...,None]*V(8,11,10);rip=np.sin((yy*.11+xx*.035)+A*1.6);hh=rip*1.5+B*.8;ca=veins(h,w,sd+3,15,.14);c=c+ca[...,None]*V(46,62,56)*.8
    elif k=='cloud':c=V(206,224,246)+A[...,None]*V(9,7,4);hh=nd.gaussian_filter(np.abs(fbm(h,w,7,3,sd+2)),5)*17
    elif k in('dirt','icep','ashp','sand','deepp','gold','stormp'):
        b={'dirt':V(186,146,98),'icep':V(232,243,251),'ashp':V(146,116,108),'sand':V(236,208,150),'deepp':V(104,124,184),'gold':V(250,226,160),'stormp':V(156,150,196)}[k];s,t=cobble(h,w,sd,34);c=b*(.55+.45*s[...,None])*(.88+.24*t[...,None])+B[...,None]*5;hh=s*7+B*.5
    elif k in('water','ice','abyss','sky'):
        a,b={'water':(V(24,104,160),V(70,190,230)),'ice':(V(70,160,205),V(176,232,250)),'abyss':(V(8,16,50),V(26,54,120)),'sky':(V(70,140,225),V(150,210,255))}[k];n=np.clip(A*.25+.5,0,1)[...,None];c=a*(1-n)+b*n;ca=veins(h,w,sd+3,17,.12);c=c+ca[...,None]*(b*.45+30);hh=nd.gaussian_filter(A,8)*6+ca*1.0
        if k=='ice':cr=veins(h,w,sd+6,40,.02);c=c+cr[...,None]*90
    elif k=='lava':
        n=fbm(h,w,7,4,sd);cr=np.clip(n*1.1-.15,0,1)[...,None];c=V(255,120,16)*(1-cr)+V(92,26,16)*cr+np.clip(-n-.4,0,1)[...,None]*V(0,110,70);hh=cr[...,0]*7;em=(1-cr)*V(60,26,0)
    elif k=='void':c=V(34,26,72)+A[...,None]*V(8,7,14);ca=veins(h,w,sd+3,22,.1);c=c+ca[...,None]*V(70,50,130);hh=A*2
    return c*light(nd.gaussian_filter(hh,1),.34)[...,None]+em
REGM={1:(('grass','dirt','water'),)*2,2:(('snow','icep','ice'),('ash','ashp','lava')),3:(('reef','sand','water'),('deep','deepp','abyss')),4:(('cloud','gold','sky'),('storm','stormp','void'))}
TF={1:[['#5fc477','#2f8f55','#a6e08a']]*2,2:[['#eafaff','#66b9dc','#8fd6ef'],['#ff8a2a','#c7401c','#ffc04a']],3:[['#ff8fb0','#ffb46a','#ff6f91'],['#4af0d8','#7a6cff','#b08cff']],4:[['#ffe08a','#7fc46a','#ffb0c8'],['#ffe14a','#9a7cff','#6a5ad0']]}
GB={1:[(40,104,62)]*2,2:[(160,204,228),(92,46,42)],3:[(40,140,142),(24,40,82)],4:[(170,206,160),(56,50,104)]}
if __name__=='__main__':
    import sys
    T=64;maps=json.load(open('map.json'));HH,WW=26*T,34*T
    if 'g' in sys.argv[1]:
     for n in(1,2,3,4):
        M=maps[n-1]['M'];hot=np.array(maps[n-1]['hot'],float)
        up=lambda a,s:nd.gaussian_filter(np.kron(a,np.ones((T,T))),s)
        wob=fbm(HH,WW,20,3,n)*.045
        sg=lambda x,k=.03:1/(1+np.exp(-np.clip(x/k,-40,40)))
        cov=lambda ch,t=.5,s=20:sg(up(np.array([[1. if c in ch else 0. for c in r] for r in M]),s)+wob-t)
        hm=sg(up(hot,24)+wob*2.2-.5,.035)[...,None] if hot.any() else np.zeros((HH,WW,1))
        mix=lambda i,sd:(lambda a:a if not hot.any() else a*(1-hm)+mat(REGM[n][1][i],HH,WW,sd+50)*hm)(mat(REGM[n][0][i],HH,WW,sd))
        img=mix(0,n*100)
        g=cov('G',.42)[...,None];gb=np.array(GB[n][0],float)*(1-hm)+np.array(GB[n][1],float)*hm;img=img*(1-g*.62)+gb*g*.62
        pc=cov('P',.44,17);sh=np.roll(nd.gaussian_filter(pc,5),(5,4),(0,1));img=img*(1-.42*np.clip(sh-pc,0,1))[...,None];pm=mix(1,n*100+20);ed=np.clip(1-np.abs(pc-.5)*2,0,1);img=img*(1-pc[...,None])+pm*pc[...,None];img*=(1-.25*ed)[...,None]
        w=cov('W',.40,20);inn=np.clip(nd.gaussian_filter(w,13),0,1);wm=mix(2,n*100+40)*(1.12-.35*inn)[...,None];bank=np.clip(nd.gaussian_filter(w,7)*1.0,0,1)*(1-w);img=img*(1-.5*bank)[...,None];fo=np.exp(-((w-.55)/.28)**2);img=img*(1-w[...,None])+wm*w[...,None];img=img+fo[...,None]*(np.array([70,85,90])*(1-hm)+np.array([90,40,30] if n==2 else [30,50,90])*hm)
        lay=Image.new('RGBA',(WW*2,HH*2));d=ImageDraw.Draw(lay);r=np.random.default_rng(n);P=[]
        for y in range(26):
            for x in range(34):
                if M[y][x]=='G':
                    for k in range(8):P.append((y*T+8+r.random()*(T-4),x*T+r.random()*T,24+r.random()*20,r.integers(3),int(hot[y][x]),r.random()*12-6))
                elif M[y][x]=='.' and r.random()<.16:
                    for k in range(3):P.append((y*T+r.random()*T,x*T+r.random()*T,12+r.random()*9,r.integers(3),int(hot[y][x]),r.random()*6-3))
        P.sort();shd=Image.new('L',(WW,HH));sd=ImageDraw.Draw(shd)
        for b,a,h,c,q_,l in P:
            d.polygon([(2*a-h*.5,2*b),(2*(a+l),2*(b-h)),(2*a+h*.5,2*b)],fill=TF[n][q_][c],outline='#130f26',width=3);sd.ellipse((a-h*.45,b-3,a+h*.55,b+5),fill=120)
        s_=nd.gaussian_filter(np.asarray(shd).astype(float)/255,2.5);img=img*(1-s_*.8)[...,None]
        L=relief(lay,9,16,(220,230,255),.4).resize((WW,HH),Image.LANCZOS);im=Image.fromarray(np.clip(img,0,255).astype('uint8'));im.paste(L.convert('RGB'),(0,0),L.getchannel('A'));im.save(OUT+f'g{n}.webp',quality=74,method=6)
    if 'b' in sys.argv[1]:
     BG={'0':(['#123c5a','#3f9fa0','#d8f0a8'],'grass',[0,1,2],(255,240,180)),'1':(['#1a0a1e','#7a2020','#ff8a3a'],'ash',[5,6],(255,120,40)),'2c':(['#2a5aa8','#7fc0ea','#f0fbff'],'snow',[3,4],(255,255,255)),'2h':(['#180a1a','#7a2418','#ff9a3a'],'ash',[5,6,5],(255,140,50)),'2':(['#150c33','#5a2a86','#ff8a6a'],'ash',[4,5,4,5],(200,120,255)),'3c':(['#0f5f96','#2fb0c6','#c8fff0'],'reef',[7,8,7],(200,255,250)),'3h':(['#040a22','#103468','#2f8ac0'],'deep',[9,10],(70,180,255)),'3':(['#02061a','#0e2a5a','#1fc5b0'],'deep',[10,8,10],(60,240,220)),'4c':(['#3f8fe8','#a8d8ff','#fff3d8'],'cloud',[11,12,11],(255,244,200)),'4h':(['#100a2c','#3f357a','#9a86e0'],'storm',[13,14],(190,160,255)),'4':(['#180a38','#6a2f8a','#ffb85a'],'storm',[12,13,12],(255,200,110))}
     S=1000;hz=575;yy,xx=np.mgrid[0:S,0:S]
     for k,(cs,mt,tr,gl) in BG.items():
        sd=sum(map(ord,k));r=np.random.default_rng(sd);a=np.zeros((S,S,3));c=np.array([hexc(x) for x in cs])
        for i in range(3):a[...,i]=np.interp(yy[:,0],[0,hz*.62,hz],c[:,i])[:,None]
        cl=np.clip(fbm(S,S,3,5,sd,.45)*.5,0,1)[...,None]*np.clip(1-yy/hz,0,1)[...,None];a=a*(1-cl*.35)+(np.array(gl)*.55+c[1]*.45)*cl*.35
        a+=np.exp(-((xx-640)**2+(yy-hz+40)**2)/(2*230**2))[...,None]*np.array(gl)*.42
        ray=np.clip(np.sin((xx-640+ (yy-hz)*0)/(np.abs(yy-hz-260)+60)*9+1)*.5,0,1)*np.clip(1-yy/hz,0,1);a+=ray[...,None]*np.array(gl)*.10
        im=Image.fromarray(np.clip(a,0,255).astype('uint8'))
        def put(v,x,h,base,bl,haze):
            t=Image.open(OUT+f't{v}.webp').convert('RGBA');t=t.crop((0,0,272,310));t=t.resize((int(272*h/310),int(h)),Image.LANCZOS);lay=Image.new('RGBA',(S,S));lay.paste(t,(int(x-t.width/2),int(base-h)),t);lay=lay.filter(ImageFilter.GaussianBlur(bl));q=np.asarray(lay).astype(float);al=q[...,3:]/255;f=np.asarray(im).astype(float);hzc=c[2]*.55+c[1]*.45;return Image.fromarray(np.clip(f*(1-al)+(q[...,:3]*(1-haze)+hzc*haze)*al,0,255).astype('uint8'))
        for i,x in enumerate(np.linspace(-20,1020,10)):im=put(tr[i%len(tr)],x+r.random()*50,250+r.random()*130,hz+25,7,.62)
        for i,x in enumerate([20,210,800,985]):im=put(tr[(i+1)%len(tr)],x+r.random()*30,360+r.random()*90,hz+45,3.2,.25)
        tex=np.clip(mat(mt,1500,1500,sd),0,255);Y=yy[hz:]-hz+26;z=640/Y;u=(xx[hz:]-500)*z*.62+750;v=(z*330)%1499
        v=np.abs((z*150+40)%2900-1450);gr=np.dstack([nd.map_coordinates(tex[...,i],[v,np.abs((u+15000)%2998-1499)],order=1) for i in range(3)]);nr=np.clip((yy[hz:]-hz)/90,0,1)[...,None]
        gs=np.dstack([nd.gaussian_filter(gr[...,i],(0,1.2)) for i in range(3)]);gr=gs*(1-nr)+gr*nr;hzc=(c[2]*.5+gs.mean((0,1))*.5);gr=gr*(.35+.65*nr)+hzc*(1-nr)*.65
        f=np.asarray(im).astype(float);m=np.clip((yy[hz:]-hz)/16,0,1)[...,None];f[hz:]=f[hz:]*(1-m)+gr*m
        vg=1-.42*np.clip((((xx-500)/720)**2+((yy-470)/760)**2)-.18,0,1);f=f*vg[...,None]
        ps=np.zeros((S,S));
        for _ in range(46):
            X,Yy=r.integers(10,990,2);ps[Yy-2:Yy+2,X-2:X+2]=1
        f+=nd.gaussian_filter(ps,1.5)[...,None]*np.array(gl)*1.1+nd.gaussian_filter(ps,9)[...,None]*np.array(gl)*3
        b=np.clip(f-195,0,90);f+=np.dstack([nd.gaussian_filter(b[...,i],14) for i in range(3)])*.8
        Image.fromarray(np.clip(f,0,255).astype('uint8')).save(OUT+f'b{k}.webp',quality=78,method=6)
    print({f:os.path.getsize(OUT+f)//1024 for f in sorted(os.listdir(OUT)) if re.match(r'g\d|b\d',f)})
