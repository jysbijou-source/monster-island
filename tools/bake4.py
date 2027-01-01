from bake2 import *
with sync_playwright() as p:
    pg=browser(p);s=open(G+'scene.js').read();pg.add_script_tag(content='document.body.dataset.x=1;'+re.sub(r"const el=document.*","window.__S=SCN;\n}",s,flags=re.S))
    for k in('sea','night','space'):
        for part,h in(('bot',500),('top',460)):
            sv=pg.evaluate("([k,p])=>__S[k][p]",[k,part]);sv=re.sub(r'<g class="(wv|ff)".*?</g>','',sv,flags=re.S);sv=re.sub(r'<path class="(tw|sh_)"[^>]*/>','',sv);sv=re.sub(r'<rect[^>]*opacity="\.[^>]*/>|<rect [^>]*fill="#fff"[^>]*/>','',sv);sv=re.sub(r'<radialGradient.*?</radialGradient><g fill="url\(#ry\)">.*?</g>','',sv,flags=re.S);sv=re.sub(r'<circle[^>]*opacity="\.[^>]*/>','',sv);sv=re.sub(r' class="[a-z_]+"','',sv)
            sv=re.sub(r'<path[^>]*fill="#fff3a8"/>','',sv)
            im=shot(pg,f'<svg viewBox="0 0 800 {h}">{sv}</svg>',1600,h*2);a=np.asarray(im).copy()
            r=relief(im,24,60,(200,215,255),.35,edges=True,hk=.8);g=np.asarray(r).astype(float);n=fbm(h*2,1600,40,3,5);g[...,:3]*=(1+n*.03)[...,None];g=Image.fromarray(np.clip(g,0,255).astype('uint8'),'RGBA');save(g,f's_{k}_{part}',1400,82)
