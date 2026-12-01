import fs from'node:fs';
const P=process.env,D=P.MAKEFUN_INPUT_DIR||'/input',U=P.MAKEFUN_OUTPUT_DIR||'/output';
const[Y,Z,F,N,J,M,H]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v instanceof Object&&v.e;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const CP={'=':r=>r==0,'<>':r=>r!=0,'<':r=>r<0,'>':r=>r>0,'<=':r=>r<=0,'>=':r=>r>=0};
function tk(s){const o=[];let m;TR.lastIndex=0;while(m=TR.exec(s)){o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);}return o;}
const co=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function pf(s){const t=tk(s);let i=0;const R=[];
const io=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,ex=v=>{if(!io(v))throw 0;i++;},BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const p=x[1].split(':'),a=co(p[0]),b=co(p[1]||p[0]),r=p.length<2?['f',a.c,a.r,a.c,a.r]:['g',Math.min(a.c,b.c),Math.min(a.r,b.r),Math.max(a.c,b.c),Math.max(a.r,b.r)];R.push(r);return r;}
if(x[0]=='w'){if(io('(')){i++;const a=[];while(!io(')')){a.push(cm(0));if(!io(','))break;i++;}ex(')');return['c',x[1],a];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['m',x[1]];}
if(x[1]=='('){const z=cm(0);ex(')');return z;}throw 0;};
const pp=()=>{let a;if(io('-')||io('+')){const o=t[i++][1];a=['u',o,pp()];}else a=pr();while(io('%')){i++;a=['p',a];}return a;};
const cm=m=>{let a=pp();while(BP[t[i]?.[1]]>=m){const o=t[i++][1];a=['b',o,a,cm(BP[o]+1)];}return a;};
const y=cm(0);if(t[i])throw 0;return[y,R];}
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const fi=x=>isFinite(x)?x:M,DS=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const tn=v=>{if(v===+v)return v;if(v===null)return 0;if(e(v))return v;if(v===!!v)return v?1:0;const m=NR.exec(v);if(!m)return Y;return +m[1]/(m[2]?100:1);};
const tt=v=>{if(v===v+'')return v;if(v===null)return'';if(e(v))return v;if(v===!!v)return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15));};
const tb=v=>{if(v===!!v)return v;if(e(v))return v;if(v===null)return false;if(v===+v)return v!==0;v=v.toUpperCase();if(v=='TRUE')return true;if(v=='FALSE')return false;return Y;};
const rk=v=>v===+v?0:v===v+''?1:2,od=(a,b)=>{a??=b===+b?0:b===b+''?'':false;b??=a===+a?0:a===a+''?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const ct=(a,l,h)=>a.length<l||a.length>h,fv=v=>e(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):v===v+''?'"'+v+'"':''+v;
function sheet(tx){const at={},Q=[],L=[];
for(const ln of tx.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),c=ln.charCodeAt(0)-64,r=+ln.slice(1,t),s=ln.slice(t+1),f=s[0]=='=';let a=null,g=[];if(f)[a,g]=pf(s.slice(1));const w={c,r,f,a,g,v:f?undefined:cn(s)};at[r*32+c]=w;if(f){L.push(w);Q.push([ln.slice(0,t),c,r]);}}
for(const f of L){const o=[];for(const n of f.g)for(const y of L)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.push(y);f.dp=o;}
const ci=new Set();
for(const f of L){const s=new Set(),w=[...f.dp];while(w.length){const v=w.pop();if(v===f){ci.add(f);break;}if(s.has(v))continue;s.add(v);w.push(...v.dp);}}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return H;if(x.v===undefined)x.v=ev(x.a)??0;return x.v;},RC=n=>n[0]=='f'||n[0]=='g'?[n[1],n[2],n[3],n[4]]:0,CL=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nb=a=>{let s=0,n=0,mn=1/0,mx=-1/0;const u=y=>{s+=y;n++;if(y<mn)mn=y;if(y>mx)mx=y;};for(const x of a){const q=RC(x);if(q){for(const v of CL(q)){if(e(v))return v;if(v===+v)u(v);}}else{const v=tn(ev(x));if(e(v))return v;u(v);}}return[s,n,mn,mx];};
const gi=a=>{const v=tn(ev(a));return e(v)?v:Math.trunc(v);},ag=(a,f)=>{const r=nb(a);return e(r)?r:f(r);};
const FN={
SUM:a=>ag(a,r=>fi(r[0])),AVERAGE:a=>ag(a,r=>r[1]?fi(r[0]/r[1]):Z),MIN:a=>ag(a,r=>r[1]?r[2]:0),MAX:a=>ag(a,r=>r[1]?r[3]:0),
COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q){for(const v of CL(q))if(v===+v)n++;}else{const v=ev(x);if(v===+v||v===!!v||(v===v+''&&!e(tn(v))))n++;}}return n;},
IF:a=>{if(ct(a,2,3))return Y;const c=tb(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(ct(a,3,4))return Y;const v=ev(a[0]);if(e(v))return v;if(v===null)return J;const q=RC(a[1]);if(!q)return Y;const c=gi(a[2]);if(e(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(e(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?Y:F;const k=lk(v,CL([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return J;return cv(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(ct(a,2,3))return Y;const q=RC(a[0]);if(!q)return Y;let r=gi(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=gi(a[2]);if(e(c))return c;}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return Y;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F;return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(ct(a,2,3))return Y;const v=ev(a[0]);if(e(v))return v;if(v===null)return J;const q=RC(a[1]);if(!q)return Y;let t=1;if(a.length==3){t=gi(a[2]);if(e(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return J;const k=lk(v,CL(q),t);return k<0?J:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CL(q):[ev(x)]){const t=tt(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ct(a,1,1))return Y;const t=tt(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{if(ct(a,3,3))return Y;const p=a.map(gi);for(const y of p)if(e(y))return y;const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)return M;const s=DS(y,m,d);return s!=s||s<61||s>2958465?M:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(ct(a,1,2))return Y;const t=tt(ev(a[0]));if(e(t))return t;const n=a.length==2?gi(a[1]):1;if(e(n))return n;if(n<0)return Y;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(ct(a,1,1))return Y;let n=gi(a[0]);if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return M;const g=new Date((n-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k];}
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='f')return cv(n[1],n[2]);if(k=='g')return Y;if(k=='m')return N;if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return e(x)?x:-x||0;}if(k=='p'){const x=tn(ev(n[1]));return e(x)?x:x/100;}if(k=='c'){const f=FN[n[1]];return f?f(n[2]):N;}const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){const s=tt(a),t=tt(b);return e(s)?s:e(t)?t:s+t;}
if(o in CP){if(e(a))return a;if(e(b))return b;return CP[o](od(a,b));}
const x=tn(a),y=tn(b);if(e(x))return x;if(e(y))return y;
if(o=='+'||o=='-'||o=='*')return fi(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?Z:fi(x/y);
if(x==0&&y==0)return M;if(x==0&&y<0)return Z;
const p=x**y;return p!=p?M:fi(p);}
return Q.map(q=>q[0]+'\t'+fv(cv(q[1],q[2]))+'\n').join('');}
for(const id of fs.readdirSync(D)){fs.mkdirSync(U+'/'+id,{recursive:true});fs.writeFileSync(U+'/'+id+'/values.txt',sheet(fs.readFileSync(D+'/'+id+'/workbook.txt','utf8')));}
