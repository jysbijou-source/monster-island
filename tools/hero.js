// 주인공: 모자 모험가. 얼굴 자리 가운데 (60,48) 반지름 27
const K='#130f26',S='#f3c79d';
const p=(d,f,w=4)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,q=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const limb=(d,c,w=12)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${S}" stroke="${K}" stroke-width="4"/>`;
const shoe=(x,y,c)=>p(`M${x-8} ${y-9}h12q12 3 13 10 0 4-4 4h-21q-4 0-4-5z`,c)+q(`M${x-9} ${y+1}h25q1 3-3 3h-19q-3 0-3-3z`,'#fff');
const C={1:['#ff7a2b','#c94a10','#ffe08a'],4:['#2f7cff','#1a4fc0','#9fd0ff'],7:['#1fae6a','#0f6f46','#b6f5d0']};
function cap(g,bk){const[c,d,l]=C[g];return bk?p('M30 40Q30 10 60 10 90 10 90 40 60 32 30 40z',c)+q('M62 12Q88 12 88 38L72 35Q76 20 62 12z',d,.8)+p('M50 36q10-4 20 0v5q-10-4-20 0z',d,3):p('M29 33Q31 6 60 6 89 6 91 33 60 21 29 33z',c)+q('M64 8Q87 9 89 30L74 26Q76 14 64 8z',d,.8)+p('M56 25Q80 21 103 33 104 39 98 39 78 31 57 33z',d)+p('M44 15l5-7 6 7-5 6z',l,2)}
function body(g,pose){const[c,d,l]=C[g],w=pose[0]=='w',b=pose=='w2',bk=pose[0]=='b',pt='#4a5488',pd='#343c68';let legs;
 if(pose=='s')legs=limb('M51 118 50 148',pt,13)+limb('M69 118 70 148',pt,13)+shoe(47,157,c)+shoe(70,157,c);
 else if(pose=='w1')legs=limb('M56 118 46 134 34 142',pd,13)+shoe(30,150,c)+limb('M64 118 74 134 76 148',pt,13)+shoe(76,156,c);
 else if(pose=='w2')legs=limb('M64 118 58 136 62 147',pd,13)+shoe(60,154,c)+limb('M56 118 62 134 56 148',pt,13)+shoe(54,157,c);
 else legs=(pose=='b1'?limb('M51 118 50 140',pd,13)+shoe(44,149,c)+limb('M69 118 70 150',pt,13)+shoe(68,158,c):limb('M69 118 70 140',pd,13)+shoe(68,149,c)+limb('M51 118 50 150',pt,13)+shoe(44,158,c));
 const pack=bk?'':p('M36 88q-12 4-12 18v10q0 8 9 8h10V86z','#b8743a')+q('M29 104h9v4h-9z','#ffe0a0');
 const armB=pose=='w1'?limb('M78 90 92 102 98 96',d,11)+hand(100,93):pose=='w2'?limb('M78 90 84 106 80 114',d,11)+hand(80,116):'';
 const torso=p('M46 80Q60 76 74 80 84 84 83 94L80 122Q60 128 40 122L37 94Q36 84 46 80z',c)+q('M72 80Q83 84 82 94L79 121 68 124Q74 104 68 80z',d,.8);
 const fr=bk?p('M42 84q18-6 36 0l3 28q-1 9-9 9H48q-8 0-9-9z','#b8743a')+p('M46 100h28v14q0 4-4 4H50q-4 0-4-4z','#9a5c2a',3)+q('M56 98h8v8h-8z','#ffd84a')+p('M43 84q17-10 34 0v8H43z','#d4934f',3):p('M50 78 60 92 70 78z','#fff',3)+q('M66 96h10v8H66z',l)+q('M40 118Q60 125 80 118V123Q60 129 40 123z','#3b3560')+q('M55 119h10v7H55z','#ffd84a');
 const armF=pose=='w1'?limb('M43 90 32 104 38 114',c,11)+hand(40,116):pose=='w2'?limb('M43 90 46 106 56 110',c,11)+hand(59,110):limb('M42 90 34 104 33 114',c,11)+hand(33,117)+limb('M78 90 86 104 87 114',c,11)+hand(87,117);
 const head=bk?p('M60 17A31 31 0 1 0 60.1 17z','#3a2a26')+cap(g,1):p('M29 44q-6-1-6 6t7 7zM91 44q6-1 6 6t-7 7z',S)+p('M60 17A31 31 0 1 0 60.1 17z',S);
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 125 174">${pack}${armB}${legs}${torso}${fr}${armF}${head}</svg>`}
window.HERO={body,cap:g=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 125 174">${cap(g)}</svg>`,
 face:()=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 125 174"><path d="M33 46Q36 24 60 22 84 24 87 46 76 34 60 34 44 34 33 46z" fill="#3a2a26"/><g fill="#1d1a38"><ellipse cx="52" cy="53" rx="4" ry="5.500"/><ellipse cx="74" cy="53" rx="4" ry="5.500"/></g><g fill="#fff"><circle cx="53.500" cy="51" r="1.500"/><circle cx="75.500" cy="51" r="1.500"/></g><path d="M56 65q7 6 14 0" fill="none" stroke="#a2492f" stroke-width="3" stroke-linecap="round"/><g fill="#ef9a7c" opacity=".5"><circle cx="44" cy="62" r="5"/><circle cx="81" cy="62" r="5"/></g></svg>`};
// 지도 물건
const pl=(d,f)=>p(d,f,5);
window.PROP={
 pool:`<svg viewBox="0 0 130 60"><ellipse cx="65" cy="32" rx="58" ry="24" fill="#8b92ab" stroke="${K}" stroke-width="5"/><ellipse cx="65" cy="28" rx="43" ry="14" fill="#58e0f5" stroke="${K}" stroke-width="4"/></svg>`,
 gem:`<svg viewBox="0 0 50 80">${p('M25 4 44 38 25 76 6 38z','#7be8ff')}<path d="M25 7 41 38 25 72z" fill="#2fb0dc"/></svg>`,
 chest:`<svg viewBox="0 0 70 62">${p('M8 32h54v26H8z','#a8622a')}${p('M8 32 14 12h42l6 20z','#d08a3a')}${q('M12 30 17 15h6l-4 15zM47 15h6l5 15h-6zM12 34h6v21h-6zM52 34h6v21h-6z','#ffd84a')}${p('M28 26h14v16H28z','#ffd84a')}</svg>`,
 chesto:`<svg viewBox="0 0 70 62">${p('M8 32 14 4h42l6 28z','#7a4a22')}${p('M8 32h54v26H8z','#a8622a')}${q('M12 34h6v21h-6zM52 34h6v21h-6z','#ffd84a')}${q('M14 30h42l-3-6H17z','#2a1608')}</svg>`,
 gate:`<svg viewBox="0 0 190 180">${p('M8 174 20 54 60 8h70l40 46 12 120z','#6b6a8c',6)}${q('M24 58 62 13h38L50 66z','#8f8eb4')}${q('M130 14 166 56 176 170h-24L140 60z','#4b4a66')}${p('M8 174l4-40 26-4 4 44zM182 174l-4-40-26-4-4 44z','#7d7ca2',4)}${p('M48 174 54 84 95 46l41 38 6 90z','#120b1c',6)}${p('M84 18h22l6 16-17 12-17-12z','#ffc93a',4)}</svg>`,
 port:`<svg viewBox="0 0 100 130"><ellipse cx="50" cy="66" rx="43" ry="58" fill="#7ba07e" stroke="${K}" stroke-width="5"/><ellipse cx="50" cy="66" rx="28" ry="42" fill="#2fbf6a" stroke="${K}" stroke-width="5"/></svg>`};
