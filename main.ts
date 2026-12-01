import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const E=c=>({e:c}),J=v=>v!==null&&typeof v=='object'&&typeof v.e=='string';
const A=E('#VALUE!'),D=E('#DIV/0!'),Z=E('#NUM!'),K=E('#N/A'),R=E('#REF!'),G=E('#CIRC!'),M=E('#NAME?');
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let SG,RG;
function P(s){SG=[];RG=[];const t=[...s.matchAll(TR)];let i=0;const op=v=>t[i]?.[5]===v;const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};const prim=()=>{const x=t[i++];if(!x)throw new Error('end');if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const p=x[3].replaceAll('$','').split(':'),a=at(p[0]),b=p[1]?at(p[1]):a;if(!p[1]){SG.push(a[1]*32+a[0]);return['r',a[0],a[1]]}const q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RG.push(q);return['g',...q]}if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['d',w]}if(x[5]==='('){const e=cmp();if(!op(')'))throw new Error(')');i++;return e}return['d','']};const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim();const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);const y=cmp();if(t[i])throw new Error('trail');return y}
const ds=(y,m,d)=>{let a=0;if(y>=0&&y<100){y+=400;a=146097}const t=Date.UTC(y,m-1,d)/864e5-a;return t+25568+(t>=-25508?1:0)};
const sd=s=>{const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(J(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:A};
const T=v=>typeof v=='string'?v:v===null?'':J(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const B=v=>{if(typeof v=='boolean')return v;if(J(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:A};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||J(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const Y=x=>Number.isFinite(x)?x:Z;
const w=n=>{const v=N(e(n));if(J(v))throw v;return Math.trunc(v)};
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
let C,CIR;
const V=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CIR.has(x))return G;if(x.v===undefined){try{x.v=e(x.a)??0}catch(v){x.v=v}}return x.v};
const Q=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of co(q)){if(J(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(e(n));if(J(v))return v;o.push(v)}}return o};
const rd=(a,f)=>{const x=ns(a);return J(x)?x:f(x)};
const sl=(a,l)=>{if(!ct(a,1,2))return A;const t=T(e(a[0]));if(J(t))return t;const n=a.length===2?w(a[1]):1;if(n<0)return A;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!ct(a,1,1))return A;let n=N(e(a[0]));if(J(n))return n;n=F(n);return n<61||n>2958465?Z:sd(n)[k]};
const U={
SUM:a=>rd(a,x=>Y(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>rd(a,x=>x.length?Y(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:a=>rd(a,x=>x.reduce((m,y)=>y<m?y:m,x[0]??0)),
MAX:a=>rd(a,x=>x.reduce((m,y)=>y>m?y:m,x[0]??0)),
COUNT:a=>{let n=0;for(const q of a){const r=Q(q);if(r){for(const v of co(r))if(typeof v=='number')n++}else{const v=e(q);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!J(N(v)))n++}}return n},
IF:a=>{if(!ct(a,2,3))return A;const c=B(e(a[0]));if(J(c))return c;return c?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return A;const v=e(a[0]);if(J(v))return v;if(v===null)return K;const q=Q(a[1]);if(!q)return A;const col=w(a[2]);const ap=a.length===4?B(e(a[3])):true;if(J(ap))return ap;if(col<1)return A;if(col>q[2]-q[0]+1)return R;const k=look(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?K:V(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(!ct(a,2,3))return A;const q=Q(a[0]);if(!q)return A;let row=w(a[1]);let col=1;if(a.length===3){col=w(a[2])}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return A;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return V(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(!ct(a,2,3))return A;const v=e(a[0]);if(J(v))return v;if(v===null)return K;const q=Q(a[1]);if(!q)return A;let t=1;if(a.length===3){t=w(a[2]);t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return K;const k=look(v,co(q),t);return k<0?K:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?co(q):[e(n)]){const t=T(v);if(J(t))return t;s+=t}}return s},
LEFT:a=>sl(a,1),RIGHT:a=>sl(a,0),
LEN:a=>{if(!ct(a,1,1))return A;const t=T(e(a[0]));return J(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return A;const p=[];for(const n of a)p.push(w(n));const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return Z;const mo=y*12+m-1,yy=F(mo/12),s=ds(yy,mo-yy*12+1,d);return s<61||s>2958465||s!==s?Z:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function e(n){switch(n[0]){
case 'l':return n[1];
case 'r':return V(n[1],n[2]);
case 'g':return A;
case 'd':return M;
case 'u':{const v=e(n[2]);if(n[1]==='+')return v;const x=N(v);return J(x)?x:x===0?0:-x}
case 'p':{const x=N(e(n[1]));return J(x)?x:x/100}
case 'f':return Object.hasOwn(U,n[1])?U[n[1]](n[2]):M;
case 'b':return bn(n[1],e(n[2]),e(n[3]))}}
function bn(o,a,b){
if(o==='&'){const s=T(a);if(J(s))return s;const t=T(b);return J(t)?t:s+t}
if('<=>'.includes(o[0])){if(J(a))return a;if(J(b))return b;const r=ord(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=N(a);if(J(x))return x;const y=N(b);if(J(y))return y;
if(o==='/')return y===0?D:Y(x/y);
if(o==='^'){if(x===0&&y===0)return Z;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?Z:Y(p)}
return Y(o==='+'?x+y:o==='-'?x-y:x*y)}
const fmt=v=>J(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
function wb(t){C=new Map();const ord=[],fs=[];
for(const l of t.split('\n')){if(!l)continue;const q=l.indexOf('\t'),f=l.slice(0,q),c=f.charCodeAt(0)-64,r=+f.slice(1),s=l.slice(q+1),x={c,r};if(s[0]==='='){x.f=1;x.a=P(s.slice(1));x.sg=SG;x.rc=RG;fs.push(x);ord.push([f,c,r])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x)}
for(const x of fs){const s=new Set();for(const k of x.sg){const y=C.get(k);if(y&&y.f)s.add(y)}for(const q of x.rc)for(const y of fs)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])s.add(y);x.dp=s}
CIR=new Set();
const cy=x=>{const seen=new Set([x]),st=[...x.dp];while(st.length){const y=st.pop();if(y===x)return true;if(seen.has(y))continue;seen.add(y);for(const z of y.dp)st.push(z)}return false};
for(const x of fs)if(cy(x))CIR.add(x);
return ord.map(([f,c,r])=>f+'\t'+fmt(V(c,r))+'\n').join('')}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
