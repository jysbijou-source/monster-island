// 게임용 심화 문제와 낱말표. lv = 게임 단계(수학 1~5, 나머지 2~3)
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(n,d)=>{const k=gcd(n,d);n/=k;d/=k;return d==1?String(n):n>d?`${Math.floor(n/d)} ${n%d}/${d}`:`${n}/${d}`};
const dec=x=>String(+x.toFixed(4));
// 숫자 답에 그럴듯한 보기 붙이기
const pk=(q,a,e,w=[],x={})=>{a=+a;const o=[...w,a+10,a-10,a+1,a-1,a+2,a+20].filter(k=>k>=0&&k!==a&&Number.isInteger(k));return{q,a:String(a),c:mix([a,...mix([...new Set(o)].slice(0,4)).slice(0,3)].map(String)),e,...x}};
const H=(id,g,s,t,lv,x)=>({...U(id,g,s,t,[],x),lv});
const NM=()=>P(['지우','서준','하린','도윤','민아','시우']);

/* ── 낱말표 ── */
const HAN={1:'天하늘천 地땅지 人사람인 心마음심 花꽃화 草풀초 江강강 海바다해 春봄춘 夏여름하 秋가을추 冬겨울동 家집가 食먹을식 話말씀화 車수레차 電번개전 空빌공 氣기운기 道길도 前앞전 後뒤후 左왼좌 右오른우',
2:'風바람풍 雪눈설 強강할강 弱약할약 開열개 樹나무수 石돌석 陽볕양 淸맑을청 溫따뜻할온 速빠를속 夜밤야 晝낮주 朝아침조 野들야 園동산원 黃누를황 綠푸를록 讀읽을독 醫의원의 藥약약 遠멀원 近가까울근 勝이길승',
3:'雲구름운 雨비우 魚물고기어 馬말마 牛소우 島섬도 橋다리교 船배선 旅나그네려 熱더울열 寒찰한 敗패할패 善착할선 惡악할악 貯쌓을저 賣팔매 買살매 鐵쇠철 炭숯탄 黑검을흑 鼻코비 耳귀이 望바랄망 競다툴경'};
for(const k in HAN)HAN[k]=HAN[k].split(' ').map(x=>[x[0],x.slice(1,-1),x.slice(-1)]);
const IDI=`一石二鳥|일석이조|한 가지 일로 두 가지 이익을 얻음
十中八九|십중팔구|열 가운데 여덟이나 아홉, 거의 대부분
作心三日|작심삼일|굳게 먹은 마음이 사흘을 가지 못함
東問西答|동문서답|묻는 말과 상관없는 엉뚱한 대답
百發百中|백발백중|쏘는 대로 모두 맞음
大器晩成|대기만성|큰 사람은 늦게 이루어짐
以心傳心|이심전심|말하지 않아도 마음이 서로 통함
九死一生|구사일생|죽을 고비를 여러 번 넘기고 살아남
一心同體|일심동체|한마음 한 몸처럼 뭉침
自業自得|자업자득|자기가 한 일의 결과를 자기가 받음
有備無患|유비무환|미리 준비하면 걱정할 일이 없음
溫故知新|온고지신|옛것을 익혀 새것을 앎
苦盡甘來|고진감래|고생 끝에 즐거움이 옴
先見之明|선견지명|앞일을 미리 내다보는 지혜
馬耳東風|마이동풍|남의 말을 귀담아듣지 않음
竹馬故友|죽마고우|어릴 때부터 함께 놀며 자란 친구
燈下不明|등하불명|가까이 있는 것을 오히려 알지 못함
過猶不及|과유불급|지나친 것은 모자란 것과 같음
多多益善|다다익선|많으면 많을수록 더 좋음
我田引水|아전인수|자기에게만 이롭게 생각하거나 행동함`.split('\n').map(x=>x.split('|'));
const HW=`天地|천지|하늘과 땅
海風|해풍|바다에서 불어오는 바람
開花|개화|꽃이 핌
速讀|속독|빠르게 읽음
溫氣|온기|따뜻한 기운
強風|강풍|세게 부는 바람
遠近|원근|멀고 가까움
晝夜|주야|낮과 밤
前後|전후|앞과 뒤
左右|좌우|왼쪽과 오른쪽
賣買|매매|팔고 사는 일
鐵橋|철교|쇠로 만든 다리
勝敗|승패|이기고 지는 일
善惡|선악|착함과 악함
人魚|인어|몸의 반은 사람, 반은 물고기인 상상 속 존재
電車|전차|전기의 힘으로 다니는 차
風車|풍차|바람의 힘으로 돌아가는 장치
雨天|우천|비가 오는 날씨`.split('\n').map(x=>x.split('|'));
// 낱말 조각: [답, 힌트]
const WK1=`고슴도치|온몸이 뾰족한 가시로 덮인 동물
미끄럼틀|올라갔다가 앉아서 내려오는 놀이 기구
횡단보도|길을 건널 때 밟는 하얀 줄무늬 길
허수아비|논밭에서 새를 쫓으려고 세운 사람 모양
청개구리|엄마 말과 반대로만 했다는 옛이야기 속 동물
딱따구리|부리로 나무를 쪼아 구멍을 내는 새
세종대왕|한글을 만든 임금
나침반|남쪽과 북쪽을 알려 주는 물건
망원경|멀리 있는 것을 크게 보는 기구
돋보기|작은 글씨를 크게 보여 주는 유리
소나기|갑자기 세차게 내리다가 곧 그치는 비
번데기|애벌레가 나비가 되기 전의 모습
민들레|씨앗이 솜털을 달고 날아가는 노란 꽃
카멜레온|몸의 색을 바꾸는 도마뱀
보름달|음력 15일 밤에 뜨는 둥근 달
우체통|부칠 편지를 넣는 빨간 통
저금통|동전을 모아 두는 통
지렁이|비 온 뒤 땅 위로 나오는 길쭉한 동물
소화기|작은 불을 끌 때 쓰는 빨간 통
박물관|옛날 물건을 모아 보여 주는 곳
고드름|처마 끝에 거꾸로 매달린 얼음
두더지|땅속에 굴을 파고 사는 동물
달팽이|집을 등에 지고 느리게 기어가는 동물
비눗방울|비눗물을 불면 동글동글 날아가는 것
회전목마|빙글빙글 도는 말 모양 놀이 기구
우주비행사|로켓을 타고 우주로 가는 사람`.split('\n').map(x=>x.split('|'));
const WE1=`elephant|A very big animal with a long nose.
umbrella|You use it when it rains.
kitchen|We cook food in this room.
rainbow|You can see many colors in the sky after rain.
butterfly|It was a caterpillar before.
dinosaur|A huge animal that lived long, long ago.
breakfast|The first meal of the day.
pumpkin|A big orange vegetable for Halloween.
turtle|It is slow and has a hard shell.
library|A quiet place with many books.
snowman|You make it in winter with snowballs.
bridge|It helps you cross a river.
penguin|A bird that swims but cannot fly.
spider|It has eight legs and makes a web.
rocket|It flies to the moon.
pirate|He looks for treasure on a ship.
castle|A king and a queen live here.
giraffe|The tallest animal with a long neck.
pillow|You put your head on it when you sleep.
mirror|You see yourself in it.
teacher|This person helps you learn at school.
garden|Flowers and vegetables grow here.
winter|The season before spring.
monster|A scary creature in stories.
scissors|You cut paper with them.
blanket|It keeps you warm in bed.`.split('\n').map(x=>x.split('|'));
const WK4=IDI.map(x=>[x[1],x[2],x[0]]).concat(`희소성|원하는 것에 비해 자원이 부족한 상태
등고선|지도에서 높이가 같은 곳을 이은 선
민주주의|국민이 나라의 주인이 되는 정치
현미경|아주 작은 것을 크게 보는 기구
광합성|식물이 햇빛으로 양분을 만드는 일
원산지|어떤 물건이 처음 나온 곳
가속도|속도가 점점 빨라지는 정도
무궁무진|끝이 없고 다함이 없음
시치미|알면서 모르는 척할 때 '떼는' 것
오지랖|남의 일에 지나치게 나설 때 '넓다'고 하는 것
안성맞춤|요구하거나 생각한 것에 꼭 들어맞음
어처구니|너무 엉뚱해 기가 막힐 때 '없다'고 하는 것`.split('\n').map(x=>x.split('|')));
const WE4=`adventure|An exciting and sometimes dangerous trip.
neighbor|A person who lives next door.
dangerous|Not safe.
invisible|You cannot see it.
experiment|A scientist does this to test an idea.
earthquake|The ground shakes suddenly.
volcano|A mountain that can erupt.
temperature|How hot or cold something is.
favorite|The one you like the most.
language|Korean, English or Spanish, for example.
museum|You can see old and valuable things here.
island|Land with water all around it.
journey|A long trip from one place to another.
brilliant|Very bright or very smart.
ancient|Very, very old.
protect|To keep someone or something safe.
electricity|The power that turns on lights.
passenger|A person who rides in a bus or a plane.
curious|Wanting to know more about something.
generous|Happy to share with others.
mystery|Something that is hard to explain.
healthy|Strong and not sick.
environment|The air, water and land around us.
celebrate|To do something fun on a special day.
direction|North, south, left or right.
recycle|To use paper, glass or plastic again.`.split('\n').map(x=>x.split('|'));
// 짝꿍 카드(1학년 영어)
const PR=[null,'big small,hot cold,happy sad,up down,open close,fast slow,day night,old new,wet dry,long short,full empty,loud quiet',
'go went,eat ate,see saw,run ran,come came,make made,sing sang,swim swam,fly flew,buy bought,think thought,write wrote,give gave,take took',
'child children,mouse mice,tooth teeth,foot feet,man men,leaf leaves,knife knives,goose geese,person people,wolf wolves,baby babies,box boxes'].map(x=>x&&x.split(',').map(y=>y.split(' ')));
const PRT=['','반대말끼리 짝을 지어요','지금과 옛날 짝을 지어요 (go - went)','하나와 여럿 짝을 지어요 (tooth - teeth)'];

const HARD=[
/* ═════ 1학년 수학 ═════ */
H('1h1',1,'수학','받아올림과 받아내림',1,()=>P([
 ()=>{const a=R(1,7)*10+R(4,9),b=R(1,2)*10+R(6,9);return pk(`${a} + ${b} = ?`,a+b,`일의 자리에서 10을 올려요. ${a} + ${b} = ${a+b}`)},
 ()=>{const a=R(5,9)*10+R(0,4),b=R(1,4)*10+R(5,9);return pk(`${a} − ${b} = ?`,a-b,`십의 자리에서 10을 빌려 와요. ${a} − ${b} = ${a-b}`)},
 ()=>{const a=R(15,48),b=R(13,45);return pk(`${a} + □ = ${a+b}. □는?`,b,`${a+b} − ${a} = ${b}`)}])()),
H('1h2',1,'수학','세 자리 수와 구구단',2,()=>P([
 ()=>{const a=R(125,680),b=R(118,290);return pk(`${a} + ${b} = ?`,a+b,`${a} + ${b} = ${a+b}`,[a+b+100,a+b-100])},
 ()=>{const a=R(400,950),b=R(115,388);return pk(`${a} − ${b} = ?`,a-b,`${a} − ${b} = ${a-b}`,[a-b+100,a-b-100])},
 ()=>{const a=R(3,9),b=R(4,9);return pk(`${a} × ${b} = ?`,a*b,`${a}을 ${b}번 더하면 ${a*b}`.replace(/(\d)을/,(m,x)=>x+jo(x,'을','를')),[a*(b+1),a*(b-1)])},
 ()=>{const a=R(3,8),b=R(4,9);return pk(`문어 괴물은 다리가 ${a}개예요. 문어 괴물 ${b}마리의 다리는 모두 몇 개?`,a*b,`${a} × ${b} = ${a*b}`,[a*(b+1),a+b])},
 ()=>{const a=R(3,9),b=R(3,9);return pk(`${a} × □ = ${a*b}. □는?`,b,`${a} × ${b} = ${a*b}`,[b+1,b-1,b+2])}])()),
H('1h3',1,'수학','곱셈과 나눗셈 모험',3,()=>P([
 ()=>{const a=R(13,49),b=R(3,6);return pk(`${a} × ${b} = ?`,a*b,`${a-a%10} × ${b} = ${(a-a%10)*b}, ${a%10} × ${b} = ${a%10*b}. 더하면 ${a*b}`,[a*b+b,a*b-b])},
 ()=>{const b=R(3,9),q=R(4,9);return pk(`${b*q} ÷ ${b} = ?`,q,`${b} × ${q} = ${b*q}`,[q+1,q-1,q+2])},
 ()=>{const a=R(4,8),b=R(5,9),c=R(6,15);return pk(`구슬이 ${a}개씩 ${b}주머니 있어요. 동생에게 ${c}개를 주면 몇 개 남을까요?`,a*b-c,`${a} × ${b} = ${a*b}, ${a*b} − ${c} = ${a*b-c}`,[a*b,a*b+c])},
 ()=>{const b=R(3,6),q=R(4,8);return pk(`쿠키 ${b*q}개를 ${b}명이 똑같이 나누면 한 명이 몇 개씩 먹을까요?`,q,`${b*q} ÷ ${b} = ${q}`,[q+1,q-1,b])}])()),
H('1h4',1,'수학','두 번 생각하기',4,()=>P([
 ()=>{const a=R(6,9),b=R(6,9),c=R(15,48);return pk(`${a} × ${b} + ${c} = ?`,a*b+c,`곱셈 먼저! ${a*b} + ${c} = ${a*b+c}`,[a*b+c+a])},
 ()=>{const b=R(4,7),q=R(5,9),r=R(1,b-1);return pk(`사탕 ${b*q+r}개를 ${b}명이 똑같이 나누어 가졌어요. 몇 개가 남을까요?`,r,`${b} × ${q} = ${b*q}, ${b*q+r} − ${b*q} = ${r}`,[q,r+1,0,r+2])},
 ()=>{const a=R(7,9),d=R(26,33),k=R(4,9);return pk(`나는 ${a}살, 엄마는 ${a+d}살이에요. ${k}년 뒤에 엄마는 나보다 몇 살 더 많을까요?`,d,'둘 다 똑같이 나이를 먹으니 차이는 그대로예요.',[d+k,d-k])},
 ()=>{const h=R(2,8),m=P([20,30,40,50]),p=P([30,40,50]),t=h*60+m+p;return mc(`영화가 ${h}시 ${m}분에 시작해 ${p}분 동안 해요. 몇 시에 끝날까요?`,tm(t),[tm(t+10),tm(t-10),tm(t+60)],`${m}분 + ${p}분 = ${m+p}분${m+p>=60?`, 60분은 1시간이에요`:''}.`)},
 ()=>{const w=R(3,6),n=R(4,8);return pk(`의자 다리는 4개, 세발자전거 바퀴는 3개예요. 의자 ${w}개와 세발자전거 ${n}대의 다리와 바퀴를 모두 세면?`,4*w+3*n,`4 × ${w} = ${4*w}, 3 × ${n} = ${3*n}. 더하면 ${4*w+3*n}`,[4*w+3*n+3,4*w+3*n-4])}])()),
H('1h5',1,'수학','수수께끼 수학',5,()=>P([
 ()=>{const x=R(20,60),k=R(6,15);return pk(`어떤 수에 ${k}${jo(k,'을','를')} 더해야 하는데 잘못해서 뺐더니 ${x}${jo(x,'이','가')} 되었어요. 바르게 계산하면?`,x+2*k,`어떤 수는 ${x} + ${k} = ${x+k}. 바르게 하면 ${x+k} + ${k} = ${x+2*k}`,[x+k,x])},
 ()=>{const b=R(4,14),d=R(1,5)*2,a=b+d;return pk(`두 수를 더하면 ${a+b}, 큰 수에서 작은 수를 빼면 ${d}${jo(d,'이에요','예요')}. 큰 수는?`,a,`${a+b}에서 ${d}${jo(d,'을','를')} 빼고 반으로 나누면 작은 수 ${b}, 큰 수는 ${a}`,[b,a+d])},
 ()=>{const n=R(5,9),d=R(2,5);return pk(`길 한쪽에 나무 ${n}그루를 ${d} m 간격으로 심었어요. 첫 나무에서 마지막 나무까지는 몇 m?`,(n-1)*d,`나무가 ${n}그루면 사이는 ${n-1}칸. ${n-1} × ${d} = ${(n-1)*d}`,[n*d,(n+1)*d])},
 ()=>{const a=R(1,4),k=R(4,6);return pk(`${[1,2,3,4].map(i=>a+k*(i-1)*i/2).join(', ')}, □. □에 올 수는?`,a+k*10,`차이가 ${k}, ${2*k}, ${3*k}로 커져요. 다음은 ${4*k}를 더해요.`,[a+k*9,a+k*6+3*k])},
 ()=>{const c=R(2,5),h=R(3,6);return pk(`닭과 토끼가 모두 ${c+h}마리, 다리는 모두 ${2*h+4*c}개예요. 토끼는 몇 마리?`,c,`모두 닭이면 다리는 ${2*(c+h)}개. 모자란 ${2*c}개를 2씩 나누면 토끼 ${c}마리`,[h,c+1,c+2])},
 ()=>{const a=R(112,235),b=R(3,4);return pk(`${a} × ${b} = ?`,a*b,`${a} × ${b} = ${a*b}`,[a*b+100,a*b-b])}])()),
/* ═════ 4학년 수학 ═════ */
H('4h1',4,'수학','혼합 계산과 거꾸로 풀기',1,()=>P([
 ()=>{const a=R(12,38),b=R(13,29),c=R(3,8),d=R(15,60);return pk(`(${a} + ${b}) × ${c} − ${d} = ?`,(a+b)*c-d,`${a+b} × ${c} = ${(a+b)*c}, 여기서 ${d}${jo(d,'을','를')} 빼요.`,[a+b*c-d,(a+b)*c+d])},
 ()=>{const d=R(12,38),q=R(11,24),r=R(1,d-1),n=d*q+r;return pk(`어떤 수에 ${d}${jo(d,'을','를')} 곱할 것을 잘못하여 나누었더니 몫 ${q}, 나머지 ${r}. 바르게 계산하면?`,n*d,`어떤 수는 ${d} × ${q} + ${r} = ${n}. ${n} × ${d} = ${n*d}`,[n,n*d+d,n*d-d])},
 ()=>{const a=R(6,14),b=R(4,9),c=R(3,9);return pk(`${a*b} ÷ ${b} + ${c} × ${b} = ?`,a+c*b,`나눗셈과 곱셈 먼저: ${a} + ${c*b}`,[(a+c)*b])}])()),
H('4h2',4,'수학','약수와 배수, 분수의 덧셈',2,()=>P([
 ()=>{const g=P([4,6,8,9,12]),[a,b]=P([[2,3],[3,4],[3,5],[4,5],[2,5]]);return pk(`${g*a}${jo(g*a,'과','와')} ${g*b}의 최대공약수는?`,g,`${g*a} = ${g} × ${a}, ${g*b} = ${g} × ${b}`,[g/ (g%2?3:2),g*2,g*a*b])},
 ()=>{const[a,b]=P([[8,12],[12,18],[15,20],[14,21],[16,24],[9,15]]);return pk(`${a}분마다 오는 버스와 ${b}분마다 오는 버스가 방금 같이 출발했어요. 다시 같이 출발하는 것은 몇 분 뒤?`,lcm(a,b),`${a}${jo(a,'과','와')} ${b}의 최소공배수는 ${lcm(a,b)}`,[a*b,a+b,lcm(a,b)*2])},
 ()=>fa(P([[2,3],[3,4],[2,5],[4,6],[3,6]]),1),
 ()=>{const a=R(125,985)/100,b=R(15,68)/10,s=dec(a+b);return mc(`${dec(a)} + ${dec(b)} = ?`,s,[dec(a+b/10),dec(a+b+.1),dec(a+b-.1),dec(a+b+1)],'소수점 자리를 맞추어 더해요.')},
 ()=>{const n=P([24,36,48,60,72]),k=[...Array(n)].filter((_,i)=>n%(i+1)==0).length;return pk(`${n}의 약수는 모두 몇 개?`,k,`1부터 차례로 짝을 지어 찾아요. 모두 ${k}개`,[k-1,k-2,k+2])}])()),
H('4h3',4,'수학','분수·소수·넓이',3,()=>P([
 ()=>fa(P([[4,6],[6,8],[5,6],[3,8],[6,9],[4,10]]),R(0,1)?1:-1),
 ()=>{const a=R(12,48)/10,b=R(3,9)/10,s=dec(a*b);return mc(`${dec(a)} × ${dec(b)} = ?`,s,[dec(a*b*10),dec(a*b/10),dec(a*b+.1)],`${Math.round(a*10)} × ${Math.round(b*10)} = ${Math.round(a*b*100)}, 여기서 소수점을 두 자리 옮겨요.`)},
 ()=>{const b=R(3,9)*2,h=R(5,13);return pk(`밑변 ${b} cm, 높이 ${h} cm인 삼각형의 넓이는 몇 cm²?`,b*h/2,`${b} × ${h} ÷ 2 = ${b*h/2}`,[b*h,b+h])},
 ()=>{const a=R(3,8),b=a+R(1,5)*2,h=R(4,10);return pk(`윗변 ${a} cm, 아랫변 ${b} cm, 높이 ${h} cm인 사다리꼴의 넓이는 몇 cm²?`,(a+b)*h/2,`(${a} + ${b}) × ${h} ÷ 2 = ${(a+b)*h/2}`,[(a+b)*h,a*b])},
 ()=>{const a=R(2,5),d=P([5,6,7,8,9]),n=P([1,2,3,4].filter(k=>k<d&&gcd(k,d)==1)),m=P([4,6,8,10]);return mc(`${n}/${d} × ${m} = ?`,fr(n*m,d),[fr(n,d*m),fr(n*m+1,d),fr(n+m,d),fr(n*m+d,d)],`분자에 ${m}${jo(m,'을','를')} 곱해요. ${n*m}/${d}`)}])()),
H('4h4',4,'수학','비율·평균·빠르기',4,()=>P([
 ()=>{const p=P([15,20,25,30,35,40]),n=R(2,12)*2000;return pk(`${n}원짜리 장난감을 ${p}% 할인해요. 얼마에 살 수 있을까요?`,n*(100-p)/100,`할인 금액은 ${n*p/100}원이에요.`,[n*p/100,n*(100-p)/100+1000,n*(100-p)/100-1000])},
 ()=>{const x=R(78,90),a=[R(-3,8),R(-3,8),R(-3,8)],n=a.map(k=>x+k),v=x*4-n.reduce((p,q)=>p+q);return pk(`세 번의 점수가 ${n.join('점, ')}점이에요. 네 번의 평균이 ${x}점이 되려면 네 번째는 몇 점?`,v,`${x} × 4 = ${x*4}, 여기서 ${x*4-v}${jo(x*4-v,'을','를')} 빼요.`,[x])},
 ()=>{const v=R(5,9)*10,h=P([1.5,2.5,3.5]);return pk(`한 시간에 ${v} km를 가는 차가 ${Math.floor(h)}시간 30분 동안 가면 몇 km?`,v*h,`30분은 0.5시간. ${v} × ${h} = ${v*h}`,[v*Math.floor(h),v*Math.ceil(h),v*h+v/10])},
 ()=>{const[a,b]=P([[2,3],[3,4],[3,5],[4,5],[2,7]]),k=R(4,12);return pk(`구슬 ${(a+b)*k}개를 형과 동생이 ${b} : ${a}로 나누면 형은 몇 개?`,b*k,`한 몫은 ${k}개, 형은 ${b}몫이에요.`,[a*k,b*k+k])}])()),
H('4h5',4,'수학','수학 탐정',5,()=>P([
 ()=>{const c=R(7,19),h=R(8,21);return pk(`오토바이(바퀴 2개)와 자동차(바퀴 4개)가 ${c+h}대, 바퀴는 ${2*h+4*c}개. 자동차는 몇 대?`,c,`모두 오토바이면 바퀴 ${2*(c+h)}개. 모자란 ${2*c}개를 2로 나누면 ${c}대`,[h,c+2])},
 ()=>{const m=R(15,60);return pk(`연속하는 다섯 자연수의 합이 ${m*5}예요. 가장 큰 수는?`,m+2,`가운데 수는 ${m*5} ÷ 5 = ${m}. 가장 큰 수는 ${m+2}`,[m,m+4,m+5])},
 ()=>{const n=R(6,12);return pk(`${n}명이 서로 한 번씩 모두 악수하면 악수는 몇 번?`,n*(n-1)/2,`${n} × ${n-1} ÷ 2 = ${n*(n-1)/2}`,[n*(n-1),n*n/2|0])},
 ()=>{const[a,b,t]=P([[3,6,2],[4,12,3],[10,15,6],[6,12,4],[5,20,4]]);return pk(`수영장을 A 호스로 채우면 ${a}시간, B 호스로 채우면 ${b}시간 걸려요. 두 개를 함께 쓰면 몇 시간?`,t,`한 시간에 1/${a} + 1/${b} = 1/${t}만큼 차요.`,[(a+b)/2|0,a+b,t+1,t+2])},
 ()=>{const h=P([2,4,7,8,10]),m=30,x=Math.abs(30*h+15-180);return pk(`시계가 ${h}시 30분일 때 두 바늘이 이루는 작은 쪽 각은 몇 도?`,Math.min(x,360-x),`짧은바늘은 ${h}과 ${h+1}의 한가운데에 있어요. 숫자 한 칸은 30°`.replace(/(\d+)과/,(z,k)=>k+jo(k,'과','와')),[Math.min(x,360-x)+15,Math.min(x,360-x)-15,Math.min(x,360-x)+30])},
 ()=>{const n=R(3,6);return pk(`서로 다른 모자 ${n}개, 옷 ${n+1}벌, 신발 2켤레가 있어요. 하나씩 골라 입는 방법은 모두 몇 가지?`,n*(n+1)*2,`${n} × ${n+1} × 2 = ${n*(n+1)*2}`,[n+n+1+2,n*(n+1)])}])()),
/* ═════ 1학년 국어·영어·탐구 ═════ */
H('1k8',1,'국어','헷갈리는 말 잡기',2,`
바르게 쓴 것은?|떡볶이|떡볶기|떡복이|떡뽁이|떡을 볶은 음식이라 ‘볶’을 써요.
바르게 쓴 것은?|깨끗이|깨끗히|깨끄시|깻끗이|‘깨끗이’가 바른 말이에요.
바르게 쓴 것은?|설거지|설겆이|설것이|설거짓|‘설거지’가 바른 말이에요.
‘문을 ____ 주세요.’ 잠그지 않고 닫을 때 바른 말은?|닫아|닫어|다다|닽아|‘닫다’는 ‘닫아’로 바뀌어요.
‘연필을 책상 위에 ____.’|놓았다|놨았다|노았다|녿았다|‘놓다’의 받침 ㅎ을 살려 써요.
‘나는 매운 것을 ____ 먹는다.’|못|몯|못해|않|할 수 없을 때 ‘못’을 써요.
‘형이 나보다 키가 ____.’|크다|많다|길다|넓다|키는 크다, 작다로 말해요.
‘우리 가족은 모두 네 ____.’|명|마리|권|대|사람은 ‘명’으로 세요.
책을 세는 말은?|권|마리|송이|켤레|책 한 권, 두 권
신발 두 짝을 세는 말은?|켤레|송이|자루|그루|신발 한 켤레
나무를 세는 말은?|그루|송이|마리|장|나무 한 그루
연필을 세는 말은?|자루|그루|채|포기|연필 한 자루
‘기쁘다’와 반대인 말은?|슬프다|즐겁다|신나다|웃기다|기쁘다 ↔ 슬프다
‘시끄럽다’와 반대인 말은?|조용하다|빠르다|무섭다|어둡다|시끄럽다 ↔ 조용하다
‘발이 넓다’는 무슨 뜻일까요?|아는 사람이 많다|발이 크다|신발이 많다|잘 달린다|‘발이 넓다’는 아는 사람이 많다는 말이에요.
‘귀가 얇다’는 무슨 뜻일까요?|남의 말을 쉽게 믿는다|귀가 작다|잘 안 들린다|귀가 아프다|남의 말에 쉽게 마음이 바뀐다는 말이에요.
‘원숭이도 나무에서 떨어진다’의 뜻은?|잘하는 사람도 실수할 때가 있다|원숭이는 나무를 싫어한다|나무는 위험하다|높은 곳이 좋다|누구나 실수할 수 있다는 속담이에요.
‘낮말은 새가 듣고 밤말은 쥐가 듣는다’의 뜻은?|말을 조심해야 한다|새와 쥐는 친구다|밤에는 자야 한다|동물은 귀가 밝다|아무도 없는 데서도 말을 조심하라는 뜻이에요.`),
H('1k9',1,'국어','이야기 탐정',3,`
@토끼는 당근 밭에 갔다가 빈손으로 돌아왔어요. 흙에는 커다란 발자국이 있었어요. 그날 저녁, 곰은 배가 불러 저녁을 먹지 않았어요.
당근을 먹은 것은 누구일까요?|곰|토끼|사슴|다람쥐|커다란 발자국과 부른 배가 단서예요.
토끼의 기분은 어땠을까요?|속상했다|배불렀다|졸렸다|신났다|당근을 하나도 얻지 못했어요.
@민호는 우산을 접고 신발을 털었어요. 양말까지 축축했지요. 엄마가 수건과 따뜻한 코코아를 가져다주셨어요.
밖의 날씨는 어땠을까요?|비가 왔다|맑았다|무척 더웠다|안개만 끼었다|우산과 젖은 양말이 단서예요.
엄마는 왜 따뜻한 코코아를 주셨을까요?|민호가 추울까 봐|민호의 생일이라서|코코아가 남아서|민호가 화나서|비에 젖으면 몸이 차가워져요.
@개미가 물에 빠졌어요. 비둘기가 나뭇잎을 떨어뜨려 주었어요. 며칠 뒤 사냥꾼이 비둘기를 겨누자, 개미가 사냥꾼의 발을 꽉 물었어요.
비둘기가 나뭇잎을 떨어뜨린 까닭은?|개미가 타고 나오게 하려고|집을 지으려고|개미를 맞히려고|나뭇잎이 무거워서|나뭇잎은 개미에게 배가 되었어요.
개미가 사냥꾼을 문 까닭은?|비둘기를 구하려고|배가 고파서|장난을 치려고|길을 물으려고|도움을 준 비둘기에게 은혜를 갚았어요.
이 이야기에 어울리는 말은?|도움은 돌아온다|천천히 하면 이긴다|욕심을 부리면 안 된다|거짓말은 나쁘다|서로 도운 이야기예요.
@수지는 케이크에 초를 여덟 개 꽂았어요. 그런데 동생이 말했어요. “누나, 작년에는 일곱 개였는데!” 수지는 후 하고 촛불을 껐어요.
오늘은 무슨 날일까요?|수지의 생일|동생의 생일|설날|졸업식|수지가 촛불을 껐어요.
수지는 몇 살이 되었을까요?|여덟 살|일곱 살|아홉 살|열다섯 살|초의 개수가 나이를 알려 줘요.
@얼음 가게 아저씨는 여름이 되면 노래를 불러요. 겨울이 오면 한숨을 쉬지요. 군고구마 가게 아주머니는 거꾸로예요.
군고구마 아주머니가 노래를 부르는 때는?|겨울|여름|봄|날마다|추울 때 군고구마가 잘 팔려요.
얼음 가게 아저씨가 여름에 노래하는 까닭은?|얼음이 잘 팔려서|시원해서|방학이라서|고구마를 먹어서|더우면 얼음을 많이 사요.`),
H('1e8',1,'영어','English word power',2,`
I ____ to the zoo yesterday.|went|go|goes|going|yesterday(어제)라서 went를 써요.
She ____ milk every morning.|drinks|drink|drank|drinking|She 뒤에는 drinks를 써요.
There are three ____ in the yard.|puppies|puppy|puppys|puppyes|puppy의 여럿은 puppies예요.
A whale is ____ than a dog.|bigger|big|biggest|more big|둘을 비교할 때는 bigger를 써요.
The cat is hiding ____ the bed.|under|eat|happy|run|under는 '아래에'예요.
What is the opposite of "heavy"?|light|dark|hard|big|heavy(무거운) ↔ light(가벼운)
What is the opposite of "asleep"?|awake|sleepy|quiet|tired|asleep(잠든) ↔ awake(깨어 있는)
Which one is NOT an animal?|carrot|camel|crab|crow|carrot은 당근이에요.
Which word rhymes with "light"?|kite|lit|late|lift|light와 kite는 끝소리가 같아요.
Which word rhymes with "bear"?|chair|beer|ear|bar|bear와 chair는 끝소리가 같아요.
What do you do with your ears?|listen|smell|taste|chew|귀로는 들어요.
Which month comes after March?|April|May|February|June|March, April, May
How many days are in two weeks?|fourteen|seven|twelve|twenty|7 + 7 = 14
A baby cat is called a ____.|kitten|puppy|calf|duckling|아기 고양이는 kitten이에요.
I am ____ because I didn't eat lunch.|hungry|full|sleepy|angry bird|점심을 안 먹어서 배고파요.
Please be ____. The baby is sleeping.|quiet|loud|noisy|fast|아기가 자니까 조용히 해요.`),
H('1e9',1,'영어','Story detective',3,`
@Mia put on her boots and gloves. She took a carrot from the kitchen and ran outside. "This will be a great nose!" she said.
What is Mia going to make?|a snowman|a salad|a cake|a sandcastle|Boots, gloves and a carrot nose!
What is the weather like?|cold and snowy|hot and sunny|warm and rainy|hot and windy|장갑과 눈사람이 단서예요.
@Leo's dog, Max, was very quiet. Leo's shoe was gone. Leo looked under the sofa. There was Max, chewing something!
What was Max chewing?|Leo's shoe|a bone|the sofa|a ball|사라진 신발이 단서예요.
Why was Max quiet?|He was busy chewing.|He was sick.|He was outside.|He was sleeping.|chewing은 '씹는 중'이에요.
@Grandma's glasses were missing. She looked on the table, in her bag, and under her bed. Then Sam laughed. "Grandma, touch your head!"
Where were the glasses?|on her head|in her bag|under the bed|on the table|Sam이 머리를 만져 보라고 했어요.
Why did Sam laugh?|He saw the glasses.|He took the glasses.|He was sad.|He lost his bag.|Sam은 안경이 어디 있는지 봤어요.
@The turtle was slow, but he never stopped. The rabbit was fast, but he took a nap under a tree. When he woke up, the turtle was at the finish line.
Who won the race?|the turtle|the rabbit|the tree|nobody|거북이가 먼저 결승선에 도착했어요.
Why did the rabbit lose?|He fell asleep.|He was slow.|He got lost.|He was hurt.|took a nap은 '낮잠을 잤다'예요.
What can we learn?|Don't give up.|Sleep a lot.|Run alone.|Don't race.|거북이는 끝까지 포기하지 않았어요.
@Tom has two red apples and three green apples. He gives one red apple to Amy. Amy says, "Thank you! Red is my favorite."
How many apples does Tom have now?|four|five|three|one|2 + 3 - 1 = 4
What color does Amy like best?|red|green|yellow|blue|favorite은 '가장 좋아하는'이에요.`),
H('1s9',1,'사회·과학','꼬마 과학자',2,`
물에 뜨는 것은?|나무토막|쇠못|돌멩이|동전|나무는 물보다 가벼워서 떠요.
그림자가 가장 긴 때는?|해가 질 무렵|한낮|비 오는 날|한밤중|해가 낮게 있을수록 그림자가 길어요.
지구가 혼자 한 바퀴 도는 데 걸리는 시간은?|하루|한 달|일 년|한 시간|그래서 낮과 밤이 생겨요.
태양 둘레를 도는 것은?|지구|북두칠성|구름|비행기|지구는 1년에 한 바퀴 돌아요.
거미의 다리는 몇 개일까요?|8개|6개|10개|4개|거미는 곤충이 아니에요. 곤충은 다리가 6개예요.
알을 낳지 않고 새끼를 낳는 동물은?|돌고래|펭귄|악어|거북|돌고래는 바다에 사는 포유류예요.
소리가 전해지지 않는 곳은?|우주|물속|교실|운동장|우주에는 소리를 전해 줄 공기가 없어요.
공룡 뼈가 돌처럼 굳은 것은?|화석|보석|숯|소금|화석으로 옛날 생물을 알 수 있어요.
씨앗이 바람을 타고 퍼지는 식물은?|민들레|수박|감|도토리|민들레 씨앗에는 솜털이 있어요.
달의 모양이 바뀌어 보이는 까닭은?|햇빛을 받는 부분이 다르게 보여서|달이 녹아서|구름이 먹어서|달이 여러 개라서|달은 늘 둥글지만 빛나는 쪽이 다르게 보여요.
세계에서 가장 넓은 바다는?|태평양|대서양|인도양|북극해|태평양이 가장 넓어요.
펭귄이 사는 남극은 어떤 곳일까요?|얼음으로 덮인 땅|뜨거운 사막|나무가 많은 숲|큰 도시|남극은 얼음에 덮인 대륙이에요.
피라미드로 유명한 나라는?|이집트|프랑스|브라질|미국|피라미드는 옛 이집트 왕의 무덤이에요.
거북선으로 바다를 지킨 장군은?|이순신|강감찬|을지문덕|김유신|이순신 장군은 임진왜란 때 바다를 지켰어요.
무지개가 생기려면 필요한 것은?|햇빛과 물방울|눈과 얼음|달빛과 별|바람과 모래|햇빛이 물방울을 지나며 여러 색으로 나뉘어요.`),
/* ═════ 4학년 국어·영어·사회·과학·한자 ═════ */
H('4k8',4,'국어','말의 달인',2,`
‘손을 떼다’의 뜻은?|하던 일을 그만두다|손을 씻다|물건을 놓치다|도움을 주다|그 일과 관계를 끊는다는 말이에요.
‘발 벗고 나서다’의 뜻은?|적극적으로 나서다|신발을 벗다|몰래 떠나다|천천히 걷다|열심히 돕는 모습이에요.
‘눈 깜짝할 사이’의 뜻은?|매우 짧은 동안|무서운 순간|졸린 때|밤새도록|아주 짧은 시간을 말해요.
‘간이 크다’의 뜻은?|겁이 없고 대담하다|많이 먹는다|건강하다|욕심이 없다|반대로 겁이 많으면 ‘간이 작다’고 해요.
‘입이 무겁다’의 뜻은?|비밀을 잘 지킨다|말을 못 한다|음식을 많이 먹는다|화가 났다|함부로 말하지 않는다는 뜻이에요.
‘벼는 익을수록 고개를 숙인다’의 뜻은?|훌륭할수록 겸손하다|가을은 덥다|벼는 약하다|늙으면 힘들다|많이 아는 사람일수록 겸손하다는 속담이에요.
‘우물 안 개구리’는 어떤 사람일까요?|보고 들은 것이 적은 사람|수영을 잘하는 사람|물을 아끼는 사람|노래를 잘하는 사람|세상이 넓은 줄 모른다는 말이에요.
바르게 쓴 문장은?|이따가 만나자.|있다가 만나자, 조금 뒤에.|이따가 집에 이따.|있따가 만나자.|‘조금 뒤에’라는 뜻은 ‘이따가’예요.
‘학생____ 학생답게 행동해야 한다.’|으로서|으로써|으로소|으로 써서|신분이나 자격에는 ‘(으)로서’를 써요.
‘대화____ 문제를 풀었다.’|로써|로서|로소|써로|수단이나 방법에는 ‘(으)로써’를 써요.
바르게 쓴 것은?|금세|금새|금쎄|금쇄|‘금시에’가 줄어든 말이라 ‘금세’예요.
바르게 쓴 것은?|왠지|웬지|왼지|왠쥐|‘왜인지’가 줄어든 말이에요.
‘이게 ____ 떡이야!’|웬|왠|왼|왜|‘어찌 된’이라는 뜻은 ‘웬’이에요.
‘물건 값을 ____.’|치렀다|치뤘다|칠었다|치루었다|기본형은 ‘치르다’예요.
‘문제의 답을 ____.’ 정답을 골라냈을 때|맞혔다|맞췄다|마쳤다|맟혔다|정답을 고르는 것은 ‘맞히다’예요.
‘할아버지께서 ____.’|진지를 잡수신다|밥을 먹는다|밥을 드신다요|진지를 먹는다|어른께는 높임말을 써요.
‘새 기술을 개발했다’에서 ‘개발’의 뜻은?|새로 만들어 냄|오래 보관함|몰래 숨김|비싸게 팖|새것을 연구해 만들어 낸다는 뜻이에요.
‘그는 약속을 지키지 않아 신용을 잃었다.’에서 ‘신용’의 뜻은?|믿음|돈|신발|건강|믿고 맡길 수 있는 마음이에요.`),
H('4k9',4,'국어','추리 독해',3,`
@갈라파고스 제도의 핀치 새들은 섬마다 부리 모양이 다르다. 딱딱한 씨앗이 많은 섬의 핀치는 부리가 두껍고, 선인장 꽃이 많은 섬의 핀치는 부리가 길고 뾰족하다.
부리 모양이 다른 까닭으로 알맞은 것은?|먹이가 달라서|나이가 달라서|날씨가 추워서|깃털 색이 달라서|섬마다 있는 먹이에 알맞은 부리예요.
나무 속 벌레가 주된 먹이인 섬이라면 부리는 어떨까요?|가늘고 긴 부리|두껍고 짧은 부리|부리가 없다|넓적한 부리|좁은 틈의 벌레를 꺼내려면 가늘고 길어야 해요.
@조선 시대에는 얼음을 겨울에 강에서 잘라 석빙고나 창고에 넣어 두었다. 얼음 사이에는 볏짚을 채워 여름까지 녹지 않게 했다. 여름에 얼음을 나누어 주는 것은 나라에서 정한 큰일이었다.
볏짚을 채운 까닭은?|바깥의 열을 막으려고|얼음을 꾸미려고|얼음을 빨리 녹이려고|소에게 먹이려고|볏짚은 열이 잘 드나들지 못하게 해요.
글에서 짐작할 수 있는 것은?|여름 얼음은 귀했다|누구나 얼음을 만들었다|냉장고가 있었다|겨울에 얼음이 귀했다|나라에서 나누어 줄 만큼 귀했어요.
@어느 마을에서 쓰레기통을 늘렸는데 쓰레기가 줄지 않았다. 그래서 쓰레기통 옆에 농구 골대를 붙였다. 사람들은 놀이하듯 쓰레기를 넣기 시작했고, 바닥의 쓰레기가 절반으로 줄었다.
마을이 성공한 까닭은?|재미있게 참여하게 해서|벌금을 매겨서|쓰레기통을 더 늘려서|농구 선수가 와서|재미가 사람들의 행동을 바꾸었어요.
같은 생각을 이용한 예는?|피아노 소리가 나는 계단|잠긴 계단|계단 금지 표지판|더 높은 계단|재미있어서 계단을 쓰게 하는 방법이에요.
@지후: 우리 반은 휴대 전화를 걷어야 해. 수업에 집중할 수 있거든. 서아: 하지만 급한 연락을 못 받을 수 있어. 전원을 끄고 가방에 넣어 두면 충분해.
지후가 든 근거는?|수업에 집중할 수 있다|급한 연락을 받을 수 있다|가방이 무겁다|휴대 전화는 비싸다|‘~거든’ 뒤에 까닭을 말했어요.
서아의 태도로 알맞은 것은?|반대하며 다른 방법을 냈다|무조건 찬성했다|주제와 다른 말을 했다|지후를 놀렸다|까닭을 들고 대안도 말했어요.
@꿀벌은 춤으로 꽃의 위치를 알린다. 꽃이 가까우면 둥글게 돌고, 멀면 8자 모양으로 춤을 춘다. 8자 춤에서 몸을 흔드는 시간이 길수록 꽃이 더 멀리 있다는 뜻이다.
꿀벌이 8자 춤을 오래 흔들며 추었다면?|꽃이 아주 멀리 있다|꽃이 바로 옆에 있다|꽃이 시들었다|적이 나타났다|흔드는 시간이 길수록 멀어요.
이 글의 제목으로 가장 알맞은 것은?|춤으로 말하는 꿀벌|꿀의 맛|꽃의 종류|벌에 쏘였을 때|꿀벌이 춤으로 뜻을 전하는 내용이에요.
@옛날 어느 부자가 하인에게 “눈에 띄지 않게 마당을 쓸어라.”라고 했다. 하인은 한밤중에 일어나 깜깜한 마당을 쓸었다. 아침에 나온 부자는 쓰레기가 그대로인 마당을 보고 한숨을 쉬었다.
쓰레기가 그대로였던 까닭은?|어두워서 제대로 보지 못해서|하인이 쓸지 않아서|바람이 불어서|부자가 버려서|깜깜한 한밤중에 쓸었어요.
이 이야기가 주는 재미는 어디에서 올까요?|말을 엉뚱하게 받아들인 것|부자가 화낸 것|마당이 넓은 것|하인이 부지런한 것|들키지 말라는 말만 따르다 일을 망쳤어요.`),
H('4e8',4,'영어','Grammar ninja',2,`
She ____ to school by bus every day.|goes|go|going|gone|She 뒤 현재형에는 goes를 써요.
We ____ soccer when it started to rain.|were playing|are playing|play|plays|그때 하고 있던 일은 were playing이에요.
This box is ____ than that one.|heavier|heavy|heaviest|more heavy|비교할 때 heavier를 써요.
Mount Everest is the ____ mountain in the world.|highest|higher|high|most high|셋 이상에서 최고는 highest예요.
I have ____ been to Japan. This is my first time!|never|ever|always|already|처음이니 never(한 번도 없는)예요.
If it rains tomorrow, we ____ stay home.|will|did|was|are|앞으로 할 일은 will을 써요.
There isn't ____ milk in the fridge.|any|some|many|a|부정문에는 any를 써요.
How ____ books did you read?|many|much|long|old|셀 수 있는 것은 many예요.
Whose bag is this? It's ____.|mine|my|me|I|mine은 '내 것'이에요.
You ____ wear a seat belt in a car. It's the law.|must|can't|might|don't|꼭 해야 할 일은 must예요.
He was tired, ____ he kept running.|but|because|so|or|피곤했지만 계속 달렸어요.
I stayed home ____ I was sick.|because|but|so|or|아파서 집에 있었어요.
"Break a leg!" means ____.|Good luck!|Be careful!|Go away!|Call a doctor!|무대에 서는 사람에게 행운을 빌 때 써요.
"It's raining cats and dogs" means ____.|It's raining hard.|Pets are falling.|It's sunny.|It's snowing.|비가 억수같이 온다는 말이에요.
"It's a piece of cake" means ____.|It's very easy.|It's delicious.|It's expensive.|It's my birthday.|'식은 죽 먹기'와 비슷해요.
The past tense of "catch" is ____.|caught|catched|cought|catch|catch의 과거형은 caught예요.
The past tense of "bring" is ____.|brought|bringed|brang|bought|bring의 과거형은 brought예요.`),
H('4e9',4,'영어','Mystery reading',3,`
@Octopuses are masters of escape. They have no bones, so they can squeeze through tiny holes. In New Zealand, an octopus named Inky slipped out of his tank, crossed the floor, and went down a pipe to the sea.
Why can octopuses squeeze through tiny holes?|They have no bones.|They are very small.|They have eight arms.|They like pipes.|have no bones, 뼈가 없어요.
Where did Inky go?|to the sea|to another tank|to a zoo|to a kitchen|a pipe to the sea, 바다로 갔어요.
@Every morning the cookie jar was a little emptier. Dad put flour on the kitchen floor before bed. The next day, there were tiny paw prints leading to the cat's bed.
Why did Dad put flour on the floor?|to see footprints|to bake bread|to clean the floor|to feed the cat|발자국을 보려고 했어요.
Who took the cookies?|the cat|Dad|a mouse trap|a neighbor|paw prints가 고양이 침대로 이어졌어요.
@Honey never goes bad. Scientists found pots of honey in old Egyptian tombs. It was more than 3,000 years old, and people could still eat it. Honey has very little water, so germs cannot live in it.
Why doesn't honey go bad?|Germs cannot live in it.|It is kept in pots.|It is very sweet and hot.|Egyptians cooked it.|물이 아주 적어 세균이 살 수 없어요.
What does "germs" mean?|세균|꿀벌|무덤|항아리|음식을 상하게 하는 아주 작은 생물이에요.
@"I'm not scared," said Jin, but his hands were shaking. He looked down from the diving board. The water seemed miles away. His sister shouted, "You can do it!" Jin closed his eyes and jumped.
How did Jin really feel?|nervous|bored|angry|sleepy|손이 떨리는 것이 단서예요.
"The water seemed miles away" means ____.|the board felt very high|the pool was far from home|there was no water|he could not swim|무서워서 아주 높게 느껴졌어요.
@A library in Finland lends more than books. You can borrow tools, sewing machines, and even a karaoke room. "Why buy something you use once a year?" says one visitor.
What is the visitor's idea?|Sharing is smart.|Buying is better.|Books are boring.|Karaoke is loud.|한 번 쓸 물건은 빌리자는 생각이에요.
What does "lend" mean?|빌려주다|사다|고치다|버리다|lend는 빌려주다, borrow는 빌리다예요.`),
H('4s9',4,'사회','세계 탐험가',2,`
서울이 한낮 12시일 때 영국 런던은 어떨까요? (겨울)|새벽 3시|밤 9시|한낮 12시|저녁 6시|겨울에는 런던이 9시간 느려요.
적도 근처의 날씨는 대체로 어떨까요?|일 년 내내 덥다|일 년 내내 춥다|눈이 많다|사계절이 뚜렷하다|적도는 햇볕을 가장 많이 받아요.
오스트레일리아의 크리스마스는 어느 계절일까요?|여름|겨울|봄|가을|남반구는 우리나라와 계절이 반대예요.
물건의 공급은 그대로인데 사려는 사람이 늘면 가격은?|오른다|내린다|그대로다|0원이 된다|원하는 사람이 많으면 값이 올라요.
다른 나라에 물건을 파는 것은?|수출|수입|저축|세금|사 오는 것은 수입이에요.
나라 살림에 쓰려고 국민이 내는 돈은?|세금|용돈|이자|벌점|도로, 학교, 소방서에 쓰여요.
은행에 돈을 맡기면 더 붙여 주는 돈은?|이자|세금|벌금|월급|빌릴 때는 반대로 이자를 내요.
법을 만드는 곳은?|국회|법원|경찰서|우체국|법에 따라 재판하는 곳은 법원이에요.
삼국 시대의 세 나라가 아닌 것은?|조선|고구려|백제|신라|삼국은 고구려, 백제, 신라예요.
고려 시대에 만든, 금속 활자로 찍은 책 가운데 남아 있는 가장 오래된 것은?|직지심체요절|훈민정음|동의보감|삼국사기|1377년에 청주 흥덕사에서 찍었어요.
한 나라의 수도가 아닌 도시는?|시드니|캔버라|도쿄|파리|오스트레일리아의 수도는 캔버라예요.
세계에서 넓이가 가장 넓은 나라는?|러시아|캐나다|중국|미국|러시아가 가장 넓어요.
축척 1:50000 지도에서 2 cm는 실제로 얼마일까요?|1 km|500 m|2 km|10 km|2 × 50000 = 100000 cm = 1 km
사막에 사는 사람들이 긴 옷을 입는 까닭은?|햇볕과 모래를 막으려고|추워서만|비를 막으려고|수영하려고|강한 햇볕과 모래바람에서 몸을 지켜요.`),
H('4c9',4,'과학','과학 수사대',2,`
같은 높이에서 쇠구슬과 깃털을 공기 없는 곳에서 떨어뜨리면?|동시에 떨어진다|쇠구슬이 먼저|깃털이 먼저|둘 다 뜬다|공기가 막지 않으면 똑같이 떨어져요.
번개가 친 뒤 천둥소리가 늦게 들리는 까닭은?|빛이 소리보다 빨라서|소리가 더 빨라서|귀가 늦어서|구름이 막아서|빛은 소리보다 훨씬 빨라요.
달에서 몸무게를 재면 지구에서보다?|약 6분의 1로 준다|6배 는다|똑같다|0이 된다|달이 당기는 힘은 지구의 약 6분의 1이에요.
막대자석을 반으로 자르면?|양쪽 모두 N극과 S극이 생긴다|한쪽은 N극만 남는다|자석이 아니게 된다|S극이 사라진다|잘라도 다시 두 극이 생겨요.
식물이 광합성을 할 때 내보내는 기체는?|산소|이산화 탄소|수소|헬륨|이산화 탄소를 쓰고 산소를 내보내요.
태양계에서 가장 큰 행성은?|목성|지구|토성|화성|목성은 지구 지름의 약 11배예요.
사람의 심장이 하는 일은?|피를 온몸으로 보낸다|음식을 소화한다|숨을 쉰다|생각한다|심장은 펌프처럼 움직여요.
소금물에서 소금을 얻으려면?|물을 증발시킨다|거름종이로 거른다|자석을 댄다|더 섞는다|소금은 녹아 있어서 거름종이를 지나가요.
더운 여름 아스팔트 위가 아지랑이로 흔들려 보이는 까닭은?|뜨거운 공기가 빛을 꺾어서|바닥이 움직여서|비가 와서|눈이 나빠서|온도가 다른 공기를 지나며 빛이 꺾여요.
고래가 물고기가 아닌 까닭은?|새끼를 낳고 젖을 먹여서|크기가 커서|바다에 살아서|지느러미가 있어서|고래는 폐로 숨 쉬는 포유류예요.
얼음이 물에 뜨는 까닭은?|같은 부피일 때 물보다 가벼워서|차가워서|투명해서|딱딱해서|물이 얼면 부피가 커져요.
일식이 일어나는 순서로 알맞은 것은?|태양 - 달 - 지구|태양 - 지구 - 달|달 - 태양 - 지구|지구 - 태양 - 달|달이 태양을 가려요.
진한 소금물에 넣은 달걀이 뜨는 까닭은?|소금물이 달걀보다 무거워서|달걀이 가벼워져서|소금이 달걀을 밀어서|달걀이 익어서|같은 부피일 때 진한 소금물이 더 무거워요.
불이 꺼지게 하는 방법이 아닌 것은?|산소를 더 넣는다|탈 물질을 없앤다|공기를 막는다|온도를 낮춘다|산소가 많으면 더 잘 타요.
지진의 세기를 나타내는 것은?|규모|습도|풍속|축척|규모의 숫자가 클수록 센 지진이에요.`),
H('4j1',4,'한자','한자 읽기',1,()=>hq(1)),H('4j2',4,'한자','한자 낱말',2,()=>R(0,1)?hq(2):wq(HW)),H('4j3',4,'한자','사자성어',3,()=>R(0,2)?wq(IDI):hq(3))
];
function tm(t){const h=Math.floor(t/60);return`${(h+11)%12+1}시${t%60?` ${t%60}분`:''}`}
function fa([p,q],s){let a=R(1,p-1),b=R(1,q-1);if(s<0&&a*q<=b*p){a=p-1;b=1}const L=lcm(p,q),n=a*L/p+s*b*L/q;return mc(`${a}/${p} ${s>0?'+':'−'} ${b}/${q} = ?`,fr(n,L),[fr(a+b,p+q),fr(n+1,L),n>1?fr(n-1,L):fr(n+2,L),fr(n+3,L)],`분모를 ${L}로 같게 하면 ${a*L/p}/${L} ${s>0?'+':'−'} ${b*L/q}/${L}`.replace(/(\d+)로/,(m,k)=>k+(/[036]$/.test(k)?'으로':'로')))}
function hq(l){const L=[...HAN[l]],w=P(L),o=mix(L.filter(x=>x!==w&&x[1]!==w[1]&&x[2]!==w[2])).slice(0,3),f=x=>x[1]+' '+x[2];return R(0,1)?mc('이 한자의 뜻과 소리는?',f(w),o.map(f),`${w[0]}: ${f(w)}`,{v:['big',w[0]]}):mc(`‘${f(w)}’ 한자는?`,w[0],o.map(x=>x[0]),`${w[0]}: ${f(w)}`)}
function wq(L){const w=P(L),o=mix(L.filter(x=>x!==w)).slice(0,3);return R(0,1)?mc('이 말의 뜻은?',w[2],o.map(x=>x[2]),`${w[0]}(${w[1]}): ${w[2]}`,{v:['big',w[0]]}):mc(`‘${w[2]}’`,`${w[1]} ${w[0]}`,o.map(x=>`${x[1]} ${x[0]}`),`${w[0]}(${w[1]})`)}

/* 문제가 적던 단원에 더하기 */
const MORE={
'4k1':`
@바람은 우리 생활에 도움을 준다. 풍력 발전기는 바람으로 전기를 만든다. 돛단배는 바람의 힘으로 나아간다. 젖은 빨래도 바람이 불면 빨리 마른다.
이 문단의 중심 문장은?|바람은 우리 생활에 도움을 준다.|풍력 발전기는 바람으로 전기를 만든다.|돛단배는 바람의 힘으로 나아간다.|빨래는 바람에 빨리 마른다.|다른 문장들은 모두 도움의 예시예요.
글에 나오지 않은 바람의 쓰임은?|연날리기|전기 만들기|배 움직이기|빨래 말리기|연날리기 이야기는 없어요.
이 문단에 어울리지 않는 문장은?|태풍은 집을 무너뜨린다.|풍차는 바람으로 곡식을 빻는다.|바람은 더위를 식혀 준다.|바람은 꽃가루를 옮겨 준다.|도움이 아니라 피해를 말하는 문장이에요.
@펭귄은 추위를 견디는 방법을 안다. 수백 마리가 몸을 바짝 붙이고 선다. 바깥쪽 펭귄이 추워지면 안쪽 펭귄과 자리를 바꾼다.
중심 문장은?|펭귄은 추위를 견디는 방법을 안다.|수백 마리가 몸을 바짝 붙이고 선다.|바깥쪽 펭귄은 춥다.|안쪽과 자리를 바꾼다.|나머지는 어떤 방법인지 설명해요.
자리를 바꾸는 까닭은?|모두 골고루 따뜻해지려고|심심해서|싸움이 나서|먹이를 찾으려고|한 마리만 계속 춥지 않게 해요.
@우리 조상들은 자연에서 색을 얻었다. 쪽잎으로 푸른색을, 홍화로 붉은색을, 치자로 노란색을 물들였다.
중심 문장은?|우리 조상들은 자연에서 색을 얻었다.|쪽잎으로 푸른색을 물들였다.|홍화로 붉은색을 물들였다.|치자로 노란색을 물들였다.|뒤 문장은 색을 얻은 재료의 예예요.
노란색을 내는 재료는?|치자|쪽잎|홍화|숯|치자로 노란색을 물들였어요.
뒷받침 문장으로 덧붙이기 알맞은 것은?|밤 껍질로 갈색을 내기도 했다.|나는 파란색을 좋아한다.|옷은 비싸다.|염색약은 공장에서 만든다.|자연에서 얻은 색의 예가 더 필요해요.`,
'4k2':`
다음 중 의견은?|스마트폰 사용 시간을 줄여야 한다.|이 책은 120쪽이다.|물은 0 ℃에서 언다.|서울은 우리나라 수도이다.|‘~해야 한다’는 주장이에요.
다음 중 사실은?|고래는 포유류이다.|고래는 바다에서 가장 멋지다.|고래를 사랑해야 한다.|고래 그림은 예쁘다.|확인할 수 있는 내용이에요.
‘이 영화는 90분이고, 정말 감동적이다.’에서 의견인 부분은?|정말 감동적이다|90분이다|이 영화는|모두 사실이다|느낌은 사람마다 달라요.
‘우리 동네에 도서관을 더 지어야 한다.’의 근거로 알맞은 사실은?|주민 5만 명에 도서관이 하나뿐이다.|도서관은 멋지다.|나는 책이 좋다.|도서관이 있으면 기쁠 것 같다.|숫자로 확인할 수 있는 사실이 좋은 근거예요.
광고 문장 가운데 사실은?|용량 500 mL|세상에서 가장 맛있는 주스|누구나 반하는 맛|꼭 마셔야 할 음료|용량은 재어서 확인할 수 있어요.
기사에서 의견을 알아차리게 하는 말은?|~인 것 같다|~명이 참가했다|3월 2일에 열렸다|서울에서 열렸다|짐작이나 생각을 나타내는 말이에요.
같은 사실을 두고 의견이 다를 때 알맞은 태도는?|서로의 까닭을 들어 본다|내 말만 한다|무조건 따른다|사실을 바꾼다|까닭을 비교하면 더 좋은 결론이 나와요.
‘지난달보다 비가 많이 왔다.’가 사실인지 확인하려면?|강수량 기록을 본다|친구 기분을 묻는다|하늘을 상상한다|우산을 산다|기록으로 확인해요.`,
'4k4':`
@준서는 달리기에서 꼴찌로 들어왔다. 그런데 관중석에서 가장 큰 박수가 터졌다. 준서는 넘어진 친구를 일으켜 함께 뛰어왔던 것이다.
박수를 받은 까닭은?|친구를 도와서|가장 빨라서|꼴찌라서 놀리려고|넘어져서|친구를 일으켜 함께 뛰었어요.
준서의 성격으로 알맞은 것은?|배려심이 많다|욕심이 많다|게으르다|겁이 많다|이기는 것보다 친구를 생각했어요.
@할머니는 낡은 라디오를 버리지 않으셨다. “소리는 안 나와도, 네 할아버지가 처음 월급으로 사 온 거란다.” 할머니는 라디오의 먼지를 천천히 닦으셨다.
라디오를 버리지 않은 까닭은?|추억이 담겨 있어서|비싸서|소리가 좋아서|고쳐 쓰려고|할아버지와의 추억이 담겼어요.
‘천천히 닦으셨다’에서 느껴지는 마음은?|소중히 여기는 마음|귀찮은 마음|화난 마음|급한 마음|정성스러운 행동이에요.
@벽보: 잃어버린 고양이를 찾습니다. 이름은 두부, 온몸이 하얗고 꼬리 끝만 검습니다. 낯선 사람을 보면 숨습니다. 발견하면 쫓지 말고 연락 주세요.
두부를 발견했을 때 할 일은?|가만히 두고 연락한다|뛰어가 잡는다|큰 소리로 부른다|집에 데려간다|쫓지 말라고 했어요.
쫓지 말라고 한 까닭은?|겁을 먹고 더 숨을까 봐|고양이가 느려서|고양이가 물에 빠져서|사람이 다칠까 봐|낯선 사람을 보면 숨는다고 했어요.
두부는 어떤 고양이일까요?|흰 몸에 꼬리 끝이 검은 고양이|온몸이 검은 고양이|줄무늬 고양이|꼬리가 흰 검은 고양이|온몸이 하얗고 꼬리 끝만 검어요.`,
'4s4':`
강원도 산간에서 많이 나는 고랭지 채소는?|배추|감귤|바나나|벼|여름에도 서늘한 높은 곳에서 배추를 길러요.
영덕의 특산물로 유명한 것은?|대게|한라봉|인삼|굴비|경상북도 영덕은 대게로 유명해요.
금산의 특산물로 유명한 것은?|인삼|대게|감귤|미역|충청남도 금산은 인삼으로 유명해요.
교류가 갑자기 끊기면 생길 수 있는 일은?|어떤 물건의 값이 오른다|물건이 더 많아진다|아무 변화가 없다|모든 물건이 공짜가 된다|구하기 어려워지면 값이 올라요.
농촌에서 도시로 보내는 것은 주로?|농산물|지하철|대학 병원|백화점|도시는 공산품과 문화 시설을 제공해요.
기술 교류의 예는?|두 지역 연구소가 함께 로봇을 개발한다|사과를 사고판다|축제를 구경한다|편지를 쓴다|지식과 기술을 나누는 교류예요.
다른 나라와 물건이나 서비스를 사고파는 것은?|무역|저축|소비|답사|나라 사이의 경제 교류예요.
상품의 원산지를 확인할 수 없는 곳은?|물건의 무게|포장지의 표시|품질 인증 표시|가게의 안내판|무게로는 어디서 왔는지 알 수 없어요.`};
for(const k in MORE)UNITS.find(u=>u.id==k).bank.push(...B(MORE[k]));

if(typeof module!='undefined')module.exports={HARD,MORE,HAN,IDI,HW,WK1,WE1,WK4,WE4,PR};
