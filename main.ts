import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as W}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const F=c=>({e:c}),E=v=>v&&v.e,V=F('#VALUE!'),J=F('#DIV/0!'),K=F('#REF!'),A=F('#N/A'),U=F('#NUM!'),Y=F('#CIRC!'),Z=F('#NAME?'),fl=Math.floor;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rg=s=>{const[p,q=p]=s.replace(/\$/g,'').split(':').map(a);return[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),p===q]};
function parse(src){const ts=[],rf=[];let m,i=0;
for(T.lastIndex=0;T.lastIndex<src.length&&(m=T.exec(src));)ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(n,o)=>()=>{let x=n();while(o.includes(ts[i]?.[5]))x=['b',ts[i++][5],x,n()];return x};
const prim=()=>{let x;if(op('-')||op('+'))x=['n',ts[i++][5],prim()];else{const t=ts[i++];
if(t[1])x=['l',+t[1]];
else if(t[2])x=['l',t[2].slice(1,-1).replace(/""/g,'"')];
else if(t[3]){x=['g',rg(t[3])];rf.push(x[1])}
else if(t[4]){const w=t[4].toUpperCase(),g=[];if(op('(')){for(i++;!op(')');op(',')&&i++)g.push(cmp());i++;x=['f',w,g]}else x=['l',{TRUE:true,FALSE:false}[w]??Z]}
else x=cmp(),i++}
for(;op('%');i++)x=['p',x];return x};
const cmp=bin(bin(bin(bin(bin(prim,'^'),'*/'),'+-'),'&'),'=<> <= >=');
return[cmp(),rf]}
function wb(text){
const cells=[];
for(const l of text.split('\n')){if(!l)continue;
const[f,s]=l.split('\t'),x={c:f.charCodeAt(0)-64,r:+f.slice(1),f};
if(s[0]==='=')[x.a,x.w]=parse(s.slice(1));else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
cells[x.r*32+x.c]=x}
const fs=cells.filter(x=>x&&x.a);
for(const f of fs){const o=new Set();for(const w of f.w)for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++){const g=cells[r*32+c];g?.a&&o.add(g)}f.d=o}
L:for(const f of fs){const s=[f],k=[f];while(k.length){const v=k.pop();for(const w of v.d)if(w===f){f.y=1;continue L}else if(!s.includes(w))s.push(w),k.push(w)}}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='string'?(m=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v)):typeof v==='number'?v:v===null?0:E(v)?v:v?1:0;
const S=v=>typeof v==='string'?v:v===null?'':E(v)?v:{true:'TRUE',false:'FALSE'}[v]??''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:E(v)?v:v==null?false:typeof v==='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const rk=v=>({number:0,string:1}[typeof v]??2);
const z=(x,y)=>x===null?[0,'',false][rk(y)]:x;
const od=(a,b)=>{a=z(a,b);b=z(b,a);const d=rk(a)-rk(b);if(d)return d<0?-1:1;typeof a==='string'&&(a=a.toLowerCase(),b=b.toLowerCase());return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n[1]:null;
const get=(c,r)=>{const x=cells[r*32+c];return!x?null:!x.a?x.v:x.y?Y:x.v??=ev(x.a)??0};
const all=(q,e=q[2])=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=e;c++)o.push(get(c,r));return o};
const H=x=>((v)=>E(v)?v:Math.trunc(v))(N(ev(x)));
const fin=x=>isFinite(x)?x:U;
const C=(a,l,h)=>a.length<l||a.length>h;
function side(a,l){if(C(a,1,2))return V;const t=S(ev(a[0]));if(E(t))return t;const n=a[1]?H(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''}
function part(a,k){if(C(a,1,1))return V;let n=N(ev(a[0]));if(E(n))return n;n=fl(n);if(n<61||n>2958465)return U;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const X=(a,f)=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of all(q)){if(E(v))return v;typeof v==='number'&&o.push(v)}else{const v=N(ev(n));if(E(v))return v;o.push(v)}}return f(o)};
const SM=x=>x.reduce((s,v)=>s+v,0);
const G={
SUM:a=>X(a,x=>fin(SM(x))),
AVERAGE:a=>X(a,x=>x.length?fin(SM(x)/x.length):J),
MIN:a=>X(a,x=>x.length?Math.min(...x):0),
MAX:a=>X(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of all(q))typeof v==='number'&&n++;else{const v=ev(x);if(!E(v)&&v!==null&&(typeof v!=='string'||!E(N(v))))n++}}return n},
IF:a=>{if(C(a,2,3))return V;const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(C(a,3,4))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1])||V;if(E(q))return q;const c=H(a[2]);if(E(c))return c;const ap=B(a[3]?ev(a[3]):true);if(E(ap))return ap;if(c<1)return V;if(c>q[2]-q[0]+1)return K;const k=lk(v,all(q,q[0]),ap?1:0);return k<0?A:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(C(a,2,3))return V;const q=rc(a[0])||V;if(E(q))return q;let r=H(a[1]),c=a[2]?H(a[2]):1;if(E(r))return r;if(E(c))return c;if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return K;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(C(a,2,3))return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return A;const q=rc(a[1])||V;if(E(q))return q;let t=a[2]?H(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,all(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)]){const t=S(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(C(a,1,1))return V;const t=S(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(C(a,3,3))return V;const p=a.map(H);const e=p.find(E);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const mo=p[0]*12+p[1]-1,yy=fl(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+25569+p[2]-1;return s>=61&&s<=2958465?s:U},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const lk=(v,l,t)=>{let f=-1;const w=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||rk(x)!==w)continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
function ev(n){const k=n[0];return k==='l'?n[1]:k==='g'?n[1][4]?get(n[1][0],n[1][1]):V:k==='n'?n[1]==='+'?ev(n[2]):(x=>E(x)?x:x===0?0:-x)(N(ev(n[2]))):k==='p'?bn('/',N(ev(n[1])),100):k==='f'?G[n[1]]?G[n[1]](n[2]):Z:bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o==='&'){const s=S(a),t=S(b);return E(s)?s:E(t)?t:s+t}
if('<=>'.includes(o[0])){if(E(a))return a;if(E(b))return b;const c=od(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
if(o==='/')return y===0?J:fin(x/y);
if(o==='^'){if(x===0)return y===0?U:y<0?J:0;const p=x**y;return p!==p?U:fin(p)}
return fin(o==='+'?x+y:o==='-'?x-y:x*y)}
const fmt=v=>E(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):''+v;
return fs.map(x=>x.f+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of D(I).sort())M(O+'/'+id,{recursive:true}),W(O+'/'+id+'/values.txt',wb(R(I+'/'+id+'/workbook.txt','utf8')));
