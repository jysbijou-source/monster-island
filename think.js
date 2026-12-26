// 사고력 수학(괴물 대결의 수학)과 가로세로 낱말표
const GL=['●','▲','■','★'],nmj=(n,a,b)=>n+(jong(n)?a:b);
const cubeH=(r,c,m)=>{const h=[];for(let i=0;i<r;i++){h.push([]);for(let j=0;j<c;j++){const mx=Math.min(i?h[i-1][j]:m,j?h[i][j-1]:m);h[i].push(i+j==0?m:R(Math.max(0,mx-2),mx))}}return h};
const cubeQ=(r,c,m)=>{let h,s;do{h=cubeH(r,c,m);s=h.flat().reduce((a,b)=>a+b)}while(s<5||s>r*c*m-2);const v={v:['cube',h.map(x=>x.join('')).join('/')]};
 return R(0,1)?pk('쌓기나무는 모두 몇 개일까요?',s,`자리마다 쌓인 층수를 더해요. ${h.flat().filter(Boolean).join(' + ')} = ${s}`,[s-1,s+1,s-2,h.flat().filter(Boolean).length],v):pk(`몇 개를 더 쌓으면 가로 ${c}, 세로 ${r}, 높이 ${m}인 상자 모양이 될까요?`,r*c*m-s,`상자 모양은 ${r*c*m}개, 지금은 ${s}개. ${r*c*m} − ${s} = ${r*c*m-s}`,[r*c*m-s+1,r*c*m-s-1,s],v)};
const magic=k=>{let m=[2,7,6,9,5,1,4,3,8];for(let i=R(0,3);i--;)m=[6,3,0,7,4,1,8,5,2].map(j=>m[j]);if(R(0,1))m=[2,1,0,5,4,3,8,7,6].map(j=>m[j]);const a=R(0,k),t=P(k>3?[1,2,3]:[1]);m=m.map(x=>x*t+a);const L=P([[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]),q=P(L),full=P([[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]].filter(l=>!l.includes(q))),S=15*t+3*a,sh=new Set([...L,...full]);
 return pk('가로, 세로, 대각선의 합이 모두 같아요. ?는 얼마일까요?',m[q],`다 채워진 줄의 합은 ${S}. ${S} − ${L.filter(i=>i!=q).map(i=>m[i]).join(' − ')} = ${m[q]}`,[m[q]+t,m[q]-t,m[q]+2*t],{v:['mat',m.map((x,i)=>i==q?'?':sh.has(i)?x:'').join(','),3]})};
const bino=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const pathQ=L=>{const[c,r]=P(L),a=bino(c+r,r);return pk('집에서 학교까지 가장 짧은 길로 가는 방법은 모두 몇 가지?',a,`갈림길마다 왼쪽에서 오는 방법과 아래에서 오는 방법을 더해 가면 ${a}가지`,[a-1,a+2,c*r,c+r],{v:['path',c,r]})};
const sqQ=L=>{const[c,r]=P(L);let n=0,p=[];for(let k=1;k<=Math.min(c,r);k++){p.push((c-k+1)*(r-k+1));n+=p[k-1]}return pk('크고 작은 정사각형은 모두 몇 개일까요?',n,`작은 것부터 크기별로 세면 ${p.join(' + ')} = ${n}`,[c*r,c*r+1,n-1,n+2],{v:['sq',c,r]})};
const stick=k=>{const n=R(6,k),t=R(0,1),a=t?3*n+1:2*n+1;return pk(`성냥개비로 ${t?'정사각형':'삼각형'}을 옆으로 이어 붙여요. ${n}개를 만들려면 성냥개비가 몇 개 필요할까요?`,a,`처음 하나에 ${t?4:3}개, 그다음부터는 ${t?3:2}개씩. ${t?4:3} + ${t?3:2} × ${n-1} = ${a}`,[n*(t?4:3),a-1,a+(t?3:2)],{v:['stick',t?4:3,3]})};
const dayQ=()=>{const W='일월화수목금토',d=R(2,7),w=R(0,6),k=R(15,30),a=(w+k-d)%7;return mc(`이번 달 ${d}일은 ${W[w]}요일이에요. ${k}일은 무슨 요일일까요?`,W[a]+'요일',[1,2,6,3].map(j=>W[(a+j)%7]+'요일'),`${k-d}일 뒤예요. 7일마다 같은 요일이 돌아와요${(k-d)%7?`. 나머지 ${(k-d)%7}일만 더 세요`:''}.`)};
const oldG=(id)=>HARD.find(u=>u.id==id).gen;
const TH=[
H('1t1',1,'수학','규칙 찾기 탐정',1,()=>P([
 ()=>{const u=P([[0,1,1],[0,1,2],[0,0,1,2],[0,1,2,1],[0,1,0,2]]),g=mix(GL),n=R(7,9),q=[...Array(n)].map((_,i)=>g[u[i%u.length]]);return mc('? 자리에 올 모양은?',g[u[n%u.length]],g,`${u.map(i=>g[i]).join('')} 모양이 되풀이돼요.`,{v:['eq',q.join(' ')+' ?']})},
 ()=>{const a=R(3,8),b=R(1,a-2),s=R(3,12),q=[s];for(let i=0;i<6;i++)q.push(q[i]+(i%2?-b:a));return pk('규칙을 찾아 ?에 올 수를 구해요.',q[6],`${a} 커졌다가 ${b} 작아져요.`,[q[5]+a,q[6]+1,q[6]-2],{v:['eq',q.slice(0,6).join(' ')+' ?']})},
 ()=>{const u=P([[0,1,2],[0,1,1,2],[0,1,2,3]]),g=mix(GL),n=R(12,23);return mc(`이 모양이 계속 되풀이되면 ${n}번째 모양은?`,g[u[(n-1)%u.length]],g,`${u.length}개씩 되풀이돼요. ${n} ÷ ${u.length}의 나머지를 생각해요.`,{v:['eq',[...u,...u].map(i=>g[i]).join(' ')+' …']})}])()),
H('1t2',1,'수학','쌓기나무와 저울',2,()=>P([()=>cubeQ(2,P([2,3]),P([2,3])),()=>cubeQ(2,3,3),
 ()=>{const a=R(2,4),b=R(2,4),k=R(1,2);return pk(`● ${k}개는 ■ 몇 개와 무게가 같을까요?`,a*b*k,`● 1개 = ▲ ${a}개, ▲ 1개 = ■ ${b}개. 그래서 ● 1개 = ■ ${a*b}개`,[a+b,a*b*k+b,a*b*k-1],{v:['bal','●|'+'▲'.repeat(a),'▲|'+'■'.repeat(b)]})},
 ()=>{const x=R(2,6),c=R(1,5),n=P([2,3]);return pk('저울이 똑같이 수평이에요. ● 하나는 얼마일까요?',x,`양쪽에서 ${c}${jo(c,'을','를')} 빼면 ● ${n}개가 ${n*x}`,[x+1,x-1,x+c],{v:['bal','●'.repeat(n)+' '+c+'|'+(n*x+c)]})}])()),
H('1t3',1,'수학','모양 암호와 줄 서기',3,()=>P([
 ()=>{const a=R(3,12),b=R(2,12),[g,k]=mix(GL);return pk(`${k}는 얼마일까요?`,b,`${g} = ${a}이니까 ${k} = ${a+b} − ${a}`,[a,a+b,b+1],{v:['eq',`${g} + ${g} = ${2*a}`,`${g} + ${k} = ${a+b}`]})},
 ()=>{const m=P([2,3]),c=R(1,4),f=x=>m*x+c,x=mix([1,2,3,4,5,6]).slice(0,3),q=R(7,9);return pk('요술 상자의 규칙을 찾아요. ?는 얼마일까요?',f(q),`${m}배 한 다음 ${c}${jo(c,'을','를')} 더해요.`,[f(q)+1,q+f(x[0])-x[0],m*q],{v:['eq',...x.map(k=>`${k} → ${f(k)}`),`${q} → ?`]})},
 ()=>{const o=mix(['지우','서준','하린','도윤']),i=R(0,3),c=mix([`${nmj(o[2],'은','는')} ${o[1]} 바로 뒤에 섰어요.`,R(0,1)?`${nmj(o[3],'은','는')} 맨 뒤에 섰어요.`:`${nmj(o[0],'은','는')} 맨 앞에 섰고, ${nmj(o[3],'은','는')} ${o[1]}보다 뒤에 섰어요. ${nmj(o[3],'은','는')} 셋째가 아니에요.`]);return mc(`네 명이 한 줄로 섰어요. ${['맨 앞은','앞에서 둘째는','앞에서 셋째는','맨 뒤는'][i]} 누구일까요?`,o[i],o,`앞에서부터 ${o.join(', ')} 순서예요.`,{v:['text',c.join(' ')]})},
 ()=>{const a=mix(['토끼','곰','여우','사슴']);return mc(`${['가장 무거운','둘째로 무거운','가장 가벼운'][0]} 동물은?`,a[0],a,`무거운 순서는 ${a.join(', ')}예요.`.replace(/곰예요/,'곰이에요').replace(/사슴예요/,'사슴이에요'),{v:['text',mix([`${nmj(a[1],'은','는')} ${a[0]}보다 가벼워요.`,`${nmj(a[2],'은','는')} ${a[1]}보다 가벼워요.`,`${nmj(a[3],'은','는')} ${a[2]}보다 가벼워요.`]).join(' ')]})}])()),
H('1t4',1,'수학','빠짐없이 세기',4,()=>P([()=>sqQ([[2,2],[3,2],[3,3],[4,2]]),()=>pathQ([[2,1],[2,2],[3,1],[3,2]]),
 ()=>{const a=R(2,4),b=R(2,4);return pk(`모자 ${a}개와 신발 ${b}켤레가 있어요. 하나씩 골라 꾸미는 방법은 모두 몇 가지?`,a*b,`모자 하나마다 신발이 ${b}가지. ${a} × ${b} = ${a*b}`,[a+b,a*b+1,a*b-1])},
 ()=>{const z=R(0,1),d=mix([1,2,3,4,5,6,7,8,9]).slice(0,z?2:3),c=z?[0,...d]:d,s=[...c].sort();return pk(`숫자 카드 ${s.join(', ')} 가운데 2장을 뽑아 만들 수 있는 두 자리 수는 모두 몇 개?`,z?4:6,z?'0은 십의 자리에 올 수 없어요. 2 × 2 = 4':'십의 자리 3가지, 일의 자리 2가지. 3 × 2 = 6',[3,5,6,4,9])},
 ()=>{const k=R(2,5);return pk(`100원짜리와 50원짜리로 ${k*100}원을 내는 방법은 모두 몇 가지? (동전은 많이 있어요)`,k+1,`100원짜리를 0개부터 ${k}개까지 쓸 수 있어요.`,[k,k+2,2*k])},
 ()=>{const n=R(4,6);return pk(`${n}명이 서로 한 번씩 모두 악수해요. 악수는 모두 몇 번?`,n*(n-1)/2,`${Array.from({length:n-1},(_,i)=>n-1-i).join(' + ')} = ${n*(n-1)/2}`,[n*(n-1),n,n*(n-1)/2+1])}])()),
H('1t5',1,'수학','수수께끼 박사',5,()=>P([()=>magic(3),dayQ,()=>oldG('1h5')(),()=>oldG('1h5')(),()=>stick(8),
 ()=>{const n=R(4,8),c=R(2,5);return pk(`통나무 하나를 ${n}도막으로 잘라요. 한 번 자르는 데 ${c}분 걸리면 모두 몇 분 걸릴까요?`,(n-1)*c,`${n}도막을 만들려면 ${n-1}번 잘라요. ${n-1} × ${c} = ${(n-1)*c}`,[n*c,(n-1)*c+1])},
 ()=>{const f=R(3,8),b=R(3,8);return pk(`한 줄로 섰어요. 나는 앞에서 ${f}번째, 뒤에서 ${b}번째예요. 줄에 선 사람은 모두 몇 명?`,f+b-1,`나를 두 번 셌으니 ${f} + ${b} − 1 = ${f+b-1}`,[f+b,f+b+1,f+b-2])}])()),
H('4t1',4,'수학','암호와 쌓기나무',1,()=>P([()=>cubeQ(3,3,3),()=>stick(20),
 ()=>{const a=R(3,19),b=R(3,19),c=R(3,19);return pk('●는 얼마일까요?',a,`셋을 모두 더하면 ●▲■가 두 번씩이라 ●+▲+■ = ${a+b+c}. 여기서 ▲+■ = ${b+c}${jo(b+c,'을','를')} 빼요.`,[b,c,a+2],{v:['eq',`● + ▲ = ${a+b}`,`▲ + ■ = ${b+c}`,`● + ■ = ${a+c}`]})},
 ()=>{const m=R(3,6),c=R(-5,9)||4,f=x=>m*x+c,x=mix([2,3,4,5,6,7]).slice(0,3),q=R(9,14);return pk('요술 상자의 규칙을 찾아요. ?는 얼마일까요?',f(q),`${m}배 한 다음 ${Math.abs(c)}${jo(Math.abs(c),'을','를')} ${c>0?'더해요':'빼요'}.`,[m*q,f(q)+m,f(q)-m],{v:['eq',...x.map(k=>`${k} → ${f(k)}`),`${q} → ?`]})},
 ()=>{const a=R(1,4),b=R(2,6),q=[a,b];while(q.length<7)q.push(q[q.length-1]+q[q.length-2]);return pk('규칙을 찾아 ?에 올 수를 구해요.',q[6],'앞의 두 수를 더하면 다음 수가 돼요.',[q[5]*2,q[6]+a,q[6]-b],{v:['eq',q.slice(0,6).join(' ')+' ?']})}])()),
H('4t2',4,'수학','마방진과 주사위',2,()=>P([()=>magic(9),
 ()=>{const[c,r]=P([[3,2],[3,3],[4,2],[4,3]]),a=c*(c+1)/2*r*(r+1)/2;return pk('크고 작은 직사각형은 모두 몇 개일까요? (정사각형도 직사각형이에요)',a,`가로줄 고르기 ${c*(c+1)/2}가지 × 세로줄 고르기 ${r*(r+1)/2}가지 = ${a}`,[c*r,a-c,a+r],{v:['sq',c,r]})},
 ()=>{const n=R(3,5),k=R(1,6);return pk(`주사위는 마주 보는 두 면의 합이 7이에요. 주사위 ${n}개를 탑처럼 쌓았더니 맨 윗면이 ${k}. 겹친 면과 바닥 면의 눈을 모두 더하면?`,7*n-k,`위아래 면의 합은 7 × ${n} = ${7*n}. 보이는 윗면 ${k}${jo(k,'을','를')} 빼요.`,[7*n,7*n-k-7,7*n+k])},
 ()=>{const s=R(5,15);return pk('같은 모양은 같은 한 자리 수예요. ▲ + ■는 얼마일까요?',s,`▲■ + ■▲ = 11 × (▲ + ■)이니 ${11*s} ÷ 11 = ${s}`,[s+1,s-1,s+2],{v:['eq',`▲■ + ■▲ = ${11*s}`]})},
 ()=>{const a=R(3,8),k=R(0,2),f=[(x,y)=>x*y+x,(x,y)=>x*y-y,(x,y)=>x*2+y*3][k],e=[[2,5],[4,3],[6,7]],q=[a,R(8,9)];return pk(`새로운 약속 ◎예요. ${q[0]} ◎ ${q[1]} = ?`,f(...q),['앞의 수와 뒤의 수를 곱하고 앞의 수를 더해요.','두 수를 곱하고 뒤의 수를 빼요.','앞의 수의 2배와 뒤의 수의 3배를 더해요.'][k],[q[0]*q[1],q[0]+q[1],f(...q)+q[1]],{v:['eq',...e.map(([x,y])=>`${x} ◎ ${y} = ${f(x,y)}`)]})}])()),
H('4t3',4,'수학','거짓말쟁이와 길 찾기',3,()=>P([liar,liar,()=>pathQ([[3,2],[3,3],[4,2],[4,3]]),()=>sqQ([[4,3],[4,4],[5,3]]),()=>cubeQ(3,3,4),
 ()=>{const n=R(3,6),k=R(0,3),a=[(n-2)**3,6*(n-2)**2,12*(n-2),8][k];return pk(`작은 정육면체로 만든 가로, 세로, 높이 ${n}칸짜리 큰 정육면체의 겉면을 모두 색칠했어요. ${k?k+'면만':'한 면도 안'} 칠해진 작은 정육면체는 몇 개?`,a,['겉을 한 겹 벗기면 남는 속 부분이에요.','각 면의 가운데 부분이에요.','모서리에서 꼭짓점을 뺀 부분이에요.','꼭짓점에 있는 것이에요.'][k]+` ${a}개`,[8,12*(n-2),6*(n-2)**2,n*n].filter(x=>x!=a))},
 ()=>{const[n,a]=P([[3,1],[9,2],[27,3]]);return mc(`겉모습이 똑같은 구슬 ${n}개 중 1개만 조금 가벼워요. 양팔저울을 가장 적게 써서 반드시 찾으려면 몇 번?`,a+'번',['1번','2번','3번','4번','9번'],'세 묶음으로 똑같이 나누어 두 묶음을 비교하면 한 번에 3분의 1로 줄어요.')}])()),
H('4t4',4,'수학','수 조건 추리',4,()=>P([
 ()=>{const d=mix([1,2,3,4,5,6,7,8,9]).slice(0,3),c=[0,...d].sort(),mx=+[...c].reverse().join(''),s=[...c].slice(1),mn=+(s[0]+'0'+s.slice(1).join(''));return pk(`숫자 카드 ${c.join(', ')}${jo(c[3],'을','를')} 한 번씩 모두 써서 만든 가장 큰 네 자리 수와 가장 작은 네 자리 수의 차는?`,mx-mn,`${mx} − ${mn} = ${mx-mn}`,[mx-mn+90,mx-mn-9,mx-mn+100])},
 ()=>{let a,b,r,s,n;do{a=P([4,5,6,7]);b=P([5,7,8,9]);r=R(1,a-1);s=R(1,b-1);n=[...Array(90).keys()].map(i=>i+10).filter(x=>x%a==r&&x%b==s)}while(a==b||r==s||!n.length);return pk(`${a}${jo(a,'으로','로')} 나누면 ${r}${jo(r,'이','가')} 남고, ${b}${b==7||b==8?'로':jo(b,'으로','로')} 나누면 ${s}${jo(s,'이','가')} 남는 가장 작은 두 자리 수는?`.replace('7으로','7로'),n[0],`${n[0]} ÷ ${a}의 나머지는 ${r}, ${n[0]} ÷ ${b}의 나머지는 ${s}`,[n[0]+a,n[0]+b,Math.max(10,n[0]-a)])},
 ()=>{const k=P([5,7,9]),m=R(12,50),h=(k-1)/2;return pk(`연속하는 자연수 ${k}개를 더했더니 ${m*k}. 가장 작은 수는?`,m-h,`가운데 수는 ${m*k} ÷ ${k} = ${m}. 거기서 ${h} 작은 수예요.`,[m,m-h+1,m-k])},
 ()=>{const d=P([24,26,28,30]),x=R(6,9),y=d/2-x;return y<1?pk('1부터 20까지 더하면?',210,'양 끝을 짝지으면 21이 10쌍',[200,190]):pk(`아빠는 아들보다 ${d}살 많아요. 아빠 나이가 아들의 3배가 될 때 아들은 몇 살일까요?`,d/2,`나이 차 ${d}살이 아들 나이의 2배가 될 때예요. ${d} ÷ 2 = ${d/2}`,[d/2+2,d/2-2,d/2+1])},
 ()=>{const n=P([20,30,40,50]);return pk(`1 + 2 + 3 + … + ${n} = ?`,n*(n+1)/2,`양 끝을 짝지으면 ${n+1}${jo(n+1,'이','가')} ${n/2}쌍. ${n+1} × ${n/2} = ${n*(n+1)/2}`,[n*n/2,n*(n+1)/2+n/2,n*(n+1)/2-n/2])},()=>oldG('4h5')()])()),
H('4t5',4,'수학','탐정 최종 시험',5,()=>P([
 ()=>{const u=R(4,7),d=R(1,u-2),k=R(4,9),H_=u+(u-d)*k;return pk(`달팽이가 깊이 ${H_} m 우물에서 낮에 ${u} m 오르고 밤에 ${d} m 미끄러져요. 며칠째에 밖으로 나올까요?`,k+1,`하루에 ${u-d} m씩 ${k}일이면 ${H_-u} m. 다음 날 낮에 ${u} m를 올라 나와요.`,[Math.ceil(H_/(u-d)),k,k+2])},
 ()=>{const n=R(35,180),a=n<100?9+2*(n-9):189+3*(n-99);return pk(`책에 1쪽부터 ${n}쪽까지 번호를 써요. 숫자를 모두 몇 개 쓸까요?`,a,`한 자리 9개, 두 자리 ${n<100?`2 × ${n-9} = ${2*(n-9)}개`:`180개, 세 자리 ${3*(n-99)}개`}`,[2*n,a-9,a+9,n])},
 ()=>{const n=P([8,12,16,24,32]);return pk(`${n}팀이 지면 바로 탈락하는 시합을 해요. 우승 팀이 나올 때까지 경기는 모두 몇 번? (비기는 경기는 없어요)`,n-1,`한 경기마다 한 팀이 탈락해요. ${n-1}팀이 떨어져야 하니 ${n-1}번`,[n/2,n,n*(n-1)/2])},
 ()=>{const a=R(2,9),e=[1,2,3].map(k=>[a**k%10]),c=[];let x=a%10;while(!c.includes(x)){c.push(x);x=x*a%10}const n=R(20,60);return pk(`${a}${jo(a,'을','를')} ${n}번 곱한 수의 일의 자리 숫자는?`,c[(n-1)%c.length],`일의 자리는 ${c.join(', ')}${c.length>1?` ${c.length}개가`:'만'} 되풀이돼요.`,[...c,a,0,1,4,6])},
 ()=>{const L=R(2,5)*5,g=5,n=L*4*2/g;return pk(`한 변이 ${L*2} m인 정사각형 땅 둘레에 ${g} m 간격으로 나무를 심어요. 네 꼭짓점에도 심으면 모두 몇 그루?`,n,`둘레 ${L*8} m ÷ ${g} m = ${n}. 빙 둘러 심으면 간격 수와 나무 수가 같아요.`,[n+1,n+4,n-4])},
 ()=>oldG('4h5')(),liar])())];
// 범인 찾기: 답이 하나뿐인 문제만 냄
function liar(){for(;;){const N=mix(['지우','서준','하린','도윤','민아']).slice(0,3),s=N.map(()=>[R(0,2),R(0,1)]),k=R(1,2),ok=[0,1,2].filter(c=>s.filter(([w,no])=>(w==c)!=!!no).length==k);if(ok.length!=1||s.some(([w,no],i)=>w==i&&!no))continue;
 return mc(`한 명이 과자를 몰래 먹었어요. 셋 중 ${k==1?'한':'두'} 명만 참말을 해요. 과자를 먹은 친구는?`,N[ok[0]],N,`${nmj(N[ok[0]],'이','가')} 먹었다고 하면 참말이 딱 ${k}명이 돼요.`,{v:['text',s.map(([w,no],i)=>`${N[i]}: “${w==i?'나는':nmj(N[w],no?'은':'이',no?'는':'가')} ${no?'안 먹었어':'먹었어'}.”`).join('  ')]})}}
for(const u of HARD)if(u.s=='수학')u.old=1;
HARD.push(...TH);

/* 가로세로 낱말퍼즐 */
const CW1=WE1.concat(`apple|A red or green fruit. It is crunchy.
lemon|A yellow and very sour fruit.
snake|A long animal with no legs.
tiger|A big orange cat with black stripes.
horse|You can ride this animal.
sheep|We get wool from this animal.
robot|A machine that can move and work.
river|Water that runs to the sea.
cloud|It is white and floats in the sky.
bread|You make a sandwich with it.
night|It is dark. The moon comes out.
seven|One more than six.
eight|One more than seven.
green|The color of grass.
black|The color of the night sky.
clock|It tells you the time.
chair|You sit on it.
train|It runs on a track. Choo choo!
whale|The biggest animal in the sea.
queen|She wears a crown.
smile|You do this when you are happy.
nose|You smell with it.
ears|You hear with them.
tree|It has leaves and branches.
ant|A tiny insect that works hard.
egg|A chick comes out of it.
ice|Very cold and hard water.
owl|A bird that is awake at night.
nest|A bird's home.
rain|Water that falls from clouds.`.split('\n').map(x=>x.split('|')));
const CW4=WE4.concat(`desert|A very dry place with lots of sand.
planet|Earth is one. Mars is another.
castle|A king lived here long ago.
secret|Something you do not tell others.
forest|A large area full of trees.
search|To look for something carefully.
energy|You need this to run and play.
winner|The person who comes first.
doctor|A person who helps sick people.
answer|You give this to a question.
travel|To go to different places.
weather|Sunny, rainy or snowy.
problem|Something you need to solve.
library|You can borrow books here.
sailor|A person who works on a ship.
bright|Full of light.
honest|Always telling the truth.
gentle|Kind and soft.
escape|To get away from a place.
empty|With nothing inside.
ocean|A very big sea.
brave|Not afraid of danger.
noise|A loud sound.
cheap|Not expensive.
early|Not late.
enemy|Not a friend.
rescue|To save someone from danger.
treasure|Gold and jewels hidden by pirates.
tail|A monkey has a long one.
east|The sun rises here.
idea|Something you think of.
area|The size of a flat space.`.split('\n').map(x=>x.split('|')));
function cross(L,want,max){let best=null;for(let t=0;t<60&&!(best?.w.length>=want);t++){const S=mix(L.filter(x=>x[0].length<=max)),m={},W_=[];const get=(r,c)=>m[r+','+c];
 const fit=(w,r,c,d)=>{let x=0;const dr=d,dc=1-d;if(get(r-dr,c-dc)||get(r+dr*w.length,c+dc*w.length))return -1;for(let i=0;i<w.length;i++){const a=r+dr*i,b=c+dc*i,g=get(a,b);if(g){if(g!=w[i])return -1;x++}else if(get(a+dc,b+dr)||get(a-dc,b-dr))return -1}return x};
 const box=()=>{const k=Object.keys(m).map(s=>s.split(',').map(Number)),r=k.map(x=>x[0]),c=k.map(x=>x[1]);return[Math.min(...r),Math.min(...c),Math.max(...r),Math.max(...c)]};
 const put=(x,r,c,d)=>{[...x[0]].forEach((ch,i)=>m[(r+(d?i:0))+','+(c+(d?0:i))]=ch);W_.push({w:x[0],h:x[1],r,c,d})};put(S.find(x=>x[0].length>=5),0,0,0);
 for(const x of S){if(W_.length>=want)break;if(W_.some(y=>y.w==x[0]))continue;const o=[];for(const[k,ch]of Object.entries(m)){const[r,c]=k.split(',').map(Number);[...x[0]].forEach((q,i)=>{if(q==ch)for(const d of[0,1]){const r0=r-(d?i:0),c0=c-(d?0:i),f=fit(x[0],r0,c0,d);if(f>0&&f<x[0].length){const b=box(),r1=Math.max(b[2],r0+(d?x[0].length-1:0)),c1=Math.max(b[3],c0+(d?0:x[0].length-1));if(r1-Math.min(b[0],r0)<max&&c1-Math.min(b[1],c0)<max)o.push([r0,c0,d,f])}}})}if(o.length)put(x,...P(o))}
 if(!best||W_.length>best.w.length){const b=box();W_.forEach(x=>{x.r-=b[0];x.c-=b[1]});best={w:W_,R:b[2]-b[0]+1,C:b[3]-b[1]+1}}}
 const st=[...new Set(best.w.map(x=>x.r*100+x.c))].sort((a,b)=>a-b);best.w.forEach(x=>x.n=st.indexOf(x.r*100+x.c)+1);best.w.sort((a,b)=>a.n-b.n||a.d-b.d);return best}

/* 얼음 미로: 멈출 때까지 미끄러짐. 가장 짧은 답이 want번인 판만 냄 */
const DIR=[[-1,0],[0,1],[1,0],[0,-1]];
const slide=(M,p,d)=>{let r=p/M.n|0,c=p%M.n;for(;;){const a=r+DIR[d][0],b=c+DIR[d][1];if(a<0||b<0||a>=M.n||b>=M.n||M.b[a*M.n+b])break;r=a;c=b}return r*M.n+c};
const solve=(M,s)=>{const D_={[s]:[]},q=[s];while(q.length){const p=q.shift();for(let d=0;d<4;d++){const t=slide(M,p,d);if(!(t in D_)){D_[t]=[...D_[p],d];q.push(t)}}}return D_};
function maze(n,want){let best=null;for(let t=0;t<4000;t++){const M={n,b:Array.from({length:n*n},()=>Math.random()<.17?1:0)},s=R(0,n*n-1);if(M.b[s])continue;const D_=solve(M,s),g=Object.keys(D_).filter(k=>D_[k].length==want);if(g.length)return{...M,s,g:+P(g),par:want};const mx=Math.max(...Object.values(D_).map(x=>x.length));if(mx<want&&(!best||mx>best.par))best={...M,s,g:+Object.keys(D_).find(k=>D_[k].length==mx),par:mx}}return best}
