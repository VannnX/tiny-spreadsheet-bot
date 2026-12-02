import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=i=>({e:['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][i]}),X=v=>v&&typeof v=='object'&&v.e,F=Math.floor;
let m;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
const J=x=>Number.isFinite(x)?x:E(5);
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?+v:(m=R.exec(v))?+m[1]/(m[2]?100:1):E(1);
const S=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const U=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??E(1));
const K=v=>({number:0,string:1}[typeof v]??2);
const O3=(a,b)=>{
if(a===null)a=[0,'',false][K(b)];
if(b===null)b=[0,'',false][K(a)];
const x=K(a),y=K(b);
if(x!==y)return x<y?-1:1;
if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:+(p>q)}
return a<b?-1:a>b?1:0};
const H=v=>X(v)?v:Math.trunc(v);
const D0=-2209161600000;
function P(s,R){
const t=[];let x,i=0;T.lastIndex=0;
while(T.lastIndex<s.length&&(x=T.exec(s)))t.push(x);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at),g=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];R.push(g);return['g',g,p===q]}
if(x[4]){const w=x[4].toUpperCase(),a=[];
if(!op('('))return{TRUE:['l',true],FALSE:['l',false]}[w]||['m',w];
for(i++;!op(')');op(',')&&i++)a.push(cmp());
i++;return['f',w,a]}
const e=cmp();i++;return e};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
function W(text){
const C=new Map(),O2=[];
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};
if(s[0]==='='){const R=[];x.a=P(s.slice(1),R);x.q=R;O2.push(ref)}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
C.set(r*32+c,x)}
const Fs=[...C.values()].filter(x=>x.a);
for(const f of Fs){const s=new Set();for(const q of f.q)for(const g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g);f.d=[...s]}
const Y=new Set();
for(const f of Fs){const s=new Set(),q=[...f.d];while(q.length){const w=q.pop();if(w===f){Y.add(f);break}if(!s.has(w)){s.add(w);q.push(...w.d)}}}
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E(6);if(!('v'in x))x.v=ev(x.a)??0;return x.v};
const Q=n=>n[0]==='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const Ns=a=>{const o=[];
for(const n of a){const q=Q(n);
if(q){for(const v of A(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}
else{const v=N(ev(n));if(X(v))return v;o.push(v)}}
return o};
const Ag=(a,f)=>{const x=Ns(a);return X(x)?x:f(x)};
const L=(v,l,t)=>{let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||X(x)||K(x)!==K(v))continue;
const o=O3(x,v);
if(!t){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}
return f};
const D=(a,l)=>{
if(a.length<1||a.length>2)return E(1);
const t=S(ev(a[0]));if(X(t))return t;
const n=a.length===2?H(N(ev(a[1]))):1;if(X(n))return n;
if(n<0)return E(1);
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const Y2=(a,k)=>{
if(a.length!==1)return E(1);
let n=N(ev(a[0]));if(X(n))return n;
n=F(n);
if(n<61||n>2958465)return E(5);
const d=new Date(D0+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const G={
SUM(a){return Ag(a,x=>J(x.reduce((s,y)=>s+y,0)))},
AVERAGE(a){return Ag(a,x=>x.length?J(x.reduce((s,y)=>s+y,0)/x.length):E(0))},
MIN(a){return Ag(a,x=>x.reduce((z,y)=>y<z?y:z,x[0]||0))},
MAX(a){return Ag(a,x=>x.reduce((z,y)=>y>z?y:z,x[0]||0))},
COUNT(a){let n=0;
for(const z of a){const q=Q(z);
if(q){for(const v of A(q))if(typeof v=='number')n++}
else{const v=ev(z);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!X(N(v)))n++}}
return n},
IF(a){if(a.length<2||a.length>3)return E(1);
const c=U(ev(a[0]));if(X(c))return c;
return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP(a){if(a.length<3||a.length>4)return E(1);
const v=ev(a[0]);if(X(v))return v;if(v===null)return E(4);
const q=Q(a[1]);if(!q)return E(1);
const c=H(N(ev(a[2])));if(X(c))return c;
const p=a.length===4?U(ev(a[3])):true;if(X(p))return p;
if(c<1)return E(1);
if(c>q[2]-q[0]+1)return E(2);
const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);
return k<0?E(4):get(q[0]+c-1,q[1]+k)},
INDEX(a){if(a.length<2||a.length>3)return E(1);
const q=Q(a[0]);if(!q)return E(1);
let r=H(N(ev(a[1])));if(X(r))return r;
let c=1;
if(a.length===3){c=H(N(ev(a[2])));if(X(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return E(1);
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);
return get(q[0]+c-1,q[1]+r-1)},
MATCH(a){if(a.length<2||a.length>3)return E(1);
const v=ev(a[0]);if(X(v))return v;if(v===null)return E(4);
const q=Q(a[1]);if(!q)return E(1);
let t=1;
if(a.length===3){t=H(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return E(4);
const k=L(v,A(q),t);
return k<0?E(4):k+1},
CONCAT(a){let s='';
for(const z of a){const q=Q(z);for(const v of q?A(q):[ev(z)]){const t=S(v);if(X(t))return t;s+=t}}
return s},
LEFT(a){return D(a,1)},RIGHT(a){return D(a,0)},
LEN(a){if(a.length!==1)return E(1);const t=S(ev(a[0]));return X(t)?t:t.length},
DATE(a){if(a.length!==3)return E(1);
const p=[];
for(const z of a){const x=H(N(ev(z)));if(X(x))return x;p.push(x)}
const[y,mo,d]=p;
if(y<1900||y>9999)return E(5);
const M=y*12+(mo-1),yy=F(M/12),t=new Date(0);
t.setUTCFullYear(yy,M-yy*12,d);
const s=(t.getTime()-D0)/864e5;
return s>=61&&s<=2958465?s:E(5)},
YEAR(a){return Y2(a,0)},MONTH(a){return Y2(a,1)},DAY(a){return Y2(a,2)}};
function B(o,a,b){
if(o==='&'){const s=S(a);if(X(s))return s;const t=S(b);return X(t)?t:s+t}
if('<=>'.includes(o[0])){if(X(a))return a;if(X(b))return b;
const d=O3(a,b);
return o==='='?d===0:o==='<>'?!!d:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=N(a);if(X(x))return x;
const y=N(b);if(X(y))return y;
if(o==='/')return y?J(x/y):E(0);
if(o==='^'){if(!x)return y<0?E(0):y?0:E(5);return J(Math.pow(x,y))}
return J(o=='+'?x+y:o=='-'?x-y:x*y)}
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?get(n[1][0],n[1][1]):E(1);
if(k==='m')return E(3);
if(k==='n'){if(n[1]==='+')return ev(n[2]);const x=N(ev(n[2]));return X(x)?x:-x||0}
if(k==='p'){const x=N(ev(n[1]));return X(x)?x:x/100}
if(k==='f'){const f=G[n[1]];return f?f(n[2]):E(3)}
return B(n[1],ev(n[2]),ev(n[3]))}
const fmt=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
return O2.map(ref=>{const[c,r]=at(ref);return ref+'\t'+fmt(get(c,r))+'\n'}).join('')}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
