import numpy as np,json,re,os,sys
from PIL import Image
from scipy import ndimage as nd
from playwright.sync_api import sync_playwright
G='/home/claude/monster-island/';OUT=G+'m/';os.makedirs(OUT,exist_ok=True)
def hexc(h):return np.array([int(h[i:i+2],16) for i in(1,3,5)],float)
def relief(im,R=30,big=95,rim=(150,190,255),darkk=.3,edges=False,hk=1.0):
    a=np.asarray(im.convert('RGBA')).astype(float);rgb=a[...,:3];m=a[...,3]>120;lum=rgb@[.3,.59,.11];sat=rgb.max(-1)-rgb.min(-1);dk=m&nd.binary_dilation(np.abs(rgb-np.array([19,15,38])).sum(-1)<46,iterations=1)
    if edges:
        g=sum(np.abs(np.gradient(nd.median_filter(rgb[...,i],3),axis=x)) for i in range(3) for x in(0,1));dk2=dk|(m&(g>26));sg=m&~dk2
    else:sg=m&~dk
    if not sg.any():sg=m
    di,ix=nd.distance_transform_edt(~sg,return_indices=True);col=rgb[ix[0],ix[1]];inner=nd.distance_transform_edt(np.pad(sg,80,mode='edge'))[80:-80,80:-80] if edges else nd.distance_transform_edt(sg);outer=nd.distance_transform_edt(np.pad(m,80,mode='edge') if edges else np.pad(m,1));outer=outer[80:-80,80:-80] if edges else outer[1:-1,1:-1]
    f=lambda d,r:r*np.sqrt(np.clip(1-(1-np.clip(d/r,0,1))**2,0,1))
    h=nd.gaussian_filter((f(inner,R)*.9+f(outer,big))*hk,R*.075);gy,gx=np.gradient(h);n=np.dstack([-gx,-gy,np.ones_like(h)*.95]);n/=np.linalg.norm(n,axis=-1,keepdims=True)
    L=np.array([-.45,-.72,.55]);L/=np.linalg.norm(L);hv=L+[0,0,1];hv/=np.linalg.norm(hv)
    df=np.clip(n@L*.64+.45,0,1.2);sp=np.clip(n@hv,0,1)**42;rm=np.clip(1-n[...,2],0,1)**2.2*np.clip(n[...,0]*.8+.2,0,1)
    b=rgb.copy()
    if edges:b=np.where((dk2&~dk)[...,None],col*.9,b);b=np.where(dk[...,None],col*darkk,b)
    else:b=np.where(dk[...,None],col*darkk,b)
    blk=dk&(nd.distance_transform_edt(dk)>R*.24);b[blk]=[22,18,36]
    o=b*(df[...,None]*np.array([1.09,1.03,.97])+.17)+sp[...,None]*(60 if edges else 145)+rm[...,None]*np.array(rim)*.62
    al=np.clip(nd.gaussian_filter(m.astype(float),.9)*1.0,0,1);o=np.where(m[...,None],o,o[nd.distance_transform_edt(~m,return_indices=True)[1][0],nd.distance_transform_edt(~m,return_indices=True)[1][1]]) if not m.all() else o
    return Image.fromarray(np.dstack([np.clip(o,0,255),al*255]).astype('uint8'),'RGBA')
def save(im,name,w=None,q=84):
    if w:im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(OUT+name+'.webp',quality=q,method=6,alpha_quality=90)
def shot(pg,svg,w,h,path='/tmp/s.png'):
    pg.evaluate("([s,w,h])=>{a.style.width=w+'px';a.style.height=h+'px';a.innerHTML=s}",[svg,w,h]);pg.locator('#a').screenshot(path=path,omit_background=True);return Image.open(path).copy()
def browser(p):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':1700,'height':1200});pg.set_content('<meta charset=utf-8><style>svg{display:block;width:100%;height:100%}</style><body style="margin:0;background:transparent"><div id=a></div>');return pg
if __name__=='__main__':
    with sync_playwright() as p:
        pg=browser(p);pg.add_script_tag(path=G+'mons.js');SP=pg.evaluate("JSON.parse(JSON.stringify(MONS.SP))");TY=pg.evaluate("Object.fromEntries(Object.entries(MONS.TYPE).map(([k,v])=>[k,v[0]]))");raw='monRaw' if pg.evaluate("!!MONS.monRaw") else 'monSvg'
        for k in SP:
            for r in(0,1):
                im=shot(pg,pg.evaluate(f"([k,r])=>MONS.{raw}(k,r)",[k,r]),864,856);save(relief(im,30,95,hexc(TY[SP[k]['t']])*.6+90),k+('_r' if r else ''),384)
    print(len(os.listdir(OUT)),sum(os.path.getsize(OUT+f) for f in os.listdir(OUT))//1024,'KB')
