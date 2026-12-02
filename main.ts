import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=c=>({e:c}),E=v=>v?.e,V='#VALUE!',D='#DIV/0!',K='#N/A',Q='#REF!',U='#NUM!',H='#CIRC!',J='#NAME?';
const TH=v=>{throw v};
const EP=-2209161600000,fin=x=>isFinite(x)?x:TH(e(U));
function ps(s){const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const t=[];let m,i=0;while(m=TR.exec(s))t.push(m);
const op=v=>t[i]?.[5]==v;
const bi=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[6,t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return[0,+x[1]];
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const s=x[3].replaceAll('$','').split(':'),A=a=>[a.charCodeAt(0)-64,+a.slice(1)],p=A(s[0]),q=A(s[1]||s[0]);return s[1]?[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:[1,p[0],p[1]]}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];for(;!op(')');op(',')&&i++)a.push(cm());i++;return[3,w,a]}return{TRUE:[0,!0],FALSE:[0,!1]}[w]||[7,w]}
if(x[5]!='(')throw 0;const g=cm();if(!op(')'))throw 0;i++;return g};
const un=()=>{let a=op('-')||op('+')?[4,t[i++][5],un()]:pr();while(op('%'))i++,a=[5,a];return a};
const cm=bi(bi(bi(bi(bi(un,'^'),'*/'),'+-'),'&'),'<>=<=');
const r=cm();if(t[i])throw 0;return r}
function wb(text){
const C=[],od=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r};if(s[0]=='='){x.a=ps(s.slice(1));od.push([f,c,r])}else x.v=s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C[r*32+c]=x}
const F=C.filter(x=>x?.a);
for(const f of F){const o=new Set();const wk=n=>{if(n[0]==1){const x=C[n[2]*32+n[1]];if(x&&x.a)o.add(x)}else if(n[0]==2){for(const h of F)if(h.c>=n[1]&&h.c<=n[3]&&h.r>=n[2]&&h.r<=n[4])o.add(h)}else n.forEach?.(wk)};wk(f.a);f.d=[...o]}
const ci=new Set();
for(const f of F){const s=new Set(f.d);for(const w of s)for(const x of w.d)s.add(x);if(s.has(f))ci.add(f)}
const cv=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return e(H);try{x.v??=ev(x.a)??0}catch(z){x.v=z}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let M;const tn=v=>typeof v=='number'?v:v===null?0:E(v)?TH(v):typeof v=='boolean'?+v:(M=NT.exec(v))?+M[1]/(M[2]?100:1):TH(e(V));
const tt=v=>typeof v=='string'?v:v===null?'':E(v)?TH(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:E(v)?TH(v):v===null?false:typeof v=='number'?v!==0:{TRUE:!0,FALSE:!1}[v.toUpperCase()]??TH(e(V));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,w)=>v===null?({number:0,string:''}[typeof w]??false):v;
const or=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nu=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(E(v))throw v;typeof v=='number'&&o.push(v)}}else o.push(tn(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!=rk(v))continue;const o=or(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wn=a=>Math.trunc(tn(ev(a)));
const bad=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{if(bad(a,1,2))throw e(V);const t=tt(ev(a[0]));const n=a[1]?wn(a[1]):1;if(n<0)throw e(V);return l?t.slice(0,n):t.slice(n?-n:1/0)};
const pt=(a,k)=>{if(bad(a,1,1))throw e(V);const n=wn(a[0]);if(n<61||n>2958465)throw e(U);const d=new Date(EP+n*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const ag=(a,k)=>{const x=nu(a);if(!x.length)return k==1?TH(e(D)):0;let s=0;for(const v of x)s+=v;return k==0?fin(s):k==1?fin(s/x.length):Math[k==2?'min':'max'](...x)};
const G={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of co(q))n+=typeof v=='number';else{let v;try{v=ev(x)}catch{v=null}if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++}}return n},
IF:a=>{if(bad(a,2,3))throw e(V);const c=tb(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(bad(a,3,4))throw e(V);const v=ev(a[0]);if(E(v))return v;if(v===null)throw e(K);const q=rc(a[1]);if(!q)throw e(V);const c=wn(a[2]);const p=a[3]?tb(ev(a[3])):!0;if(c<1)throw e(V);if(c>q[3]-q[1]+1)throw e(Q);const k=lk(v,co([2,q[1],q[2],q[1],q[4]]),+p);if(k<0)throw e(K);return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(bad(a,2,3))throw e(V);const q=rc(a[0]);if(!q)throw e(V);let r=wn(a[1]),c=1;if(a[2])c=wn(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw e(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw e(Q);return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(bad(a,2,3))throw e(V);const v=ev(a[0]);if(E(v))return v;if(v===null)throw e(K);const q=rc(a[1]);if(!q)throw e(V);let t=a[2]?Math.sign(wn(a[2])):1;if(q[2]!=q[4]&&q[1]!=q[3])throw e(K);const k=lk(v,co(q),t);return k<0?TH(e(K)):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)])s+=tt(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(bad(a,1,1))throw e(V);return tt(ev(a[0])).length},
DATE:a=>{if(bad(a,3,3))throw e(V);const[y,m,d]=a.map(wn);if(y<1900||y>9999)throw e(U);const s=(new Date(0).setUTCFullYear(y,m-1,d)-EP)/864e5;return s!=s||s<61||s>2958465?TH(e(U)):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case 0:return n[1];case 1:return cv(n[1],n[2]);case 2:throw e(V);case 7:throw e(J);case 4:{const v=ev(n[2]);return n[1]=='+'?v:-tn(v)||0}case 5:return tn(ev(n[1]))/100;case 3:{const f=G[n[1]];return f?f(n[2]):TH(e(J))}case 6:return bn(n[1],ev(n[2]),ev(n[3]))}}
const bn=(op,a,b)=>{if(op=='&')return tt(a)+tt(b);if('<>=<='.includes(op)){if(E(a))return a;if(E(b))return b;const o=or(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a),y=tn(b);if(op=='^'){if(!x&&!y)throw e(U);if(!x&&y<0)throw e(D);return fin(x**y)}if(op=='/'&&y==0)throw e(D);return fin({'+':x+y,'-':x-y,'*':x*y}[op]??x/y)};
const fm=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v??0);
return od.map(a=>a[0]+'\t'+fm(cv(a[1],a[2]))+'\n').join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
