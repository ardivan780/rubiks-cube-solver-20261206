import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'node:fs';
import{join as E}from'node:path';
const F='URFDLB';
// Basic face turns (kit cube.mjs: cp/co/ep/eo per face U,R,F,D,L,B; move m = face*3+power, power 0 cw, 1 half, 2 ccw)
const BA=[
[[3,0,1,2,4,5,6,7],[0,0,0,0,0,0,0,0],[3,0,1,2,4,5,6,7,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]],
[[4,1,2,0,7,5,6,3],[2,0,0,1,1,0,0,2],[8,1,2,3,11,5,6,7,4,9,10,0],[0,0,0,0,0,0,0,0,0,0,0,0]],
[[1,5,2,3,0,4,6,7],[1,2,0,0,2,1,0,0],[0,9,2,3,4,8,6,7,1,5,10,11],[0,1,0,0,0,1,0,0,1,1,0,0]],
[[0,1,2,3,5,6,7,4],[0,0,0,0,0,0,0,0],[0,1,2,3,5,6,7,4,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]],
[[0,2,6,3,4,1,5,7],[0,1,2,0,0,2,1,0],[0,1,10,3,4,5,9,7,8,2,6,11],[0,0,0,0,0,0,0,0,0,0,0,0]],
[[0,1,3,7,4,5,2,6],[0,0,1,2,0,0,2,1],[0,1,2,11,4,5,6,10,8,9,3,7],[0,0,0,1,0,0,0,1,0,0,1,1]]];
const CF=[[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]];
const EF=[[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]];
const CC=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'],EC=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
// Whole-cube rotations (facelet perms derived from 3D coords; s'[i]=s[perm[i]]). Rx: F becomes U; Rz: R becomes U.
const RX=[18,19,20,21,22,23,24,25,26,15,12,9,16,13,10,17,14,11,27,28,29,30,31,32,33,34,35,53,52,51,50,49,48,47,46,45,38,41,44,37,40,43,36,39,42,8,7,6,5,4,3,2,1,0];
const RZ=[11,14,17,10,13,16,9,12,15,29,32,35,28,31,34,27,30,33,20,23,26,19,22,25,18,21,24,38,41,44,37,40,43,36,39,42,2,5,8,1,4,7,0,3,6,51,48,45,52,49,46,53,50,47];
const AX=[null,RX,RZ],AF=[[0,1,2,3,4,5],[2,1,3,5,4,0],[1,3,2,4,0,5]]; // axis face maps (rotated face -> original face)
const W=[1,1,2,6,24,120,720,5040,40320];
const P2=[0,1,2,9,10,11,4,13,7,16]; // phase-2 moves (U,D quarters+halves, R,L,F,B halves)
function nk(n,k){let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return r|0}
// --- facelet string -> cubie state [cp,co,ep,eo] (kit cube.mjs definitions) ---
function parse(s){
  if(!/^[URFDLB]{54}$/.test(s))return null;
  const cp=new Array(8),co=new Array(8),ep=new Array(12),eo=new Array(12),sc=new Set(),se=new Set();
  for(let i=0;i<8;i++){
    let o=0;while(o<3&&s[CF[i][o]]!='U'&&s[CF[i][o]]!='D')o++;
    if(o==3)return null;
    const a=s[CF[i][o]],b=s[CF[i][(o+1)%3]],c=s[CF[i][(o+2)%3]];
    const j=CC.findIndex(x=>x[0]==a&&x[1]==b&&x[2]==c);
    if(j<0||sc.has(j))return null;sc.add(j);cp[i]=j;co[i]=o;
  }
  for(let i=0;i<12;i++){
    const a=s[EF[i][0]],b=s[EF[i][1]];
    let j=EC.findIndex(x=>x[0]==a&&x[1]==b),o=0;
    if(j<0){j=EC.findIndex(x=>x[0]==b&&x[1]==a);o=1}
    if(j<0||se.has(j))return null;se.add(j);ep[i]=j;eo[i]=o;
  }
  return[cp,co,ep,eo];
}
function rot(s,p){let o='';for(let i=0;i<54;i++)o+=s[p[i]];return o}
function inv(st){
  const[cp,co,ep,eo]=st,ci=new Array(8),oi=new Array(8),ei=new Array(12),qi=new Array(12);
  for(let i=0;i<8;i++){ci[cp[i]]=i;oi[cp[i]]=(3-co[i])%3}
  for(let i=0;i<12;i++){ei[ep[i]]=i;qi[ep[i]]=eo[i]}
  return[ci,oi,ei,qi];
}
// --- coordinates ---
const tw=o=>{let t=0;for(let i=0;i<7;i++)t=t*3+o[i];return t};
const fl=o=>{let t=0;for(let i=0;i<11;i++)t=t*2+o[i];return t};
function sl(p){let t=0,k=0;for(let i=0;i<12;i++)if(p[i]>=8)t+=nk(i,++k);return t}
function pc(p,n){let t=0;for(let i=0;i<n;i++){let k=0;for(let j=i+1;j<n;j++)if(p[j]<p[i])k++;t+=k*W[n-1-i]}return t}
const cpC=p=>pc(p,8),epC=p=>pc(p.slice(0,8),8),spC=p=>pc(p.slice(8).map(v=>v-8),4);
function unTw(t){const o=new Array(8);let s=0;for(let i=6;i>=0;i--){o[i]=t%3;t=(t/3)|0;s+=o[i]}o[7]=(3-s%3)%3;return o}
function unFl(t){const o=new Array(12);let s=0;for(let i=10;i>=0;i--){o[i]=t%2;t=(t/2)|0;s+=o[i]}o[11]=s%2;return o}
function unSl(t){
  const ps=[];let k=4;
  for(let v=11;v>=0&&k>0;v--)if(nk(v,k)<=t){ps.unshift(v);t-=nk(v,k);k--}
  const p=new Array(12);let a=0,b=8;
  for(let i=0;i<12;i++)p[i]=ps.includes(i)?b++:a++;
  return p;
}
function unPc(t,n){const o=[],v=[];for(let i=0;i<n;i++)v.push(i);for(let i=0;i<n;i++){const f=W[n-1-i],k=(t/f)|0;t%=f;o.push(v.splice(k,1)[0])}return o}
// apply BASIC face f (power p) to cubie arrays; returns new arrays
function app(cp,co,ep,eo,f,p){
  for(let k=0;k<=p;k++){
    const m=BA[f],a=new Array(8),b=new Array(8),c=new Array(12),d=new Array(12);
    for(let i=0;i<8;i++){a[i]=cp[m[0][i]];b[i]=(co[m[0][i]]+m[1][i])%3}
    for(let i=0;i<12;i++){c[i]=ep[m[2][i]];d[i]=(eo[m[2][i]]+m[3][i])%2}
    cp=a;co=b;ep=c;eo=d;
  }
  return[cp,co,ep,eo];
}
const ID8=[0,1,2,3,4,5,6,7],ID12=[0,1,2,3,4,5,6,7,8,9,10,11],Z8=[0,0,0,0,0,0,0,0],Z12=[0,0,0,0,0,0,0,0,0,0,0,0];
// --- move tables (generated once from the cubie model) ---
const TM=new Uint16Array(18*2187),FM=new Uint16Array(18*2048),SM=new Uint16Array(18*495);
const CM=new Uint16Array(10*40320),EM=new Uint16Array(10*40320),PM=new Uint16Array(10*24);
for(let m=0;m<18;m++){
  const f=(m/3)|0,p=m%3;
  for(let t=0;t<2187;t++)TM[m*2187+t]=tw(app(ID8,unTw(t),ID12,Z12,f,p)[1]);
  for(let t=0;t<2048;t++)FM[m*2048+t]=fl(app(ID8,Z8,ID12,unFl(t),f,p)[3]);
  for(let t=0;t<495;t++)SM[m*495+t]=sl(app(ID8,Z8,unSl(t),Z12,f,p)[2]);
}
for(let j=0;j<10;j++){
  const m=P2[j],f=(m/3)|0,p=m%3;
  for(let c=0;c<40320;c++)CM[j*40320+c]=cpC(app(unPc(c,8),Z8,ID12,Z12,f,p)[0]);
  for(let e=0;e<40320;e++)EM[j*40320+e]=epC(app(ID8,Z8,unPc(e,8).concat([8,9,10,11]),Z12,f,p)[2]);
  for(let s=0;s<24;s++)PM[j*24+s]=spC(app(ID8,Z8,ID8.concat(unPc(s,4).map(v=>v+8)),Z12,f,p)[2]);
}

// --- pruning tables (BFS from solved, once per run) ---
function bfs(n,root,nm,tr){
  const d=new Int8Array(n).fill(-1),q=new Int32Array(n);let h=0,t=0;d[root]=0;q[t++]=root;
  while(h<t){const s=q[h++],v=d[s]+1;for(let j=0;j<nm;j++){const x=tr(s,j);if(d[x]<0){d[x]=v;q[t++]=x}}}
  return d;
}
const DT=bfs(2187*2048,0,18,(s,j)=>TM[j*2187+(s/2048|0)]*2048+FM[j*2048+s%2048]);
const DTS=bfs(2187*495,494,18,(s,j)=>TM[j*2187+(s/495|0)]*495+SM[j*495+s%495]);
const DC=bfs(40320*24,0,10,(s,j)=>CM[j*40320+(s/24|0)]*24+PM[j*24+s%24]);
const DE=bfs(40320*24,0,10,(s,j)=>EM[j*40320+(s/24|0)]*24+PM[j*24+s%24]);
const h1f=(tw,fl,sl)=>{const a=DT[tw*2048+fl],b=DTS[tw*495+sl];return a>b?a:b};
// --- search state ---
let ND=0,CPB=0,STOP=0,BL=99,BEST=null,OC=null,P1=[],P2A=[],MEMO=new Map();
const h2=(c,e,s)=>{const a=DC[c*24+s],b=DE[e*24+s];return a>b?a:b};
function p2d(c,e,s,d,L,last){
  ND++;if(ND>CPB){STOP=1;return false}
  if(!c&&!e&&!s)return true;
  if(d==L)return false;
  if(h2(c,e,s)>L-d)return false;
  const lf=last<0?-1:(P2[last]/3)|0;
  for(let j=0;j<10;j++){
    const m=P2[j],f=(m/3)|0;
    if(f==lf)continue;
    if(lf>=0&&f==(lf+3)%6&&f<lf)continue;
    P2A[d]=m;
    if(p2d(CM[j*40320+c],EM[j*40320+e],PM[j*24+s],d+1,L,j))return true;
    if(STOP)return false;
  }
  return false;
}
function p2s(c,e,s,lo,hi){
  for(let L=lo;L<=hi;L++){
    P2A.length=0;
    if(p2d(c,e,s,0,L,-1))return P2A.slice();
    if(STOP)return null;
  }
  return null;
}
function p2t(d){
  let cp=OC[0].slice(),co=OC[1].slice(),ep=OC[2].slice(),eo=OC[3].slice();
  for(let i=0;i<d;i++){const r=app(cp,co,ep,eo,(P1[i]/3)|0,P1[i]%3);cp=r[0];co=r[1];ep=r[2];eo=r[3]}
  const C=cpC(cp),E=epC(ep),S=spC(ep),key=(C*40320+E)*24+S,h=h2(C,E,S),lim=Math.min(BL-1-d,18);
  if(d+h>=BL)return;
  const mv=MEMO.get(key);
  if(mv!==undefined){
    if(Array.isArray(mv)){if(d+mv.length<BL){BEST=P1.slice(0,d).concat(mv);BL=d+mv.length}return}
    if(lim<=-mv)return;
    const sol=p2s(C,E,S,-mv+1,lim);
    if(STOP)return;
    if(sol){MEMO.set(key,sol);BEST=P1.slice(0,d).concat(sol);BL=d+sol.length}
    else MEMO.set(key,-lim);
    return;
  }
  const sol=p2s(C,E,S,h,lim);
  if(STOP)return;
  if(sol){MEMO.set(key,sol);BEST=P1.slice(0,d).concat(sol);BL=d+sol.length}
  else MEMO.set(key,-lim);
}
function p1d(tw,fl,sl,d,last,LIM){
  ND++;if(ND>CPB){STOP=1;return}
  if(!tw&&!fl&&sl==494){p2t(d);return}
  if(d>=LIM||d>=BL-1)return;
  const a=DT[tw*2048+fl];
  if(a>LIM-d)return;
  const b=DTS[tw*495+sl];
  if(b>LIM-d)return;
  const h=a>b?a:b;
  if(d+h>=BL)return;
  const lf=last<0?-1:(last/3)|0;
  for(let m=0;m<18;m++){
    const f=(m/3)|0;
    if(f==lf)continue;
    if(lf>=0&&f==(lf+3)%6&&f<lf)continue;
    P1[d]=m;
    p1d(TM[m*2187+tw],FM[m*2048+fl],SM[m*495+sl],d+1,m,LIM);
    if(STOP)return;
  }
}

// --- driver: 3 axes x 2 sides, shared node budget per cube ---
const TOTN=45000000;
let GBL=99;
function solveFrame(st,cap){
  OC=st;BL=GBL;BEST=null;MEMO=new Map();P1=[];P2A=[];
  STOP=0;CPB=ND+cap;
  const h1=h1f(tw(st[1]),fl(st[3]),sl(st[2]));
  for(let LIM=h1;LIM<=12&&LIM<BL;LIM++){
    p1d(tw(st[1]),fl(st[3]),sl(st[2]),0,-1,LIM);
    if(STOP)break;
  }
  return BEST;
}
function invM(mv){
  const o=[];
  for(let i=mv.length-1;i>=0;i--){const m=mv[i],p=m%3;o.push((m/3|0)*3+(p==1?1:p==0?2:0))}
  return o;
}
function merge(mv){
  const st=[];
  for(const m of mv){
    const f=(m/3)|0,q=m%3==0?1:m%3==1?2:3;
    if(st.length&&st[st.length-1][0]==f){
      const nq=(st[st.length-1][1]+q)%4;
      if(nq==0)st.pop();else st[st.length-1][1]=nq;
    }else st.push([f,q]);
  }
  return st.map(([f,q])=>f*3+(q==1?0:q==2?1:2));
}
function solved(st){
  const[cp,co,ep,eo]=st;
  for(let i=0;i<8;i++)if(cp[i]!=i||co[i])return false;
  for(let i=0;i<12;i++)if(ep[i]!=i||eo[i])return false;
  return true;
}
function verify(s,mv){
  let st=parse(s);if(!st)return false;
  for(const m of mv){st=app(st[0],st[1],st[2],st[3],(m/3)|0,m%3)}
  return solved(st);
}
function solveCube(s){
  let best=null,bestLen=27;
  ND=0;
  const runs=[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1]];
  let left=TOTN;
  for(let r=0;r<runs.length;r++){
    const[a,iv]=runs[r];
    const rs=a?rot(s,AX[a]):s;
    let st=parse(rs);if(!st)continue;
    if(iv)st=inv(st);
    const cap=Math.ceil(left/(runs.length-r)),t0=ND;
    GBL=bestLen;
    const sol=solveFrame(st,cap);
    left-=ND-t0;
    if(sol){
      let mv=sol;
      if(iv)mv=invM(mv);
      mv=merge(mv.map(m=>AF[a][(m/3)|0]*3+m%3));
      if(mv.length<bestLen&&verify(s,mv)){best=mv;bestLen=mv.length}
    }
    if(left<=0)break;
  }
  if(!best){ // fallback: any solution (phase-2 cap 18, generous bound)
    const st=parse(s);
    if(st){GBL=99;ND=0;const sol=solveFrame(st,1000000);
      if(sol){const mv=merge(sol);if(verify(s,mv))best=mv}}
  }
  return best;
}
// --- I/O ---
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of B(I).sort()){
  const s=C(E(I,id,'cube.txt'),'utf8').trim();
  const mv=solveCube(s);
  A(E(O,id),{recursive:true});
  D(E(O,id,'solution.txt'),(mv?mv.map(m=>F[(m/3)|0]+['','2',"'"][m%3]).join(' '):'')+'\n');
}
