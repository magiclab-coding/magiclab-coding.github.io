(()=>{var ef=Object.create;var go=Object.defineProperty;var nf=Object.getOwnPropertyDescriptor;var rf=Object.getOwnPropertyNames;var sf=Object.getPrototypeOf,af=Object.prototype.hasOwnProperty;var of=(i,t,e)=>t in i?go(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var lf=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var cf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of rf(t))!af.call(i,r)&&r!==e&&go(i,r,{get:()=>t[r],enumerable:!(n=nf(t,r))||n.enumerable});return i};var uf=(i,t,e)=>(e=i!=null?ef(sf(i)):{},cf(t||!i||!i.__esModule?go(e,"default",{value:i,enumerable:!0}):e,i));var Jc=(i,t,e)=>of(i,typeof t!="symbol"?t+"":t,e);(()=>{let i={digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},t={magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},e=r=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+t[r]+"</svg>";function n(r,s=!1,a=!1){let o=m=>document.querySelector(m),l=s?"lab":r,c=document.createElement("style");c.textContent=`
header#bar,nav#tools{margin:auto;box-sizing:border-box;width:100%;max-width:1480px;background:#111719;color:#f4efe6;gap:4px;padding:7px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:nowrap;border:0;border-bottom:1px solid #354044;height:auto}
header#bar{position:sticky;top:0;z-index:25}
#bar #brand,#bar .actions,.instrument{display:flex;align-items:center;gap:6px;flex-wrap:nowrap;margin:0;padding:0}
#bar #brand,.instrument{font:normal clamp(19px,4vw,27px) Georgia,serif;color:#f4efe6;text-decoration:none}
#bar #brand svg,#tools svg,.instrument svg,#guide h2 svg{color:#edc489;vertical-align:middle;width:24px;height:24px;flex:none}
#bar .actions>*,.instrument a,#tools>*{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:0;min-height:40px;padding:5px 9px;border-radius:10px;font:500 14px system-ui;color:#efeee9;background:#131a1c;border:1px solid #354044;text-decoration:none;cursor:pointer}
#bar #export{background:#edc489;color:#181917;font-weight:700}
nav#tools{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));position:static;overflow:visible}
#tools>*{flex-direction:row;gap:6px;border-color:transparent;padding:4px 0}
#tools>[aria-current],#tools>*:hover,.instrument a:hover{color:#f5d399;border-color:#a68756;background:#382f25}
.instrument{margin:12px auto;max-width:1480px}.instrument a{margin-left:auto;font-size:13px;min-height:36px}
@media(max-width:780px){#tools>*{flex-direction:column;gap:2px;font-size:clamp(10px,2.95vw,13px)}#tools i{display:none}#bar .actions>*{font-size:13px;padding:5px 7px}nav#tools{gap:1px}}
@media(max-width:340px){#bar #brand{font-size:16px}#bar .actions>*{font-size:12px;padding:4px}#bar .actions{gap:2px}}
@media(prefers-reduced-motion:no-preference){#tools [aria-current] svg,.instrument svg{animation:sundial .55s ease-out}@keyframes sundial{from{transform:rotate(-25deg);opacity:.4}}}
@media print{header#bar,nav#tools{display:none}}`,document.head.append(c),o("header").id="bar",o("#brand").href="/sunmagic/",o("#brand").innerHTML=e("magic")+"<span>SunMagic</span>",o("#help").textContent=a?"Taller":"Manual";let u=o("nav");u.id="tools",u.setAttribute("aria-label","Instrumentos");for(let[m,v]of Object.entries(i)){let x=m==="ring",h=document.createElement(x?"a":"button");x?h.href="/sunring-design/":h.onclick=()=>location.href="/sunmagic/#"+m,h.setAttribute("aria-label","Sun"+v),h.innerHTML=e(m)+'<span><i style="font-style:normal">Sun</i>'+v+"</span>",r===m&&(h.setAttribute("aria-current","page"),h.setAttribute("aria-pressed","true")),u.append(h)}r!=="ring"&&(window.onhashchange=()=>location.reload());let f=o("h1");f.className="instrument",f.innerHTML=e(l)+(a?"Manual \xB7 ":"")+"Sun"+i[r],s?f.insertAdjacentHTML("beforeend",'<small>Experimental</small><a href="/sunmagic/#'+r+'">Volver</a>'):o("#old")&&(o("#old").textContent="Experimental",f.append(o("#old")));let _=o("link[rel=icon]")||document.createElement("link");_.rel="icon",_.href="data:image/svg+xml,"+encodeURIComponent(e(l).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" ')),document.head.append(_)}globalThis.SunIdentity={mount:n,icon:e}})();var Ai=Math.PI/180,{sin:vr,cos:xr,tan:hf,sqrt:Kc,abs:_o,min:vo,max:Hs}=Math;function Vs(i,t,e){let n=e*Ai,r=xr(n),s=vr(n),a=(t+1)%3,o=(t+2)%3,l=[...i];return l[a]=r*i[a]-s*i[o],l[o]=s*i[a]+r*i[o],l}function Gs(i,t,e,n,r,s=!1,a=0){let o=(e-720)/4,l=t*Ai,c=Vs(Vs([vr(l),xr(l),0],0,-o),2,i),u=[[1,s?90:0],[2,-r],[0,-(n-720)/4+a],[2,i]],f=m=>u.reduce((v,[x,h])=>Vs(v,x,h),m),_=m=>u.reduceRight((v,[x,h])=>Vs(v,x,-h),m);return{world:c,forward:f,inverse:_,local:_(c),alt:Math.asin(vo(1,Hs(-1,c[1])))/Ai}}function xo(i,t,e,n,r=!1,s=-1){let a=i[0].length,o=i[0][0].length;if(!(t>0&&e>0&&n>0)||i.some(v=>v.length!==a||v.some(x=>x.length!==o)))throw Error("Matriz o cotas inv\xE1lidas");let l=t*1.36/a,c=l*.96,u=c*.85,f=o*c+t*.44,_=Array.from({length:o},(v,x)=>({x:(x-(o-1)/2)*c,cuts:[]})),m=[];for(let v=0;v<a;v++)for(let x=0;x<o;x++){let h=_[x],d=(v-(a-1)/2)*l,T=v*o+x;m.push({id:T,x:h.x,z:d,col:x}),T!==s&&i.forEach((S,R)=>{S[v][x]&&h.cuts.push({z:d,slope:hf((R-(i.length-1)/2)*(r?23.44:-n/4)*Ai),id:T,k:R})})}return{rows:a,cols:o,columns:_,cells:m,radius:t,width:e,slot:u,length:f,pitch:l,axial:c,frames:i,block:s}}function Qi(i,t,e,n=0,r=0){if(e[1]<=0)return{open:!1,end:0};let s=e[0]/e[1],a=e[2]/e[1],o=t.z+r,l=(Kc((1+a*a)*i.radius*i.radius-o*o)-a*o)/(1+a*a),c=_o(s)<1e-10?1/0:(i.slot/2-Math.sign(s)*n)/_o(s),u=0,f=[];for(let m of i.columns[t.col].cuts){let v=a-m.slope,x=m.z-o-i.width/2,h=x+i.width;if(_o(v)<1e-10){x<=0&&h>=0&&f.push([0,l]);continue}let d=vo(x/v,h/v),T=Hs(x/v,h/v);T>=0&&d<=l&&f.push([d,T])}f.sort((m,v)=>m[0]-v[0]);for(let[m,v]of f)if(m>u+1e-8||(u=Hs(u,v),u>=l))break;let _=vo(l,c,u);return{open:_>=l-1e-8,end:_}}function os(i,t=7){let[e,n,r]=i,s=Math.hypot(n,r)||1,a=[0,r/s,-n/s],o=[-s,e*n/s,e*r/s];return Array.from({length:t},(l,c)=>{let u=2.39996323*c,f=Math.tan(.266*Ai)*Kc(c/t);return i.map((_,m)=>_+f*(a[m]*xr(u)+o[m]*vr(u)))})}function li(i,t,e,n=!0){let r=os(t.local,n?7:1),s=n?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],a=0,o=0,l=0,c=0,u=0,f=i.frames[e]?.flat()??[];return{flux:i.cells.map(m=>{let v=0;if(t.alt>0)for(let h of r)for(let[d,T]of s)Qi(i,m,h,d*i.slot,T*i.width).open&&v++;let x=v/(r.length*s.length);return f[m.id]?(a++,o+=x,x<.25&&c++):(l=Hs(l,x),x>=.25&&u++),x}),signal:o/(a||1),leak:l,ghosts:u,lost:c}}function jc(i,t){let{CrossSection:e,Manifold:n}=i,r=[],s=a=>(r.push(a),a);try{let a=t.radius,o=t.length,l=Array.from({length:97},(x,h)=>[a*xr(h*Math.PI/96),a*vr(h*Math.PI/96)]),c=s(new e([l])),u=s(s(c.extrude(o)).translate([0,0,-o/2])),f=[];for(let{x,cuts:h}of t.columns){if(!h.length)continue;let d=h.map(({z:S,slope:R})=>{let N=-S-t.width/2,D=N+t.width,I=a*1.05;return[[N+R,-1],[D+R,-1],[D-I*R,I],[N-I*R,I]]}),T=s(new e(d,"Positive"));f.push(s(s(T.extrude(t.slot)).translate([0,0,x-t.slot/2])))}let _=f.length?s(n.difference([u,...f])):u,m=_.getMesh();if(_.status()!=="NoError")throw Error("Error de s\xF3lido "+_.status());let v=new Float32Array(m.vertProperties.length);for(let x=0;x<v.length;x+=3)v[x]=m.vertProperties[x+2],v[x+1]=m.vertProperties[x+1],v[x+2]=-m.vertProperties[x];return{points:v,indices:new Uint32Array(m.triVerts),volume:_.volume()}}finally{r.reverse().forEach(a=>a.delete())}}function Qc(i,t){let e=i*Ai,n=t*Ai,r=vr(e)*vr(n),s=xr(e)*xr(n);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let a=Math.acos(-r/s)/Ai*4;return{start:Math.max(0,Math.round(720-a)),end:Math.min(1439,Math.round(720+a)),kind:"normal"}}function yo(i,t,e){return i.alt<=0?"night":t.ghosts?"ghost":!e||!t.signal&&!t.leak?"blank":t.lost||t.signal<.6||t.signal-t.leak<.45?"weak":"clear"}function Ws(i,t){let e=Math.PI/180,n=Math.atan(Math.tan(i*e)/Math.cos(t*e/4))/e;return Math.min(30,Math.max(-30,(i+n)*.5))}function Mo(i,t,e){let n=(i.frames.length-1)/2,r=Ws(t,n*e),s=i.frames.map((a,o)=>{let[l,c,u]=Gs(0,t,720+(o-n)*e,720,r).local;return u/c});for(let a of i.columns)for(let o of a.cuts)o.slope=s[o.k];return i}var df=0,tu=1,ff=2;var ih=1,pf=2,pi=3,Oi=0,ln=1,fn=2,Ni=0,Nr=1,eu=2,nu=3,iu=4,mf=5,or=100,gf=101,_f=102,vf=103,xf=104,yf=200,Mf=201,Sf=202,bf=203,nl=204,il=205,wf=206,Ef=207,Tf=208,Af=209,Cf=210,Rf=211,Pf=212,If=213,Lf=214,rl=0,sl=1,al=2,zr=3,ol=4,ll=5,cl=6,ul=7,rh=0,Df=1,Uf=2,Fi=0,Nf=1,Ff=2,Of=3,vc=4,Bf=5,zf=6,kf=7;var sh=300,kr=301,Vr=302,hl=303,dl=304,Ga=306,fl=1e3,_i=1001,pl=1002,Dn=1003,Vf=1004;var Xs=1005;var Gn=1006,So=1007;var cr=1008;var yi=1009,ah=1010,oh=1011,vs=1012,xc=1013,ur=1014,vi=1015,Rs=1016,yc=1017,Mc=1018,Hr=1020,lh=35902,ch=1021,uh=1022,Wn=1023,hh=1024,dh=1025,Fr=1026,Gr=1027,fh=1028,Sc=1029,ph=1030,bc=1031;var wc=1033,ma=33776,ga=33777,_a=33778,va=33779,ml=35840,gl=35841,_l=35842,vl=35843,xl=36196,yl=37492,Ml=37496,Sl=37808,bl=37809,wl=37810,El=37811,Tl=37812,Al=37813,Cl=37814,Rl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Ul=37820,Nl=37821,xa=36492,Fl=36494,Ol=36495,mh=36283,Bl=36284,zl=36285,kl=36286;var Ma=2300,Vl=2301,bo=2302,ru=2400,su=2401,au=2402;var Hf=3200,Gf=3201;var gh=0,Wf=1,Ui="",An="srgb",Vi="srgb-linear",Ec="display-p3",Wa="display-p3-linear",Sa="linear",Oe="srgb",ba="rec709",wa="p3";var yr=7680;var ou=519,Xf=512,qf=513,$f=514,_h=515,Yf=516,Zf=517,Jf=518,Kf=519,lu=35044;var cu="300 es",xi=2e3,Ea=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,Hl=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function xn(i,t,e){return Math.max(t,Math.min(e,i))}function jf(i,t){return(i%t+t)%t}function Eo(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var be=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],_=n[2],m=n[5],v=n[8],x=r[0],h=r[3],d=r[6],T=r[1],S=r[4],R=r[7],N=r[2],D=r[5],I=r[8];return s[0]=a*x+o*T+l*N,s[3]=a*h+o*S+l*D,s[6]=a*d+o*R+l*I,s[1]=c*x+u*T+f*N,s[4]=c*h+u*S+f*D,s[7]=c*d+u*R+f*I,s[2]=_*x+m*T+v*N,s[5]=_*h+m*S+v*D,s[8]=_*d+m*R+v*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,_=o*l-u*s,m=c*s-a*l,v=e*f+n*_+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=f*x,t[1]=(r*c-u*n)*x,t[2]=(o*n-r*a)*x,t[3]=_*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},To=new fe;function vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){let i=Ta("canvas");return i.style.display="block",i}var uu={};function ya(i){i in uu||(uu[i]=!0,console.warn(i))}function tp(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ep(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function np(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var hu=new fe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),du=new fe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),cs={[Vi]:{transfer:Sa,primaries:ba,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[An]:{transfer:Oe,primaries:ba,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wa]:{transfer:Sa,primaries:wa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(du),fromReference:i=>i.applyMatrix3(hu)},[Ec]:{transfer:Oe,primaries:wa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(du),fromReference:i=>i.applyMatrix3(hu).convertLinearToSRGB()}},ip=new Set([Vi,Wa]),Re={enabled:!0,_workingColorSpace:Vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ip.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=cs[t].toReference,r=cs[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return cs[i].primaries},getTransfer:function(i){return i===Ui?Sa:cs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(cs[t].luminanceCoefficients)}};function Or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Gl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mr===void 0&&(Mr=Ta("canvas")),Mr.width=t.width,Mr.height=t.height;let n=Mr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Or(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Or(e[n]/255)*255):e[n]=Or(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rp=0,Aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Co(r[a].image)):s.push(Co(r[a]))}else s=Co(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,Cn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,r=_i,s=Gn,a=cr,o=Wn,l=yi,c=i.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ps(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fl:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fl:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=sh;Cn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],f=l[8],_=l[1],m=l[5],v=l[9],x=l[2],h=l[6],d=l[10];if(Math.abs(u-_)<.01&&Math.abs(f-x)<.01&&Math.abs(v-h)<.01){if(Math.abs(u+_)<.1&&Math.abs(f+x)<.1&&Math.abs(v+h)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,R=(m+1)/2,N=(d+1)/2,D=(u+_)/4,I=(f+x)/4,z=(v+h)/4;return S>R&&S>N?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=D/n,s=I/n):R>N?R<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(R),n=D/r,s=z/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=I/s,r=z/s),this.set(n,r,s,e),this}let T=Math.sqrt((h-v)*(h-v)+(f-x)*(f-x)+(_-u)*(_-u));return Math.abs(T)<.001&&(T=1),this.x=(h-v)/T,this.y=(f-x)/T,this.z=(_-u)/T,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Cn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends Cn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Cn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],_=s[a+0],m=s[a+1],v=s[a+2],x=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=_,t[e+1]=m,t[e+2]=v,t[e+3]=x;return}if(f!==x||l!==_||c!==m||u!==v){let h=1-o,d=l*_+c*m+u*v+f*x,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let N=Math.sqrt(S),D=Math.atan2(N,d*T);h=Math.sin(h*D)/N,o=Math.sin(o*D)/N}let R=o*T;if(l=l*h+_*R,c=c*h+m*R,u=u*h+v*R,f=f*h+x*R,h===1-o){let N=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=N,c*=N,u*=N,f*=N}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],_=s[a+1],m=s[a+2],v=s[a+3];return t[e]=o*v+u*f+l*m-c*_,t[e+1]=l*v+u*_+c*f-o*m,t[e+2]=c*v+u*m+o*_-l*f,t[e+3]=u*v-o*f-l*_-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),_=l(n/2),m=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=_*u*f+c*m*v,this._y=c*m*f-_*u*v,this._z=c*u*v+_*m*f,this._w=c*u*f-_*m*v;break;case"YXZ":this._x=_*u*f+c*m*v,this._y=c*m*f-_*u*v,this._z=c*u*v-_*m*f,this._w=c*u*f+_*m*v;break;case"ZXY":this._x=_*u*f-c*m*v,this._y=c*m*f+_*u*v,this._z=c*u*v+_*m*f,this._w=c*u*f-_*m*v;break;case"ZYX":this._x=_*u*f-c*m*v,this._y=c*m*f+_*u*v,this._z=c*u*v-_*m*f,this._w=c*u*f+_*m*v;break;case"YZX":this._x=_*u*f+c*m*v,this._y=c*m*f+_*u*v,this._z=c*u*v-_*m*f,this._w=c*u*f-_*m*v;break;case"XZY":this._x=_*u*f-c*m*v,this._y=c*m*f-_*u*v,this._z=c*u*v+_*m*f,this._w=c*u*f+_*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],_=n+o+f;if(_>0){let m=.5/Math.sqrt(_+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,_=Math.sin(e*u)/c;return this._w=a*f+this._w*_,this._x=n*f+this._x*_,this._y=r*f+this._y*_,this._z=s*f+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new V,fu=new zi,Xn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(s,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),$s.subVectors(this.max,us),Sr.subVectors(t.a,us),br.subVectors(t.b,us),wr.subVectors(t.c,us),Ci.subVectors(br,Sr),Ri.subVectors(wr,br),tr.subVectors(Sr,wr);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-tr.z,tr.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,tr.z,0,-tr.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-tr.y,tr.x,0];return!Po(e,Sr,br,wr,$s)||(e=[1,0,0,0,1,0,0,0,1],!Po(e,Sr,br,wr,$s))?!1:(Ys.crossVectors(Ci,Ri),e=[Ys.x,Ys.y,Ys.z],Po(e,Sr,br,wr,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new V,new V,new V,new V,new V,new V,new V,new V],kn=new V,qs=new Xn,Sr=new V,br=new V,wr=new V,Ci=new V,Ri=new V,tr=new V,us=new V,$s=new V,Ys=new V,er=new V;function Po(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){er.fromArray(i,s);let o=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),u=n.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ap=new Xn,hs=new V,Io=new V,Wr=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ap.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(hs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Io)),this.expandByPoint(hs.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new V,Lo=new V,Zs=new V,Pi=new V,Do=new V,Js=new V,Uo=new V,xs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Lo.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Lo);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Zs),o=Pi.dot(this.direction),l=-Pi.dot(Zs),c=Pi.lengthSq(),u=Math.abs(1-a*a),f,_,m,v;if(u>0)if(f=a*l-o,_=a*o-l,v=s*u,f>=0)if(_>=-v)if(_<=v){let x=1/u;f*=x,_*=x,m=f*(f+a*_+2*o)+_*(a*f+_+2*l)+c}else _=s,f=Math.max(0,-(a*_+o)),m=-f*f+_*(_+2*l)+c;else _=-s,f=Math.max(0,-(a*_+o)),m=-f*f+_*(_+2*l)+c;else _<=-v?(f=Math.max(0,-(-a*s+o)),_=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+_*(_+2*l)+c):_<=v?(f=0,_=Math.min(Math.max(-s,-l),s),m=_*(_+2*l)+c):(f=Math.max(0,-(a*s+o)),_=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+_*(_+2*l)+c);else _=a>0?-s:s,f=Math.max(0,-(a*_+o)),m=-f*f+_*(_+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Lo).addScaledVector(Zs,_),m}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),r=ui.dot(ui)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,_=this.origin;return c>=0?(n=(t.min.x-_.x)*c,r=(t.max.x-_.x)*c):(n=(t.max.x-_.x)*c,r=(t.min.x-_.x)*c),u>=0?(s=(t.min.y-_.y)*u,a=(t.max.y-_.y)*u):(s=(t.max.y-_.y)*u,a=(t.min.y-_.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-_.z)*f,l=(t.max.z-_.z)*f):(o=(t.max.z-_.z)*f,l=(t.min.z-_.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,r,s){Do.subVectors(e,t),Js.subVectors(n,t),Uo.crossVectors(Do,Js);let a=this.direction.dot(Uo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,t);let l=o*this.direction.dot(Js.crossVectors(Pi,Js));if(l<0)return null;let c=o*this.direction.dot(Do.cross(Pi));if(c<0||l+c>a)return null;let u=-o*Pi.dot(Uo);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(t,e,n,r,s,a,o,l,c,u,f,_,m,v,x,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,f,_,m,v,x,h)}set(t,e,n,r,s,a,o,l,c,u,f,_,m,v,x,h){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=_,d[3]=m,d[7]=v,d[11]=x,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Er.setFromMatrixColumn(t,0).length(),s=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let _=a*u,m=a*f,v=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=_-x*c,e[9]=-o*l,e[2]=x-_*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){let _=l*u,m=l*f,v=c*u,x=c*f;e[0]=_+x*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-v,e[6]=x+_*o,e[10]=a*l}else if(t.order==="ZXY"){let _=l*u,m=l*f,v=c*u,x=c*f;e[0]=_-x*o,e[4]=-a*f,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*u,e[9]=x-_*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let _=a*u,m=a*f,v=o*u,x=o*f;e[0]=l*u,e[4]=v*c-m,e[8]=_*c+x,e[1]=l*f,e[5]=x*c+_,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let _=a*l,m=a*c,v=o*l,x=o*c;e[0]=l*u,e[4]=x-_*f,e[8]=v*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+v,e[10]=_-x*f}else if(t.order==="XZY"){let _=a*l,m=a*c,v=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=_*f+x,e[5]=a*u,e[9]=m*f-v,e[2]=v*f-m,e[6]=o*u,e[10]=x*f+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,lp)}lookAt(t,e,n){let r=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Ii.crossVectors(n,En),Ii.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ii.crossVectors(n,En)),Ii.normalize(),Ks.crossVectors(En,Ii),r[0]=Ii.x,r[4]=Ks.x,r[8]=En.x,r[1]=Ii.y,r[5]=Ks.y,r[9]=En.y,r[2]=Ii.z,r[6]=Ks.z,r[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],_=n[9],m=n[13],v=n[2],x=n[6],h=n[10],d=n[14],T=n[3],S=n[7],R=n[11],N=n[15],D=r[0],I=r[4],z=r[8],st=r[12],y=r[1],b=r[5],B=r[9],k=r[13],J=r[2],at=r[6],Z=r[10],lt=r[14],K=r[3],Et=r[7],Ft=r[11],Vt=r[15];return s[0]=a*D+o*y+l*J+c*K,s[4]=a*I+o*b+l*at+c*Et,s[8]=a*z+o*B+l*Z+c*Ft,s[12]=a*st+o*k+l*lt+c*Vt,s[1]=u*D+f*y+_*J+m*K,s[5]=u*I+f*b+_*at+m*Et,s[9]=u*z+f*B+_*Z+m*Ft,s[13]=u*st+f*k+_*lt+m*Vt,s[2]=v*D+x*y+h*J+d*K,s[6]=v*I+x*b+h*at+d*Et,s[10]=v*z+x*B+h*Z+d*Ft,s[14]=v*st+x*k+h*lt+d*Vt,s[3]=T*D+S*y+R*J+N*K,s[7]=T*I+S*b+R*at+N*Et,s[11]=T*z+S*B+R*Z+N*Ft,s[15]=T*st+S*k+R*lt+N*Vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],_=t[10],m=t[14],v=t[3],x=t[7],h=t[11],d=t[15];return v*(+s*l*f-r*c*f-s*o*_+n*c*_+r*o*m-n*l*m)+x*(+e*l*m-e*c*_+s*a*_-r*a*m+r*c*u-s*l*u)+h*(+e*c*f-e*o*m-s*a*f+n*a*m+s*o*u-n*c*u)+d*(-r*o*u-e*l*f+e*o*_+r*a*f-n*a*_+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],_=t[10],m=t[11],v=t[12],x=t[13],h=t[14],d=t[15],T=f*h*c-x*_*c+x*l*m-o*h*m-f*l*d+o*_*d,S=v*_*c-u*h*c-v*l*m+a*h*m+u*l*d-a*_*d,R=u*x*c-v*f*c+v*o*m-a*x*m-u*o*d+a*f*d,N=v*f*l-u*x*l-v*o*_+a*x*_+u*o*h-a*f*h,D=e*T+n*S+r*R+s*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/D;return t[0]=T*I,t[1]=(x*_*s-f*h*s-x*r*m+n*h*m+f*r*d-n*_*d)*I,t[2]=(o*h*s-x*l*s+x*r*c-n*h*c-o*r*d+n*l*d)*I,t[3]=(f*l*s-o*_*s-f*r*c+n*_*c+o*r*m-n*l*m)*I,t[4]=S*I,t[5]=(u*h*s-v*_*s+v*r*m-e*h*m-u*r*d+e*_*d)*I,t[6]=(v*l*s-a*h*s-v*r*c+e*h*c+a*r*d-e*l*d)*I,t[7]=(a*_*s-u*l*s+u*r*c-e*_*c-a*r*m+e*l*m)*I,t[8]=R*I,t[9]=(v*f*s-u*x*s-v*n*m+e*x*m+u*n*d-e*f*d)*I,t[10]=(a*x*s-v*o*s+v*n*c-e*x*c-a*n*d+e*o*d)*I,t[11]=(u*o*s-a*f*s-u*n*c+e*f*c+a*n*m-e*o*m)*I,t[12]=N*I,t[13]=(u*x*r-v*f*r+v*n*_-e*x*_-u*n*h+e*f*h)*I,t[14]=(v*o*r-a*x*r-v*n*l+e*x*l+a*n*h-e*o*h)*I,t[15]=(a*f*r-u*o*r+u*n*l-e*f*l-a*n*_+e*o*_)*I,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,f=o+o,_=s*c,m=s*u,v=s*f,x=a*u,h=a*f,d=o*f,T=l*c,S=l*u,R=l*f,N=n.x,D=n.y,I=n.z;return r[0]=(1-(x+d))*N,r[1]=(m+R)*N,r[2]=(v-S)*N,r[3]=0,r[4]=(m-R)*D,r[5]=(1-(_+d))*D,r[6]=(h+T)*D,r[7]=0,r[8]=(v+S)*I,r[9]=(h-T)*I,r[10]=(1-(_+x))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Er.set(r[0],r[1],r[2]).length(),a=Er.set(r[4],r[5],r[6]).length(),o=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Vn.copy(this);let c=1/s,u=1/a,f=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,e.setFromRotationMatrix(Vn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=xi){let l=this.elements,c=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),_=(n+r)/(n-r),m,v;if(o===xi)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Ea)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=_,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=xi){let l=this.elements,c=1/(e-t),u=1/(n-r),f=1/(a-s),_=(e+t)*c,m=(n+r)*u,v,x;if(o===xi)v=(a+s)*f,x=-2*f;else if(o===Ea)v=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-_,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Er=new V,Vn=new Fe,op=new V(0,0,0),lp=new V(1,1,1),Ii=new V,Ks=new V,En=new V,pu=new Fe,mu=new zi,ti=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],_=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(xn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(_,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,gu=new V,Tr=new zi,hi=new Fe,js=new V,ds=new V,up=new V,hp=new zi,_u=new V(1,0,0),vu=new V(0,1,0),xu=new V(0,0,1),yu={type:"added"},dp={type:"removed"},Ar={type:"childadded",child:null},No={type:"childremoved",child:null},cn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ti,n=new zi,r=new V(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new fe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ds,js,this.up):hi.lookAt(js,ds,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(hi),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dp),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),_=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),_.length>0&&(n.skeletons=_),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};cn.DEFAULT_UP=new V(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new V,di=new V,Fo=new V,fi=new V,Cr=new V,Rr=new V,Mu=new V,Oo=new V,Bo=new V,zo=new V,ko=new Le,Vo=new Le,Ho=new Le,gi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Hn.subVectors(t,e),r.cross(Hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Hn.subVectors(r,e),di.subVectors(n,e),Fo.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(di),l=Hn.dot(Fo),c=di.dot(di),u=di.dot(Fo),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let _=1/f,m=(c*l-o*u)*_,v=(a*u-o*l)*_;return s.set(1-m-v,v,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return ko.setScalar(0),Vo.setScalar(0),Ho.setScalar(0),ko.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(ko,s.x),a.addScaledVector(Vo,s.y),a.addScaledVector(Ho,s.z),a}static isFrontFacing(t,e,n,r){return Hn.subVectors(n,e),di.subVectors(t,e),Hn.cross(di).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Cr.subVectors(r,n),Rr.subVectors(s,n),Oo.subVectors(t,n);let l=Cr.dot(Oo),c=Rr.dot(Oo);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,r);let u=Cr.dot(Bo),f=Rr.dot(Bo);if(u>=0&&f<=u)return e.copy(r);let _=l*f-u*c;if(_<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Cr,a);zo.subVectors(t,s);let m=Cr.dot(zo),v=Rr.dot(zo);if(v>=0&&m<=v)return e.copy(s);let x=m*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Rr,o);let h=u*v-m*f;if(h<=0&&f-u>=0&&m-v>=0)return Mu.subVectors(s,r),o=(f-u)/(f-u+(m-v)),e.copy(r).addScaledVector(Mu,o);let d=1/(h+x+_);return a=x*d,o=_*d,e.copy(n).addScaledVector(Cr,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Re.workingColorSpace){if(t=jf(t,1),e=xn(e,0,1),n=xn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Go(a,s,t+1/3),this.g=Go(a,s,t),this.b=Go(a,s,t-1/3)}return Re.toWorkingColorSpace(this,r),this}setStyle(t,e=An){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Re.fromWorkingColorSpace(on.copy(this),t),Math.round(xn(on.r*255,0,255))*65536+Math.round(xn(on.g*255,0,255))*256+Math.round(xn(on.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(on.copy(this),e);let n=on.r,r=on.g,s=on.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=An){Re.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,r=on.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Qs);let n=Eo(Li.h,Qs.h,e),r=Eo(Li.s,Qs.s,e),s=Eo(Li.l,Qs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new me;me.NAMES=xh;var fp=0,ki=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Nr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Nr&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Un=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new V,ta=new be,pn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),r=vn(r,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lu&&(t.usage=this.usage),t}};var Ra=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pa=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=0,Ln=new Fe,Wo=new cn,Pr=new V,Tn=new Xn,fs=new Xn,je=new V,un=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?Pa:Ra)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new fe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=[];for(let n=0,r=t.length;n<r;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ke(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(Tn.min,fs.min),Tn.expandByPoint(je),je.addVectors(Tn.max,fs.max),Tn.expandByPoint(je)):(Tn.expandByPoint(fs.min),Tn.expandByPoint(fs.max))}Tn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)je.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(je));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)je.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(t,c),je.add(Pr)),r=Math.max(r,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new V,l[z]=new V;let c=new V,u=new V,f=new V,_=new be,m=new be,v=new be,x=new V,h=new V;function d(z,st,y){c.fromBufferAttribute(n,z),u.fromBufferAttribute(n,st),f.fromBufferAttribute(n,y),_.fromBufferAttribute(s,z),m.fromBufferAttribute(s,st),v.fromBufferAttribute(s,y),u.sub(c),f.sub(c),m.sub(_),v.sub(_);let b=1/(m.x*v.y-v.x*m.y);isFinite(b)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(b),h.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(b),o[z].add(x),o[st].add(x),o[y].add(x),l[z].add(h),l[st].add(h),l[y].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let z=0,st=T.length;z<st;++z){let y=T[z],b=y.start,B=y.count;for(let k=b,J=b+B;k<J;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new V,R=new V,N=new V,D=new V;function I(z){N.fromBufferAttribute(r,z),D.copy(N);let st=o[z];S.copy(st),S.sub(N.multiplyScalar(N.dot(st))).normalize(),R.crossVectors(D,st);let b=R.dot(l[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,b)}for(let z=0,st=T.length;z<st;++z){let y=T[z],b=y.start,B=y.count;for(let k=b,J=b+B;k<J;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let _=0,m=n.count;_<m;_++)n.setXYZ(_,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(t)for(let _=0,m=t.count;_<m;_+=3){let v=t.getX(_+0),x=t.getX(_+1),h=t.getX(_+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,h),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,h),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let _=0,m=e.count;_<m;_+=3)r.fromBufferAttribute(e,_+0),s.fromBufferAttribute(e,_+1),a.fromBufferAttribute(e,_+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(_+0,u.x,u.y,u.z),n.setXYZ(_+1,u.x,u.y,u.z),n.setXYZ(_+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,_=new c.constructor(l.length*u),m=0,v=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let d=0;d<u;d++)_[v++]=c[m++]}return new pn(_,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let _=c[u],m=t(_,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,_=c.length;f<_;f++){let m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let _=0,m=f.length;_<m;_++)u.push(f[_].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new Fe,nr=new xs,ea=new Wr,bu=new V,na=new V,ia=new V,ra=new V,Xo=new V,sa=new V,wu=new V,aa=new V,Pe=class extends cn{constructor(t=new un,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){sa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],f=s[l];u!==0&&(Xo.fromBufferAttribute(f,t),a?sa.addScaledVector(Xo,u):sa.addScaledVector(Xo.sub(e),u))}e.add(sa)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),nr.copy(t.ray).recast(t.near),!(ea.containsPoint(nr.origin)===!1&&(nr.intersectSphere(ea,bu)===null||nr.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(s).invert(),nr.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,_=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=_.length;v<x;v++){let h=_[v],d=a[h.materialIndex],T=Math.max(h.start,m.start),S=Math.min(o.count,Math.min(h.start+h.count,m.start+m.count));for(let R=T,N=S;R<N;R+=3){let D=o.getX(R),I=o.getX(R+1),z=o.getX(R+2);r=oa(this,d,t,n,c,u,f,D,I,z),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=h.materialIndex,e.push(r))}}else{let v=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let h=v,d=x;h<d;h+=3){let T=o.getX(h),S=o.getX(h+1),R=o.getX(h+2);r=oa(this,a,t,n,c,u,f,T,S,R),r&&(r.faceIndex=Math.floor(h/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=_.length;v<x;v++){let h=_[v],d=a[h.materialIndex],T=Math.max(h.start,m.start),S=Math.min(l.count,Math.min(h.start+h.count,m.start+m.count));for(let R=T,N=S;R<N;R+=3){let D=R,I=R+1,z=R+2;r=oa(this,d,t,n,c,u,f,D,I,z),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=h.materialIndex,e.push(r))}}else{let v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let h=v,d=x;h<d;h+=3){let T=h,S=h+1,R=h+2;r=oa(this,a,t,n,c,u,f,T,S,R),r&&(r.faceIndex=Math.floor(h/3),e.push(r))}}}};function mp(i,t,e,n,r,s,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Oi,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,ra);let u=mp(i,t,e,n,na,ia,ra,wu);if(u){let f=new V;gi.getBarycoord(wu,na,ia,ra,f),r&&(u.uv=gi.getInterpolatedAttribute(r,o,l,c,f,new be)),s&&(u.uv1=gi.getInterpolatedAttribute(s,o,l,c,f,new be)),a&&(u.normal=gi.getInterpolatedAttribute(a,o,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let _={a:o,b:l,c,normal:new V,materialIndex:0};gi.getNormal(na,ia,ra,_.normal),u.face=_,u.barycoord=f}return u}var hr=class i extends un{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],_=0,m=0;v("z","y","x",-1,-1,n,e,t,a,s,0),v("z","y","x",1,-1,n,e,-t,a,s,1),v("x","z","y",1,1,t,n,e,r,a,2),v("x","z","y",1,-1,t,n,-e,r,a,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(f,2));function v(x,h,d,T,S,R,N,D,I,z,st){let y=R/I,b=N/z,B=R/2,k=N/2,J=D/2,at=I+1,Z=z+1,lt=0,K=0,Et=new V;for(let Ft=0;Ft<Z;Ft++){let Vt=Ft*b-k;for(let Ht=0;Ht<at;Ht++){let qt=Ht*y-B;Et[x]=qt*T,Et[h]=Vt*S,Et[d]=J,c.push(Et.x,Et.y,Et.z),Et[x]=0,Et[h]=0,Et[d]=D>0?1:-1,u.push(Et.x,Et.y,Et.z),f.push(Ht/I),f.push(1-Ft/z),lt+=1}}for(let Ft=0;Ft<z;Ft++)for(let Vt=0;Vt<I;Vt++){let Ht=_+Vt+at*Ft,qt=_+Vt+at*(Ft+1),et=_+(Vt+1)+at*(Ft+1),dt=_+(Vt+1)+at*Ft;l.push(Ht,qt,dt),l.push(qt,et,dt),K+=6}o.addGroup(m,K,st),m+=K,_+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Xr(i[e]);for(let r in n)t[r]=n[r]}return t}function gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var _p={clone:Xr,merge:dn},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ia=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new V,Eu=new be,Tu=new be,yn=class extends Ia{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hl*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Tu),e.subVectors(Tu,Eu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ir=-90,Lr=1,ql=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let s=new yn(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let a=new yn(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new yn(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let l=new yn(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new yn(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=t.getRenderTarget(),_=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,_,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},La=class extends Cn{constructor(t,e,n,r,s,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:kr,super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new La(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hr(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ni});s.uniforms.tEquirect.value=e;let a=new Pe(r,s),o=e.minFilter;return e.minFilter===cr&&(e.minFilter=Gn),new ql(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},qo=new V,yp=new V,Mp=new fe,mi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=qo.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mp.getNormalMatrix(t),r=this.coplanarPoint(qo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new Wr,la=new V,Ms=class{constructor(t=new mi,e=new mi,n=new mi,r=new mi,s=new mi,a=new mi){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi){let n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],f=r[6],_=r[7],m=r[8],v=r[9],x=r[10],h=r[11],d=r[12],T=r[13],S=r[14],R=r[15];if(n[0].setComponents(l-s,_-c,h-m,R-d).normalize(),n[1].setComponents(l+s,_+c,h+m,R+d).normalize(),n[2].setComponents(l+a,_+u,h+v,R+T).normalize(),n[3].setComponents(l-a,_-u,h-v,R-T).normalize(),n[4].setComponents(l-o,_-f,h-x,R-S).normalize(),e===xi)n[5].setComponents(l+o,_+f,h+x,R+S).normalize();else if(e===Ea)n[5].setComponents(o,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(la.x=r.normal.x>0?t.max.x:t.min.x,la.y=r.normal.y>0?t.max.y:t.min.y,la.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mh(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Sp(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,_=i.createBuffer();i.bindBuffer(l,_),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((m,v)=>m.start-v.start);let _=0;for(let m=1;m<f.length;m++){let v=f[_],x=f[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++_,f[_]=x)}f.length=_+1;for(let m=0,v=f.length;m<v;m++){let x=f[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var qr=class i extends un{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=t/o,_=e/l,m=[],v=[],x=[],h=[];for(let d=0;d<u;d++){let T=d*_-a;for(let S=0;S<c;S++){let R=S*f-s;v.push(R,-T,0),x.push(0,0,1),h.push(S/o),h.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<o;T++){let S=T+c*d,R=T+c*(d+1),N=T+1+c*(d+1),D=T+1+c*d;m.push(S,R,D),m.push(R,N,D)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Op=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,mm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_g=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$g=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,t0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,de={alphahash_fragment:bp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Pp,batching_pars_vertex:Ip,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Up,bsdfs:Np,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Vp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:Jp,emissivemap_fragment:Kp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:rm,envmap_physical_pars_fragment:mm,envmap_vertex:sm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:um,lightmap_pars_fragment:hm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:fm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:_m,lights_phong_fragment:vm,lights_phong_pars_fragment:xm,lights_physical_fragment:ym,lights_physical_pars_fragment:Mm,lights_fragment_begin:Sm,lights_fragment_maps:bm,lights_fragment_end:wm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Cm,map_fragment:Rm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Nm,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:km,normal_fragment_maps:Vm,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:Km,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:sg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:ug,skinnormal_vertex:hg,specularmap_fragment:dg,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:Sg,background_frag:bg,backgroundCube_vert:wg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Cg,depth_frag:Rg,distanceRGBA_vert:Pg,distanceRGBA_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:kg,meshmatcap_frag:Vg,meshnormal_vert:Hg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:$g,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:Jg,points_frag:Kg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:t0,sprite_frag:e0},Ut={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},jn={basic:{uniforms:dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:dn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:dn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:dn([Ut.points,Ut.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:dn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:dn([Ut.common,Ut.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:dn([Ut.sprite,Ut.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:dn([Ut.common,Ut.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:dn([Ut.lights,Ut.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};jn.physical={uniforms:dn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ca={r:0,b:0,g:0},rr=new ti,n0=new Fe;function i0(i,t,e,n,r,s,a){let o=new me(0),l=s===!0?0:1,c,u,f=null,_=0,m=null;function v(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function x(T){let S=!1,R=v(T);R===null?d(o,l):R&&R.isColor&&(d(R,1),S=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(T,S){let R=v(S);R&&(R.isCubeTexture||R.mapping===Ga)?(u===void 0&&(u=new Pe(new hr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Xr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),rr.copy(S.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(rr)),u.material.toneMapped=Re.getTransfer(R.colorSpace)!==Oe,(f!==R||_!==R.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=R,_=R.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Pe(new qr(2,2),new ei({name:"BackgroundMaterial",uniforms:Xr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Re.getTransfer(R.colorSpace)!==Oe,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||_!==R.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=R,_=R.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,S){T.getRGB(ca,yh(i)),n.buffers.color.setClear(ca.r,ca.g,ca.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(o,l)},render:x,addToRenderList:h}}function r0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null),s=r,a=!1;function o(y,b,B,k,J){let at=!1,Z=f(k,B,b);s!==Z&&(s=Z,c(s.object)),at=m(y,k,B,J),at&&v(y,k,B,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,R(y,b,B,k),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,b,B){let k=B.wireframe===!0,J=n[y.id];J===void 0&&(J={},n[y.id]=J);let at=J[b.id];at===void 0&&(at={},J[b.id]=at);let Z=at[k];return Z===void 0&&(Z=_(l()),at[k]=Z),Z}function _(y){let b=[],B=[],k=[];for(let J=0;J<e;J++)b[J]=0,B[J]=0,k[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:B,attributeDivisors:k,object:y,attributes:{},index:null}}function m(y,b,B,k){let J=s.attributes,at=b.attributes,Z=0,lt=B.getAttributes();for(let K in lt)if(lt[K].location>=0){let Ft=J[K],Vt=at[K];if(Vt===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Vt=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Vt=y.instanceColor)),Ft===void 0||Ft.attribute!==Vt||Vt&&Ft.data!==Vt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==k}function v(y,b,B,k){let J={},at=b.attributes,Z=0,lt=B.getAttributes();for(let K in lt)if(lt[K].location>=0){let Ft=at[K];Ft===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Ft=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Ft=y.instanceColor));let Vt={};Vt.attribute=Ft,Ft&&Ft.data&&(Vt.data=Ft.data),J[K]=Vt,Z++}s.attributes=J,s.attributesNum=Z,s.index=k}function x(){let y=s.newAttributes;for(let b=0,B=y.length;b<B;b++)y[b]=0}function h(y){d(y,0)}function d(y,b){let B=s.newAttributes,k=s.enabledAttributes,J=s.attributeDivisors;B[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),J[y]!==b&&(i.vertexAttribDivisor(y,b),J[y]=b)}function T(){let y=s.newAttributes,b=s.enabledAttributes;for(let B=0,k=b.length;B<k;B++)b[B]!==y[B]&&(i.disableVertexAttribArray(B),b[B]=0)}function S(y,b,B,k,J,at,Z){Z===!0?i.vertexAttribIPointer(y,b,B,J,at):i.vertexAttribPointer(y,b,B,k,J,at)}function R(y,b,B,k){x();let J=k.attributes,at=B.getAttributes(),Z=b.defaultAttributeValues;for(let lt in at){let K=at[lt];if(K.location>=0){let Et=J[lt];if(Et===void 0&&(lt==="instanceMatrix"&&y.instanceMatrix&&(Et=y.instanceMatrix),lt==="instanceColor"&&y.instanceColor&&(Et=y.instanceColor)),Et!==void 0){let Ft=Et.normalized,Vt=Et.itemSize,Ht=t.get(Et);if(Ht===void 0)continue;let qt=Ht.buffer,et=Ht.type,dt=Ht.bytesPerElement,Tt=et===i.INT||et===i.UNSIGNED_INT||Et.gpuType===xc;if(Et.isInterleavedBufferAttribute){let mt=Et.data,Gt=mt.stride,Ct=Et.offset;if(mt.isInstancedInterleavedBuffer){for(let $t=0;$t<K.locationSize;$t++)d(K.location+$t,mt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let $t=0;$t<K.locationSize;$t++)h(K.location+$t);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let $t=0;$t<K.locationSize;$t++)S(K.location+$t,Vt/K.locationSize,et,Ft,Gt*dt,(Ct+Vt/K.locationSize*$t)*dt,Tt)}else{if(Et.isInstancedBufferAttribute){for(let mt=0;mt<K.locationSize;mt++)d(K.location+mt,Et.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let mt=0;mt<K.locationSize;mt++)h(K.location+mt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let mt=0;mt<K.locationSize;mt++)S(K.location+mt,Vt/K.locationSize,et,Ft,Vt*dt,Vt/K.locationSize*mt*dt,Tt)}}else if(Z!==void 0){let Ft=Z[lt];if(Ft!==void 0)switch(Ft.length){case 2:i.vertexAttrib2fv(K.location,Ft);break;case 3:i.vertexAttrib3fv(K.location,Ft);break;case 4:i.vertexAttrib4fv(K.location,Ft);break;default:i.vertexAttrib1fv(K.location,Ft)}}}}T()}function N(){z();for(let y in n){let b=n[y];for(let B in b){let k=b[B];for(let J in k)u(k[J].object),delete k[J];delete b[B]}delete n[y]}}function D(y){if(n[y.id]===void 0)return;let b=n[y.id];for(let B in b){let k=b[B];for(let J in k)u(k[J].object),delete k[J];delete b[B]}delete n[y.id]}function I(y){for(let b in n){let B=n[b];if(B[y.id]===void 0)continue;let k=B[y.id];for(let J in k)u(k[J].object),delete k[J];delete B[y.id]}}function z(){st(),a=!0,s!==r&&(s=r,c(s.object))}function st(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:st,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:h,disableUnusedAttributes:T}}function s0(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];e.update(m,n,1)}function l(c,u,f,_){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],u[v],_[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,_,0,f);let v=0;for(let x=0;x<f;x++)v+=u[x];for(let x=0;x<_.length;x++)e.update(v,n,_[x])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function a0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==Wn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let z=I===Rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==yi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==vi&&!z)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,_=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(_===!0){let I=t.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:_,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:R,vertexTextures:N,maxSamples:D}}function o0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new mi,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,_){let m=f.length!==0||_||n!==0||r;return r=_,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,_){e=u(f,_,0)},this.setState=function(f,_,m){let v=f.clippingPlanes,x=f.clipIntersection,h=f.clipShadows,d=i.get(f);if(!r||v===null||v.length===0||s&&!h)s?u(null):c();else{let T=s?0:n,S=T*4,R=d.clippingState||null;l.value=R,R=u(v,_,S,m);for(let N=0;N!==S;++N)R[N]=e[N];d.clippingState=R,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,_,m,v){let x=f!==null?f.length:0,h=null;if(x!==0){if(h=l.value,v!==!0||h===null){let d=m+x*4,T=_.matrixWorldInverse;o.getNormalMatrix(T),(h===null||h.length<d)&&(h=new Float32Array(d));for(let S=0,R=m;S!==x;++S,R+=4)a.copy(f[S]).applyMatrix4(T,o),a.normal.toArray(h,R),h[R+3]=a.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}function l0(i){let t=new WeakMap;function e(a,o){return o===hl?a.mapping=kr:o===dl&&(a.mapping=Vr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===hl||o===dl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $l(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var $r=class extends Ia{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ur=4,Au=[.125,.215,.35,.446,.526,.582],lr=20,$o=new $r,Cu=new me,Yo=null,Zo=0,Jo=0,Ko=!1,ar=(1+Math.sqrt(5))/2,Dr=1/ar,Ru=[new V(-ar,Dr,0),new V(ar,Dr,0),new V(-Dr,0,ar),new V(Dr,0,ar),new V(0,ar,-Dr),new V(0,ar,Dr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yo,Zo,Jo),this._renderer.xr.enabled=Ko,t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kr||t.mapping===Vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Rs,format:Wn,colorSpace:Vi,depthBuffer:!1},r=Pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(s)),this._blurMaterial=u0(s,t,e)}return r}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,$o)}_sceneToCubeUV(t,e,n,r){let o=new yn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,_=u.toneMapping;u.getClearColor(Cu),u.toneMapping=Fi,u.autoClear=!1;let m=new Un({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),v=new Pe(new hr,m),x=!1,h=t.background;h?h.isColor&&(m.color.copy(h),t.background=null,x=!0):(m.color.copy(Cu),x=!0);for(let d=0;d<6;d++){let T=d%3;T===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):T===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;ua(r,T*S,d>2?S:0,S,S),u.setRenderTarget(r),x&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=_,u.autoClear=f,t.background=h}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===kr||t.mapping===Vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;ua(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,$o)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ru[(r-s-1)%Ru.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Pe(this._lodPlanes[r],c),_=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*lr-1),x=s/v,h=isFinite(s)?1+Math.floor(u*x):lr;h>lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${lr}`);let d=[],T=0;for(let I=0;I<lr;++I){let z=I/x,st=Math.exp(-z*z/2);d.push(st),I===0?T+=st:I<h&&(T+=2*st)}for(let I=0;I<d.length;I++)d[I]=d[I]/T;_.envMap.value=t.texture,_.samples.value=h,_.weights.value=d,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);let{_lodMax:S}=this;_.dTheta.value=v,_.mipInt.value=S-n;let R=this._sizeLods[r],N=3*R*(r>S-Ur?r-S+Ur:0),D=4*(this._cubeSize-R);ua(e,N,D,3*R,2*R),l.setRenderTarget(e),l.render(f,$o)}};function c0(i){let t=[],e=[],n=[],r=i,s=i-Ur+1+Au.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Ur?l=Au[a-i+Ur-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,_=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,v=6,x=3,h=2,d=1,T=new Float32Array(x*v*m),S=new Float32Array(h*v*m),R=new Float32Array(d*v*m);for(let D=0;D<m;D++){let I=D%3*2/3-1,z=D>2?0:-1,st=[I,z,0,I+2/3,z,0,I+2/3,z+1,0,I,z,0,I+2/3,z+1,0,I,z+1,0];T.set(st,x*v*D),S.set(_,h*v*D);let y=[D,D,D,D,D,D];R.set(y,d*v*D)}let N=new un;N.setAttribute("position",new pn(T,x)),N.setAttribute("uv",new pn(S,h)),N.setAttribute("faceIndex",new pn(R,d)),t.push(N),r>Ur&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pu(i,t,e){let n=new Mi(i,t,e);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function u0(i,t,e){let n=new Float32Array(lr),r=new V(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Iu(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Lu(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===hl||l===dl,u=l===kr||l===Vr;if(c||u){let f=t.get(o),_=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return e===null&&(e=new Yr(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new Yr(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function d0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&ya("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function f0(i,t,e,n){let r={},s=new WeakMap;function a(f){let _=f.target;_.index!==null&&t.remove(_.index);for(let v in _.attributes)t.remove(_.attributes[v]);for(let v in _.morphAttributes){let x=_.morphAttributes[v];for(let h=0,d=x.length;h<d;h++)t.remove(x[h])}_.removeEventListener("dispose",a),delete r[_.id];let m=s.get(_);m&&(t.remove(m),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function o(f,_){return r[_.id]===!0||(_.addEventListener("dispose",a),r[_.id]=!0,e.memory.geometries++),_}function l(f){let _=f.attributes;for(let v in _)t.update(_[v],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let v in m){let x=m[v];for(let h=0,d=x.length;h<d;h++)t.update(x[h],i.ARRAY_BUFFER)}}function c(f){let _=[],m=f.index,v=f.attributes.position,x=0;if(m!==null){let T=m.array;x=m.version;for(let S=0,R=T.length;S<R;S+=3){let N=T[S+0],D=T[S+1],I=T[S+2];_.push(N,D,D,I,I,N)}}else if(v!==void 0){let T=v.array;x=v.version;for(let S=0,R=T.length/3-1;S<R;S+=3){let N=S+0,D=S+1,I=S+2;_.push(N,D,D,I,I,N)}}else return;let h=new(vh(_)?Pa:Ra)(_,1);h.version=x;let d=s.get(f);d&&t.remove(d),s.set(f,h)}function u(f){let _=s.get(f);if(_){let m=f.index;m!==null&&_.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function p0(i,t,e){let n;function r(_){n=_}let s,a;function o(_){s=_.type,a=_.bytesPerElement}function l(_,m){i.drawElements(n,m,s,_*a),e.update(m,n,1)}function c(_,m,v){v!==0&&(i.drawElementsInstanced(n,m,s,_*a,v),e.update(m,n,v))}function u(_,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,_,0,v);let h=0;for(let d=0;d<v;d++)h+=m[d];e.update(h,n,1)}function f(_,m,v,x){if(v===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<_.length;d++)c(_[d]/a,m[d],x[d]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,s,_,0,x,0,v);let d=0;for(let T=0;T<v;T++)d+=m[T];for(let T=0;T<x.length;T++)e.update(d,n,x[T])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function m0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function g0(i,t,e){let n=new WeakMap,r=new Le;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,_=n.get(o);if(_===void 0||_.count!==f){let st=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",st)};_!==void 0&&_.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;m===!0&&(S=1),v===!0&&(S=2),x===!0&&(S=3);let R=o.attributes.position.count*S,N=1;R>t.maxTextureSize&&(N=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let D=new Float32Array(R*N*4*f),I=new Ca(D,R,N,f);I.type=vi,I.needsUpdate=!0;let z=S*4;for(let y=0;y<f;y++){let b=h[y],B=d[y],k=T[y],J=R*N*4*y;for(let at=0;at<b.count;at++){let Z=at*z;m===!0&&(r.fromBufferAttribute(b,at),D[J+Z+0]=r.x,D[J+Z+1]=r.y,D[J+Z+2]=r.z,D[J+Z+3]=0),v===!0&&(r.fromBufferAttribute(B,at),D[J+Z+4]=r.x,D[J+Z+5]=r.y,D[J+Z+6]=r.z,D[J+Z+7]=0),x===!0&&(r.fromBufferAttribute(k,at),D[J+Z+8]=r.x,D[J+Z+9]=r.y,D[J+Z+10]=r.z,D[J+Z+11]=k.itemSize===4?r.w:1)}}_={count:f,texture:I,size:new be(R,N)},n.set(o,_),o.addEventListener("dispose",st)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function _0(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let _=l.skeleton;r.get(_)!==c&&(_.update(),r.set(_,c))}return f}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var Da=class extends Cn{constructor(t,e,n,r,s,a,o,l,c,u=Fr){if(u!==Fr&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Fr&&(n=ur),n===void 0&&u===Gr&&(n=Hr),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sh=new Cn,Du=new Da(1,1),bh=new Ca,wh=new Xl,Eh=new La,Uu=[],Nu=[],Fu=new Float32Array(16),Ou=new Float32Array(9),Bu=new Float32Array(4);function Kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Uu[r];if(s===void 0&&(s=new Float32Array(r),Uu[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xa(i,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),Je(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Ou.set(n),i.uniformMatrix3fv(this.addr,!1,Ou),Je(e,n)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;Fu.set(n),i.uniformMatrix4fv(this.addr,!1,Fu),Je(e,n)}}function E0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function D0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Du.compareFunction=_h,s=Du):s=Sh,e.setTexture2D(t||s,r)}function U0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||wh,r)}function N0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Eh,r)}function F0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||bh,r)}function O0(i){switch(i){case 5126:return v0;case 35664:return x0;case 35665:return y0;case 35666:return M0;case 35674:return S0;case 35675:return b0;case 35676:return w0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return C0;case 5125:return R0;case 36294:return P0;case 36295:return I0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}function B0(i,t){i.uniform1fv(this.addr,t)}function z0(i,t){let e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function k0(i,t){let e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function V0(i,t){let e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function H0(i,t){let e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G0(i,t){let e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W0(i,t){let e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X0(i,t){i.uniform1iv(this.addr,t)}function q0(i,t){i.uniform2iv(this.addr,t)}function $0(i,t){i.uniform3iv(this.addr,t)}function Y0(i,t){i.uniform4iv(this.addr,t)}function Z0(i,t){i.uniform1uiv(this.addr,t)}function J0(i,t){i.uniform2uiv(this.addr,t)}function K0(i,t){i.uniform3uiv(this.addr,t)}function j0(i,t){i.uniform4uiv(this.addr,t)}function Q0(i,t,e){let n=this.cache,r=t.length,s=Xa(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Sh,s[a])}function t_(i,t,e){let n=this.cache,r=t.length,s=Xa(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||wh,s[a])}function e_(i,t,e){let n=this.cache,r=t.length,s=Xa(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Eh,s[a])}function n_(i,t,e){let n=this.cache,r=t.length,s=Xa(e,r);Ze(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||bh,s[a])}function i_(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return V0;case 35674:return H0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return $0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}},Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},Jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},jo=/(\w+)(\])?(\[|\.)?/g;function zu(i,t){i.seq.push(t),i.map[t.id]=t}function r_(i,t,e){let n=i.name,r=n.length;for(jo.lastIndex=0;;){let s=jo.exec(n),a=jo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zu(e,c===void 0?new Yl(o,i,t):new Zl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Jl(o),zu(e,f)),e=f}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);r_(s,a,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function ku(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var s_=37297,a_=0;function o_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function l_(i){let t=Re.getPrimaries(Re.workingColorSpace),e=Re.getPrimaries(i),n;switch(t===e?n="":t===wa&&e===ba?n="LinearDisplayP3ToLinearSRGB":t===ba&&e===wa&&(n="LinearSRGBToLinearDisplayP3"),i){case Vi:case Wa:return[n,"LinearTransferOETF"];case An:case Ec:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Vu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+o_(i.getShaderSource(t),a)}else return r}function c_(i,t){let e=l_(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function u_(i,t){let e;switch(t){case Nf:e="Linear";break;case Ff:e="Reinhard";break;case Of:e="Cineon";break;case vc:e="ACESFilmic";break;case zf:e="AgX";break;case kf:e="Neutral";break;case Bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ha=new V;function h_(){Re.getLuminanceCoefficients(ha);let i=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function f_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function p_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function gs(i){return i!==""}function Hu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(m_,__)}var g_=new Map;function __(i,t){let e=de[t];if(e===void 0){let n=g_.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kl(e)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(v_,x_)}function x_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function y_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function M_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kr:case Vr:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vr&&(t="ENVMAP_MODE_REFRACTION"),t}function b_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case Df:t="ENVMAP_BLENDING_MIX";break;case Uf:t="ENVMAP_BLENDING_ADD";break}return t}function w_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function E_(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=y_(e),c=M_(e),u=S_(e),f=b_(e),_=w_(e),m=d_(e),v=f_(s),x=r.createProgram(),h,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(gs).join(`
`),h.length>0&&(h+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(gs).join(`
`),d.length>0&&(d+=`
`)):(h=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),d=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?de.tonemapping_pars_fragment:"",e.toneMapping!==Fi?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),h_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),a=Kl(a),a=Hu(a,e),a=Gu(a,e),o=Kl(o),o=Hu(o,e),o=Gu(o,e),a=Wu(a),o=Wu(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,d=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=T+h+a,R=T+d+o,N=ku(r,r.VERTEX_SHADER,S),D=ku(r,r.FRAGMENT_SHADER,R);r.attachShader(x,N),r.attachShader(x,D),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(b){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(x).trim(),k=r.getShaderInfoLog(N).trim(),J=r.getShaderInfoLog(D).trim(),at=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,N,D);else{let lt=Vu(r,N,"vertex"),K=Vu(r,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+lt+`
`+K)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||J==="")&&(Z=!1);Z&&(b.diagnostics={runnable:at,programLog:B,vertexShader:{log:k,prefix:h},fragmentShader:{log:J,prefix:d}})}r.deleteShader(N),r.deleteShader(D),z=new Br(r,x),st=p_(r,x)}let z;this.getUniforms=function(){return z===void 0&&I(this),z};let st;this.getAttributes=function(){return st===void 0&&I(this),st};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,s_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=D,this}var T_=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ql(t),e.set(t,n)),n}},Ql=class{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}};function A_(i,t,e,n,r,s,a){let o=new ys,l=new jl,c=new Set,u=[],f=r.logarithmicDepthBuffer,_=r.reverseDepthBuffer,m=r.vertexTextures,v=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,b,B,k,J){let at=k.fog,Z=J.geometry,lt=y.isMeshStandardMaterial?k.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||lt),Et=K&&K.mapping===Ga?K.image.height:null,Ft=x[y.type];y.precision!==null&&(v=r.getMaxPrecision(y.precision),v!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",v,"instead."));let Vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ht=Vt!==void 0?Vt.length:0,qt=0;Z.morphAttributes.position!==void 0&&(qt=1),Z.morphAttributes.normal!==void 0&&(qt=2),Z.morphAttributes.color!==void 0&&(qt=3);let et,dt,Tt,mt;if(Ft){let rn=jn[Ft];et=rn.vertexShader,dt=rn.fragmentShader}else et=y.vertexShader,dt=y.fragmentShader,l.update(y),Tt=l.getVertexShaderID(y),mt=l.getFragmentShaderID(y);let Gt=i.getRenderTarget(),Ct=J.isInstancedMesh===!0,$t=J.isBatchedMesh===!0,Rt=!!y.map,re=!!y.matcap,F=!!K,ye=!!y.aoMap,ce=!!y.lightMap,te=!!y.bumpMap,Jt=!!y.normalMap,Kt=!!y.displacementMap,Xt=!!y.emissiveMap,A=!!y.metalnessMap,M=!!y.roughnessMap,W=y.anisotropy>0,it=y.clearcoat>0,ut=y.dispersion>0,ot=y.iridescence>0,zt=y.sheen>0,At=y.transmission>0,Dt=W&&!!y.anisotropyMap,le=it&&!!y.clearcoatMap,gt=it&&!!y.clearcoatNormalMap,xt=it&&!!y.clearcoatRoughnessMap,Pt=ot&&!!y.iridescenceMap,pt=ot&&!!y.iridescenceThicknessMap,Mt=zt&&!!y.sheenColorMap,Wt=zt&&!!y.sheenRoughnessMap,ft=!!y.specularMap,ie=!!y.specularColorMap,L=!!y.specularIntensityMap,wt=At&&!!y.transmissionMap,j=At&&!!y.thicknessMap,ct=!!y.gradientMap,It=!!y.alphaMap,Lt=y.alphaTest>0,pe=!!y.alphaHash,ve=!!y.extensions,We=Fi;y.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(We=i.toneMapping);let _e={shaderID:Ft,shaderType:y.type,shaderName:y.name,vertexShader:et,fragmentShader:dt,defines:y.defines,customVertexShaderID:Tt,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:v,batching:$t,batchingColor:$t&&J._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&J.instanceColor!==null,instancingMorph:Ct&&J.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Vi,alphaToCoverage:!!y.alphaToCoverage,map:Rt,matcap:re,envMap:F,envMapMode:F&&K.mapping,envMapCubeUVHeight:Et,aoMap:ye,lightMap:ce,bumpMap:te,normalMap:Jt,displacementMap:m&&Kt,emissiveMap:Xt,normalMapObjectSpace:Jt&&y.normalMapType===Wf,normalMapTangentSpace:Jt&&y.normalMapType===gh,metalnessMap:A,roughnessMap:M,anisotropy:W,anisotropyMap:Dt,clearcoat:it,clearcoatMap:le,clearcoatNormalMap:gt,clearcoatRoughnessMap:xt,dispersion:ut,iridescence:ot,iridescenceMap:Pt,iridescenceThicknessMap:pt,sheen:zt,sheenColorMap:Mt,sheenRoughnessMap:Wt,specularMap:ft,specularColorMap:ie,specularIntensityMap:L,transmission:At,transmissionMap:wt,thicknessMap:j,gradientMap:ct,opaque:y.transparent===!1&&y.blending===Nr&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:Lt,alphaHash:pe,combine:y.combine,mapUv:Rt&&h(y.map.channel),aoMapUv:ye&&h(y.aoMap.channel),lightMapUv:ce&&h(y.lightMap.channel),bumpMapUv:te&&h(y.bumpMap.channel),normalMapUv:Jt&&h(y.normalMap.channel),displacementMapUv:Kt&&h(y.displacementMap.channel),emissiveMapUv:Xt&&h(y.emissiveMap.channel),metalnessMapUv:A&&h(y.metalnessMap.channel),roughnessMapUv:M&&h(y.roughnessMap.channel),anisotropyMapUv:Dt&&h(y.anisotropyMap.channel),clearcoatMapUv:le&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:gt&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&h(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&h(y.sheenRoughnessMap.channel),specularMapUv:ft&&h(y.specularMap.channel),specularColorMapUv:ie&&h(y.specularColorMap.channel),specularIntensityMapUv:L&&h(y.specularIntensityMap.channel),transmissionMapUv:wt&&h(y.transmissionMap.channel),thicknessMapUv:j&&h(y.thicknessMap.channel),alphaMapUv:It&&h(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Jt||W),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!Z.attributes.uv&&(Rt||It),fog:!!at,useFog:y.fog===!0,fogExp2:!!at&&at.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_,skinning:J.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:qt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Rt&&y.map.isVideoTexture===!0&&Re.getTransfer(y.map.colorSpace)===Oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===fn,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ve&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&y.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function T(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)b.push(B),b.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(S(b,y),R(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function S(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function R(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),y.push(o.mask)}function N(y){let b=x[y.type],B;if(b){let k=jn[b];B=_p.clone(k.uniforms)}else B=y.uniforms;return B}function D(y,b){let B;for(let k=0,J=u.length;k<J;k++){let at=u[k];if(at.cacheKey===b){B=at,++B.usedTimes;break}}return B===void 0&&(B=new E_(i,b,y,s),u.push(B)),B}function I(y){if(--y.usedTimes===0){let b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function z(y){l.remove(y)}function st(){l.dispose()}return{getParameters:d,getProgramCacheKey:T,getUniforms:N,acquireProgram:D,releaseProgram:I,releaseShaderCache:z,programs:u,dispose:st}}function C_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function R_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $u(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,_,m,v,x,h){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:_,material:m,groupOrder:v,renderOrder:f.renderOrder,z:x,group:h},i[t]=d):(d.id=f.id,d.object=f,d.geometry=_,d.material=m,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=x,d.group=h),t++,d}function o(f,_,m,v,x,h){let d=a(f,_,m,v,x,h);m.transmission>0?n.push(d):m.transparent===!0?r.push(d):e.push(d)}function l(f,_,m,v,x,h){let d=a(f,_,m,v,x,h);m.transmission>0?n.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function c(f,_){e.length>1&&e.sort(f||R_),n.length>1&&n.sort(_||qu),r.length>1&&r.sort(_||qu)}function u(){for(let f=t,_=i.length;f<_;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function P_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new $u,i.set(n,[a])):r>=s.length?(a=new $u,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function I_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new me};break;case"SpotLight":e={position:new V,direction:new V,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function L_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N_(i){let t=new I_,e=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,s=new Fe,a=new Fe;function o(c){let u=0,f=0,_=0;for(let st=0;st<9;st++)n.probe[st].set(0,0,0);let m=0,v=0,x=0,h=0,d=0,T=0,S=0,R=0,N=0,D=0,I=0;c.sort(U_);for(let st=0,y=c.length;st<y;st++){let b=c[st],B=b.color,k=b.intensity,J=b.distance,at=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=B.r*k,f+=B.g*k,_+=B.b*k;else if(b.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(b.sh.coefficients[Z],k);I++}else if(b.isDirectionalLight){let Z=t.get(b);if(Z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let lt=b.shadow,K=e.get(b);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=b.shadow.matrix,T++}n.directional[m]=Z,m++}else if(b.isSpotLight){let Z=t.get(b);Z.position.setFromMatrixPosition(b.matrixWorld),Z.color.copy(B).multiplyScalar(k),Z.distance=J,Z.coneCos=Math.cos(b.angle),Z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),Z.decay=b.decay,n.spot[x]=Z;let lt=b.shadow;if(b.map&&(n.spotLightMap[N]=b.map,N++,lt.updateMatrices(b),b.castShadow&&D++),n.spotLightMatrix[x]=lt.matrix,b.castShadow){let K=e.get(b);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=at,R++}x++}else if(b.isRectAreaLight){let Z=t.get(b);Z.color.copy(B).multiplyScalar(k),Z.halfWidth.set(b.width*.5,0,0),Z.halfHeight.set(0,b.height*.5,0),n.rectArea[h]=Z,h++}else if(b.isPointLight){let Z=t.get(b);if(Z.color.copy(b.color).multiplyScalar(b.intensity),Z.distance=b.distance,Z.decay=b.decay,b.castShadow){let lt=b.shadow,K=e.get(b);K.shadowIntensity=lt.intensity,K.shadowBias=lt.bias,K.shadowNormalBias=lt.normalBias,K.shadowRadius=lt.radius,K.shadowMapSize=lt.mapSize,K.shadowCameraNear=lt.camera.near,K.shadowCameraFar=lt.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=at,n.pointShadowMatrix[v]=b.shadow.matrix,S++}n.point[v]=Z,v++}else if(b.isHemisphereLight){let Z=t.get(b);Z.skyColor.copy(b.color).multiplyScalar(k),Z.groundColor.copy(b.groundColor).multiplyScalar(k),n.hemi[d]=Z,d++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=_;let z=n.hash;(z.directionalLength!==m||z.pointLength!==v||z.spotLength!==x||z.rectAreaLength!==h||z.hemiLength!==d||z.numDirectionalShadows!==T||z.numPointShadows!==S||z.numSpotShadows!==R||z.numSpotMaps!==N||z.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=h,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=R,n.spotShadowMap.length=R,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=R+N-D,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=I,z.directionalLength=m,z.pointLength=v,z.spotLength=x,z.rectAreaLength=h,z.hemiLength=d,z.numDirectionalShadows=T,z.numPointShadows=S,z.numSpotShadows=R,z.numSpotMaps=N,z.numLightProbes=I,n.version=D_++)}function l(c,u){let f=0,_=0,m=0,v=0,x=0,h=u.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){let S=c[d];if(S.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(h),f++}else if(S.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(h),m++}else if(S.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),a.identity(),s.copy(S.matrixWorld),s.premultiply(h),a.extractRotation(s),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let R=n.point[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),_++}else if(S.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:n}}function Yu(i){let t=new N_(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function F_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Yu(i),t.set(r,[o])):s>=a.length?(o=new Yu(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var tc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function z_(i,t,e){let n=new Ms,r=new be,s=new be,a=new Le,o=new tc({depthPacking:Gf}),l=new ec,c={},u=e.maxTextureSize,f={[Oi]:ln,[ln]:Oi,[fn]:fn},_=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),m=_.clone();m.defines.HORIZONTAL_PASS=1;let v=new un;v.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(v,_),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let d=this.type;this.render=function(D,I,z){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||D.length===0)return;let st=i.getRenderTarget(),y=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ni),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=d!==pi&&this.type===pi,J=d===pi&&this.type!==pi;for(let at=0,Z=D.length;at<Z;at++){let lt=D[at],K=lt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let Et=K.getFrameExtents();if(r.multiply(Et),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Et.x),r.x=s.x*Et.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Et.y),r.y=s.y*Et.y,K.mapSize.y=s.y)),K.map===null||k===!0||J===!0){let Vt=this.type!==pi?{minFilter:Dn,magFilter:Dn}:{};K.map!==null&&K.map.dispose(),K.map=new Mi(r.x,r.y,Vt),K.map.texture.name=lt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Ft=K.getViewportCount();for(let Vt=0;Vt<Ft;Vt++){let Ht=K.getViewport(Vt);a.set(s.x*Ht.x,s.y*Ht.y,s.x*Ht.z,s.y*Ht.w),B.viewport(a),K.updateMatrices(lt,Vt),n=K.getFrustum(),R(I,z,K.camera,lt,this.type)}K.isPointLightShadow!==!0&&this.type===pi&&T(K,z),K.needsUpdate=!1}d=this.type,h.needsUpdate=!1,i.setRenderTarget(st,y,b)};function T(D,I){let z=t.update(x);_.defines.VSM_SAMPLES!==D.blurSamples&&(_.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,_.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Mi(r.x,r.y)),_.uniforms.shadow_pass.value=D.map.texture,_.uniforms.resolution.value=D.mapSize,_.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(I,null,z,_,x,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(I,null,z,m,x,null)}function S(D,I,z,st){let y=null,b=z.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(b!==void 0)y=b;else if(y=z.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let B=y.uuid,k=I.uuid,J=c[B];J===void 0&&(J={},c[B]=J);let at=J[k];at===void 0&&(at=y.clone(),J[k]=at,I.addEventListener("dispose",N)),y=at}if(y.visible=I.visible,y.wireframe=I.wireframe,st===pi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:f[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,z.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=i.properties.get(y);B.light=z}return y}function R(D,I,z,st,y){if(D.visible===!1)return;if(D.layers.test(I.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&y===pi)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,D.matrixWorld);let k=t.update(D),J=D.material;if(Array.isArray(J)){let at=k.groups;for(let Z=0,lt=at.length;Z<lt;Z++){let K=at[Z],Et=J[K.materialIndex];if(Et&&Et.visible){let Ft=S(D,Et,st,y);D.onBeforeShadow(i,D,I,z,k,Ft,K),i.renderBufferDirect(z,null,k,Ft,D,K),D.onAfterShadow(i,D,I,z,k,Ft,K)}}}else if(J.visible){let at=S(D,J,st,y);D.onBeforeShadow(i,D,I,z,k,at,null),i.renderBufferDirect(z,null,k,at,D,null),D.onAfterShadow(i,D,I,z,k,at,null)}}let B=D.children;for(let k=0,J=B.length;k<J;k++)R(B[k],I,z,st,y)}function N(D){D.target.removeEventListener("dispose",N);for(let z in c){let st=c[z],y=D.target.uuid;y in st&&(st[y].dispose(),delete st[y])}}}var k_={[rl]:sl,[al]:cl,[ol]:ul,[zr]:ll,[sl]:rl,[cl]:al,[ul]:ol,[ll]:zr};function V_(i){function t(){let L=!1,wt=new Le,j=null,ct=new Le(0,0,0,0);return{setMask:function(It){j!==It&&!L&&(i.colorMask(It,It,It,It),j=It)},setLocked:function(It){L=It},setClear:function(It,Lt,pe,ve,We){We===!0&&(It*=ve,Lt*=ve,pe*=ve),wt.set(It,Lt,pe,ve),ct.equals(wt)===!1&&(i.clearColor(It,Lt,pe,ve),ct.copy(wt))},reset:function(){L=!1,j=null,ct.set(-1,0,0,0)}}}function e(){let L=!1,wt=!1,j=null,ct=null,It=null;return{setReversed:function(Lt){wt=Lt},setTest:function(Lt){Lt?Tt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Lt){j!==Lt&&!L&&(i.depthMask(Lt),j=Lt)},setFunc:function(Lt){if(wt&&(Lt=k_[Lt]),ct!==Lt){switch(Lt){case rl:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Lt}},setLocked:function(Lt){L=Lt},setClear:function(Lt){It!==Lt&&(i.clearDepth(Lt),It=Lt)},reset:function(){L=!1,j=null,ct=null,It=null}}}function n(){let L=!1,wt=null,j=null,ct=null,It=null,Lt=null,pe=null,ve=null,We=null;return{setTest:function(_e){L||(_e?Tt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(_e){wt!==_e&&!L&&(i.stencilMask(_e),wt=_e)},setFunc:function(_e,rn,In){(j!==_e||ct!==rn||It!==In)&&(i.stencilFunc(_e,rn,In),j=_e,ct=rn,It=In)},setOp:function(_e,rn,In){(Lt!==_e||pe!==rn||ve!==In)&&(i.stencilOp(_e,rn,In),Lt=_e,pe=rn,ve=In)},setLocked:function(_e){L=_e},setClear:function(_e){We!==_e&&(i.clearStencil(_e),We=_e)},reset:function(){L=!1,wt=null,j=null,ct=null,It=null,Lt=null,pe=null,ve=null,We=null}}}let r=new t,s=new e,a=new n,o=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,_=[],m=null,v=!1,x=null,h=null,d=null,T=null,S=null,R=null,N=null,D=new me(0,0,0),I=0,z=!1,st=null,y=null,b=null,B=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,Z=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(lt)[1]),at=Z>=1):lt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),at=Z>=2);let K=null,Et={},Ft=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Ht=new Le().fromArray(Ft),qt=new Le().fromArray(Vt);function et(L,wt,j,ct){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(L,Lt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<j;pe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(wt+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let dt={};dt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Tt(i.DEPTH_TEST),s.setFunc(zr),ce(!1),te(tu),Tt(i.CULL_FACE),F(Ni);function Tt(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function mt(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function Gt(L,wt){return u[L]!==wt?(i.bindFramebuffer(L,wt),u[L]=wt,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=wt),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ct(L,wt){let j=_,ct=!1;if(L){j=f.get(wt),j===void 0&&(j=[],f.set(wt,j));let It=L.textures;if(j.length!==It.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,pe=It.length;Lt<pe;Lt++)j[Lt]=i.COLOR_ATTACHMENT0+Lt;j.length=It.length,ct=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ct=!0);ct&&i.drawBuffers(j)}function $t(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let Rt={[or]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};Rt[vf]=i.MIN,Rt[xf]=i.MAX;let re={[yf]:i.ZERO,[Mf]:i.ONE,[Sf]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[wf]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[Af]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function F(L,wt,j,ct,It,Lt,pe,ve,We,_e){if(L===Ni){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(Tt(i.BLEND),v=!0),L!==mf){if(L!==x||_e!==z){if((h!==or||S!==or)&&(i.blendEquation(i.FUNC_ADD),h=or,S=or),_e)switch(L){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}d=null,T=null,R=null,N=null,D.set(0,0,0),I=0,x=L,z=_e}return}It=It||wt,Lt=Lt||j,pe=pe||ct,(wt!==h||It!==S)&&(i.blendEquationSeparate(Rt[wt],Rt[It]),h=wt,S=It),(j!==d||ct!==T||Lt!==R||pe!==N)&&(i.blendFuncSeparate(re[j],re[ct],re[Lt],re[pe]),d=j,T=ct,R=Lt,N=pe),(ve.equals(D)===!1||We!==I)&&(i.blendColor(ve.r,ve.g,ve.b,We),D.copy(ve),I=We),x=L,z=!1}function ye(L,wt){L.side===fn?mt(i.CULL_FACE):Tt(i.CULL_FACE);let j=L.side===ln;wt&&(j=!j),ce(j),L.blending===Nr&&L.transparent===!1?F(Ni):F(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),r.setMask(L.colorWrite);let ct=L.stencilWrite;a.setTest(ct),ct&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Kt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(L){st!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),st=L)}function te(L){L!==df?(Tt(i.CULL_FACE),L!==y&&(L===tu?i.cullFace(i.BACK):L===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),y=L}function Jt(L){L!==b&&(at&&i.lineWidth(L),b=L)}function Kt(L,wt,j){L?(Tt(i.POLYGON_OFFSET_FILL),(B!==wt||k!==j)&&(i.polygonOffset(wt,j),B=wt,k=j)):mt(i.POLYGON_OFFSET_FILL)}function Xt(L){L?Tt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+J-1),K!==L&&(i.activeTexture(L),K=L)}function M(L,wt,j){j===void 0&&(K===null?j=i.TEXTURE0+J-1:j=K);let ct=Et[j];ct===void 0&&(ct={type:void 0,texture:void 0},Et[j]=ct),(ct.type!==L||ct.texture!==wt)&&(K!==j&&(i.activeTexture(j),K=j),i.bindTexture(L,wt||dt[L]),ct.type=L,ct.texture=wt)}function W(){let L=Et[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(L){Ht.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ht.copy(L))}function Mt(L){qt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),qt.copy(L))}function Wt(L,wt){let j=l.get(wt);j===void 0&&(j=new WeakMap,l.set(wt,j));let ct=j.get(L);ct===void 0&&(ct=i.getUniformBlockIndex(wt,L.name),j.set(L,ct))}function ft(L,wt){let ct=l.get(wt).get(L);o.get(wt)!==ct&&(i.uniformBlockBinding(wt,ct,L.__bindingPointIndex),o.set(wt,ct))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},K=null,Et={},u={},f=new WeakMap,_=[],m=null,v=!1,x=null,h=null,d=null,T=null,S=null,R=null,N=null,D=new me(0,0,0),I=0,z=!1,st=null,y=null,b=null,B=null,k=null,Ht.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:Tt,disable:mt,bindFramebuffer:Gt,drawBuffers:Ct,useProgram:$t,setBlending:F,setMaterial:ye,setFlipSided:ce,setCullFace:te,setLineWidth:Jt,setPolygonOffset:Kt,setScissorTest:Xt,activeTexture:A,bindTexture:M,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:ut,texImage2D:xt,texImage3D:Pt,updateUBOMapping:Wt,uniformBlockBinding:ft,texStorage2D:le,texStorage3D:gt,texSubImage2D:ot,texSubImage3D:zt,compressedTexSubImage2D:At,compressedTexSubImage3D:Dt,scissor:pt,viewport:Mt,reset:ie}}function Zu(i,t,e,n){let r=H_(n);switch(e){case ch:return i*t;case hh:return i*t;case dh:return i*t*2;case fh:return i*t/r.components*r.byteLength;case Sc:return i*t/r.components*r.byteLength;case ph:return i*t*2/r.components*r.byteLength;case bc:return i*t*2/r.components*r.byteLength;case uh:return i*t*3/r.components*r.byteLength;case Wn:return i*t*4/r.components*r.byteLength;case wc:return i*t*4/r.components*r.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case ml:case _l:return Math.max(i,8)*Math.max(t,8)/2;case xl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xa:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mh:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H_(i){switch(i){case yi:case ah:return{byteLength:1,components:1};case vs:case oh:case Rs:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case ur:case xc:case vi:return{byteLength:4,components:1};case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function G_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,f,_=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,M){return m?new OffscreenCanvas(A,M):Ta("canvas")}function x(A,M,W){let it=1,ut=Xt(A);if((ut.width>W||ut.height>W)&&(it=W/Math.max(ut.width,ut.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(it*ut.width),zt=Math.floor(it*ut.height);f===void 0&&(f=v(ot,zt));let At=M?v(ot,zt):f;return At.width=ot,At.height=zt,At.getContext("2d").drawImage(A,0,0,ot,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+zt+")."),At}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),A;return A}function h(A){return A.generateMipmaps&&A.minFilter!==Dn&&A.minFilter!==Gn}function d(A){i.generateMipmap(A)}function T(A,M,W,it,ut=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ot=M;if(M===i.RED&&(W===i.FLOAT&&(ot=i.R32F),W===i.HALF_FLOAT&&(ot=i.R16F),W===i.UNSIGNED_BYTE&&(ot=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.R8UI),W===i.UNSIGNED_SHORT&&(ot=i.R16UI),W===i.UNSIGNED_INT&&(ot=i.R32UI),W===i.BYTE&&(ot=i.R8I),W===i.SHORT&&(ot=i.R16I),W===i.INT&&(ot=i.R32I)),M===i.RG&&(W===i.FLOAT&&(ot=i.RG32F),W===i.HALF_FLOAT&&(ot=i.RG16F),W===i.UNSIGNED_BYTE&&(ot=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RG8UI),W===i.UNSIGNED_SHORT&&(ot=i.RG16UI),W===i.UNSIGNED_INT&&(ot=i.RG32UI),W===i.BYTE&&(ot=i.RG8I),W===i.SHORT&&(ot=i.RG16I),W===i.INT&&(ot=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),W===i.UNSIGNED_INT&&(ot=i.RGB32UI),W===i.BYTE&&(ot=i.RGB8I),W===i.SHORT&&(ot=i.RGB16I),W===i.INT&&(ot=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),W===i.UNSIGNED_INT&&(ot=i.RGBA32UI),W===i.BYTE&&(ot=i.RGBA8I),W===i.SHORT&&(ot=i.RGBA16I),W===i.INT&&(ot=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),M===i.RGBA){let zt=ut?Sa:Re.getTransfer(it);W===i.FLOAT&&(ot=i.RGBA32F),W===i.HALF_FLOAT&&(ot=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ot=zt===Oe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function S(A,M){let W;return A?M===null||M===ur||M===Hr?W=i.DEPTH24_STENCIL8:M===vi?W=i.DEPTH32F_STENCIL8:M===vs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ur||M===Hr?W=i.DEPTH_COMPONENT24:M===vi?W=i.DEPTH_COMPONENT32F:M===vs&&(W=i.DEPTH_COMPONENT16),W}function R(A,M){return h(A)===!0||A.isFramebufferTexture&&A.minFilter!==Dn&&A.minFilter!==Gn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function N(A){let M=A.target;M.removeEventListener("dispose",N),I(M),M.isVideoTexture&&u.delete(M)}function D(A){let M=A.target;M.removeEventListener("dispose",D),st(M)}function I(A){let M=n.get(A);if(M.__webglInit===void 0)return;let W=A.source,it=_.get(W);if(it){let ut=it[M.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&z(A),Object.keys(it).length===0&&_.delete(W)}n.remove(A)}function z(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let W=A.source,it=_.get(W);delete it[M.__cacheKey],a.memory.textures--}function st(A){let M=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let ut=0;ut<M.__webglFramebuffer[it].length;ut++)i.deleteFramebuffer(M.__webglFramebuffer[it][ut]);else i.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)i.deleteFramebuffer(M.__webglFramebuffer[it]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=A.textures;for(let it=0,ut=W.length;it<ut;it++){let ot=n.get(W[it]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(W[it])}n.remove(A)}let y=0;function b(){y=0}function B(){let A=y;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),y+=1,A}function k(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function J(A,M){let W=n.get(A);if(A.isVideoTexture&&Jt(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){let it=A.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{qt(W,A,M);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function at(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){qt(W,A,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function Z(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){qt(W,A,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function lt(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){et(W,A,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let K={[fl]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},Et={[Dn]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[cr]:i.LINEAR_MIPMAP_LINEAR},Ft={[Xf]:i.NEVER,[Kf]:i.ALWAYS,[qf]:i.LESS,[_h]:i.LEQUAL,[$f]:i.EQUAL,[Jf]:i.GEQUAL,[Yf]:i.GREATER,[Zf]:i.NOTEQUAL};function Vt(A,M){if(M.type===vi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Gn||M.magFilter===So||M.magFilter===Xs||M.magFilter===cr||M.minFilter===Gn||M.minFilter===So||M.minFilter===Xs||M.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,K[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,K[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,K[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Et[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Et[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Dn||M.minFilter!==Xs&&M.minFilter!==cr||M.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ht(A,M){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N));let it=M.source,ut=_.get(it);ut===void 0&&(ut={},_.set(it,ut));let ot=k(M);if(ot!==A.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ut[ot].usedTimes++;let zt=ut[A.__cacheKey];zt!==void 0&&(ut[A.__cacheKey].usedTimes--,zt.usedTimes===0&&z(M)),A.__cacheKey=ot,A.__webglTexture=ut[ot].texture}return W}function qt(A,M,W){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let ut=Ht(A,M),ot=M.source;e.bindTexture(it,A.__webglTexture,i.TEXTURE0+W);let zt=n.get(ot);if(ot.version!==zt.__version||ut===!0){e.activeTexture(i.TEXTURE0+W);let At=Re.getPrimaries(Re.workingColorSpace),Dt=M.colorSpace===Ui?null:Re.getPrimaries(M.colorSpace),le=M.colorSpace===Ui||At===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let gt=x(M.image,!1,r.maxTextureSize);gt=Kt(M,gt);let xt=s.convert(M.format,M.colorSpace),Pt=s.convert(M.type),pt=T(M.internalFormat,xt,Pt,M.colorSpace,M.isVideoTexture);Vt(it,M);let Mt,Wt=M.mipmaps,ft=M.isVideoTexture!==!0,ie=zt.__version===void 0||ut===!0,L=ot.dataReady,wt=R(M,gt);if(M.isDepthTexture)pt=S(M.format===Gr,M.type),ie&&(ft?e.texStorage2D(i.TEXTURE_2D,1,pt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,pt,gt.width,gt.height,0,xt,Pt,null));else if(M.isDataTexture)if(Wt.length>0){ft&&ie&&e.texStorage2D(i.TEXTURE_2D,wt,pt,Wt[0].width,Wt[0].height);for(let j=0,ct=Wt.length;j<ct;j++)Mt=Wt[j],ft?L&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Mt.width,Mt.height,xt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,j,pt,Mt.width,Mt.height,0,xt,Pt,Mt.data);M.generateMipmaps=!1}else ft?(ie&&e.texStorage2D(i.TEXTURE_2D,wt,pt,gt.width,gt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,xt,Pt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,pt,gt.width,gt.height,0,xt,Pt,gt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ft&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,pt,Wt[0].width,Wt[0].height,gt.depth);for(let j=0,ct=Wt.length;j<ct;j++)if(Mt=Wt[j],M.format!==Wn)if(xt!==null)if(ft){if(L)if(M.layerUpdates.size>0){let It=Zu(Mt.width,Mt.height,M.format,M.type);for(let Lt of M.layerUpdates){let pe=Mt.data.subarray(Lt*It/Mt.data.BYTES_PER_ELEMENT,(Lt+1)*It/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Lt,Mt.width,Mt.height,1,xt,pe,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Mt.width,Mt.height,gt.depth,xt,Mt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,pt,Mt.width,Mt.height,gt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Mt.width,Mt.height,gt.depth,xt,Pt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,pt,Mt.width,Mt.height,gt.depth,0,xt,Pt,Mt.data)}else{ft&&ie&&e.texStorage2D(i.TEXTURE_2D,wt,pt,Wt[0].width,Wt[0].height);for(let j=0,ct=Wt.length;j<ct;j++)Mt=Wt[j],M.format!==Wn?xt!==null?ft?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Mt.width,Mt.height,xt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,pt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?L&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Mt.width,Mt.height,xt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,j,pt,Mt.width,Mt.height,0,xt,Pt,Mt.data)}else if(M.isDataArrayTexture)if(ft){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,pt,gt.width,gt.height,gt.depth),L)if(M.layerUpdates.size>0){let j=Zu(gt.width,gt.height,M.format,M.type);for(let ct of M.layerUpdates){let It=gt.data.subarray(ct*j/gt.data.BYTES_PER_ELEMENT,(ct+1)*j/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,gt.width,gt.height,1,xt,Pt,It)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,xt,Pt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,gt.width,gt.height,gt.depth,0,xt,Pt,gt.data);else if(M.isData3DTexture)ft?(ie&&e.texStorage3D(i.TEXTURE_3D,wt,pt,gt.width,gt.height,gt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,xt,Pt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,pt,gt.width,gt.height,gt.depth,0,xt,Pt,gt.data);else if(M.isFramebufferTexture){if(ie)if(ft)e.texStorage2D(i.TEXTURE_2D,wt,pt,gt.width,gt.height);else{let j=gt.width,ct=gt.height;for(let It=0;It<wt;It++)e.texImage2D(i.TEXTURE_2D,It,pt,j,ct,0,xt,Pt,null),j>>=1,ct>>=1}}else if(Wt.length>0){if(ft&&ie){let j=Xt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,wt,pt,j.width,j.height)}for(let j=0,ct=Wt.length;j<ct;j++)Mt=Wt[j],ft?L&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,xt,Pt,Mt):e.texImage2D(i.TEXTURE_2D,j,pt,xt,Pt,Mt);M.generateMipmaps=!1}else if(ft){if(ie){let j=Xt(gt);e.texStorage2D(i.TEXTURE_2D,wt,pt,j.width,j.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Pt,gt)}else e.texImage2D(i.TEXTURE_2D,0,pt,xt,Pt,gt);h(M)&&d(it),zt.__version=ot.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function et(A,M,W){if(M.image.length!==6)return;let it=Ht(A,M),ut=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let ot=n.get(ut);if(ut.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let zt=Re.getPrimaries(Re.workingColorSpace),At=M.colorSpace===Ui?null:Re.getPrimaries(M.colorSpace),Dt=M.colorSpace===Ui||zt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let le=M.isCompressedTexture||M.image[0].isCompressedTexture,gt=M.image[0]&&M.image[0].isDataTexture,xt=[];for(let ct=0;ct<6;ct++)!le&&!gt?xt[ct]=x(M.image[ct],!0,r.maxCubemapSize):xt[ct]=gt?M.image[ct].image:M.image[ct],xt[ct]=Kt(M,xt[ct]);let Pt=xt[0],pt=s.convert(M.format,M.colorSpace),Mt=s.convert(M.type),Wt=T(M.internalFormat,pt,Mt,M.colorSpace),ft=M.isVideoTexture!==!0,ie=ot.__version===void 0||it===!0,L=ut.dataReady,wt=R(M,Pt);Vt(i.TEXTURE_CUBE_MAP,M);let j;if(le){ft&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Wt,Pt.width,Pt.height);for(let ct=0;ct<6;ct++){j=xt[ct].mipmaps;for(let It=0;It<j.length;It++){let Lt=j[It];M.format!==Wn?pt!==null?ft?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,0,0,Lt.width,Lt.height,pt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,Wt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,0,0,Lt.width,Lt.height,pt,Mt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,Wt,Lt.width,Lt.height,0,pt,Mt,Lt.data)}}}else{if(j=M.mipmaps,ft&&ie){j.length>0&&wt++;let ct=Xt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Wt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(gt){ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,xt[ct].width,xt[ct].height,pt,Mt,xt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,xt[ct].width,xt[ct].height,0,pt,Mt,xt[ct].data);for(let It=0;It<j.length;It++){let pe=j[It].image[ct].image;ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,0,0,pe.width,pe.height,pt,Mt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,Wt,pe.width,pe.height,0,pt,Mt,pe.data)}}else{ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,pt,Mt,xt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,pt,Mt,xt[ct]);for(let It=0;It<j.length;It++){let Lt=j[It];ft?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,0,0,pt,Mt,Lt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,Wt,pt,Mt,Lt.image[ct])}}}h(M)&&d(i.TEXTURE_CUBE_MAP),ot.__version=ut.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function dt(A,M,W,it,ut,ot){let zt=s.convert(W.format,W.colorSpace),At=s.convert(W.type),Dt=T(W.internalFormat,zt,At,W.colorSpace);if(!n.get(M).__hasExternalTextures){let gt=Math.max(1,M.width>>ot),xt=Math.max(1,M.height>>ot);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,Dt,gt,xt,M.depth,0,zt,At,null):e.texImage2D(ut,ot,Dt,gt,xt,0,zt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ut,n.get(W).__webglTexture,0,ce(M)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ut,n.get(W).__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(A,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let it=M.depthTexture,ut=it&&it.isDepthTexture?it.type:null,ot=S(M.stencilBuffer,ut),zt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=ce(M);te(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,ot,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,A)}else{let it=M.textures;for(let ut=0;ut<it.length;ut++){let ot=it[ut],zt=s.convert(ot.format,ot.colorSpace),At=s.convert(ot.type),Dt=T(ot.internalFormat,zt,At,ot.colorSpace),le=ce(M);W&&te(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Dt,M.width,M.height):te(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let it=n.get(M.depthTexture).__webglTexture,ut=ce(M);if(M.depthTexture.format===Fr)te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(M.depthTexture.format===Gr)te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Gt(A){let M=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let ut=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",ut)};it.addEventListener("dispose",ut),M.__depthDisposeCallback=ut}M.__boundDepthTexture=it}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");mt(M.__webglFramebuffer,A)}else if(W){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),Tt(M.__webglDepthbuffer[it],A,!1);else{let ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Tt(M.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(A,M,W){let it=n.get(A);M!==void 0&&dt(it.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Gt(A)}function $t(A){let M=A.texture,W=n.get(A),it=n.get(M);A.addEventListener("dispose",D);let ut=A.textures,ot=A.isWebGLCubeRenderTarget===!0,zt=ut.length>1;if(zt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,a.memory.textures++),ot){W.__webglFramebuffer=[];for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[At]=[];for(let Dt=0;Dt<M.mipmaps.length;Dt++)W.__webglFramebuffer[At][Dt]=i.createFramebuffer()}else W.__webglFramebuffer[At]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let At=0;At<M.mipmaps.length;At++)W.__webglFramebuffer[At]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(zt)for(let At=0,Dt=ut.length;At<Dt;At++){let le=n.get(ut[At]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&te(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let At=0;At<ut.length;At++){let Dt=ut[At];W.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[At]);let le=s.convert(Dt.format,Dt.colorSpace),gt=s.convert(Dt.type),xt=T(Dt.internalFormat,le,gt,Dt.colorSpace,A.isXRRenderTarget===!0),Pt=ce(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,W.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,M);for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0)for(let Dt=0;Dt<M.mipmaps.length;Dt++)dt(W.__webglFramebuffer[At][Dt],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt);else dt(W.__webglFramebuffer[At],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);h(M)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let At=0,Dt=ut.length;At<Dt;At++){let le=ut[At],gt=n.get(le);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),Vt(i.TEXTURE_2D,le),dt(W.__webglFramebuffer,A,le,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),h(le)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(At=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,it.__webglTexture),Vt(At,M),M.mipmaps&&M.mipmaps.length>0)for(let Dt=0;Dt<M.mipmaps.length;Dt++)dt(W.__webglFramebuffer[Dt],A,M,i.COLOR_ATTACHMENT0,At,Dt);else dt(W.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,At,0);h(M)&&d(At),e.unbindTexture()}A.depthBuffer&&Gt(A)}function Rt(A){let M=A.textures;for(let W=0,it=M.length;W<it;W++){let ut=M[W];if(h(ut)){let ot=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,zt=n.get(ut).__webglTexture;e.bindTexture(ot,zt),d(ot),e.unbindTexture()}}}let re=[],F=[];function ye(A){if(A.samples>0){if(te(A)===!1){let M=A.textures,W=A.width,it=A.height,ut=i.COLOR_BUFFER_BIT,ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(A),At=M.length>1;if(At)for(let Dt=0;Dt<M.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Dt=0;Dt<M.length;Dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Dt]);let le=n.get(M[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,ut,i.NEAREST),l===!0&&(re.length=0,F.length=0,re.push(i.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(re.push(ot),F.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Dt=0;Dt<M.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Dt]);let le=n.get(M[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ce(A){return Math.min(r.maxSamples,A.samples)}function te(A){let M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Jt(A){let M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Kt(A,M){let W=A.colorSpace,it=A.format,ut=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Vi&&W!==Ui&&(Re.getTransfer(W)===Oe?(it!==Wn||ut!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=b,this.setTexture2D=J,this.setTexture2DArray=at,this.setTexture3D=Z,this.setTextureCube=lt,this.rebindTextures=Ct,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=te}function W_(i,t){function e(n,r=Ui){let s,a=Re.getTransfer(r);if(n===yi)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.BYTE;if(n===oh)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===ur)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Rs)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===uh)return i.RGB;if(n===Wn)return i.RGBA;if(n===hh)return i.LUMINANCE;if(n===dh)return i.LUMINANCE_ALPHA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===ma||n===ga||n===_a||n===va)if(a===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===_l||n===vl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ml)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===yl||n===Ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xl||n===yl)return a===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===Fl||n===Ol)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===xa)return a===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===Bl||n===zl||n===kl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===xa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},X_={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let h=e.getJointPose(x,n),d=this._getHandJoint(c,x);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],_=u.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&_>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&_<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(X_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new Cn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:q_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends Bi{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,_=null,m=null,v=null,x=new ic,h=e.getContextAttributes(),d=null,T=null,S=[],R=[],N=new be,D=null,I=new yn;I.layers.enable(1),I.viewport=new Le;let z=new yn;z.layers.enable(2),z.viewport=new Le;let st=[I,z],y=new nc;y.layers.enable(1),y.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let dt=S[et];return dt===void 0&&(dt=new _s,S[et]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(et){let dt=S[et];return dt===void 0&&(dt=new _s,S[et]=dt),dt.getGripSpace()},this.getHand=function(et){let dt=S[et];return dt===void 0&&(dt=new _s,S[et]=dt),dt.getHandSpace()};function k(et){let dt=R.indexOf(et.inputSource);if(dt===-1)return;let Tt=S[dt];Tt!==void 0&&(Tt.update(et.inputSource,et.frame,c||a),Tt.dispatchEvent({type:et.type,data:et.inputSource}))}function J(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",at);for(let et=0;et<S.length;et++){let dt=R[et];dt!==null&&(R[et]=null,S[et].disconnect(dt))}b=null,B=null,x.reset(),t.setRenderTarget(d),m=null,_=null,f=null,r=null,T=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return _!==null?_:m},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",J),r.addEventListener("inputsourceschange",at),h.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(N),r.renderState.layers===void 0){let dt={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Mi(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil})}else{let dt=null,Tt=null,mt=null;h.depth&&(mt=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=h.stencil?Gr:Fr,Tt=h.stencil?Hr:ur);let Gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};f=new XRWebGLBinding(r,e),_=f.createProjectionLayer(Gt),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),T=new Mi(_.textureWidth,_.textureHeight,{format:Wn,type:yi,depthTexture:new Da(_.textureWidth,_.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),qt.setContext(r),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(et){for(let dt=0;dt<et.removed.length;dt++){let Tt=et.removed[dt],mt=R.indexOf(Tt);mt>=0&&(R[mt]=null,S[mt].disconnect(Tt))}for(let dt=0;dt<et.added.length;dt++){let Tt=et.added[dt],mt=R.indexOf(Tt);if(mt===-1){for(let Ct=0;Ct<S.length;Ct++)if(Ct>=R.length){R.push(Tt),mt=Ct;break}else if(R[Ct]===null){R[Ct]=Tt,mt=Ct;break}if(mt===-1)break}let Gt=S[mt];Gt&&Gt.connect(Tt)}}let Z=new V,lt=new V;function K(et,dt,Tt){Z.setFromMatrixPosition(dt.matrixWorld),lt.setFromMatrixPosition(Tt.matrixWorld);let mt=Z.distanceTo(lt),Gt=dt.projectionMatrix.elements,Ct=Tt.projectionMatrix.elements,$t=Gt[14]/(Gt[10]-1),Rt=Gt[14]/(Gt[10]+1),re=(Gt[9]+1)/Gt[5],F=(Gt[9]-1)/Gt[5],ye=(Gt[8]-1)/Gt[0],ce=(Ct[8]+1)/Ct[0],te=$t*ye,Jt=$t*ce,Kt=mt/(-ye+ce),Xt=Kt*-ye;if(dt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Xt),et.translateZ(Kt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Gt[10]===-1)et.projectionMatrix.copy(dt.projectionMatrix),et.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let A=$t+Kt,M=Rt+Kt,W=te-Xt,it=Jt+(mt-Xt),ut=re*Rt/M*A,ot=F*Rt/M*A;et.projectionMatrix.makePerspective(W,it,ut,ot,A,M),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Et(et,dt){dt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(dt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let dt=et.near,Tt=et.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),y.near=z.near=I.near=dt,y.far=z.far=I.far=Tt,(b!==y.near||B!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,B=y.far);let mt=et.parent,Gt=y.cameras;Et(y,mt);for(let Ct=0;Ct<Gt.length;Ct++)Et(Gt[Ct],mt);Gt.length===2?K(y,I,z):y.projectionMatrix.copy(I.projectionMatrix),Ft(et,y,mt)};function Ft(et,dt,Tt){Tt===null?et.matrix.copy(dt.matrixWorld):(et.matrix.copy(Tt.matrixWorld),et.matrix.invert(),et.matrix.multiply(dt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(dt.projectionMatrix),et.projectionMatrixInverse.copy(dt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Hl*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(_===null&&m===null))return l},this.setFoveation=function(et){l=et,_!==null&&(_.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Vt=null;function Ht(et,dt){if(u=dt.getViewerPose(c||a),v=dt,u!==null){let Tt=u.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let mt=!1;Tt.length!==y.cameras.length&&(y.cameras.length=0,mt=!0);for(let Ct=0;Ct<Tt.length;Ct++){let $t=Tt[Ct],Rt=null;if(m!==null)Rt=m.getViewport($t);else{let F=f.getViewSubImage(_,$t);Rt=F.viewport,Ct===0&&(t.setRenderTargetTextures(T,F.colorTexture,_.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(T))}let re=st[Ct];re===void 0&&(re=new yn,re.layers.enable(Ct),re.viewport=new Le,st[Ct]=re),re.matrix.fromArray($t.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray($t.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ct===0&&(y.matrix.copy(re.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),mt===!0&&y.cameras.push(re)}let Gt=r.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let Ct=f.getDepthInformation(Tt[0]);Ct&&Ct.isValid&&Ct.texture&&x.init(t,Ct,r.renderState)}}for(let Tt=0;Tt<S.length;Tt++){let mt=R[Tt],Gt=S[Tt];mt!==null&&Gt!==void 0&&Gt.update(mt,dt,c||a)}Vt&&Vt(et,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),v=null}let qt=new Mh;qt.setAnimationLoop(Ht),this.setAnimationLoop=function(et){Vt=et},this.dispose=function(){}}},sr=new ti,Y_=new Fe;function Z_(i,t){function e(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function n(h,d){d.color.getRGB(h.fogColor.value,yh(i)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function r(h,d,T,S,R){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(h,d):d.isMeshToonMaterial?(s(h,d),f(h,d)):d.isMeshPhongMaterial?(s(h,d),u(h,d)):d.isMeshStandardMaterial?(s(h,d),_(h,d),d.isMeshPhysicalMaterial&&m(h,d,R)):d.isMeshMatcapMaterial?(s(h,d),v(h,d)):d.isMeshDepthMaterial?s(h,d):d.isMeshDistanceMaterial?(s(h,d),x(h,d)):d.isMeshNormalMaterial?s(h,d):d.isLineBasicMaterial?(a(h,d),d.isLineDashedMaterial&&o(h,d)):d.isPointsMaterial?l(h,d,T,S):d.isSpriteMaterial?c(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,e(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===ln&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,e(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===ln&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,e(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,e(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);let T=t.get(d),S=T.envMap,R=T.envMapRotation;S&&(h.envMap.value=S,sr.copy(R),sr.x*=-1,sr.y*=-1,sr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),h.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(sr)),h.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,h.aoMapTransform))}function a(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform))}function o(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function l(h,d,T,S){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*T,h.scale.value=S*.5,d.map&&(h.map.value=d.map,e(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function c(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function u(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function f(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function _(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function m(h,d,T){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=T.texture,h.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,h.specularIntensityMapTransform))}function v(h,d){d.matcap&&(h.matcap.value=d.matcap)}function x(h,d){let T=t.get(d).light;h.referencePosition.value.setFromMatrixPosition(T.matrixWorld),h.nearDistance.value=T.shadow.camera.near,h.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function J_(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let R=S.program;n.uniformBlockBinding(T,R)}function c(T,S){let R=r[T.id];R===void 0&&(v(T),R=u(T),r[T.id]=R,T.addEventListener("dispose",h));let N=S.program;n.updateUBOMapping(T,N);let D=t.render.frame;s[T.id]!==D&&(_(T),s[T.id]=D)}function u(T){let S=f();T.__bindingPointIndex=S;let R=i.createBuffer(),N=T.__size,D=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,N,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,R),R}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(T){let S=r[T.id],R=T.uniforms,N=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let D=0,I=R.length;D<I;D++){let z=Array.isArray(R[D])?R[D]:[R[D]];for(let st=0,y=z.length;st<y;st++){let b=z[st];if(m(b,D,st,N)===!0){let B=b.__offset,k=Array.isArray(b.value)?b.value:[b.value],J=0;for(let at=0;at<k.length;at++){let Z=k[at],lt=x(Z);typeof Z=="number"||typeof Z=="boolean"?(b.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,B+J,b.__data)):Z.isMatrix3?(b.__data[0]=Z.elements[0],b.__data[1]=Z.elements[1],b.__data[2]=Z.elements[2],b.__data[3]=0,b.__data[4]=Z.elements[3],b.__data[5]=Z.elements[4],b.__data[6]=Z.elements[5],b.__data[7]=0,b.__data[8]=Z.elements[6],b.__data[9]=Z.elements[7],b.__data[10]=Z.elements[8],b.__data[11]=0):(Z.toArray(b.__data,J),J+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,S,R,N){let D=T.value,I=S+"_"+R;if(N[I]===void 0)return typeof D=="number"||typeof D=="boolean"?N[I]=D:N[I]=D.clone(),!0;{let z=N[I];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return N[I]=D,!0}else if(z.equals(D)===!1)return z.copy(D),!0}return!1}function v(T){let S=T.uniforms,R=0,N=16;for(let I=0,z=S.length;I<z;I++){let st=Array.isArray(S[I])?S[I]:[S[I]];for(let y=0,b=st.length;y<b;y++){let B=st[y],k=Array.isArray(B.value)?B.value:[B.value];for(let J=0,at=k.length;J<at;J++){let Z=k[J],lt=x(Z),K=R%N,Et=K%lt.boundary,Ft=K+Et;R+=Et,Ft!==0&&N-Ft<lt.storage&&(R+=N-Ft),B.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=R,R+=lt.storage}}}let D=R%N;return D>0&&(R+=N-D),T.__size=R,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function h(T){let S=T.target;S.removeEventListener("dispose",h);let R=a.indexOf(S.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(let T in r)i.deleteBuffer(r[T]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Ua=class{constructor(t={}){let{canvas:e=Qf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let m=new Uint32Array(4),v=new Int32Array(4),x=null,h=null,d=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=Fi,this.toneMappingExposure=1;let S=this,R=!1,N=0,D=0,I=null,z=-1,st=null,y=new Le,b=new Le,B=null,k=new me(0),J=0,at=e.width,Z=e.height,lt=1,K=null,Et=null,Ft=new Le(0,0,at,Z),Vt=new Le(0,0,at,Z),Ht=!1,qt=new Ms,et=!1,dt=!1,Tt=new Fe,mt=new Fe,Gt=new V,Ct=new Le,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function re(){return I===null?lt:1}let F=n;function ye(E,H){return e.getContext(E,H)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),F===null){let H="webgl2";if(F=ye(H,E),F===null)throw ye(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ce,te,Jt,Kt,Xt,A,M,W,it,ut,ot,zt,At,Dt,le,gt,xt,Pt,pt,Mt,Wt,ft,ie,L;function wt(){ce=new d0(F),ce.init(),ft=new W_(F,ce),te=new a0(F,ce,t,ft),Jt=new V_(F),te.reverseDepthBuffer&&Jt.buffers.depth.setReversed(!0),Kt=new m0(F),Xt=new C_,A=new G_(F,ce,Jt,Xt,te,ft,Kt),M=new l0(S),W=new h0(S),it=new Sp(F),ie=new r0(F,it),ut=new f0(F,it,Kt,ie),ot=new _0(F,ut,it,Kt),pt=new g0(F,te,A),gt=new o0(Xt),zt=new A_(S,M,W,ce,te,ie,gt),At=new Z_(S,Xt),Dt=new P_,le=new F_(ce),Pt=new i0(S,M,W,Jt,ot,_,l),xt=new z_(S,ot,te),L=new J_(F,Kt,te,Jt),Mt=new s0(F,ce,Kt),Wt=new p0(F,ce,Kt),Kt.programs=zt.programs,S.capabilities=te,S.extensions=ce,S.properties=Xt,S.renderLists=Dt,S.shadowMap=xt,S.state=Jt,S.info=Kt}wt();let j=new rc(S,F);this.xr=j,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(E){E!==void 0&&(lt=E,this.setSize(at,Z,!1))},this.getSize=function(E){return E.set(at,Z)},this.setSize=function(E,H,Q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,Z=H,e.width=Math.floor(E*lt),e.height=Math.floor(H*lt),Q===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(at*lt,Z*lt).floor()},this.setDrawingBufferSize=function(E,H,Q){at=E,Z=H,lt=Q,e.width=Math.floor(E*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(y)},this.getViewport=function(E){return E.copy(Ft)},this.setViewport=function(E,H,Q,tt){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,H,Q,tt),Jt.viewport(y.copy(Ft).multiplyScalar(lt).round())},this.getScissor=function(E){return E.copy(Vt)},this.setScissor=function(E,H,Q,tt){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,H,Q,tt),Jt.scissor(b.copy(Vt).multiplyScalar(lt).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(E){Jt.setScissorTest(Ht=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){Et=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(E=!0,H=!0,Q=!0){let tt=0;if(E){let q=!1;if(I!==null){let St=I.texture.format;q=St===wc||St===bc||St===Sc}if(q){let St=I.texture.type,Ot=St===yi||St===ur||St===vs||St===Hr||St===yc||St===Mc,Yt=Pt.getClearColor(),jt=Pt.getClearAlpha(),se=Yt.r,oe=Yt.g,ee=Yt.b;Ot?(m[0]=se,m[1]=oe,m[2]=ee,m[3]=jt,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=se,v[1]=oe,v[2]=ee,v[3]=jt,F.clearBufferiv(F.COLOR,0,v))}else tt|=F.COLOR_BUFFER_BIT}H&&(tt|=F.DEPTH_BUFFER_BIT,F.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Q&&(tt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Dt.dispose(),le.dispose(),Xt.dispose(),M.dispose(),W.dispose(),ot.dispose(),ie.dispose(),L.dispose(),zt.dispose(),j.dispose(),j.removeEventListener("sessionstart",wi),j.removeEventListener("sessionend",qi),si.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Kt.autoReset,H=xt.enabled,Q=xt.autoUpdate,tt=xt.needsUpdate,q=xt.type;wt(),Kt.autoReset=E,xt.enabled=H,xt.autoUpdate=Q,xt.needsUpdate=tt,xt.type=q}function Lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let H=E.target;H.removeEventListener("dispose",pe),ve(H)}function ve(E){We(E),Xt.remove(E)}function We(E){let H=Xt.get(E).programs;H!==void 0&&(H.forEach(function(Q){zt.releaseProgram(Q)}),E.isShaderMaterial&&zt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Q,tt,q,St){H===null&&(H=$t);let Ot=q.isMesh&&q.matrixWorld.determinant()<0,Yt=so(E,H,Q,tt,q);Jt.setMaterial(tt,Ot);let jt=Q.index,se=1;if(tt.wireframe===!0){if(jt=ut.getWireframeAttribute(Q),jt===void 0)return;se=2}let oe=Q.drawRange,ee=Q.attributes.position,xe=oe.start*se,Ie=(oe.start+oe.count)*se;St!==null&&(xe=Math.max(xe,St.start*se),Ie=Math.min(Ie,(St.start+St.count)*se)),jt!==null?(xe=Math.max(xe,0),Ie=Math.min(Ie,jt.count)):ee!=null&&(xe=Math.max(xe,0),Ie=Math.min(Ie,ee.count));let Ue=Ie-xe;if(Ue<0||Ue===1/0)return;ie.setup(q,tt,Yt,Q,jt);let hn,Se=Mt;if(jt!==null&&(hn=it.get(jt),Se=Wt,Se.setIndex(hn)),q.isMesh)tt.wireframe===!0?(Jt.setLineWidth(tt.wireframeLinewidth*re()),Se.setMode(F.LINES)):Se.setMode(F.TRIANGLES);else if(q.isLine){let kt=tt.linewidth;kt===void 0&&(kt=1),Jt.setLineWidth(kt*re()),q.isLineSegments?Se.setMode(F.LINES):q.isLineLoop?Se.setMode(F.LINE_LOOP):Se.setMode(F.LINE_STRIP)}else q.isPoints?Se.setMode(F.POINTS):q.isSprite&&Se.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Se.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kt=q._multiDrawStarts,$e=q._multiDrawCounts,Me=q._multiDrawCount,sn=jt?it.get(jt).bytesPerElement:1,Ti=Xt.get(tt).currentProgram.getUniforms();for(let tn=0;tn<Me;tn++)Ti.setValue(F,"_gl_DrawID",tn),Se.render(kt[tn]/sn,$e[tn])}else if(q.isInstancedMesh)Se.renderInstances(xe,Ue,q.count);else if(Q.isInstancedBufferGeometry){let kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,$e=Math.min(Q.instanceCount,kt);Se.renderInstances(xe,Ue,$e)}else Se.render(xe,Ue)};function _e(E,H,Q){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,Yi(E,H,Q),E.side=Oi,E.needsUpdate=!0,Yi(E,H,Q),E.side=fn):Yi(E,H,Q)}this.compile=function(E,H,Q=null){Q===null&&(Q=E),h=le.get(Q),h.init(H),T.push(h),Q.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),E!==Q&&E.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),h.setupLights();let tt=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ot=0;Ot<St.length;Ot++){let Yt=St[Ot];_e(Yt,Q,q),tt.add(Yt)}else _e(St,Q,q),tt.add(St)}),T.pop(),h=null,tt},this.compileAsync=function(E,H,Q=null){let tt=this.compile(E,H,Q);return new Promise(q=>{function St(){if(tt.forEach(function(Ot){Xt.get(Ot).currentProgram.isReady()&&tt.delete(Ot)}),tt.size===0){q(E);return}setTimeout(St,10)}ce.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let rn=null;function In(E){rn&&rn(E)}function wi(){si.stop()}function qi(){si.start()}let si=new Mh;si.setAnimationLoop(In),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){rn=E,j.setAnimationLoop(E),E===null?si.stop():si.start()},j.addEventListener("sessionstart",wi),j.addEventListener("sessionend",qi),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,H,I),h=le.get(E,T.length),h.init(H),T.push(h),mt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),qt.setFromProjectionMatrix(mt),dt=this.localClippingEnabled,et=gt.init(this.clippingPlanes,dt),x=Dt.get(E,d.length),x.init(),d.push(x),j.enabled===!0&&j.isPresenting===!0){let St=S.xr.getDepthSensingMesh();St!==null&&gr(St,H,-1/0,S.sortObjects)}gr(E,H,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(K,Et),Rt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Rt&&Pt.addToRenderList(x,E),this.info.render.frame++,et===!0&&gt.beginShadows();let Q=h.state.shadowsArray;xt.render(Q,E,H),et===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=x.opaque,q=x.transmissive;if(h.setupLights(),H.isArrayCamera){let St=H.cameras;if(q.length>0)for(let Ot=0,Yt=St.length;Ot<Yt;Ot++){let jt=St[Ot];$i(tt,q,E,jt)}Rt&&Pt.render(E);for(let Ot=0,Yt=St.length;Ot<Yt;Ot++){let jt=St[Ot];Os(x,E,jt,jt.viewport)}}else q.length>0&&$i(tt,q,E,H),Rt&&Pt.render(E),Os(x,E,H);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(S,E,H),ie.resetDefaultState(),z=-1,st=null,T.pop(),T.length>0?(h=T[T.length-1],et===!0&&gt.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function gr(E,H,Q,tt){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||qt.intersectsSprite(E)){tt&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(mt);let Ot=ot.update(E),Yt=E.material;Yt.visible&&x.push(E,Ot,Yt,Q,Ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||qt.intersectsObject(E))){let Ot=ot.update(E),Yt=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Ct.copy(Ot.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(mt)),Array.isArray(Yt)){let jt=Ot.groups;for(let se=0,oe=jt.length;se<oe;se++){let ee=jt[se],xe=Yt[ee.materialIndex];xe&&xe.visible&&x.push(E,Ot,xe,Q,Ct.z,ee)}}else Yt.visible&&x.push(E,Ot,Yt,Q,Ct.z,null)}}let St=E.children;for(let Ot=0,Yt=St.length;Ot<Yt;Ot++)gr(St[Ot],H,Q,tt)}function Os(E,H,Q,tt){let q=E.opaque,St=E.transmissive,Ot=E.transparent;h.setupLightsView(Q),et===!0&&gt.setGlobalState(S.clippingPlanes,Q),tt&&Jt.viewport(y.copy(tt)),q.length>0&&ai(q,H,Q),St.length>0&&ai(St,H,Q),Ot.length>0&&ai(Ot,H,Q),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function $i(E,H,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[tt.id]===void 0&&(h.state.transmissionRenderTarget[tt.id]=new Mi(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Rs:yi,minFilter:cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let St=h.state.transmissionRenderTarget[tt.id],Ot=tt.viewport||y;St.setSize(Ot.z,Ot.w);let Yt=S.getRenderTarget();S.setRenderTarget(St),S.getClearColor(k),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),Rt&&Pt.render(Q);let jt=S.toneMapping;S.toneMapping=Fi;let se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),h.setupLightsView(tt),et===!0&&gt.setGlobalState(S.clippingPlanes,tt),ai(E,Q,tt),A.updateMultisampleRenderTarget(St),A.updateRenderTargetMipmap(St),ce.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let ee=0,xe=H.length;ee<xe;ee++){let Ie=H[ee],Ue=Ie.object,hn=Ie.geometry,Se=Ie.material,kt=Ie.group;if(Se.side===fn&&Ue.layers.test(tt.layers)){let $e=Se.side;Se.side=ln,Se.needsUpdate=!0,ns(Ue,Q,tt,hn,Se,kt),Se.side=$e,Se.needsUpdate=!0,oe=!0}}oe===!0&&(A.updateMultisampleRenderTarget(St),A.updateRenderTargetMipmap(St))}S.setRenderTarget(Yt),S.setClearColor(k,J),se!==void 0&&(tt.viewport=se),S.toneMapping=jt}function ai(E,H,Q){let tt=H.isScene===!0?H.overrideMaterial:null;for(let q=0,St=E.length;q<St;q++){let Ot=E[q],Yt=Ot.object,jt=Ot.geometry,se=tt===null?Ot.material:tt,oe=Ot.group;Yt.layers.test(Q.layers)&&ns(Yt,H,Q,jt,se,oe)}}function ns(E,H,Q,tt,q,St){E.onBeforeRender(S,H,Q,tt,q,St),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(S,H,Q,tt,E,St),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,S.renderBufferDirect(Q,H,tt,q,E,St),q.side=Oi,q.needsUpdate=!0,S.renderBufferDirect(Q,H,tt,q,E,St),q.side=fn):S.renderBufferDirect(Q,H,tt,q,E,St),E.onAfterRender(S,H,Q,tt,q,St)}function Yi(E,H,Q){H.isScene!==!0&&(H=$t);let tt=Xt.get(E),q=h.state.lights,St=h.state.shadowsArray,Ot=q.state.version,Yt=zt.getParameters(E,q.state,St,H,Q),jt=zt.getProgramCacheKey(Yt),se=tt.programs;tt.environment=E.isMeshStandardMaterial?H.environment:null,tt.fog=H.fog,tt.envMap=(E.isMeshStandardMaterial?W:M).get(E.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,se===void 0&&(E.addEventListener("dispose",pe),se=new Map,tt.programs=se);let oe=se.get(jt);if(oe!==void 0){if(tt.currentProgram===oe&&tt.lightsStateVersion===Ot)return Bs(E,Yt),oe}else Yt.uniforms=zt.getUniforms(E),E.onBeforeCompile(Yt,S),oe=zt.acquireProgram(Yt,jt),se.set(jt,oe),tt.uniforms=Yt.uniforms;let ee=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ee.clippingPlanes=gt.uniform),Bs(E,Yt),tt.needsLights=oo(E),tt.lightsStateVersion=Ot,tt.needsLights&&(ee.ambientLightColor.value=q.state.ambient,ee.lightProbe.value=q.state.probe,ee.directionalLights.value=q.state.directional,ee.directionalLightShadows.value=q.state.directionalShadow,ee.spotLights.value=q.state.spot,ee.spotLightShadows.value=q.state.spotShadow,ee.rectAreaLights.value=q.state.rectArea,ee.ltc_1.value=q.state.rectAreaLTC1,ee.ltc_2.value=q.state.rectAreaLTC2,ee.pointLights.value=q.state.point,ee.pointLightShadows.value=q.state.pointShadow,ee.hemisphereLights.value=q.state.hemi,ee.directionalShadowMap.value=q.state.directionalShadowMap,ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ee.spotShadowMap.value=q.state.spotShadowMap,ee.spotLightMatrix.value=q.state.spotLightMatrix,ee.spotLightMap.value=q.state.spotLightMap,ee.pointShadowMap.value=q.state.pointShadowMap,ee.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=oe,tt.uniformsList=null,oe}function Ei(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Br.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Bs(E,H){let Q=Xt.get(E);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function so(E,H,Q,tt,q){H.isScene!==!0&&(H=$t),A.resetTextureUnits();let St=H.fog,Ot=tt.isMeshStandardMaterial?H.environment:null,Yt=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Vi,jt=(tt.isMeshStandardMaterial?W:M).get(tt.envMap||Ot),se=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,oe=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),ee=!!Q.morphAttributes.position,xe=!!Q.morphAttributes.normal,Ie=!!Q.morphAttributes.color,Ue=Fi;tt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ue=S.toneMapping);let hn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Se=hn!==void 0?hn.length:0,kt=Xt.get(tt),$e=h.state.lights;if(et===!0&&(dt===!0||E!==st)){let gn=E===st&&tt.id===z;gt.setState(tt,E,gn)}let Me=!1;tt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==$e.state.version||kt.outputColorSpace!==Yt||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==jt||tt.fog===!0&&kt.fog!==St||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==se||kt.vertexTangents!==oe||kt.morphTargets!==ee||kt.morphNormals!==xe||kt.morphColors!==Ie||kt.toneMapping!==Ue||kt.morphTargetsCount!==Se)&&(Me=!0):(Me=!0,kt.__version=tt.version);let sn=kt.currentProgram;Me===!0&&(sn=Yi(tt,H,q));let Ti=!1,tn=!1,is=!1,Ve=sn.getUniforms(),Kn=kt.uniforms;if(Jt.useProgram(sn.program)&&(Ti=!0,tn=!0,is=!0),tt.id!==z&&(z=tt.id,tn=!0),Ti||st!==E){te.reverseDepthBuffer?(Tt.copy(E.projectionMatrix),ep(Tt),np(Tt),Ve.setValue(F,"projectionMatrix",Tt)):Ve.setValue(F,"projectionMatrix",E.projectionMatrix),Ve.setValue(F,"viewMatrix",E.matrixWorldInverse);let gn=Ve.map.cameraPosition;gn!==void 0&&gn.setValue(F,Gt.setFromMatrixPosition(E.matrixWorld)),te.logarithmicDepthBuffer&&Ve.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ve.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),st!==E&&(st=E,tn=!0,is=!0)}if(q.isSkinnedMesh){Ve.setOptional(F,q,"bindMatrix"),Ve.setOptional(F,q,"bindMatrixInverse");let gn=q.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ve.setValue(F,"boneTexture",gn.boneTexture,A))}q.isBatchedMesh&&(Ve.setOptional(F,q,"batchingTexture"),Ve.setValue(F,"batchingTexture",q._matricesTexture,A),Ve.setOptional(F,q,"batchingIdTexture"),Ve.setValue(F,"batchingIdTexture",q._indirectTexture,A),Ve.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&Ve.setValue(F,"batchingColorTexture",q._colorsTexture,A));let Zi=Q.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&pt.update(q,Q,sn),(tn||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,Ve.setValue(F,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Kn.envMap.value=jt,Kn.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&H.environment!==null&&(Kn.envMapIntensity.value=H.environmentIntensity),tn&&(Ve.setValue(F,"toneMappingExposure",S.toneMappingExposure),kt.needsLights&&ao(Kn,is),St&&tt.fog===!0&&At.refreshFogUniforms(Kn,St),At.refreshMaterialUniforms(Kn,tt,lt,Z,h.state.transmissionRenderTarget[E.id]),Br.upload(F,Ei(kt),Kn,A)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Br.upload(F,Ei(kt),Kn,A),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ve.setValue(F,"center",q.center),Ve.setValue(F,"modelViewMatrix",q.modelViewMatrix),Ve.setValue(F,"normalMatrix",q.normalMatrix),Ve.setValue(F,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let gn=tt.uniformsGroups;for(let _r=0,lo=gn.length;_r<lo;_r++){let zs=gn[_r];L.update(zs,sn),L.bind(zs,sn)}}return sn}function ao(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function oo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,H,Q){Xt.get(E.texture).__webglTexture=H,Xt.get(E.depthTexture).__webglTexture=Q;let tt=Xt.get(E);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let Q=Xt.get(E);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Q=0){I=E,N=H,D=Q;let tt=!0,q=null,St=!1,Ot=!1;if(E){let jt=Xt.get(E);if(jt.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer(F.FRAMEBUFFER,null),tt=!1;else if(jt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(jt.__hasExternalTextures)A.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ee=E.depthTexture;if(jt.__boundDepthTexture!==ee){if(ee!==null&&Xt.has(ee)&&(E.width!==ee.image.width||E.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let se=E.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ot=!0);let oe=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(oe[H])?q=oe[H][Q]:q=oe[H],St=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?q=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(oe)?q=oe[Q]:q=oe,y.copy(E.viewport),b.copy(E.scissor),B=E.scissorTest}else y.copy(Ft).multiplyScalar(lt).floor(),b.copy(Vt).multiplyScalar(lt).floor(),B=Ht;if(Jt.bindFramebuffer(F.FRAMEBUFFER,q)&&tt&&Jt.drawBuffers(E,q),Jt.viewport(y),Jt.scissor(b),Jt.setScissorTest(B),St){let jt=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,jt.__webglTexture,Q)}else if(Ot){let jt=Xt.get(E.texture),se=H||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.__webglTexture,Q||0,se)}z=-1},this.readRenderTargetPixels=function(E,H,Q,tt,q,St,Ot){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Yt=Yt[Ot]),Yt){Jt.bindFramebuffer(F.FRAMEBUFFER,Yt);try{let jt=E.texture,se=jt.format,oe=jt.type;if(!te.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-tt&&Q>=0&&Q<=E.height-q&&F.readPixels(H,Q,tt,q,ft.convert(se),ft.convert(oe),St)}finally{let jt=I!==null?Xt.get(I).__webglFramebuffer:null;Jt.bindFramebuffer(F.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(E,H,Q,tt,q,St,Ot){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Yt=Yt[Ot]),Yt){let jt=E.texture,se=jt.format,oe=jt.type;if(!te.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-tt&&Q>=0&&Q<=E.height-q){Jt.bindFramebuffer(F.FRAMEBUFFER,Yt);let ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.bufferData(F.PIXEL_PACK_BUFFER,St.byteLength,F.STREAM_READ),F.readPixels(H,Q,tt,q,ft.convert(se),ft.convert(oe),0);let xe=I!==null?Xt.get(I).__webglFramebuffer:null;Jt.bindFramebuffer(F.FRAMEBUFFER,xe);let Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tp(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,St),F.deleteBuffer(ee),F.deleteSync(Ie),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Q=0){E.isTexture!==!0&&(ya("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);let tt=Math.pow(2,-Q),q=Math.floor(E.image.width*tt),St=Math.floor(E.image.height*tt),Ot=H!==null?H.x:0,Yt=H!==null?H.y:0;A.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Ot,Yt,q,St),Jt.unbindTexture()},this.copyTextureToTexture=function(E,H,Q=null,tt=null,q=0){E.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,E=arguments[1],H=arguments[2],q=arguments[3]||0,Q=null);let St,Ot,Yt,jt,se,oe;Q!==null?(St=Q.max.x-Q.min.x,Ot=Q.max.y-Q.min.y,Yt=Q.min.x,jt=Q.min.y):(St=E.image.width,Ot=E.image.height,Yt=0,jt=0),tt!==null?(se=tt.x,oe=tt.y):(se=0,oe=0);let ee=ft.convert(H.format),xe=ft.convert(H.type);A.setTexture2D(H,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let Ie=F.getParameter(F.UNPACK_ROW_LENGTH),Ue=F.getParameter(F.UNPACK_IMAGE_HEIGHT),hn=F.getParameter(F.UNPACK_SKIP_PIXELS),Se=F.getParameter(F.UNPACK_SKIP_ROWS),kt=F.getParameter(F.UNPACK_SKIP_IMAGES),$e=E.isCompressedTexture?E.mipmaps[q]:E.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,$e.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,$e.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,jt),E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,q,se,oe,St,Ot,ee,xe,$e.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,q,se,oe,$e.width,$e.height,ee,$e.data):F.texSubImage2D(F.TEXTURE_2D,q,se,oe,St,Ot,ee,xe,$e),F.pixelStorei(F.UNPACK_ROW_LENGTH,Ie),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue),F.pixelStorei(F.UNPACK_SKIP_PIXELS,hn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Se),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kt),q===0&&H.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),Jt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Q=null,tt=null,q=0){E.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,E=arguments[2],H=arguments[3],q=arguments[4]||0);let St,Ot,Yt,jt,se,oe,ee,xe,Ie,Ue=E.isCompressedTexture?E.mipmaps[q]:E.image;Q!==null?(St=Q.max.x-Q.min.x,Ot=Q.max.y-Q.min.y,Yt=Q.max.z-Q.min.z,jt=Q.min.x,se=Q.min.y,oe=Q.min.z):(St=Ue.width,Ot=Ue.height,Yt=Ue.depth,jt=0,se=0,oe=0),tt!==null?(ee=tt.x,xe=tt.y,Ie=tt.z):(ee=0,xe=0,Ie=0);let hn=ft.convert(H.format),Se=ft.convert(H.type),kt;if(H.isData3DTexture)A.setTexture3D(H,0),kt=F.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)A.setTexture2DArray(H,0),kt=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let $e=F.getParameter(F.UNPACK_ROW_LENGTH),Me=F.getParameter(F.UNPACK_IMAGE_HEIGHT),sn=F.getParameter(F.UNPACK_SKIP_PIXELS),Ti=F.getParameter(F.UNPACK_SKIP_ROWS),tn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ue.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ue.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,se),F.pixelStorei(F.UNPACK_SKIP_IMAGES,oe),E.isDataTexture||E.isData3DTexture?F.texSubImage3D(kt,q,ee,xe,Ie,St,Ot,Yt,hn,Se,Ue.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(kt,q,ee,xe,Ie,St,Ot,Yt,hn,Ue.data):F.texSubImage3D(kt,q,ee,xe,Ie,St,Ot,Yt,hn,Se,Ue),F.pixelStorei(F.UNPACK_ROW_LENGTH,$e),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me),F.pixelStorei(F.UNPACK_SKIP_PIXELS,sn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ti),F.pixelStorei(F.UNPACK_SKIP_IMAGES,tn),q===0&&H.generateMipmaps&&F.generateMipmap(kt),Jt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Jt.unbindTexture()},this.resetState=function(){N=0,D=0,I=null,Jt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ec?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===Wa?"display-p3":"srgb"}};var Zr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ss=class extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Na=new V,Fa=new V,Ju=new Fe,ps=new xs,da=new Wr,Qo=new V,Ku=new V,Oa=class extends cn{constructor(t=new un,e=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Na.fromBufferAttribute(e,r-1),Fa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Na.distanceTo(Fa);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),da.radius+=s,t.ray.intersectsSphere(da)===!1)return;Ju.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Ju);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,_=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let x=m,h=v-1;x<h;x+=c){let d=u.getX(x),T=u.getX(x+1),S=fa(this,t,ps,l,d,T);S&&e.push(S)}if(this.isLineLoop){let x=u.getX(v-1),h=u.getX(m),d=fa(this,t,ps,l,x,h);d&&e.push(d)}}else{let m=Math.max(0,a.start),v=Math.min(_.count,a.start+a.count);for(let x=m,h=v-1;x<h;x+=c){let d=fa(this,t,ps,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){let x=fa(this,t,ps,l,v-1,m);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function fa(i,t,e,n,r,s){let a=i.geometry.attributes.position;if(Na.fromBufferAttribute(a,r),Fa.fromBufferAttribute(a,s),e.distanceSqToSegment(Na,Fa,Qo,Ku)>n)return;Qo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qo);if(!(l<t.near||l>t.far))return{distance:l,point:Ku.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var bs=class extends Cn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class i extends un{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],_=[],m=[],v=0,x=[],h=n/2,d=0;T(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(m,2));function T(){let R=new V,N=new V,D=0,I=(e-t)/n;for(let z=0;z<=s;z++){let st=[],y=z/s,b=y*(e-t)+t;for(let B=0;B<=r;B++){let k=B/r,J=k*l+o,at=Math.sin(J),Z=Math.cos(J);N.x=b*at,N.y=-y*n+h,N.z=b*Z,f.push(N.x,N.y,N.z),R.set(at,I,Z).normalize(),_.push(R.x,R.y,R.z),m.push(k,1-y),st.push(v++)}x.push(st)}for(let z=0;z<r;z++)for(let st=0;st<s;st++){let y=x[st][z],b=x[st+1][z],B=x[st+1][z+1],k=x[st][z+1];t>0&&(u.push(y,b,k),D+=3),e>0&&(u.push(b,B,k),D+=3)}c.addGroup(d,D,0),d+=D}function S(R){let N=v,D=new be,I=new V,z=0,st=R===!0?t:e,y=R===!0?1:-1;for(let B=1;B<=r;B++)f.push(0,h*y,0),_.push(0,y,0),m.push(.5,.5),v++;let b=v;for(let B=0;B<=r;B++){let J=B/r*l+o,at=Math.cos(J),Z=Math.sin(J);I.x=st*Z,I.y=h*y,I.z=st*at,f.push(I.x,I.y,I.z),_.push(0,y,0),D.x=at*.5+.5,D.y=Z*.5*y+.5,m.push(D.x,D.y),v++}for(let B=0;B<r;B++){let k=N+B,J=b+B;R===!0?u.push(J,J+1,k):u.push(J+1,J,k),z+=3}c.addGroup(d,z,R===!0?1:2),d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Es=class i extends un{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new V,_=new V,m=[],v=[],x=[],h=[];for(let d=0;d<=n;d++){let T=[],S=d/n,R=0;d===0&&a===0?R=.5/e:d===n&&l===Math.PI&&(R=-.5/e);for(let N=0;N<=e;N++){let D=N/e;f.x=-t*Math.cos(r+D*s)*Math.sin(a+S*o),f.y=t*Math.cos(a+S*o),f.z=t*Math.sin(r+D*s)*Math.sin(a+S*o),v.push(f.x,f.y,f.z),_.copy(f).normalize(),x.push(_.x,_.y,_.z),h.push(D+R,1-S),T.push(c++)}u.push(T)}for(let d=0;d<n;d++)for(let T=0;T<e;T++){let S=u[d][T+1],R=u[d][T],N=u[d+1][T],D=u[d+1][T+1];(d!==0||a>0)&&m.push(S,R,D),(d!==n-1||l<Math.PI)&&m.push(R,N,D)}this.setIndex(m),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ts=class i extends un{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new V,f=new V,_=new V;for(let m=0;m<=n;m++)for(let v=0;v<=r;v++){let x=v/r*s,h=m/n*Math.PI*2;f.x=(t+e*Math.cos(h))*Math.cos(x),f.y=(t+e*Math.cos(h))*Math.sin(x),f.z=e*Math.sin(h),o.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),_.subVectors(f,u).normalize(),l.push(_.x,_.y,_.z),c.push(v/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=r;v++){let x=(r+1)*m+v-1,h=(r+1)*(m-1)+v-1,d=(r+1)*(m-1)+v,T=(r+1)*m+v;a.push(x,h,T),a.push(h,d,T)}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var dr=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function pa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function K_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Jr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sc=class extends Jr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:s=t,o=2*e-n;break;case au:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case su:a=t,l=2*n-e;break;case au:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,_=this._weightPrev,m=this._weightNext,v=(n-e)/(r-e),x=v*v,h=x*v,d=-_*h+2*_*x-_*v,T=(1+_)*h+(-1.5-2*_)*x+(-.5+_)*v+1,S=(-1-m)*h+(1.5+m)*x+.5*v,R=m*h-m*x;for(let N=0;N!==o;++N)s[N]=d*a[u+N]+T*a[c+N]+S*a[l+N]+R*a[f+N];return s}},ac=class extends Jr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(r-e),f=1-u;for(let _=0;_!==o;++_)s[_]=a[c+_]*f+a[l+_]*u;return s}},oc=class extends Jr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pa(e,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pa(t.times,Array),values:pa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case Vl:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&K_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(r)l=!0;else{let f=o*n,_=f-n,m=f+n;for(let v=0;v!==n;++v){let x=e[f+v];if(x!==e[_+v]||x!==e[m+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,_=a*n;for(let m=0;m!==n;++m)e[_+m]=e[f+m]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Vl;var fr=class extends qn{constructor(t,e,n){super(t,e,n)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Ma;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends qn{};lc.prototype.ValueTypeName="color";var cc=class extends qn{};cc.prototype.ValueTypeName="number";var uc=class extends Jr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let u=c+o;c!==u;c+=4)zi.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ba=class extends qn{InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends qn{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Ma;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends qn{};hc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,_=c.length;f<_;f+=2){let m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null}}},j_=new dc,fc=class{constructor(t){this.manager=t!==void 0?t:j_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},za=class extends As{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tl=new Fe,ju=new V,Qu=new V,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var th=new Fe,ms=new V,el=new V,pc=class extends ka{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(ms),el.copy(n.position),el.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(el),n.updateMatrixWorld(),r.makeTranslation(-ms.x,-ms.y,-ms.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th)}},Va=class extends As{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},mc=class extends ka{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends As{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ac="\\[\\]\\.:\\/",Q_=new RegExp("["+Ac+"]","g"),Cc="[^"+Ac+"]",tv="[^"+Ac.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",Cc),nv=/(WCOD+)?/.source.replace("WCOD",tv),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),sv=new RegExp("^"+ev+nv+iv+rv+"$"),av=["material","materials","bones","map"],gc=class{constructor(t,e,n){let r=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q_,"")}static parseTrackName(t){let e=sv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);av.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=gc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var eh=new Fe,Ha=class{constructor(t,e,n=0,r=1/0){this.ray=new xs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(t,e=!0,n=[]){return _c(t,this,n,e),n.sort(nh),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)_c(t[r],this,n,e);return n.sort(nh),n}};function nh(i,t){return i.distance-t.distance}function _c(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)_c(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Rc=Math.PI/180,Mn=(...i)=>new V(...i),Ah={Eclipse:["coax",32,135,0,0,0,0,"Cer\xE1mica"],\u00C1gora:["cylinder",44,155,0,0,-12,0,"Cer\xE1mica"],Nautilus:["spiral",32,175,0,0,0,0,"Lat\xF3n"]};function Ch(i){return{kind:i("receiver"),r:+i("radius"),arc:+i("aperture"),thick:+i("wall"),tilt:+i("tilt"),x:+i("rx"),y:+i("ry"),z:+i("rz"),material:i("surface"),finish:i("sheen"),engrave:i("marking")}}function qa(i,t,e){let{kind:n,r,arc:s,thick:a}=i;if(n==="off")return null;let o=n==="flat",l=n==="sphere",c=n==="spiral",u=s*Rc,f=t.length+6,_=Math.min(2.6,f/r),[m,v,x]=n==="cylinder"||o?[Mn(0,1,0),Mn(-1,0,0),Mn(0,0,1)]:[Mn(...e.forward([1,0,0])),Mn(...e.forward([0,1,0])),Mn(...e.forward([0,0,1]))];v.applyAxisAngle(m,i.tilt*Rc),x.applyAxisAngle(m,i.tilt*Rc);let h=Mn(i.x,i.y,i.z),d=s===360&&!o&&!c,T=l?32:1,S=o?1:Math.max(8,Math.ceil(s/3)),R=l?r*_:f,N=o?f:r*u*(c?1.2:1);function D(Ht,qt,et=0){let dt=(qt-.5)*u,Tt=(Ht-.5)*_,mt=r*(c?1+.4*qt:1)+et,Gt=mt*(l?Math.cos(Tt):1);return h.clone().addScaledVector(m,l?mt*Math.sin(Tt):(Ht-.5)*f).addScaledVector(v,o?-mt:-Gt*Math.cos(dt)).addScaledVector(x,o?(qt-.5)*f:Gt*Math.sin(dt))}let I=[],z=[],st=[],y=[],b=[];for(let Ht=0;Ht<2;Ht++)for(let qt=0;qt<=S;qt++)for(let et=0;et<=T;et++)I.push(D(et/T,qt/S,Ht*a).toArray()),st.push(et/T,1-qt/S);let B=(T+1)*(S+1);function k(Ht,qt,et,dt,Tt){Ht.push([qt,et,dt],[qt,dt,Tt])}for(let Ht=0;Ht<S;Ht++)for(let qt=0;qt<T;qt++){let et=Ht*(T+1)+qt,dt=et+1,Tt=dt+T+1,mt=Tt-1;k(y,et,mt,Tt,dt),k(b,et+B,dt+B,Tt+B,mt+B),qt===0&&k(b,et,et+B,mt+B,mt),qt===T-1&&k(b,dt,Tt,Tt+B,dt+B),!d&&Ht===0&&k(b,et,dt,dt+B,et+B),!d&&Ht===S-1&&k(b,mt,mt+B,Tt+B,Tt)}let J=new Map,at=[],Z=I.map((Ht,qt)=>{let et=d&&qt%B>=B-(T+1)?qt-S*(T+1):qt;return J.has(et)||(J.set(et,at.length),at.push(I[et])),J.get(et)});for(let Ht of[...y,...b])z.push(Ht.map(qt=>Z[qt]));let lt=new un;lt.setAttribute("position",new ke(I.flat(),3)),lt.setAttribute("uv",new ke(st,2)),lt.setIndex([...y,...b].flat()),lt.addGroup(0,y.length*3,0),lt.addGroup(y.length*3,b.length*3,1),lt.computeVertexNormals();let K=new Un({side:fn}),Et=new Pe(lt,[K,K]),Ft=Math.min(...I.map(Ht=>Ht[1]));function Vt(Ht,qt){return new Ha(Ht,qt,.001).intersectObject(Et,!1)[0]}return{point:D,width:R,height:N,minY:Ft,g:lt,trace:Vt,inner:y,vertices:I,mesh:{vertices:at,faces:z},o:i,dispose(){lt.dispose(),K.dispose()}}}function ov(i,t,e,n,r){let s=Mn(...t).normalize(),a=Mn(0,1,0).cross(s);a.lengthSq()<1e-8&&a.set(1,0,0),a.normalize().multiplyScalar(r/n);let o=s.clone().cross(a),l=r/2-e.dot(a),c=r/2-e.dot(o),u=new Float32Array(r*r).fill(-1/0);for(let{points:f,indices:_}of i){let m=new Float32Array(f.length),v=Mn();for(let x=0;x<f.length;x+=3)v.fromArray(f,x),m[x]=v.dot(a)+l,m[x+1]=v.dot(o)+c,m[x+2]=v.dot(s);for(let x=0;x<_.length;x+=3){let h=3*_[x],d=3*_[x+1],T=3*_[x+2];m[h+1]>m[d+1]&&([h,d]=[d,h]),m[d+1]>m[T+1]&&([d,T]=[T,d]),m[h+1]>m[d+1]&&([h,d]=[d,h]);let S=m[h+1],R=m[d+1],N=m[T+1];for(let D=Math.max(0,Math.ceil(S-.5));D<Math.min(r,N-.5);D++){let I=D+.5,z=I<R?h:d,st=I<R?d:T,y=(I-S)/(N-S),b=(I-m[z+1])/(m[st+1]-m[z+1]),B=m[h]+(m[T]-m[h])*y,k=m[z]+(m[st]-m[z])*b,J=m[h+2]+(m[T+2]-m[h+2])*y,at=m[z+2]+(m[st+2]-m[z+2])*b;B>k&&([B,k]=[k,B],[J,at]=[at,J]);let Z=(at-J)/(k-B);for(let lt=Math.max(0,Math.ceil(B-.5));lt<Math.min(r,k-.5);lt++){let K=D*r+lt;u[K]=Math.max(u[K],J+(lt+.5-B)*Z)}}}}return(f,_)=>{let m=Math.floor(f.dot(a)+l),v=Math.floor(f.dot(o)+c);return m>=0&&m<r&&v>=0&&v<r&&u[v*r+m]>f.dot(s)+_}}function Rh(i,t,e,n,r,s){let a=r.width,o=r.height,l=r.getContext("2d"),c=l.createImageData(a,o),u=c.data,f=2.1*Math.max(...i.vertices.map(d=>Mn(...d).length())),_=1024,m=os(e.world,s?1:7),v=new Uint8Array(a*o),x=Mn();if(!i.coords){let d=i.coords=new Float32Array(a*o*3);for(let T=0;T<o;T++)for(let S=0;S<a;S++)i.point((S+.5)/a,(T+.5)/o).toArray(d,3*(T*a+S))}if(e.alt>0)for(let d of m){if(d[1]<=0)continue;let T=ov(t,d,n,f,_);for(let S=0;S<v.length;S++)T(x.fromArray(i.coords,3*S).add(n),f/_*1.6)||v[S]++}let h={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[i.o.material];for(let d=0;d<v.length;d++){let T=.17+.83*v[d]/m.length;for(let S=0;S<3;S++)u[4*d+S]=h[S]*T;u[4*d+3]=255}if(l.putImageData(c,0,0),i.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let d=0;d<=20;d++)l.fillRect(0,d*(o-2)/20,d%5?7:15,2);i.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function $a(i,t,e,n=!1){let r=0,s=0,a=0,o=0,l=Mn(...e.world).normalize(),c=l.clone().negate();if(e.alt>0)for(let u of t.cells){if(!Qi(t,u,e.local).open)continue;r++;let f=Mn(...e.forward([u.x,0,u.z])),_=i.trace(f,c);if(!(!_||_.face.materialIndex!==0)){if(i.trace(f,l)){a++;continue}s++,o+=1-Math.abs(_.face.normal.dot(l))}}return{open:r,hits:s,blocked:a,stretch:s?o/s:1}}function Ya({vertices:i,faces:t}){let e=new ArrayBuffer(84+50*t.length),n=new DataView(e);n.setUint32(80,t.length,!0);let r=84;for(let s of t){let[a,o,l]=s.map(m=>i[m]),c=o.map((m,v)=>m-a[v]),u=l.map((m,v)=>m-a[v]),f=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],_=Math.hypot(...f);if(!_)throw Error("Tri\xE1ngulo degenerado");for(let m of[...f.map(v=>v/_),...a,...o,...l])n.setFloat32(r,m,!0),r+=4;r+=2}return e}function Za({vertices:i,faces:t}){let e=[];function n(R){let N="#"+(e.length+1);return e.push(N+"="+R+";"),N}let r=i.map(R=>n("CARTESIAN_POINT('',("+R.map(N=>N.toFixed(8)).join(",")+"))")),s=t.map(R=>{let N=n("POLY_LOOP('',("+R.map(Z=>r[Z]).join(",")+"))"),D=n("FACE_OUTER_BOUND('',"+N+",.T.)"),[I,z,st]=R.map(Z=>i[Z]),y=z.map((Z,lt)=>Z-I[lt]),b=st.map((Z,lt)=>Z-I[lt]),B=[y[1]*b[2]-y[2]*b[1],y[2]*b[0]-y[0]*b[2],y[0]*b[1]-y[1]*b[0]],k=Z=>n("DIRECTION('',("+Z.map(lt=>(lt/Math.hypot(...Z)).toFixed(10)).join(",")+"))"),J=n("AXIS2_PLACEMENT_3D('',"+r[R[0]]+","+k(B)+","+k(y)+")"),at=n("PLANE('',"+J+")");return n("FACE_SURFACE('',("+D+"),"+at+",.T.)")}),a=n("CLOSED_SHELL('',("+s.join(",")+"))"),o=n("FACETED_BREP('SunMagic',"+a+")"),l=n("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=n("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=n("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),f=n("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),_=n("FACETED_BREP_SHAPE_REPRESENTATION('',("+o+"),"+f+")"),m=n("APPLICATION_CONTEXT('automotive design')");n("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+m+")");let v=n("PRODUCT_CONTEXT('',"+m+",'mechanical')"),x=n("PRODUCT('Mask','Mask','',("+v+"))"),h=n("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),d=n("PRODUCT_DEFINITION_CONTEXT('part definition',"+m+",'design')"),T=n("PRODUCT_DEFINITION('','',"+h+","+d+")"),S=n("PRODUCT_DEFINITION_SHAPE('','',"+T+")");return n("SHAPE_DEFINITION_REPRESENTATION("+S+","+_+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+e.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var He=i=>document.getElementById(i),Pc=()=>Ch(i=>He(i).value);function Ph({receptor:i,height:t,check:e},n){He("scene").hidden=n,He("unfold").hidden=!n,He("surfaceInfo").hidden=!i,He("controls").hidden=He("flat").hidden=He("wallFormats").hidden=!i,He("follow").hidden=!!i,He("aperture").closest("label").hidden=i?.o.kind==="flat",He("wallInfo").textContent="Eje central a "+t.toFixed(1)+" mm de la mesa."+(i?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige un estilo o activa una pared."),i&&(He("unfold").style.width=Math.min(100,100*i.width/i.height)+"%",He("surfaceInfo").textContent=[n?"Mapa de superficie \xB7 "+i.width.toFixed(1)+" \xD7 "+i.height.toFixed(1)+" mm nominales":"",e?e.hits+" de "+e.open+" rayos centrales interceptados \xB7 "+e.blocked+" bloqueados por la pared":"Vista r\xE1pida",i.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",i.warning||""].filter(Boolean).join(" \xB7 "))}function Ih({refresh:i,save:t,viewer:e,get:n,stop:r}){He("styles").onclick=s=>{let a=Ah[s.target.textContent];a&&(["receiver","radius","aperture","tilt","rx","ry","rz","surface"].forEach((o,l)=>He(o).value=a[l]),i())},He("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let a=e.receiver;if(!a)return;let o=s.target.textContent.toLowerCase(),l=a.width,c=a.height,u=a.o.engrave==="Ninguno"?"":Array.from({length:21},(_,m)=>'<path d="M0 '+m*c/20+"h"+(m%5?7:15)*l/512+'"/>').join(""),f='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(a.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";t(o,o==="svg"?f:o==="step"?Za(a.mesh):Ya(a.mesh),"receptor")},He("searchWall").onclick=async()=>{let{m:s,times:a,position:o,token:l}=n();if(!s)return;r();let c,u=He("searchResult");He("searchWall").disabled=!0;try{let f=a.filter((_,m)=>m%Math.ceil(a.length/7)===0);for(let _ of["coax","cylinder","sphere","spiral","flat"])for(let m of[1.6,2.1,2.7].map(v=>Math.ceil(v*s.radius))){let v={...Pc(),kind:_,r:m,arc:_==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(m<10||m>180)continue;let x=qa(v,s,o(a[0])),h=0,d=0,T=0;for(let S of f){let R=$a(x,s,o(S));d+=R.hits,T+=R.open,h+=(R.hits*(1-.35*R.stretch)-R.blocked)/(R.open||1)}if(h=h/f.length-8e-4*(2*m+Math.max(0,-x.minY)),x.dispose(),T&&d&&(!c||c.score<h)&&(c={o:v,score:h,hits:d,total:T}),u.textContent="Comparando "+_+" \xB7 "+m+" mm\u2026",await new Promise(S=>setTimeout(S,0)),l!==n().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}He("receiver").value=c.o.kind,He("radius").value=c.o.r,He("aperture").value=c.o.arc;for(let _ of["rx","ry","rz","tilt"])He(_).value=0;i(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+f.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{He("searchWall").disabled=!1}}}async function lv(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:p}=await import("node:module");var a=p(document.currentScript.src)}var o=!1;e.setup=function(){if(o)return;o=!0,e.initTBB();function p(P,O,nt=(vt=>vt)){if(O)for(let vt of O)P.push_back(nt(vt));return P}function g(P=0){return typeof P!="object"&&(P={segments:P}),{...e._DefaultCircularQuality(),...P}}e.segmentsFor=function(P,O){return e._SegmentsFor(g(O),P)},e.forDivisions=function(P,O){return e._ForDivisions(P,O)};function w(P,O=(nt=>nt)){let nt=[],vt=P.size();for(let bt=0;bt<vt;bt++)nt.push(O(P.get(bt)));return nt}function C(P,O,nt){let vt={failed:!1,failure:void 0},bt=$c(P(vt),O),Qt;try{Qt=nt(bt)}finally{Yc(bt)}if(vt.failed)throw Qt.delete(),vt.failure;return Qt}function U(P){return P._IsEmpty()?P.status():"NoError"}function G(P){let O=U(P);if(O!=="NoError")throw new e.ManifoldError(O)}function $(P){for(let O of P){let nt=U(O);if(nt!=="NoError"){for(let vt of P)vt.delete();throw new e.ManifoldError(nt)}}return P}function X(P){return $([P])[0]}function rt(P){return typeof P?.[0]=="number"||typeof P?.x=="number"}function ht(P){let O=Array.isArray(P)?P:[...P];if(O.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};rt(O[0])&&(O=[O]);let nt=O.length,vt=0,bt=O!==P;for(let Ge=0;Ge<nt;Ge++){let wn=O[Ge];Array.isArray(wn)||(bt||(O=O.slice(),bt=!0),wn=[...wn],O[Ge]=wn),vt+=wn.length}let Qt=new Float64Array(vt*2),Te=new Uint32Array(nt+1),he=0,Ne=0;for(let Ge=0;Ge<nt;Ge++){let wn=O[Ge],Be=wn.length;for(let ss=0;ss<Be;ss++){let as=wn[ss];Array.isArray(as)?(Qt[he++]=as[0],Qt[he++]=as[1]):(Qt[he++]=as.x,Qt[he++]=as.y)}Ne+=Be,Te[Ge+1]=Ne}return{points:Qt,offsets:Te}}function _t(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0}:P[0]}function yt(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1],z:P[0][2]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0,z:P[2]??0}:P[0]}function Nt(P){if(P==="Square")return 0;if(P==="Round")return 1;if(P==="Miter")return 2;if(P==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Bt(P,O){if(P.length!==O)throw new TypeError(`Expected matrix with ${O} elements`)}let Zt=e.CrossSection;function ne(P,O){if(P instanceof Zt)return O(P);let nt=new e.CrossSection(P);try{return O(nt)}finally{nt.delete()}}e.CrossSection.prototype.translate=function(...P){return this._Translate(_t(P))},e.CrossSection.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P}):this._Scale(_t([P]))},e.CrossSection.prototype.transform=function(P){return Bt(P,9),this._Transform(P)},e.CrossSection.prototype.mirror=function(P){return this._Mirror(_t([P]))},e.CrossSection.prototype.warp=function(P){return C(O=>function(nt){if(!O.failed)try{let vt=Kt(nt,"double"),bt=Kt(nt+8,"double"),Qt=[vt,bt];P(Qt),A(nt,Qt[0],"double"),A(nt+8,Qt[1],"double")}catch(vt){O.failed=!0,O.failure=vt}},"vi",O=>this._Warp(O))},e.CrossSection.prototype.warpBatch=function(P){return C(O=>function(nt,vt){if(!O.failed)try{let bt=e.HEAPF64??at;if(!bt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Qt=new Float64Array(bt.buffer,nt,vt*2).slice();P(Qt,vt);let Te=e.HEAPF64??at;new Float64Array(Te.buffer,nt,vt*2).set(Qt)}catch(bt){O.failed=!0,O.failure=bt}},"vii",O=>this._WarpBatch(O))},e.CrossSection.prototype.decompose=function(){let P=this._Decompose(),O=w(P);return P.delete(),O},e.CrossSection.prototype.bounds=function(){let P=this._Bounds();return{min:["x","y"].map(O=>P.min[O]),max:["x","y"].map(O=>P.max[O])}},e.CrossSection.prototype.windingNumber=function(P){let O=new e.Vector_vec2;for(let bt of P)O.push_back(_t([bt]));let nt=this._WindingNumber(O);O.delete();let vt=w(nt);return nt.delete(),vt},e.CrossSection.prototype.offset=function(P,O="Round",nt=2,vt=0){return this._Offset(P,Nt(O),nt,g(vt))},e.CrossSection.prototype.simplify=function(P=0){return this._Simplify(P)},e.CrossSection.prototype.extrude=function(P,O=0,nt=0,vt=[1,1],bt=!1){typeof vt=="number"&&(vt=[vt,vt]),vt=_t([vt]);let Qt=this._ToPolygons(),Te=e._Extrude(Qt,P,O,nt,vt);Qt.delete();let he=X(Te);if(!bt)return he;let Ne=he._Translate({x:0,y:0,z:-P/2});return he.delete(),Ne},e.CrossSection.prototype.revolve=function(P=0,O=360){let nt=this._ToPolygons(),vt=e._Revolve(nt,g(P),O);return nt.delete(),X(vt)},e.CrossSection.prototype.add=function(P){return ne(P,O=>this._add(O))},e.CrossSection.prototype.subtract=function(P){return ne(P,O=>this._subtract(O))},e.CrossSection.prototype.intersect=function(P){return ne(P,O=>this._intersect(O))},e.CrossSection.prototype.toPolygons=function(){let{points:P,offsets:O}=this._ToPolygonsPacked(),nt=O.length-1,vt=new Array(nt);for(let bt=0;bt<nt;bt++){let Qt=O[bt],Te=O[bt+1],he=new Array(Te-Qt);for(let Ne=Qt,Ge=0;Ne<Te;Ne++,Ge++)he[Ge]=[P[Ne*2],P[Ne*2+1]];vt[bt]=he}return vt},e.Manifold.prototype.warp=function(P){let O=C(nt=>function(vt){if(!nt.failed)try{let bt=Kt(vt,"double"),Qt=Kt(vt+8,"double"),Te=Kt(vt+16,"double"),he=[bt,Qt,Te];P(he),A(vt,he[0],"double"),A(vt+8,he[1],"double"),A(vt+16,he[2],"double")}catch(bt){nt.failed=!0,nt.failure=bt}},"vi",nt=>this._Warp(nt));return X(O)},e.Manifold.prototype.warpBatch=function(P){let O=C(nt=>function(vt,bt){if(!nt.failed)try{let Qt=e.HEAPF64??at;if(!Qt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Te=new Float64Array(Qt.buffer,vt,bt*3).slice();P(Te,bt);let he=e.HEAPF64??at;new Float64Array(he.buffer,vt,bt*3).set(Te)}catch(Qt){nt.failed=!0,nt.failure=Qt}},"vii",nt=>this._WarpBatch(nt));return X(O)};for(let P of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...nt){return X(O.apply(this,nt))}}e.Manifold.prototype.asOriginal=function(P=-1){return X(this._AsOriginal(P))};for(let P of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...nt){return G(this),O.apply(this,nt)}}e.Manifold.prototype.getPrecision=function(){let P=this._GetPrecision();return G(this),P},e.Manifold.prototype.minGap=function(P,O){return G(this),G(P),this._MinGap(P,O)},e.Manifold.prototype.calculateNormals=function(P=52.5){return X(this._CalculateNormals(P))},e.Manifold.prototype.smoothByNormals=function(){return X(this._SmoothByNormals())},e.Manifold.prototype.setProperties=function(P,O){let nt=this._NumProp(),vt=C(bt=>function(Qt,Te,he){if(!bt.failed)try{let Ne=[];for(let Be=0;Be<P;++Be)Ne[Be]=Kt(Qt+8*Be,"double");let Ge=[];for(let Be=0;Be<3;++Be)Ge[Be]=Kt(Te+8*Be,"double");let wn=[];for(let Be=0;Be<nt;++Be)wn[Be]=Kt(he+8*Be,"double");O(Ne,Ge,wn);for(let Be=0;Be<P;++Be)A(Qt+8*Be,Ne[Be],"double")}catch(Ne){bt.failed=!0,bt.failure=Ne}},"viii",bt=>this._SetProperties(P,bt));return X(vt)},e.Manifold.prototype.translate=function(...P){return this._Translate(yt(P))},e.Manifold.prototype.rotate=function(P,O,nt){return Array.isArray(P)?this._Rotate(...P):this._Rotate(P,O??0,nt??0)},e.Manifold.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P,z:P}):this._Scale(yt([P]))},e.Manifold.prototype.transform=function(P){return Bt(P,16),this._Transform(P)},e.Manifold.prototype.mirror=function(P){return this._Mirror(yt([P]))},e.Manifold.prototype.trimByPlane=function(P,O=0){return this._TrimByPlane(yt([P]),O)},e.Manifold.prototype.slice=function(P=0){G(this);let O=this._Slice(P),nt=new Zt(O);return O.delete(),nt},e.Manifold.prototype.project=function(){G(this);let P=this._Project(),O=new Zt(P);return P.delete(),O},e.Manifold.prototype.windingNumber=function(P){G(this);let O=new e.Vector_vec3;for(let bt of P)O.push_back(yt([bt]));let nt=this._WindingNumber(O);O.delete();let vt=w(nt);return nt.delete(),vt},e.Manifold.prototype.rayCast=function(P,O){G(this);let nt=this._RayCast(yt([P]),yt([O])),vt=w(nt,bt=>({originalID:bt.originalID,faceID:bt.faceID,distance:bt.distance,position:["x","y","z"].map(Qt=>bt.position[Qt]),normal:["x","y","z"].map(Qt=>bt.normal[Qt]),crossing:bt.crossing}));return nt.delete(),vt},e.Manifold.prototype.split=function(P){let O=this._Split(P),nt=w(O);return O.delete(),$(nt)},e.Manifold.prototype.splitByPlane=function(P,O=0){let nt=this._SplitByPlane(yt([P]),O),vt=w(nt);return nt.delete(),$(vt)},e.Manifold.prototype.decompose=function(){let P=this._Decompose(),O=w(P);return P.delete(),$(O)},e.Manifold.prototype.boundingBox=function(){G(this);let P=this._boundingBox();return{min:["x","y","z"].map(O=>P.min[O]),max:["x","y","z"].map(O=>P.max[O])}},e.Manifold.prototype.simplify=function(P=0){return X(this._Simplify(P))};class ae{constructor(O,{numProp:nt=3,triVerts:vt=new Uint32Array,vertProperties:bt=new O,mergeFromVert:Qt=new Uint32Array,mergeToVert:Te=new Uint32Array,runIndex:he=new Uint32Array,runOriginalID:Ne=new Uint32Array,faceID:Ge=new Uint32Array,halfedgeTangent:wn=new O,runTransform:Be=new O,runFlags:ss=new Uint8Array}={}){this.numProp=nt,this.triVerts=vt,this.vertProperties=bt,this.mergeFromVert=Qt,this.mergeToVert=Te,this.runIndex=he,this.runOriginalID=Ne,this.faceID=Ge,this.halfedgeTangent=wn,this.runTransform=Be,this.runFlags=ss}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(O){return this.triVerts.subarray(3*O,3*(O+1))}position(O){return this.vertProperties.subarray(this.numProp*O,this.numProp*O+3)}extras(O){return this.vertProperties.subarray(this.numProp*O+3,this.numProp*(O+1))}tangent(O){return this.halfedgeTangent.subarray(4*O,4*(O+1))}transform(O){let nt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(O>=0&&12*(O+1)<=(this.runTransform?.length??0)))return nt;for(let vt of[0,1,2,3])for(let bt of[0,1,2])nt[4*vt+bt]=this.runTransform[12*O+3*vt+bt];return nt}backside(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&1)!==0}hasNormals(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&2)!==0}}class ue extends ae{constructor(O){super(Float32Array,O)}merge(O=0){return new ue(e._Merge(this,O))}}class Ae extends ae{constructor(O){super(Float64Array,O)}merge(O=0){return new Ae(e._Merge64(this,O))}}let Ce=Symbol.for("manifold-3d.Mesh64");Ae.prototype[Ce]=!0,e.Mesh=ue,e.Mesh64=Ae,e.Manifold.prototype.getMesh=function(){return G(this),new ue(this._GetMeshJS())},e.Manifold.prototype.getMesh64=function(){return G(this),new Ae(this._GetMesh64JS())},e.ManifoldError=function(O,...nt){let vt=e._ErrorMessage(e.status[O]?.value??-1),bt=Error.apply(this,[vt,...nt]);bt.name=this.name="ManifoldError",this.message=bt.message,this.stack=bt.stack,this.code=O},e.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:e.ManifoldError,writable:!0,configurable:!0}}),e.CrossSection=function(P){let{points:O,offsets:nt}=ht(P);return e._OfPolygonsPacked(O,nt)},e.CrossSection.evenOdd=function(P){let{points:O,offsets:nt}=ht(P);return e._EvenOdd(O,nt)},e.CrossSection.nonZero=function(P){let{points:O,offsets:nt}=ht(P);return e._NonZero(O,nt)},e.CrossSection.square=function(...P){let O;P.length==0?O={x:1,y:1}:typeof P[0]=="number"?O={x:P[0],y:P[0]}:O=_t(P);let nt=P[1]||!1;return e._Square(O,nt)},e.CrossSection.circle=function(P,O=0){return e._Circle(P,g(O))};function Ke(P){return function(...O){O.length==1&&(O=O[0]);let nt=new e.Vector_crossSection;for(let bt of O)ne(bt,Qt=>nt.push_back(Qt));let vt=e["_crossSection"+P](nt);return nt.delete(),vt}}e.CrossSection.union=Ke("UnionN"),e.CrossSection.difference=Ke("DifferenceN"),e.CrossSection.intersection=Ke("IntersectionN");function Ye(P,O){p(P,O,nt=>nt instanceof Array?{x:nt[0],y:nt[1]}:nt)}e.CrossSection.hull=function(...P){P.length==1&&(P=P[0]);let O=new e.Vector_vec2;for(let vt of P)if(vt instanceof Zt)e._crossSectionCollectVertices(O,vt);else if(rt(vt))Ye(O,[vt]);else{let bt=rt(vt[0])?[vt]:vt;for(let Qt of bt)Ye(O,Qt)}let nt=e._crossSectionHullPoints(O);return O.delete(),nt},e.CrossSection.prototype=Object.create(Zt.prototype),Object.defineProperty(e.CrossSection,Symbol.hasInstance,{get:()=>P=>P instanceof Zt});let en=e.Manifold;e.Manifold=function(P){return X(P?.[Ce]?e._FromMesh64(P):e._FromMesh(P))},e.Manifold.tetrahedron=function(){return X(e._Tetrahedron())},e.Manifold.cube=function(...P){let O;P.length==0?O={x:1,y:1,z:1}:typeof P[0]=="number"?O={x:P[0],y:P[0],z:P[0]}:O=yt(P);let nt=P[1]||!1;return X(e._Cube(O,nt))},e.Manifold.cylinder=function(P,O,nt=-1,vt=0,bt=!1){return X(e._Cylinder(P,O,nt,g(vt),bt))},e.Manifold.sphere=function(P,O=0){return X(e._Sphere(P,g(O)))},e.Manifold.extrude=function(P,O,nt=0,vt=0,bt=[1,1],Qt=!1){return ne(P,Te=>Te.extrude(O,nt,vt,bt,Qt))},e.Manifold.revolve=function(P,O=0,nt=360){return ne(P,vt=>vt.revolve(O,nt))},e.Manifold.reserveIDs=function(P){return e._ReserveIDs(P)};function nn(P){return function(...O){O.length==1&&(O=O[0]);let nt=new e.Vector_manifold;for(let bt of O)nt.push_back(bt);let vt=e["_manifold"+P+"N"](nt);return nt.delete(),vt}}e.Manifold.union=nn("Union"),e.Manifold.difference=nn("Difference"),e.Manifold.intersection=nn("Intersection");function _n(P,O,nt){return C(vt=>function(bt){if(vt.failed)return O-1;try{let Qt=Kt(bt,"double"),Te=Kt(bt+8,"double"),he=Kt(bt+16,"double");return P([Qt,Te,he])}catch(Qt){return vt.failed=!0,vt.failure=Qt,O-1}},"di",nt)}e.Manifold.levelSet=function(P,O,nt,vt=0,bt=-1){let Qt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(_n(P,vt,Te=>e._LevelSet(Te,Qt,nt,vt,bt)))},e.ExecutionContext.prototype.fromMesh=function(P){return X(P?.[Ce]?this._FromMesh64(P):this._FromMesh(P))},e.ExecutionContext.prototype.levelSet=function(P,O,nt,vt=0,bt=-1){let Qt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(_n(P,vt,Te=>this._LevelSet(Te,Qt,nt,vt,bt)))};function bn(P,O){p(P,O,nt=>nt instanceof Array?{x:nt[0],y:nt[1],z:nt[2]}:nt)}e.Manifold.hull=function(...P){P.length==1&&(P=P[0]);let O=[],nt=new e.Vector_vec3;for(let he of P)he instanceof en?O.push(he):rt(he)?bn(nt,[he]):bn(nt,he);if(nt.size()==0){let he=new e.Vector_manifold;p(he,O),nt.delete();let Ne=e._manifoldHull(he);return he.delete(),X(Ne)}let vt=1/0;for(let he of O){let Ne=U(he);if(Ne!=="NoError")throw nt.delete(),new e.ManifoldError(Ne);e._manifoldCollectVertices(nt,he),he._IsEmpty()||(vt=Math.min(vt,he._GetPrecision()))}let bt=e._manifoldHullPoints(nt);if(nt.delete(),!isFinite(vt)||vt==bt._GetPrecision())return X(bt);let Qt=bt._WithPrecision(vt);bt.delete();let Te=Qt._Hull();return Qt.delete(),X(Te)},e.Manifold.prototype=Object.create(en.prototype),Object.defineProperty(e.Manifold,Symbol.hasInstance,{get:()=>P=>P instanceof en}),e.triangulate=function(P,O=-1,nt=!0){let{points:vt,offsets:bt}=ht(P),Qt=e._Triangulate(vt,bt,O,nt),Te=Qt.length/3,he=new Array(Te);for(let Ne=0,Ge=0;Ne<Te;Ne++,Ge+=3)he[Ne]=[Qt[Ge],Qt[Ge+1],Qt[Ge+2]];return he},e.version=function(){let P=e._Version();return[P[0],P[1],P[2]]}};var l=[],c="./this.program",u=(p,g)=>{throw g},f=document.currentScript.src,_="";function m(p){return e.locateFile?e.locateFile(p,_):_+p}var v,x;if(s){var h=a("node:fs");f.startsWith("file:")&&(_=a("node:path").dirname(a("node:url").fileURLToPath(f))+"/"),x=p=>{p=N(p)?new URL(p):p;var g=h.readFileSync(p);return g},v=async(p,g=!0)=>{p=N(p)?new URL(p):p;var w=h.readFileSync(p,g?void 0:"utf8");return w},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(p,g)=>{throw process.exitCode=p,g}}else if(n||r){try{_=new URL(".",f).href}catch{}r&&(x=p=>{var g=new XMLHttpRequest;return g.open("GET",p,!1),g.responseType="arraybuffer",g.send(null),new Uint8Array(g.response)}),v=async p=>{if(N(p))return new Promise((w,C)=>{var U=new XMLHttpRequest;U.open("GET",p,!0),U.responseType="arraybuffer",U.onload=()=>{if(U.status==200||U.status==0&&U.response){w(U.response);return}C(U.status)},U.onerror=C,U.send(null)});var g=await fetch(p,{credentials:"same-origin"});if(g.ok)return g.arrayBuffer();throw new Error(g.status+" : "+g.url)}}var d=console.log.bind(console),T=console.error.bind(console),S,R=!1,N=p=>p.startsWith("file://"),D,I,z,st,y,b,B,k,J,at,Z,lt,K=!1;function Et(){var p=ks.buffer;z=new Int8Array(p),y=new Int16Array(p),st=new Uint8Array(p),b=new Uint16Array(p),B=new Int32Array(p),k=new Uint32Array(p),J=new Float32Array(p),at=new Float64Array(p),Z=new BigInt64Array(p),lt=new BigUint64Array(p)}function Ft(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Jt(e.preRun.shift());F(te)}function Vt(){K=!0,ji.K()}function Ht(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)ce(e.postRun.shift());F(ye)}function qt(p){e.onAbort?.(p),p="Aborted("+p+")",T(p),R=!0,p+=". Build with -sASSERTIONS for more info.";var g=new WebAssembly.RuntimeError(p);throw I?.(g),g}var et;function dt(){return e.locateFile?m("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function Tt(p){if(p==et&&S)return new Uint8Array(S);if(x)return x(p);throw"both async and sync fetching of the wasm failed"}async function mt(p){if(!S)try{var g=await v(p);return new Uint8Array(g)}catch{}return Tt(p)}async function Gt(p,g){try{var w=await mt(p),C=await WebAssembly.instantiate(w,g);return C}catch(U){T(`failed to asynchronously prepare wasm: ${U}`),qt(U)}}async function Ct(p,g,w){if(!p&&!N(g)&&!s)try{var C=fetch(g,{credentials:"same-origin"}),U=await WebAssembly.instantiateStreaming(C,w);return U}catch(G){T(`wasm streaming compile failed: ${G}`),T("falling back to ArrayBuffer instantiation")}return Gt(g,w)}function $t(){var p={a:jd};return p}async function Rt(){function p(G,$){return ji=G.exports,ji=Qd(ji),Kd(ji),Et(),ji}function g(G){return p(G.instance)}var w=$t();if(e.instantiateWasm)return new Promise((G,$)=>{e.instantiateWasm(w,(X,rt)=>{G(p(X,rt))})});et??(et=dt());var C=await Ct(S,et,w),U=g(C);return U}class re{constructor(g){Jc(this,"name","ExitStatus");this.message=`Program terminated with exit(${g})`,this.status=g}}var F=p=>{for(;p.length>0;)p.shift()(e)},ye=[],ce=p=>ye.push(p),te=[],Jt=p=>te.push(p);function Kt(p,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":return z[p>>>0];case"i8":return z[p>>>0];case"i16":return y[p>>>1>>>0];case"i32":return B[p>>>2>>>0];case"i64":return Z[p>>>3>>>0];case"float":return J[p>>>2>>>0];case"double":return at[p>>>3>>>0];case"*":return k[p>>>2>>>0];default:qt(`invalid type for getValue: ${g}`)}}var Xt=!0;function A(p,g,w="i8"){switch(w.endsWith("*")&&(w="*"),w){case"i1":z[p>>>0]=g;break;case"i8":z[p>>>0]=g;break;case"i16":y[p>>>1>>>0]=g;break;case"i32":B[p>>>2>>>0]=g;break;case"i64":Z[p>>>3>>>0]=BigInt(g);break;case"float":J[p>>>2>>>0]=g;break;case"double":at[p>>>3>>>0]=g;break;case"*":k[p>>>2>>>0]=g;break;default:qt(`invalid type for setValue: ${w}`)}}class M{constructor(g){this.excPtr=g,this.ptr=g-24}set_type(g){k[this.ptr+4>>>2>>>0]=g}get_type(){return k[this.ptr+4>>>2>>>0]}set_destructor(g){k[this.ptr+8>>>2>>>0]=g}get_destructor(){return k[this.ptr+8>>>2>>>0]}set_caught(g){g=g?1:0,z[this.ptr+12>>>0]=g}get_caught(){return z[this.ptr+12>>>0]!=0}set_rethrown(g){g=g?1:0,z[this.ptr+13>>>0]=g}get_rethrown(){return z[this.ptr+13>>>0]!=0}init(g,w){this.set_adjusted_ptr(0),this.set_type(g),this.set_destructor(w)}set_adjusted_ptr(g){k[this.ptr+16>>>2>>>0]=g}get_adjusted_ptr(){return k[this.ptr+16>>>2>>>0]}}var W=0,it=0;function ut(p,g,w){p>>>=0,g>>>=0,w>>>=0;var C=new M(p);throw C.init(g,w),W=p,it++,W}var ot=()=>qt(""),zt={},At=p=>{for(;p.length;){var g=p.pop(),w=p.pop();w(g)}};function Dt(p){return this.fromWireType(k[p>>>2>>>0])}var le={},gt={},xt={},Pt=class extends Error{constructor(g){super(g),this.name="InternalError"}},pt=p=>{throw new Pt(p)},Mt=(p,g,w)=>{p.forEach(X=>xt[X]=g);function C(X){var rt=w(X);rt.length!==p.length&&pt("Mismatched type converter count");for(var ht=0;ht<p.length;++ht)j(p[ht],rt[ht])}var U=new Array(g.length),G=[],$=0;for(let[X,rt]of g.entries())gt.hasOwnProperty(rt)?U[X]=gt[rt]:(G.push(rt),le.hasOwnProperty(rt)||(le[rt]=[]),le[rt].push(()=>{U[X]=gt[rt],++$,$===G.length&&C(U)}));G.length===0&&C(U)},Wt=function(p){p>>>=0;var g=zt[p];delete zt[p];var w=g.rawConstructor,C=g.rawDestructor,U=g.fields,G=U.map($=>$.getterReturnType).concat(U.map($=>$.setterArgumentType));Mt([p],G,$=>{var X={};for(var[rt,ht]of U.entries()){let _t=$[rt],yt=ht.getter,Nt=ht.getterContext,Bt=$[rt+U.length],Zt=ht.setter,ne=ht.setterContext;X[ht.fieldName]={read:ae=>_t.fromWireType(yt(Nt,ae)),write:(ae,ue)=>{var Ae=[];Zt(ne,ae,Bt.toWireType(Ae,ue)),At(Ae)},optional:_t.optional}}return[{name:g.name,fromWireType:_t=>{var yt={};for(var Nt in X)yt[Nt]=X[Nt].read(_t);return C(_t),yt},toWireType:(_t,yt)=>{for(var Nt in X)if(!(Nt in yt)&&!X[Nt].optional)throw new TypeError(`Missing field: "${Nt}"`);var Bt=w();for(Nt in X)X[Nt].write(Bt,yt[Nt]);return _t!==null&&_t.push(C,Bt),Bt},readValueFromPointer:Dt,destructorFunction:C}]})},ft=p=>{p>>>=0;for(var g="";;){var w=st[p++>>>0];if(!w)return g;g+=String.fromCharCode(w)}},ie=class extends Error{constructor(g){super(g),this.name="BindingError"}},L=p=>{throw new ie(p)};function wt(p,g,w={}){var C=g.name;if(p||L(`type "${C}" must have a positive integer typeid pointer`),gt.hasOwnProperty(p)){if(w.ignoreDuplicateRegistrations)return;L(`Cannot register type '${C}' twice`)}if(gt[p]=g,delete xt[p],le.hasOwnProperty(p)){var U=le[p];delete le[p],U.forEach(G=>G())}}function j(p,g,w={}){return wt(p,g,w)}var ct=(p,g,w)=>{switch(g){case 1:return w?C=>z[C>>>0]:C=>st[C>>>0];case 2:return w?C=>y[C>>>1>>>0]:C=>b[C>>>1>>>0];case 4:return w?C=>B[C>>>2>>>0]:C=>k[C>>>2>>>0];case 8:return w?C=>Z[C>>>3>>>0]:C=>lt[C>>>3>>>0];default:throw new TypeError(`invalid integer width (${g}): ${p}`)}},It=function(p,g,w,C,U){p>>>=0,g>>>=0,w>>>=0,g=ft(g);let G=C===0n,$=X=>X;if(G){let X=w*8;$=rt=>BigInt.asUintN(X,rt),U=$(U)}j(p,{name:g,fromWireType:$,toWireType:(X,rt)=>(typeof rt=="number"&&(rt=BigInt(rt)),rt),readValueFromPointer:ct(g,w,!G),destructorFunction:null})};function Lt(p,g,w,C){p>>>=0,g>>>=0,g=ft(g),j(p,{name:g,fromWireType:function(U){return!!U},toWireType:function(U,G){return G?w:C},readValueFromPointer:function(U){return this.fromWireType(st[U>>>0])},destructorFunction:null})}var pe=p=>({count:p.count,deleteScheduled:p.deleteScheduled,preservePointerOnDelete:p.preservePointerOnDelete,ptr:p.ptr,ptrType:p.ptrType,smartPtr:p.smartPtr,smartPtrType:p.smartPtrType}),ve=p=>{function g(w){return w.$$.ptrType.registeredClass.name}L(g(p)+" instance already deleted")},We=!1,_e=p=>{},rn=p=>{p.smartPtr?p.smartPtrType.rawDestructor(p.smartPtr):p.ptrType.registeredClass.rawDestructor(p.ptr)},In=p=>{p.count.value-=1;var g=p.count.value===0;g&&rn(p)},wi=p=>globalThis.FinalizationRegistry?(We=new FinalizationRegistry(g=>{In(g.$$)}),wi=g=>{var w=g.$$,C=!!w.smartPtr;if(C){var U={$$:w};We.register(g,U,g)}return g},_e=g=>We.unregister(g),wi(p)):(wi=g=>g,p),qi=[],si=()=>{for(;qi.length;){var p=qi.pop();p.$$.deleteScheduled=!1,p.delete()}},gr,Os=()=>{let p=$i.prototype;Object.assign(p,{isAliasOf(w){if(!(this instanceof $i)||!(w instanceof $i))return!1;var C=this.$$.ptrType.registeredClass,U=this.$$.ptr;w.$$=w.$$;for(var G=w.$$.ptrType.registeredClass,$=w.$$.ptr;C.baseClass;)U=C.upcast(U),C=C.baseClass;for(;G.baseClass;)$=G.upcast($),G=G.baseClass;return C===G&&U===$},clone(){if(this.$$.ptr||ve(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var w=wi(Object.create(Object.getPrototypeOf(this),{$$:{value:pe(this.$$)}}));return w.$$.count.value+=1,w.$$.deleteScheduled=!1,w},delete(){this.$$.ptr||ve(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&L("Object already scheduled for deletion"),_e(this),In(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ve(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&L("Object already scheduled for deletion"),qi.push(this),qi.length===1&&gr&&gr(si),this.$$.deleteScheduled=!0,this}});let g=Symbol.dispose;g&&(p[g]=p.delete)};function $i(){}var ai=(p,g)=>Object.defineProperty(g,"name",{value:p}),ns={},Yi=(p,g,w)=>{if(p[g].overloadTable===void 0){var C=p[g];p[g]=function(...U){return p[g].overloadTable.hasOwnProperty(U.length)||L(`Function '${w}' called with an invalid number of arguments (${U.length}) - expects one of (${p[g].overloadTable})!`),p[g].overloadTable[U.length].apply(this,U)},p[g].overloadTable=[],p[g].overloadTable[C.argCount]=C}},Ei=(p,g,w)=>{e.hasOwnProperty(p)?((w===void 0||e[p].overloadTable!==void 0&&e[p].overloadTable[w]!==void 0)&&L(`Cannot register public name '${p}' twice`),Yi(e,p,p),e[p].overloadTable.hasOwnProperty(w)&&L(`Cannot register multiple overloads of a function with the same number of arguments (${w})!`),e[p].overloadTable[w]=g):(e[p]=g,e[p].argCount=w)},Bs=48,so=57,ao=p=>{p=p.replace(/[^a-zA-Z0-9_]/g,"$");var g=p.charCodeAt(0);return g>=Bs&&g<=so?`_${p}`:p};function oo(p,g,w,C,U,G,$,X){this.name=p,this.constructor=g,this.instancePrototype=w,this.rawDestructor=C,this.baseClass=U,this.getActualType=G,this.upcast=$,this.downcast=X,this.pureVirtualFunctions=[]}var E=(p,g,w)=>{for(;g!==w;)g.upcast||L(`Expected null or instance of ${w.name}, got an instance of ${g.name}`),p=g.upcast(p),g=g.baseClass;return p},H=p=>{if(p===null)return"null";var g=typeof p;return g==="object"||g==="array"||g==="function"?p.toString():""+p};function Q(p,g){if(g===null)return this.isReference&&L(`null is not a valid ${this.name}`),0;g.$$||L(`Cannot pass "${H(g)}" as a ${this.name}`),g.$$.ptr||L(`Cannot pass deleted object as a pointer of type ${this.name}`);var w=g.$$.ptrType.registeredClass,C=E(g.$$.ptr,w,this.registeredClass);return C}function tt(p,g){var w;if(g===null)return this.isReference&&L(`null is not a valid ${this.name}`),this.isSmartPointer?(w=this.rawConstructor(),p!==null&&p.push(this.rawDestructor,w),w):0;(!g||!g.$$)&&L(`Cannot pass "${H(g)}" as a ${this.name}`),g.$$.ptr||L(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&g.$$.ptrType.isConst&&L(`Cannot convert argument of type ${g.$$.smartPtrType?g.$$.smartPtrType.name:g.$$.ptrType.name} to parameter type ${this.name}`);var C=g.$$.ptrType.registeredClass;if(w=E(g.$$.ptr,C,this.registeredClass),this.isSmartPointer)switch(g.$$.smartPtr===void 0&&L("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:g.$$.smartPtrType===this?w=g.$$.smartPtr:L(`Cannot convert argument of type ${g.$$.smartPtrType?g.$$.smartPtrType.name:g.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:w=g.$$.smartPtr;break;case 2:if(g.$$.smartPtrType===this)w=g.$$.smartPtr;else{var U=g.clone();w=this.rawShare(w,Xe.toHandle(()=>U.delete())),p!==null&&p.push(this.rawDestructor,w)}break;default:L("Unsupported sharing policy")}return w}function q(p,g){if(g===null)return this.isReference&&L(`null is not a valid ${this.name}`),0;g.$$||L(`Cannot pass "${H(g)}" as a ${this.name}`),g.$$.ptr||L(`Cannot pass deleted object as a pointer of type ${this.name}`),g.$$.ptrType.isConst&&L(`Cannot convert argument of type ${g.$$.ptrType.name} to parameter type ${this.name}`);var w=g.$$.ptrType.registeredClass,C=E(g.$$.ptr,w,this.registeredClass);return C}var St=(p,g,w)=>{if(g===w)return p;if(w.baseClass===void 0)return null;var C=St(p,g,w.baseClass);return C===null?null:w.downcast(C)},Ot={},Yt=(p,g)=>{for(g===void 0&&L("ptr should not be undefined");p.baseClass;)g=p.upcast(g),p=p.baseClass;return g},jt=(p,g)=>(g=Yt(p,g),Ot[g]),se=(p,g)=>{(!g.ptrType||!g.ptr)&&pt("makeClassHandle requires ptr and ptrType");var w=!!g.smartPtrType,C=!!g.smartPtr;return w!==C&&pt("Both smartPtrType and smartPtr must be specified"),g.count={value:1},wi(Object.create(p,{$$:{value:g,writable:!0}}))};function oe(p){var g=this.getPointee(p);if(!g)return this.destructor(p),null;var w=jt(this.registeredClass,g);if(w!==void 0){if(w.$$.count.value===0)return w.$$.ptr=g,w.$$.smartPtr=p,w.clone();var C=w.clone();return this.destructor(p),C}function U(){return this.isSmartPointer?se(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:g,smartPtrType:this,smartPtr:p}):se(this.registeredClass.instancePrototype,{ptrType:this,ptr:p})}var G=this.registeredClass.getActualType(g),$=ns[G];if(!$)return U.call(this);var X;this.isConst?X=$.constPointerType:X=$.pointerType;var rt=St(g,this.registeredClass,X.registeredClass);return rt===null?U.call(this):this.isSmartPointer?se(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt,smartPtrType:this,smartPtr:p}):se(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt})}var ee=()=>{Object.assign(xe.prototype,{getPointee(p){return this.rawGetPointee&&(p=this.rawGetPointee(p)),p},destructor(p){this.rawDestructor?.(p)},readValueFromPointer:Dt,fromWireType:oe})};function xe(p,g,w,C,U,G,$,X,rt,ht,_t){this.name=p,this.registeredClass=g,this.isReference=w,this.isConst=C,this.isSmartPointer=U,this.pointeeType=G,this.sharingPolicy=$,this.rawGetPointee=X,this.rawConstructor=rt,this.rawShare=ht,this.rawDestructor=_t,!U&&g.baseClass===void 0?C?(this.toWireType=Q,this.destructorFunction=null):(this.toWireType=q,this.destructorFunction=null):this.toWireType=tt}var Ie=(p,g,w)=>{e.hasOwnProperty(p)||pt("Replacing nonexistent public symbol"),e[p].overloadTable!==void 0&&w!==void 0?e[p].overloadTable[w]=g:(e[p]=g,e[p].argCount=w)},Ue=p=>rs.get(p),hn=(p,g,w=[],C=!1)=>{var U=Ue(g),G=U(...w);function $(X){return p[0]=="p"?X>>>0:X}return $(G)},Se=(p,g,w=!1)=>(...C)=>hn(p,g,C,w),kt=(p,g,w=!1)=>{p=ft(p);function C(){if(p.includes("p"))return Se(p,g,w);var G=Ue(g);return G}var U=C();return typeof U!="function"&&L(`unknown function pointer with signature ${p}: ${g}`),U};class $e extends Error{}var Me=p=>{var g=Zc(p),w=ft(g);return oi(g),w},sn=(p,g)=>{var w=[],C={};function U(G){if(!C[G]&&!gt[G]){if(xt[G]){xt[G].forEach(U);return}w.push(G),C[G]=!0}}throw g.forEach(U),new $e(`${p}: `+w.map(Me).join([", "]))};function Ti(p,g,w,C,U,G,$,X,rt,ht,_t,yt,Nt){p>>>=0,g>>>=0,w>>>=0,C>>>=0,U>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,ht>>>=0,_t>>>=0,yt>>>=0,Nt>>>=0,_t=ft(_t),G=kt(U,G),X&&(X=kt($,X)),ht&&(ht=kt(rt,ht)),Nt=kt(yt,Nt);var Bt=ao(_t);Ei(Bt,function(){sn(`Cannot construct ${_t} due to unbound types`,[C])}),Mt([p,g,w],C?[C]:[],Zt=>{var nn;Zt=Zt[0];var ne,ae;C?(ne=Zt.registeredClass,ae=ne.instancePrototype):ae=$i.prototype;var ue=ai(_t,function(..._n){if(Object.getPrototypeOf(this)!==Ae)throw new ie(`Use 'new' to construct ${_t}`);if(Ce.constructor_body===void 0)throw new ie(`${_t} has no accessible constructor`);var bn=Ce.constructor_body[_n.length];if(bn===void 0)throw new ie(`Tried to invoke ctor of ${_t} with invalid number of parameters (${_n.length}) - expected (${Object.keys(Ce.constructor_body).toString()}) parameters instead!`);return bn.apply(this,_n)}),Ae=Object.create(ae,{constructor:{value:ue}});ue.prototype=Ae;var Ce=new oo(_t,ue,Ae,Nt,ne,G,X,ht);Ce.baseClass&&((nn=Ce.baseClass).__derivedClasses??(nn.__derivedClasses=[]),Ce.baseClass.__derivedClasses.push(Ce));var Ke=new xe(_t,Ce,!0,!1,!1),Ye=new xe(_t+"*",Ce,!1,!1,!1),en=new xe(_t+" const*",Ce,!1,!0,!1);return ns[p]={pointerType:Ye,constPointerType:en},Ie(Bt,ue),[Ke,Ye,en]})}var tn=(p,g)=>{for(var w=[],C=0;C<p;C++)w.push(k[g+C*4>>>2>>>0]);return w};function is(p){for(var g=1;g<p.length;++g)if(p[g]!==null&&p[g].destructorFunction===void 0)return!0;return!1}var Ve={ftfn:function(g,w,C,U,G,$,X,rt){return function(ht){var _t=rt(null,ht),yt=C(U,_t),Nt=$(yt);return Nt}},ftf:function(g,w,C,U,G,$,X){return function(){var rt=C(U),ht=$(rt);return ht}},tffn:function(g,w,C,U,G,$,X){return function(){var rt=X(null,this);C(U,rt)}},ttfn:function(g,w,C,U,G,$,X){return function(){var rt=X(null,this),ht=C(U,rt),_t=$(ht);return _t}},ttfnn:function(g,w,C,U,G,$,X,rt){return function(ht){var _t=X(null,this),yt=rt(null,ht),Nt=C(U,_t,yt),Bt=$(Nt);return Bt}},ttfnntnnn:function(g,w,C,U,G,$,X,rt,ht,_t,yt,Nt,Bt){return function(Zt,ne,ae,ue,Ae){var Ce=X(null,this),Ke=rt(null,Zt),Ye=ht(null,ne),en=_t(null,ae),nn=yt(null,ue),_n=Nt(null,Ae),bn=C(U,Ce,Ke,Ye,en,nn,_n);Bt(Ye);var P=$(bn);return P}},tffnt:function(g,w,C,U,G,$,X,rt,ht){return function(_t){var yt=X(null,this),Nt=rt(null,_t);C(U,yt,Nt),ht(Nt)}},tffnnt:function(g,w,C,U,G,$,X,rt,ht,_t){return function(yt,Nt){var Bt=X(null,this),Zt=rt(null,yt),ne=ht(null,Nt);C(U,Bt,Zt,ne),_t(ne)}},ttfnnt:function(g,w,C,U,G,$,X,rt,ht,_t){return function(yt,Nt){var Bt=X(null,this),Zt=rt(null,yt),ne=ht(null,Nt),ae=C(U,Bt,Zt,ne);_t(ne);var ue=$(ae);return ue}},tffnn:function(g,w,C,U,G,$,X,rt){return function(ht){var _t=X(null,this),yt=rt(null,ht);C(U,_t,yt)}},tffnnn:function(g,w,C,U,G,$,X,rt,ht){return function(_t,yt){var Nt=X(null,this),Bt=rt(null,_t),Zt=ht(null,yt);C(U,Nt,Bt,Zt)}},ttfnnn:function(g,w,C,U,G,$,X,rt,ht){return function(_t,yt){var Nt=X(null,this),Bt=rt(null,_t),Zt=ht(null,yt),ne=C(U,Nt,Bt,Zt),ae=$(ne);return ae}},ttfnt:function(g,w,C,U,G,$,X,rt,ht){return function(_t){var yt=X(null,this),Nt=rt(null,_t),Bt=C(U,yt,Nt);ht(Nt);var Zt=$(Bt);return Zt}},ttfnnnnt:function(g,w,C,U,G,$,X,rt,ht,_t,yt,Nt){return function(Bt,Zt,ne,ae){var ue=X(null,this),Ae=rt(null,Bt),Ce=ht(null,Zt),Ke=_t(null,ne),Ye=yt(null,ae),en=C(U,ue,Ae,Ce,Ke,Ye);Nt(Ye);var nn=$(en);return nn}},ftfnn:function(g,w,C,U,G,$,X,rt,ht){return function(_t,yt){var Nt=rt(null,_t),Bt=ht(null,yt),Zt=C(U,Nt,Bt),ne=$(Zt);return ne}},ftftn:function(g,w,C,U,G,$,X,rt,ht,_t){return function(yt,Nt){var Bt=rt(null,yt),Zt=ht(null,Nt),ne=C(U,Bt,Zt);_t(Bt);var ae=$(ne);return ae}},ftfnt:function(g,w,C,U,G,$,X,rt,ht,_t){return function(yt,Nt){var Bt=rt(null,yt),Zt=ht(null,Nt),ne=C(U,Bt,Zt);_t(Zt);var ae=$(ne);return ae}},fffnn:function(g,w,C,U,G,$,X,rt,ht){return function(_t,yt){var Nt=rt(null,_t),Bt=ht(null,yt);C(U,Nt,Bt)}},ttfntn:function(g,w,C,U,G,$,X,rt,ht,_t){return function(yt,Nt){var Bt=X(null,this),Zt=rt(null,yt),ne=ht(null,Nt),ae=C(U,Bt,Zt,ne);_t(Zt);var ue=$(ae);return ue}},ttfnnnn:function(g,w,C,U,G,$,X,rt,ht,_t){return function(yt,Nt,Bt){var Zt=X(null,this),ne=rt(null,yt),ae=ht(null,Nt),ue=_t(null,Bt),Ae=C(U,Zt,ne,ae,ue),Ce=$(Ae);return Ce}},ttfntt:function(g,w,C,U,G,$,X,rt,ht,_t,yt){return function(Nt,Bt){var Zt=X(null,this),ne=rt(null,Nt),ae=ht(null,Bt),ue=C(U,Zt,ne,ae);_t(ne),yt(ae);var Ae=$(ue);return Ae}},ftfnnntn:function(g,w,C,U,G,$,X,rt,ht,_t,yt,Nt,Bt){return function(Zt,ne,ae,ue,Ae){var Ce=rt(null,Zt),Ke=ht(null,ne),Ye=_t(null,ae),en=yt(null,ue),nn=Nt(null,Ae),_n=C(U,Ce,Ke,Ye,en,nn);Bt(en);var bn=$(_n);return bn}},ftfnnnnt:function(g,w,C,U,G,$,X,rt,ht,_t,yt,Nt,Bt){return function(Zt,ne,ae,ue,Ae){var Ce=rt(null,Zt),Ke=ht(null,ne),Ye=_t(null,ae),en=yt(null,ue),nn=Nt(null,Ae),_n=C(U,Ce,Ke,Ye,en,nn);Bt(nn);var bn=$(_n);return bn}},ftfnnnn:function(g,w,C,U,G,$,X,rt,ht,_t,yt){return function(Nt,Bt,Zt,ne){var ae=rt(null,Nt),ue=ht(null,Bt),Ae=_t(null,Zt),Ce=yt(null,ne),Ke=C(U,ae,ue,Ae,Ce),Ye=$(Ke);return Ye}},ftfntn:function(g,w,C,U,G,$,X,rt,ht,_t,yt){return function(Nt,Bt,Zt){var ne=rt(null,Nt),ae=ht(null,Bt),ue=_t(null,Zt),Ae=C(U,ne,ae,ue);yt(ae);var Ce=$(Ae);return Ce}},ftfntnnn:function(g,w,C,U,G,$,X,rt,ht,_t,yt,Nt,Bt){return function(Zt,ne,ae,ue,Ae){var Ce=rt(null,Zt),Ke=ht(null,ne),Ye=_t(null,ae),en=yt(null,ue),nn=Nt(null,Ae),_n=C(U,Ce,Ke,Ye,en,nn);Bt(Ke);var bn=$(_n);return bn}},fff:function(g,w,C,U,G,$,X){return function(){C(U)}}};function Kn(p,g,w,C){let U=[g?"t":"f",w?"t":"f",C?"t":"f"];for(let G=g?1:2;G<p.length;++G){let $=p[G],X="";$.destructorFunction===void 0?X="u":$.destructorFunction===null?X="n":X="t",U.push(X)}return U.join("")}function Zi(p,g,w,C,U,G){var $=g.length;$<2&&L("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var X=g[1]!==null&&w!==null,rt=is(g),ht=!g[0].isVoid,_t=g[0],yt=g[1],Nt=[p,L,C,U,At,_t.fromWireType.bind(_t),yt?.toWireType.bind(yt)],Bt=2;Bt<$;++Bt){var Zt=g[Bt];Nt.push(Zt.toWireType.bind(Zt))}if(!rt)for(var Bt=X?1:2;Bt<g.length;++Bt)g[Bt].destructorFunction!==null&&Nt.push(g[Bt].destructorFunction);var ne=Kn(g,X,ht,G),ae=Ve[ne](...Nt);return ai(p,ae)}var gn=function(p,g,w,C,U,G){p>>>=0,w>>>=0,C>>>=0,U>>>=0,G>>>=0;var $=tn(g,w);U=kt(C,U),Mt([],[p],X=>{X=X[0];var rt=`constructor ${X.name}`;if(X.registeredClass.constructor_body===void 0&&(X.registeredClass.constructor_body=[]),X.registeredClass.constructor_body[g-1]!==void 0)throw new ie(`Cannot register multiple constructors with identical number of parameters (${g-1}) for class '${X.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return X.registeredClass.constructor_body[g-1]=()=>{sn(`Cannot construct ${X.name} due to unbound types`,$)},Mt([],$,ht=>(ht.splice(1,0,null),X.registeredClass.constructor_body[g-1]=Zi(rt,ht,null,U,G),[])),[]})},_r=p=>{p=p.trim();let g=p.indexOf("(");return g===-1?p:p.slice(0,g)},lo=function(p,g,w,C,U,G,$,X,rt,ht){p>>>=0,g>>>=0,C>>>=0,U>>>=0,G>>>=0,$>>>=0;var _t=tn(w,C);g=ft(g),g=_r(g),G=kt(U,G,rt),Mt([],[p],yt=>{yt=yt[0];var Nt=`${yt.name}.${g}`;g.startsWith("@@")&&(g=Symbol[g.substring(2)]),X&&yt.registeredClass.pureVirtualFunctions.push(g);function Bt(){sn(`Cannot call ${Nt} due to unbound types`,_t)}var Zt=yt.registeredClass.instancePrototype,ne=Zt[g];return ne===void 0||ne.overloadTable===void 0&&ne.className!==yt.name&&ne.argCount===w-2?(Bt.argCount=w-2,Bt.className=yt.name,Zt[g]=Bt):(Yi(Zt,g,Nt),Zt[g].overloadTable[w-2]=Bt),Mt([],_t,ae=>{var ue=Zi(Nt,ae,yt,G,$,rt);return Zt[g].overloadTable===void 0?(ue.argCount=w-2,Zt[g]=ue):Zt[g].overloadTable[w-2]=ue,[]}),[]})},zs=function(p,g,w){p>>>=0,g>>>=0,p=ft(p),Mt([],[g],C=>(C=C[0],e[p]=C.fromWireType(w),[]))},Bc=[],Ji=[0,1,,1,null,1,!0,1,!1,1];function co(p){p>>>=0,p>9&&--Ji[p+1]===0&&(Ji[p]=void 0,Bc.push(p))}var Xe={toValue:p=>(p||L(`Cannot use deleted val. handle = ${p}`),Ji[p]),toHandle:p=>{switch(p){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let g=Bc.pop()||Ji.length;return Ji[g]=p,Ji[g+1]=1,g}}}},zc={name:"emscripten::val",fromWireType:p=>{var g=Xe.toValue(p);return co(p),g},toWireType:(p,g)=>Xe.toHandle(g),readValueFromPointer:Dt,destructorFunction:null};function Kh(p){return p>>>=0,j(p,zc)}var uo=(p,g,w)=>{switch(g){case 1:return w?function(C){return this.fromWireType(z[C>>>0])}:function(C){return this.fromWireType(st[C>>>0])};case 2:return w?function(C){return this.fromWireType(y[C>>>1>>>0])}:function(C){return this.fromWireType(b[C>>>1>>>0])};case 4:return w?function(C){return this.fromWireType(B[C>>>2>>>0])}:function(C){return this.fromWireType(k[C>>>2>>>0])};default:throw new TypeError(`invalid integer width (${g}): ${p}`)}};function jh(p){return p===0?"object":p===1?"number":"string"}function Qh(p,g,w,C,U){p>>>=0,g>>>=0,w>>>=0,g=ft(g);let G=jh(U);switch(G){case"object":{let ht=function(){};ht.values={},j(p,{name:g,constructor:ht,valueType:G,fromWireType:function(_t){return this.constructor.values[_t]},toWireType:(_t,yt)=>yt.value,readValueFromPointer:uo(g,w,C),destructorFunction:null}),Ei(g,ht);break}case"number":{var $={};j(p,{name:g,keysMap:$,valueType:G,fromWireType:ht=>ht,toWireType:(ht,_t)=>_t,readValueFromPointer:uo(g,w,C),destructorFunction:null}),Ei(g,$),delete e[g].argCount;break}case"string":{var X={},rt={},$={};j(p,{name:g,valuesMap:X,reverseMap:rt,keysMap:$,valueType:G,fromWireType:function(_t){return this.reverseMap[_t]},toWireType:function(_t,yt){return this.valuesMap[yt]},readValueFromPointer:uo(g,w,C),destructorFunction:null}),Ei(g,$),delete e[g].argCount;break}}}var kc=(p,g)=>{var w=gt[p];return w===void 0&&L(`${g} has unknown type ${Me(p)}`),w};function td(p,g,w){p>>>=0,g>>>=0;var C=kc(p,"enum");switch(g=ft(g),C.valueType){case"object":{var U=C.constructor,G=Object.create(C.constructor.prototype,{value:{value:w},constructor:{value:ai(`${C.name}_${g}`,function(){})}});U.values[w]=G,U[g]=G;break}case"number":{C.keysMap[g]=w;break}case"string":{C.valuesMap[g]=w,C.reverseMap[w]=g,C.keysMap[g]=g;break}}}var ed=(p,g)=>{switch(g){case 4:return function(w){return this.fromWireType(J[w>>>2>>>0])};case 8:return function(w){return this.fromWireType(at[w>>>3>>>0])};default:throw new TypeError(`invalid float width (${g}): ${p}`)}},nd=function(p,g,w){p>>>=0,g>>>=0,w>>>=0,g=ft(g),j(p,{name:g,fromWireType:C=>C,toWireType:(C,U)=>U,readValueFromPointer:ed(g,w),destructorFunction:null})};function id(p,g,w,C,U,G,$,X){p>>>=0,w>>>=0,C>>>=0,U>>>=0,G>>>=0;var rt=tn(g,w);p=ft(p),p=_r(p),U=kt(C,U,$),Ei(p,function(){sn(`Cannot call ${p} due to unbound types`,rt)},g-1),Mt([],rt,ht=>{var _t=[ht[0],null].concat(ht.slice(1));return Ie(p,Zi(p,_t,null,U,G,$),g-1),[]})}var rd=function(p,g,w,C,U){p>>>=0,g>>>=0,w>>>=0,g=ft(g);let G=C===0,$=rt=>rt;if(G){var X=32-8*w;$=rt=>rt<<X>>>X,U=$(U)}j(p,{name:g,fromWireType:$,toWireType:(rt,ht)=>ht,readValueFromPointer:ct(g,w,C!==0),destructorFunction:null})},sd=(p,g,w)=>{let C=(U,G)=>{let $=0;return{next(){if($>=U)return{done:!0};let X=$;return $++,{value:G(X),done:!1}},[Symbol.iterator](){return this}}};p[Symbol.iterator]||(p[Symbol.iterator]=function(){let U=this[g]();return C(U,G=>this[w](G))})},ad=function(p,g,w,C){p>>>=0,g>>>=0,w>>>=0,C>>>=0,w=ft(w),C=ft(C),Mt([],[p,g],U=>{let G=U[0];return sd(G.registeredClass.instancePrototype,w,C),[]})};function od(p,g,w){p>>>=0,w>>>=0;var C=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],U=C[g];function G($){var X=k[$>>>2>>>0],rt=k[$+4>>>2>>>0];return new U(z.buffer,rt,X)}w=ft(w),j(p,{name:w,fromWireType:G,readValueFromPointer:G},{ignoreDuplicateRegistrations:!0})}var ld=Object.assign({optional:!0},zc);function cd(p,g){p>>>=0,g>>>=0,j(p,ld)}var ud=(p,g,w,C)=>{if(w>>>=0,!(C>0))return 0;for(var U=w,G=w+C-1,$=0;$<p.length;++$){var X=p.codePointAt($);if(X<=127){if(w>=G)break;g[w++>>>0]=X}else if(X<=2047){if(w+1>=G)break;g[w++>>>0]=192|X>>6,g[w++>>>0]=128|X&63}else if(X<=65535){if(w+2>=G)break;g[w++>>>0]=224|X>>12,g[w++>>>0]=128|X>>6&63,g[w++>>>0]=128|X&63}else{if(w+3>=G)break;g[w++>>>0]=240|X>>18,g[w++>>>0]=128|X>>12&63,g[w++>>>0]=128|X>>6&63,g[w++>>>0]=128|X&63,$++}}return g[w>>>0]=0,w-U},hd=(p,g,w)=>ud(p,st,g,w),dd=p=>{for(var g=0,w=0;w<p.length;++w){var C=p.charCodeAt(w);C<=127?g++:C<=2047?g+=2:C>=55296&&C<=57343?(g+=4,++w):g+=3}return g},Vc=globalThis.TextDecoder&&new TextDecoder,Hc=(p,g,w,C)=>{var U=g+w;if(C)return U;for(;p[g]&&!(g>=U);)++g;return g},fd=(p,g=0,w,C)=>{g>>>=0;var U=Hc(p,g,w,C);if(U-g>16&&p.buffer&&Vc)return Vc.decode(p.subarray(g,U));for(var G="";g<U;){var $=p[g++];if(!($&128)){G+=String.fromCharCode($);continue}var X=p[g++]&63;if(($&224)==192){G+=String.fromCharCode(($&31)<<6|X);continue}var rt=p[g++]&63;if(($&240)==224?$=($&15)<<12|X<<6|rt:$=($&7)<<18|X<<12|rt<<6|p[g++]&63,$<65536)G+=String.fromCharCode($);else{var ht=$-65536;G+=String.fromCharCode(55296|ht>>10,56320|ht&1023)}}return G},pd=(p,g,w)=>(p>>>=0,p?fd(st,p,g,w):"");function md(p,g){p>>>=0,g>>>=0,g=ft(g);var w=!0;j(p,{name:g,fromWireType(C){var U=k[C>>>2>>>0],G=C+4,$;if(w)$=pd(G,U,!0);else{$="";for(var X=0;X<U;++X)$+=String.fromCharCode(st[G+X>>>0])}return oi(C),$},toWireType(C,U){U instanceof ArrayBuffer&&(U=new Uint8Array(U));var G,$=typeof U=="string";$||ArrayBuffer.isView(U)&&U.BYTES_PER_ELEMENT==1||L("Cannot pass non-string to std::string"),w&&$?G=dd(U):G=U.length;var X=mo(4+G+1),rt=X+4;if(k[X>>>2>>>0]=G,$)if(w)hd(U,rt,G+1);else for(var ht=0;ht<G;++ht){var _t=U.charCodeAt(ht);_t>255&&(oi(X),L("String has UTF-16 code units that do not fit in 8 bits")),st[rt+ht>>>0]=_t}else st.set(U,rt>>>0);return C!==null&&C.push(oi,X),X},readValueFromPointer:Dt,destructorFunction(C){oi(C)}})}var Gc=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,gd=(p,g,w)=>{var C=p>>>1,U=Hc(b,C,g/2,w);if(U-C>16&&Gc)return Gc.decode(b.subarray(C>>>0,U>>>0));for(var G="",$=C;$<U;++$){var X=b[$>>>0];G+=String.fromCharCode(X)}return G},_d=(p,g,w)=>{if(w??(w=2147483647),w<2)return 0;w-=2;for(var C=g,U=w<p.length*2?w/2:p.length,G=0;G<U;++G){var $=p.charCodeAt(G);y[g>>>1>>>0]=$,g+=2}return y[g>>>1>>>0]=0,g-C},vd=p=>p.length*2,xd=(p,g,w)=>{for(var C="",U=p>>>2,G=0;!(G>=g/4);G++){var $=k[U+G>>>0];if(!$&&!w)break;C+=String.fromCodePoint($)}return C},yd=(p,g,w)=>{if(g>>>=0,w??(w=2147483647),w<4)return 0;for(var C=g,U=C+w-4,G=0;G<p.length;++G){var $=p.codePointAt(G);if($>65535&&G++,B[g>>>2>>>0]=$,g+=4,g+4>U)break}return B[g>>>2>>>0]=0,g-C},Md=p=>{for(var g=0,w=0;w<p.length;++w){var C=p.codePointAt(w);C>65535&&w++,g+=4}return g};function Sd(p,g,w){p>>>=0,g>>>=0,w>>>=0,w=ft(w);var C,U,G;g===2?(C=gd,U=_d,G=vd):(C=xd,U=yd,G=Md),j(p,{name:w,fromWireType:$=>{var X=k[$>>>2>>>0],rt=C($+4,X*g,!0);return oi($),rt},toWireType:($,X)=>{typeof X!="string"&&L(`Cannot pass non-string to C++ string type ${w}`);var rt=G(X),ht=mo(4+rt+g);return k[ht>>>2>>>0]=rt/g,U(X,ht+4,rt+g),$!==null&&$.push(oi,ht),ht},readValueFromPointer:Dt,destructorFunction($){oi($)}})}function bd(p,g,w,C,U,G){p>>>=0,g>>>=0,w>>>=0,C>>>=0,U>>>=0,G>>>=0,zt[p]={name:ft(g),rawConstructor:kt(w,C),rawDestructor:kt(U,G),fields:[]}}function wd(p,g,w,C,U,G,$,X,rt,ht){p>>>=0,g>>>=0,w>>>=0,C>>>=0,U>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,ht>>>=0,zt[p].fields.push({fieldName:ft(g),getterReturnType:w,getter:kt(C,U),getterContext:G,setterArgumentType:$,setter:kt(X,rt),setterContext:ht})}var Ed=function(p,g){p>>>=0,g>>>=0,g=ft(g),j(p,{isVoid:!0,name:g,fromWireType:()=>{},toWireType:(w,C)=>{}})};function Td(p,g){p>>>=0,g>>>=0,p=Xe.toValue(p),g=Xe.toValue(g),p.set(g)}var ho=[],Ad=p=>{var g=ho.length;return ho.push(p),g},Cd=(p,g)=>{for(var w=new Array(p),C=0;C<p;++C)w[C]=kc(k[g+C*4>>>2>>>0],`parameter ${C}`);return w},Rd=(p,g,w)=>{var C=[],U=p(C,w);return C.length&&(k[g>>>2>>>0]=Xe.toHandle(C)),U},Pd={},Wc=p=>{var g=Pd[p];return g===void 0?ft(p):g},Id=function(p,g,w){g>>>=0;var C=8,[U,...G]=Cd(p,g),$=U.toWireType.bind(U),X=G.map(yt=>yt.readValueFromPointer.bind(yt));p--;var rt=new Array(p),ht=(yt,Nt,Bt,Zt)=>{for(var ne=0,ae=0;ae<p;++ae)rt[ae]=X[ae](Zt+ne),ne+=C;var ue;switch(w){case 0:ue=Xe.toValue(yt).apply(null,rt);break;case 2:ue=Reflect.construct(Xe.toValue(yt),rt);break;case 3:ue=rt[0];break;case 1:ue=Xe.toValue(yt)[Wc(Nt)](...rt);break}return Rd($,Bt,ue)},_t=`methodCaller<(${G.map(yt=>yt.name)}) => ${U.name}>`;return Ad(ai(_t,ht))};function Ld(p,g){return p>>>=0,g>>>=0,p=Xe.toValue(p),g=Xe.toValue(g),p==g}function Dd(p,g){return p>>>=0,g>>>=0,p=Xe.toValue(p),g=Xe.toValue(g),Xe.toHandle(p[g])}function Ud(p){p>>>=0,p>9&&(Ji[p+1]+=1)}function Nd(p,g,w,C,U){return p>>>=0,g>>>=0,w>>>=0,C>>>=0,U>>>=0,ho[p](g,w,C,U)}function Fd(p){return p>>>=0,Xe.toHandle(Wc(p))}function Od(){return Xe.toHandle({})}function Bd(p){p>>>=0;var g=Xe.toValue(p);At(g),co(p)}function zd(p,g,w){p>>>=0,g>>>=0,w>>>=0,p=Xe.toValue(p),g=Xe.toValue(g),w=Xe.toValue(w),p[g]=w}var kd=()=>4294901760,Vd=(p,g)=>Math.ceil(p/g)*g,Hd=p=>{var g=ks.buffer.byteLength,w=(p-g+65535)/65536|0;try{return ks.grow(w),Et(),1}catch{}};function Gd(p){p>>>=0;var g=st.length,w=kd();if(p>w)return!1;for(var C=1;C<=4;C*=2){var U=g*(1+.2/C);U=Math.min(U,p+100663296);var G=Math.min(w,Vd(Math.max(p,U),65536)),$=Hd(G);if($)return!0}return!1}var Wd=(p,g)=>{if(Ki)for(var w=p;w<p+g;w++){var C=Ue(w);C&&Ki.set(C,w)}},Ki,Xd=p=>(Ki||(Ki=new WeakMap,Wd(0,rs.length)),Ki.get(p)||0),fo=[],qd=()=>fo.length?fo.pop():rs.grow(1),po=(p,g)=>rs.set(p,g),Xc=p=>{let g=p.length;return[g%128|128,g>>7,...p]},$d={i:127,p:127,j:126,f:125,d:124,e:111},qc=p=>Xc(Array.from(p,g=>{var w=$d[g];return w})),Yd=(p,g)=>{var w=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Xc([1,96,...qc(g.slice(1)),...qc(g[0]==="v"?"":g[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),C=new WebAssembly.Module(w),U=new WebAssembly.Instance(C,{e:{f:p}}),G=U.exports.f;return G},$c=(p,g)=>{var w=Xd(p);if(w)return w;var C=qd();try{po(C,p)}catch(G){if(!(G instanceof TypeError))throw G;var U=Yd(p,g);po(C,U)}return Ki.set(p,C),C},Yc=p=>{Ki.delete(Ue(p)),po(p,null),fo.push(p)};if(Os(),ee(),e.noExitRuntime&&(Xt=e.noExitRuntime),e.print&&(d=e.print),e.printErr&&(T=e.printErr),e.wasmBinary&&(S=e.wasmBinary),e.arguments&&(l=e.arguments),e.thisProgram&&(c=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.addFunction=$c,e.removeFunction=Yc;var Zc,mo,oi,Zd,Jd,ks,rs;function Kd(p){Zc=p.L,mo=p.N,oi=p.O,Zd=ks=p.J,Jd=rs=p.M}var jd={q:ut,C:ot,l:Wt,x:It,F:Lt,i:Ti,k:gn,a:lo,I:zs,D:Kh,A:Qh,z:td,w:nd,c:id,j:rd,n:ad,d:od,o:cd,E:md,s:Sd,m:bd,h:wd,G:Ed,r:Td,g:Id,b:co,p:Ld,H:Dd,y:Ud,f:Nd,t:Fd,u:Od,e:Bd,v:zd,B:Gd};function Qd(p){p=Object.assign({},p);var g=C=>U=>C(U)>>>0,w=C=>()=>C()>>>0;return p.L=g(p.L),p.N=g(p.N),p._emscripten_stack_alloc=g(p._emscripten_stack_alloc),p.emscripten_stack_get_current=w(p.emscripten_stack_get_current),p}function tf(){Ft();function p(){e.calledRun=!0,!R&&(Vt(),D?.(e),e.onRuntimeInitialized?.(),Ht())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),p()},1)):p()}var ji;return ji=await Rt(),tf(),K?t=e:t=new Promise((p,g)=>{D=p,I=g}),t}var Lh=lv;var cv=Math.PI/180,{sin:Is,cos:Ls,tan:Ov,atan2:Bv,asin:zv,max:kv,min:Vv,abs:Hv}=Math;function mn(i){let t=Date.parse(i+"T12:00Z"),e=new Date(t).getUTCFullYear(),n=Date.UTC(e,0,1,12),r=2*Math.PI*(t-n)/(Date.UTC(e+1,0,1,12)-n);return(.006918-.399912*Ls(r)+.070257*Is(r)-.006758*Ls(2*r)+907e-6*Is(2*r)-.002697*Ls(3*r)+.00148*Is(3*r))/cv}function Ic(i,t,e,n){let r=Number(i.slice(0,4)),s=Date.UTC(r,0,1),a=Date.parse(i+"T00:00Z"),o=2*Math.PI*(a-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*Ls(o)-.032077*Is(o)-.014615*Ls(2*o)-.040849*Is(2*o)),c=new Date(a+Math.round(t-4*e-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:n,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var Ja=class extends Zr{constructor(){super();let t=new hr;t.deleteAttribute("uv");let e=new dr({side:ln}),n=new dr,r=new Va(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Pe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Pe(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Pe(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Pe(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Pe(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Pe(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new Pe(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let _=new Pe(t,jr(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);let m=new Pe(t,jr(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let v=new Pe(t,jr(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let x=new Pe(t,jr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let h=new Pe(t,jr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Pe(t,jr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function jr(i){let t=new Un;return t.color.setScalar(i),t}globalThis.solarCamera=function(i,t,e,{min:n=.4,max:r=4,low:s=-1.42,high:a=1.42,joint:o,pan:l,home:c}={}){let u=(N,D,I)=>Math.max(D,Math.min(N,I)),f=t.active,_=!1,m=null,v=null,x=0,h=1,d,T=()=>{let[N,D]=f.values();return N&&D?Math.hypot(N.x-D.x,N.y-D.y):0},S=()=>{_=!1,f.clear(),m=v=null,i.style.cursor="grab",e()};i.style.touchAction="none",i.style.cursor="grab",i.addEventListener("pointerdown",N=>{N.button===2||f.size>=2||(i.setPointerCapture(N.pointerId),f.set(N.pointerId,{x:N.clientX,y:N.clientY}),i.style.cursor="grabbing",f.size===2?(_=!0,v=m=null,x=T(),h=t.magnify):v={x:N.clientX,y:N.clientY,t:N.timeStamp})}),i.addEventListener("pointermove",N=>{let D=f.get(N.pointerId);if(!D)return;let I=N.clientX,z=N.clientY,st=I-D.x,y=z-D.y;if(f.set(N.pointerId,{x:I,y:z}),_){if(f.size<2)return;if(x<12){x=T(),h=t.magnify;return}t.magnify=u(h*T()/x,n,r)}else{v&&Math.hypot(I-v.x,z-v.y)>6&&(v=m=null);let b=o?.();if(b&&b!=="camera"){let B=document.querySelector('[data-joint="'+b+'"]');B&&(B.value=String(+B.value+(st-y)*.5),B.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(N.buttons===4||N.shiftKey||t.fixed))t.panX=u(t.panX+st,-i.clientWidth*.75,i.clientWidth*.75),t.panY=u(t.panY+y,-i.clientHeight*.75,i.clientHeight*.75);else{let B=u(2.6/Math.max(1,i.clientWidth),.003,.007);t.yaw-=u(st,-60,60)*B,t.pitch=u(t.pitch+u(y,-60,60)*B,s,a)}}e()});function R(N){f.delete(N.pointerId)&&(N.type==="pointerup"&&v&&!_&&N.timeStamp-v.t<230&&Math.hypot(N.clientX-v.x,N.clientY-v.y)<7?m&&N.timeStamp-m.t<300&&Math.hypot(v.x-m.x,v.y-m.y)<24?(c?.(),m=null):m=v:m=null,v=null,f.size||(_=!1,i.style.cursor="grab"),e())}for(let N of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(N,R);return window.addEventListener("blur",S),i.addEventListener("wheel",N=>{N.preventDefault(),t.wheeling=!0,clearTimeout(d),d=setTimeout(()=>{t.wheeling=!1,e()},140),t.magnify=u(t.magnify*Math.exp(-u(N.deltaY,-240,240)*.0012),n,r),e()},{passive:!1}),window.ResizeObserver?(t.observer=new ResizeObserver(()=>e()),t.observer.observe(i)):window.addEventListener("resize",e),t};function Dh(i,t){let e={active:new Map,pending:0};function n(){e.pending||(e.pending=requestAnimationFrame(()=>{e.pending=0,t(e)}))}return e.home=()=>{Object.assign(e,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),n()},e.home(),globalThis.solarCamera(i,e,n,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:e.home}),i.addEventListener("keydown",r=>{r.key==="0"&&e.home(),["+","-"].includes(r.key)&&(e.magnify=Math.max(.32,Math.min(8,e.magnify*(r.key==="+"?1.2:.83)))),n()}),e}var Nn=i=>new V(...i),uv=new V(0,1,0),hv=2*Math.PI,Uh=(i,t,e)=>Math.max(t,Math.min(i,e));function dv(i,t,e,n,r,s,a){let o=os(t,a),l=new Uint8Array(e*e),c=new Uint8Array(e*e),u=e/n;for(let[f,_,m]of o){if(_<=0){for(let v=0;v<l.length;v++)l[v]++;continue}c.fill(0);for(let{points:v,indices:x}of i){let h=new Float32Array(v.length);for(let d=0;d<v.length;d+=3)h[d]=(v[d]-v[d+1]*f/_-r)*u+e/2,h[d+1]=(v[d+2]-v[d+1]*m/_-s)*u+e/2;for(let d=0;d<x.length;d+=3){let T=3*x[d],S=3*x[d+1],R=3*x[d+2];h[T+1]>h[S+1]&&([T,S]=[S,T]),h[S+1]>h[R+1]&&([S,R]=[R,S]),h[T+1]>h[S+1]&&([T,S]=[S,T]);let N=h[T+1],D=h[S+1],I=h[R+1];if(!(I<=0||N>=e||N===I))for(let z=Math.max(0,Math.ceil(N-.5));z<Math.min(e,I-.5);z++){let st=z+.5,y=st<D?T:S,b=st<D?S:R,B=h[T]+(st-N)*(h[R]-h[T])/(I-N),k=h[y]+(st-h[y+1])*(h[b]-h[y])/(h[b+1]-h[y+1]),J=Math.max(0,Math.ceil(Math.min(B,k)-.5)),at=Math.min(e,Math.ceil(Math.max(B,k)-.5));J<at&&c.fill(1,z*e+J,z*e+at)}}}for(let v=0;v<l.length;v++)l[v]+=c[v]}return l}function mr(i,t=.34,e=.76){return new dr({color:i,roughness:t,metalness:e,side:fn})}function Lc(i){for(let t of[...i.children])t.geometry?.dispose(),t.material?.dispose(),i.remove(t)}function Gi(i,t,e,n){let r=new Pe(t,e);return r.position.copy(Nn(n)),i.add(r),r}function Hi(i,t,e,n,r,s,a=48){let o=Nn(t),l=Nn(e),c=l.clone().sub(o),u=Gi(i,new ws(r,n,c.length(),a),mr(s),o.add(l).multiplyScalar(.5).toArray());return u.quaternion.setFromUnitVectors(uv,c.normalize()),u}function fv(i){let t=i.geometry,e=t.attributes.position.clone().applyMatrix4(i.matrixWorld).array;return{points:e,indices:t.index?.array||Uint32Array.from({length:e.length/3},(n,r)=>r),color:i.material.color}}function Nh(i){let t=new Zr,e=new $r(-1,1,1,-1,.01,1e4),n,r;if(i.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){n=new Ua({canvas:i,antialias:!0,preserveDrawingBuffer:!0});let mt=new Ja,Gt=new Yr(n);t.environment=Gt.fromScene(mt,.04).texture,mt.dispose(),Gt.dispose(),t.environmentIntensity=.75,n.toneMapping=vc,n.toneMappingExposure=1.04}else r=i.getContext("2d");let s=new za(16775404,9008482,.9),a=new Cs(16770747,3),o=new Cs(13891327,2.4);o.position.set(-1,1,-2);let l=new Qn,c=new Qn,u=new Qn;t.add(l,c,u,s,a,o);let f=document.createElement("canvas");f.width=f.height=512;let _=new bs(f);_.colorSpace=An;let m=new Un({map:_,side:fn,toneMapped:!1}),v=mr(8873025),x,h,d,T=!1,S=document.createElement("canvas"),R=S.getContext("2d"),N=i.clientWidth<500?1152:1536;S.width=S.height=N;let D=new bs(S);D.colorSpace=An,D.anisotropy=4;let I=Gi(t,new qr(1,1),new Un({map:D,toneMapped:!1,side:fn}),[0,0,0]);I.rotation.x=-Math.PI/2,t.background=new me(1449504);let z=Dh(i,Tt),st,y,b,B="scene",k=[],J=new V,at=150,Z,lt,K,Et,Ft=!1,Vt,Ht=12683846,qt=1516327;function et(mt,Gt,Ct){st=mt,y=Gt,Vt=Ct,Lc(l);let $t=new un;$t.setAttribute("position",new pn(Gt.points,3)),$t.setIndex(new pn(Gt.indices,1));let Rt=$t.toNonIndexed();Rt.computeVertexNormals(),$t.dispose();let re=new me(Ct),F=[],ye=Rt.attributes.position;for(let Kt=0;Kt<ye.count;Kt+=3){let Xt=[Kt,Kt+1,Kt+2].every(M=>Math.hypot(ye.getY(M),ye.getZ(M))>mt.radius*.998)||[Kt,Kt+1,Kt+2].every(M=>Math.abs(ye.getX(M))>mt.length/2-.001)||[Kt,Kt+1,Kt+2].every(M=>ye.getY(M)<.001),A=re.clone().multiplyScalar(Xt?1.38:.055);for(let M=0;M<3;M++)F.push(A.r,A.g,A.b)}Rt.setAttribute("color",new ke(F,3));let ce=mr(16777215,.34,.54);ce.vertexColors=!0,ce.envMapIntensity=.48,Gi(l,Rt,ce,[0,0,0]);let te=mt.radius,Jt=mt.length/2;for(let Kt of[-1,1]){let Xt=Gi(l,new Ts(te*.29,te*.014,8,42),mr(Ht),[Kt*(Jt+.025),te*.435,0]);Xt.rotation.y=Math.PI/2;for(let A=0;A<12;A++){let M=hv*A/12,W=it=>[Kt*(Jt+.04),te*(.435+it*Math.cos(M)),te*it*Math.sin(M)];Hi(l,W(.325),W(.38),te*.009,te*.009,Ht,6)}Hi(l,[Kt*Jt,te*.435,0],[Kt*(Jt+.065),te*.435,0],te*.14,te*.14,Ht,32);for(let[A,M,W]of[[.06,.08,Ht],[.17,.022,15977348]]){let it=Kt*(Jt-te*A),ut=new ws(te*1.013,te*1.013,M*te,80,1,!1,-Math.PI/2,Math.PI);Gi(l,ut,mr(W,.25),[it,0,0]).rotation.set(-Math.PI/2,0,Math.PI/2)}}}function dt(mt,Gt,Ct,$t){(Gt!==y||Vt!==$t.finish)&&et(mt,Gt,$t.finish),b=Ct,b.references=$t.references,B=$t.view,z.fixed=B==="shadow"||B==="sun",Ft=$t.explode,Lc(c),Lc(u);let Rt=mt.radius,re=mt.length,F=[[1,0,0],[0,1,0],[0,0,1]].map(pt=>Nn(Ct.forward(pt)));l.quaternion.setFromRotationMatrix(new Fe().makeBasis(...F));let ye=F[0].y>=0?-1:1,ce=Math.min(...[0,1].map(pt=>pt*F[1].y))-Math.abs(F[2].y),te=JSON.stringify([$t.receiver,F,re]);if(T=$t.follow,d!==te&&(h&&t.remove(h),x?.dispose(),h=null,x=qa($t.receiver,mt,Ct),d=te,x)){let pt=Wt=>Ct.inverse(Wt);(x.vertices.some(Wt=>{let[ft,ie,L]=pt(Wt);return Math.abs(ft)<re/2&&ie>=0&&Math.hypot(ie,L)<Rt})||$t.receiver.r<=Rt&&["coax","spiral"].includes($t.receiver.kind))&&(x.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),h=new Pe(x.g,[m,v]),t.add(h),v.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[$t.receiver.material]),v.transparent=m.transparent=$t.receiver.finish==="Transl\xFAcido",v.opacity=m.opacity=v.transparent?.65:1,v.roughness=$t.receiver.finish==="Mate"?.84:.32,v.metalness=$t.receiver.material==="Cer\xE1mica"?.05:.52}let Jt=Math.max(x?1-x.minY:0,Math.abs(F[0].y)*re/2+Rt*(1.55-ce))+$t.lift;lt=new V(0,Jt,0),l.position.copy(lt),h&&h.position.copy(lt),Ft&&(l.position.y+=Rt*1.25);let Kt=lt.clone().addScaledVector(F[0],ye*re/2).addScaledVector(F[1],Rt*.38),Xt=Kt.clone().addScaledVector(F[0],ye*Rt*.55),A=pt=>[Xt.x,pt,Xt.z];Hi(c,A(0),A(Rt*.15),Rt*1.12,Rt*1.12,qt),Hi(c,A(Rt*.15),A(Rt*.19),Rt*1.1,Rt*1.08,Ht),Hi(c,A(Rt*.19),A(Rt*.32),Rt*1.07,Rt*.91,2699571),Hi(c,A(Rt*.32),A(Rt*.4),Rt*.42,Rt*.34,Ht),Hi(c,A(Rt*.4),A(Xt.y),Rt*.24,Rt*.14,qt),Hi(c,Kt.toArray(),Xt.toArray(),Rt*.22,Rt*.24,Ht),Gi(c,new Es(Rt*.28,32,18),mr(Ht,.22),Xt.toArray());let M=Gi(c,new Ts(Rt*.74,.19,8,72),mr(Ht),A(Rt*.325));if(M.rotation.x=Math.PI/2,a.position.copy(Nn(Ct.world)).multiplyScalar(200),a.intensity=Ct.alt>0?3.5:0,t.updateMatrixWorld(!0),k=[...l.children,...c.children].map(fv),h){let pt=h.geometry.attributes.position.clone().applyMatrix4(h.matrixWorld).array;k.push({points:pt,indices:h.geometry.index.array,color:v.color,wall:!0}),Rh(x,k,Ct,lt,f,$t.fast),_.needsUpdate=!0}let W=Nn(Ct.world),it=pt=>pt.clone().addScaledVector(W,-pt.y/W.y);Z=Ct.alt>.5?it(lt):new V;let ut=new Xn;for(let pt of[lt,Z,new V,Xt])ut.expandByPoint(pt);let ot=new Xn;for(let pt of[-re/2,re/2])for(let Mt of[-Rt,Rt]){let Wt=lt.clone().addScaledVector(F[0],pt).addScaledVector(F[2],Mt);ut.expandByPoint(Wt),ut.expandByPoint(Wt.clone().addScaledVector(F[1],Rt)),Ct.alt>2&&ot.expandByPoint(it(Wt))}Ct.alt>2&&ut.union(ot),J=ut.getCenter(new V);let zt=ut.getSize(new V);if(at=Math.max(zt.x,zt.z,zt.y,re)*1.09,B==="detail"&&(J=lt.clone().addScaledVector(F[1],Rt*.4),at=re*1.1),B==="shadow"&&Ct.alt>2){J=Z.clone();let pt=ot.getSize(new V);at=Math.max(pt.x,pt.z,Rt*2)*1.12}if(Et=J.clone(),Et.y=0,K=at*2.45,B==="scene"&&(J=lt.clone().multiplyScalar(.5),at=Math.max(re*2,Jt*2),Et=J.clone(),Et.y=0,K=Math.max(at*3.2,...Ct.references.filter(pt=>pt.alt>=12).map(pt=>2.35*(Jt+re/2+Rt)/pt.world[1]))),B==="scene"&&T&&!h&&Ct.alt>0&&(Et.copy(Z).multiplyScalar(.5),Et.y=0,K=Math.max(K,2.4*Z.length()+re*2),at=Math.max(at,Z.length())),B==="scene"&&h&&(K=Math.max(K,Math.max(...x.vertices.map(pt=>Nn(pt).length()))*3)),$t.rays&&Ct.alt>0&&!Ft){let pt=0,Mt=0;for(let Wt of mt.cells){let ft=Qi(mt,Wt,Ct.local);if(ft.open?pt>=16:Mt>=5)continue;ft.open?pt++:Mt++;let ie=lt.clone().add(Nn(Ct.forward([Wt.x,0,Wt.z]))),L=ft.open&&x?.trace(ie.clone().sub(lt),W.clone().negate()),wt=L?L.point.clone().add(lt):ft.open?it(ie):ie,j=ie.clone().addScaledVector(W,ft.open?Rt*2.35:ft.end/Math.max(.001,Ct.local[1])),ct=new Oa(new un().setFromPoints([j,wt]),new Ss({color:ft.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ct.renderOrder=5,u.add(ct),ft.open&&Gi(u,new Es(.31,8,6),new Un({color:16757557}),wt)}}let Dt=$t.fast?1:7,le=Ct.alt>0?dv(k,Ct.world,N,K,Et.x,Et.z,Dt):null,gt=R.createImageData(N,N),xt=gt.data,Pt=327;for(let pt=0;pt<N*N;pt++){let Mt=pt%N/N-.5,Wt=Math.floor(pt/N)/N-.5;Pt=Pt*16807%2147483647;let ft=(Pt/2147483647*7-3.5)*Uh((.5-Math.max(Math.abs(Mt),Math.abs(Wt)))*22,0,1),ie=le?1-le[pt]/Dt:0,L=(le?1:0)+Uh((.5-Math.max(Math.abs(Mt),Math.abs(Wt)))*22,0,1)*(ie-(le?1:0)+.012*Math.sin(75*Mt+12*Wt));xt[4*pt]=38+190*L+ft,xt[4*pt+1]=42+171*L+ft,xt[4*pt+2]=41+143*L+ft,xt[4*pt+3]=255}return R.putImageData(gt,0,0),D.wrapS=D.wrapT=_i,I.position.copy(Et),I.scale.set(K,K,1),t.background.set(Ct.alt>0?14996920:2501161),D.needsUpdate=!0,Tt(),{receptor:x,height:Jt,check:x&&!$t.fast?$a(x,mt,Ct):null}}function Tt(){if(!st||!i.clientWidth||!i.clientHeight)return;if(B==="flat"&&x){let W=document.getElementById("unfold");W.width=f.width,W.height=f.height,W.getContext("2d").drawImage(f,0,0),W.style.aspectRatio=x.width+"/"+x.height;return}let mt=i.clientWidth,Gt=i.clientHeight,Ct=mt/Gt,{yaw:$t,pitch:Rt}=z,re=new V(Math.sin($t)*Math.cos(Rt),Math.sin(Rt),Math.cos($t)*Math.cos(Rt));B==="shadow"&&re.set(0,1,1e-5),B==="sun"&&(re=Nn(b.world)),I.visible=B!=="sun",e.up.set(0,1,0),B==="shadow"&&e.up.set(...st.seasonal?[-1,0,0]:[0,0,-1]),e.position.copy(J).addScaledVector(re,at*3),e.lookAt(J),e.updateMatrixWorld();let F=new Xn,ye=new V,ce=Nn(b.world),te=W=>F.expandByPoint(W.clone().applyMatrix4(e.matrixWorldInverse));for(let W of k.slice(0,B==="detail"||B==="shadow"?1:k.length)){let it=W.points;for(let ut=0;ut<it.length;ut+=3)ye.fromArray(it,ut),B!=="shadow"&&te(ye),B==="shadow"&&b.alt>2&&te(ye.addScaledVector(ce,-ye.y/ce.y))}if(B==="scene"&&!h)for(let W of T?[b]:b.references.slice(0,1)){if(W.alt<=(T?0:12))continue;let it=Nn(W.world),ut=k[0].points;for(let ot=0;ot<ut.length;ot+=3)ye.fromArray(ut,ot),te(ye.addScaledVector(it,-ye.y/Math.max(it.y,.045)))}F.isEmpty()&&te(J);let Jt=F.getSize(new V),Kt=F.getCenter(new V),Xt=Math.max(st.radius*1.6,Jt.x/Ct,Jt.y)*1.09/z.magnify,A=Kt.x-z.panX*Xt/Gt,M=Kt.y+z.panY*Xt/Gt;if(Object.assign(e,{left:A-Xt*Ct/2,right:A+Xt*Ct/2,top:M+Xt/2,bottom:M-Xt/2}),e.updateProjectionMatrix(),e.updateMatrixWorld(),h&&(h.visible=B!=="shadow"),l.visible=c.visible=B!=="shadow",u.visible=B==="scene",n)n.setPixelRatio(z.active.size?1:Math.min(devicePixelRatio,2)),n.setSize(mt,Gt,!1),n.render(t,e);else{i.width=mt,i.height=Gt;let W=xt=>{let Pt=xt.project(e);return[(1+Pt.x)*mt/2,(1-Pt.y)*Gt/2,Pt.z]},it=(xt,Pt)=>W(Et.clone().add(new V(xt,0,Pt))),[ut,ot]=it(-K/2,-K/2),[zt,At]=it(K/2,-K/2),[Dt,le]=it(-K/2,K/2);if(r.fillStyle=b.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,mt,Gt),r.save(),r.setTransform(zt-ut,At-ot,Dt-ut,le-ot,ut,ot),I.visible&&r.drawImage(S,0,0,1,1),r.restore(),B==="shadow")return;let gt=[];for(let{points:xt,indices:Pt,color:pt,wall:Mt}of k){let Wt=[];for(let ft=0;ft<xt.length;ft+=3)Wt.push(W(new V().fromArray(xt,ft)));for(let ft=0;ft<Pt.length;ft+=3){let[ie,L,wt]=[Wt[Pt[ft]],Wt[Pt[ft+1]],Wt[Pt[ft+2]]];if((L[0]-ie[0])*(wt[1]-ie[1])>(wt[0]-ie[0])*(L[1]-ie[1]))continue;let j=new gi(...[0,1,2].map(ct=>new V().fromArray(xt,Pt[ft+ct]*3))).getNormal(new V);if(Mt&&ft<x.inner.length*3){let ct=x.g.attributes.uv,It=[Pt[ft],Pt[ft+1],Pt[ft+2]].map(Lt=>[ct.getX(Lt)*512,(1-ct.getY(Lt))*512]);gt.push([ie,L,wt,ie[2]+L[2]+wt[2],It]);continue}gt.push([ie,L,wt,ie[2]+L[2]+wt[2],(xt===k[0].points?new me(Vt):pt.clone()).multiplyScalar(.45+Math.max(0,j.dot(Nn(b.world)))).getStyle()])}}for(let[xt,Pt,pt,,Mt]of gt.sort((Wt,ft)=>ft[3]-Wt[3])){if(Array.isArray(Mt)){let It=function(ve){let We=((Pt[ve]-xt[ve])*(j-ft)-(pt[ve]-xt[ve])*(L-ft))/ct,_e=((pt[ve]-xt[ve])*(ie-Wt)-(Pt[ve]-xt[ve])*(wt-Wt))/ct;return[We,_e,xt[ve]-We*Wt-_e*ft]},[[Wt,ft],[ie,L],[wt,j]]=Mt,ct=(ie-Wt)*(j-ft)-(wt-Wt)*(L-ft),Lt=It(0),pe=It(1);r.save(),r.beginPath(),r.moveTo(xt[0],xt[1]),r.lineTo(Pt[0],Pt[1]),r.lineTo(pt[0],pt[1]),r.closePath(),r.clip(),r.setTransform(Lt[0],pe[0],Lt[1],pe[1],Lt[2],pe[2]),r.drawImage(f,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Mt,r.lineWidth=.55,r.beginPath(),r.moveTo(...xt.slice(0,2)),r.lineTo(...Pt.slice(0,2)),r.lineTo(...pt.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let xt of u.children.filter(Pt=>Pt.isLine)){let Pt=xt.geometry.attributes.position;r.strokeStyle=xt.material.color.getStyle(),r.beginPath();for(let pt=0;pt<2;pt++)r.lineTo(...W(new V().fromBufferAttribute(Pt,pt)).slice(0,2));r.stroke()}}}return{update:dt,state:z,draw:Tt,webgl:!!n,get receiver(){return x},surface:f}}var Fh=["Hora en la sombra","Elige Aplicar 10:00 \u2013 16:00. Con intervalos de 20 minutos se tallan 19 estados, incluidos ambos extremos. La hora central es 13:00 solar. Selecciona Sombra y compara las 12:00, las 12:10 y las 12:20. Las transiciones pueden perder segmentos.","Declinaci\xF3n de dise\xF1o fija la \xE9poca de tallado. Aplicar 10:00 \u2013 16:00 la toma de la fecha elegida, restablece la ranura proporcional al di\xE1metro y ajusta la inclinaci\xF3n entre el centro y los extremos. Ajustar a la fecha mueve solo el soporte. Un cambio de estaci\xF3n puede exigir otra pieza. Para personalizar la ventana usa centro \xB1 (estados \u2212 1) \xD7 intervalo / 2. Admite un m\xE1ximo de ocho horas. Los estados son impares. Para hacer m\xE1s peque\xF1o el cuerpo prueba Optimizar tama\xF1o e intervalo. Compara di\xE1metros y ranuras conservando el horario, penaliza intervalos largos y tabiques inferiores a 0,35 mm quedan excluidos. Verifica la propuesta con Evaluar dise\xF1o.","Si aparecen cifras incompletas, pausa en una hora tallada y comprueba la declinaci\xF3n. En el v\xEDdeo de Mojoptix (13 min 30 s) la mesa recibe el dibujo dentro de la sombra. Empieza con la mesa y compara despu\xE9s con Eclipse."];var Oh=["Secuencia de luz","Usa el ejemplo del sol o carga un v\xEDdeo local. Se extrae una muestra del centro de cada tramo del clip y se convierte en una matriz de 24 \xD7 16 celdas con umbral de luminancia del 50 %. El eje temporal de reproducci\xF3n es la hora solar.","Para empezar configura cinco estados y un clip con un c\xEDrculo blanco que cruza un fondo negro. Compara el primer y \xFAltimo estado. Si cambias la cantidad de estados tras importar, se reutilizan las muestras m\xE1s cercanas. Vuelve a importar para muestrear el original. Guarda JSON para conservar las matrices.","Si la secuencia salta, reduce la duraci\xF3n o usa menos movimiento entre muestras. La velocidad de Play cambia el tiempo de ensayo, no los canales."];var Bh=["Im\xE1genes por orientaci\xF3n","Selecciona im\xE1genes en el orden de lectura. El navegador ajusta cada una a 24 \xD7 16 celdas sin deformarla y a\xF1ade fondo negro. La luz pasa por las zonas claras. Una silueta simple da mejor resultado que una fotograf\xEDa con tonos medios.","Prueba tres estados y tres im\xE1genes de luna creciente, llena y menguante. Compara sus contornos en Sombra. Si se repiten dibujos, comprueba el n\xFAmero de originales. Si se mezclan, aumenta el intervalo o reduce el ancho de ranura. Conserva los originales aparte del JSON.","Si el contorno desaparece, prueba una imagen binaria sin transparencias. A\xEDsla una celda con la inspecci\xF3n y observa qu\xE9 estado la ilumina."];var zh=["Versos que aparecen al Sol","Escribe un verso por l\xEDnea, hasta 18 caracteres. Cada l\xEDnea se rasteriza en 14 filas. Cuando se acaban los versos, el ciclo vuelve al primero. La tipograf\xEDa y la longitud del verso m\xE1s largo determinan el tama\xF1o de la matriz.","Prueba tres l\xEDneas cortas con tres estados. Avanza por los botones horarios y comprueba los huecos de las letras en Sombra. Si desaparecen trazos finos, compara Serif y Sans, reduce el texto o ampl\xEDa el di\xE1metro. Revisa las letras tras exportar, especialmente sus centros.","Si dos letras se unen, acorta el verso y comprueba los blancos entre trazos antes de fabricar. Compara los extremos del programa."];var kh=["Estaciones y declinaci\xF3n","En este taller el cuerpo gira 90\xB0 para seleccionar por declinaci\xF3n. Comprueba los accesos de marzo, junio, septiembre y diciembre al mediod\xEDa solar. Los tres motivos representan aproximadamente \u221223\xB0, 0\xB0 y +23\xB0. La misma declinaci\xF3n puede repetirse en dos fechas.","Prueba junio y diciembre en Zaragoza y despu\xE9s en Buenos Aires. La altura cambia con la latitud y la estaci\xF3n. La gr\xE1fica compara el motivo estacional a lo largo del d\xEDa, aunque la referencia de lectura es el mediod\xEDa. Para calibrar, nivela la mesa y comprueba el motivo de un equinoccio.","Si dos fechas dan una lectura parecida, compara sus declinaciones a la misma hora solar. Cerca del solsticio la declinaci\xF3n var\xEDa lentamente."];var pv={digital:Fh,video:Oh,picture:Bh,poem:zh,calendar:kh};function Vh(i,t,e){let[n,r,s,a]=pv[t];i.querySelector("h2").textContent=e+" \xB7 Manual",i.querySelector("ol").insertAdjacentHTML("beforebegin",`<h3>${n}</h3><p>${r}</p><p>${s}</p><p><strong>Comprobaci\xF3n</strong> \xB7 ${a}</p>
 <details><summary>Manual general de SunMagic</summary>
 <p>Elige el instrumento en la barra superior. Ajusta la ubicaci\xF3n y la fecha, pulsa Play y pausa para inspeccionar una hora. Seguir sombra adapta el encuadre. Desact\xEDvalo para mantener la c\xE1mara fija. Cambia de instrumento despu\xE9s de guardar el dise\xF1o.</p>
 <label>Hora solar del ejemplo <b id="solarExample">12 h \xB7 0\xB0</b><input type="range" min="6" max="18" value="12" step=".5" id="hourDemo"></label>
 <svg viewBox="0 0 300 94" aria-label="\xC1ngulo horario respecto al mediod\xEDa"><path d="M66 88a84 84 0 0 1 168 0M150 4V88" stroke="#74938b" fill="none"/><g id="demoRay" stroke="#efbd72"><path d="M150 88V12" stroke-width="2"/><circle cx="150" cy="12" r="6" fill="#efbd72"/></g></svg>
 <p>Cada hora desplaza el \xE1ngulo horario 15\xB0. El esquema muestra ese \xE1ngulo, no la altura sobre el horizonte.</p>
 <h3>Elegir una superficie</h3><p>Empieza sin pared. Eclipse sigue el eje del gnomon y mantiene el radio transversal. \xC1gora es una pared vertical curva. El plano sirve para una direcci\xF3n concreta. La esfera es c\xF3ncava en dos ejes y Nautilus aumenta el radio a lo largo del arco. Una apertura excesiva puede tapar el Sol. Prueba primero 135\xB0.</p>
 <p>Regula la elevaci\xF3n para dejar sitio bajo el cuerpo y revisa el m\xEDnimo autom\xE1tico. Compara los rayos interceptados y el mapa desplegado en varias horas. El optimizador usa muestras y no comprueba el anclaje mec\xE1nico. El SVG representa coordenadas de superficie, aproximadas en esfera y espiral. Exporta la pared aparte y dise\xF1a sus fijaciones. El acabado es visual.</p></details>
 <svg role="img" aria-label="Secci\xF3n del cuerpo con un rayo que cruza el canal y otro que choca contra la pared" viewBox="0 0 360 155">
 <rect width="360" height="155" rx="12" fill="#11191c"/>
 <path d="M66 98 A85 85 0 0 1 236 98Z" fill="#45605c"/>
 <path d="M110 15L150 98H166L126 15" fill="#11191c"/>
 <path stroke="#edc489" stroke-width="3" d="M114 7L178 140M169 134l9 6 1-10"/>
 <path stroke="#ff857c" stroke-width="3" d="M167 6L139 43m-5-5 10 10m0-10-10 10"/>
 <path stroke="#b3bfc1" d="M10 142H350"/>
 <g font-size="12" fill="#f3f4ed"><text x="12" y="21">Entrada</text><text x="242" y="46">Pared</text><text x="242" y="91">Salida</text><text x="194" y="132">Luz en la mesa</text></g></svg>
 <h3>Orientaci\xF3n y ajuste</h3>`),i.insertAdjacentHTML("beforeend",`<h3>Recorrido y lectura</h3><p>El Sol recorre 15\xB0 por hora solar. El \xE1ngulo horario es (minutos solares \u2212 720) / 4 grados. La altura h cumple sen h = sen \u03C6 sen \u03B4 + cos \u03C6 cos \u03B4 cos H, con latitud \u03C6, declinaci\xF3n \u03B4 y \xE1ngulo H. Los l\xEDmites son el cruce geom\xE9trico del horizonte, al minuto. La hora civil incorpora longitud, ecuaci\xF3n del tiempo y zona horaria.</p>
 <p>Simular avanza hasta el ocaso a la velocidad elegida. En equipos lentos puede saltar fotogramas. Si la sombra sale del encuadre fijo, elige Sombra. Por debajo de 2\xB0 puede quedar fuera de la mesa. Usa Detalle para ver el cuerpo y \u27F2 para restablecer la c\xE1mara.</p>
 <h3>C\xF3mo interpretar la gr\xE1fica</h3><p>La franja de fondo marca el programa. Las barras verdes indican transmisi\xF3n media, las marcas rojas la mayor fuga. La banda inferior resume el diagn\xF3stico. Clara exige se\xF1al \u2265 60 %, diferencia con fuga \u2265 45 puntos y ninguna celda perdida o intrusa al umbral del 25 %. Fuera del programa, cualquier luz atravesando las celdas se eval\xFAa como fuga, salvo en el calendario.</p>
 <p>La gr\xE1fica usa el centro de cada celda. Pulsa en ella y pausa para muestrear cinco puntos por celda y siete direcciones solares. Inspecci\xF3n de canales permite cegar una celda y comprobar c\xF3mo cambia la proyecci\xF3n. La luz puede cruzar conductos contiguos. El diagn\xF3stico no garantiza que el ojo distinga las cifras.</p>
 <h3>Fabricaci\xF3n y control</h3><p>Guarda JSON. Exporta el cuerpo en STL, STEP facetado u OpenSCAD en mil\xEDmetros. El pedestal y el acabado son ilustrativos. Fabrica primero una secci\xF3n de prueba en material opaco, sin soportes atrapados en los canales. Mide los tabiques y comprueba la limpieza de las salidas. Monta sobre una mesa mate nivelada y alinea el eje de referencia con el meridiano geogr\xE1fico. Comprueba la lectura central y dos laterales antes de fijar la orientaci\xF3n.</p>`),i.querySelector("#hourDemo").oninput=o=>{let l=Number(o.target.value),c=(l-12)*15;i.querySelector("#demoRay").setAttribute("transform","rotate("+c+" 150 88)"),i.querySelector("#solarExample").textContent=l+" h \xB7 "+c+"\xB0"}}var Y=i=>document.getElementById(i),Ns=i=>document.querySelector(i),Rn=i=>[Math.floor(i/60),i%60].map(t=>String(t).padStart(2,"0")).join(":"),Hh=i=>Math.round(i*100)+" %",mv=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],gv=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function _v(i){return Array.from({length:5},(t,e)=>Array.from(i).flatMap(n=>{let r=gv[n===":"?10:+n][e];return n===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function io(i,t,e,n){let r=document.createElement("canvas");r.width=t,r.height=e;let s=r.getContext("2d");s.font="bold "+(e-1)+"px "+(n==="Serif"?"Georgia":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(i,t/2,e/2,t-1);let a=s.getImageData(0,0,t,e).data;return Array.from({length:e},(o,l)=>Array.from({length:t},(c,u)=>+(a[4*(l*t+u)+3]>85)))}var Wh={digital:{name:"SunDigital",intro:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",frames:i=>i.map(t=>Y("font").value==="Digital"?_v(Rn(t)):io(Rn(t),31,13,Y("font").value))},...window.solarModules},Xh=!!window.solarModules,Qe=Object.prototype.hasOwnProperty.call(Wh,location.hash.slice(1))?location.hash.slice(1):"digital",es=Wh[Qe];SunIdentity.mount(Qe,!1);document.title=es.name+" \xB7 Taller solar";var bi=Qe==="calendar",De=i=>Number(Y(i).value),qh=new URL(".",document.currentScript.src);Y("old").href=new URL(Xh?"laminas.html":"sundigital/laminas.html",qh)+location.hash;Ns(".intro").textContent=es.intro;Y("date").value=new Date().toISOString().slice(0,10);Y("trim").value=bi?0:mn(Y("date").value).toFixed(2);Y("fontLabel").hidden=!["digital","poem"].includes(Qe);es.setup?.({$:Y,letters:io,refresh:()=>zn(!1)});bi&&(Y("trim").value=0,Y("trim").disabled=!0,Y("align").hidden=!0);Y("designLabel").hidden=Qe!=="digital";Qe==="digital"?(Y("designDelta").value=Y("trim").value,Y("trim").value=Ws(De("designDelta"),180).toFixed(2),Y("center").value="13:00",Y("count").value=19,Y("width").value=.66):Y("fit").hidden=!0;Xh||(Y("brand").href="/sunmagic/",Ns("#brand span").textContent="SunMagic");Qe!=="digital"&&(Y("width").value=bi?.64:.52);var Nc=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(i=>i.id),ro=()=>Object.fromEntries(Nc.map(i=>[i.id,i.value])),$h=ro(),Yh="sunmagic.3."+Qe;function Qr(i){for(let t of Nc)typeof i?.[t.id]=="string"&&(t.value=i[t.id])}var vv=["lat","lon","city","zone","date"];try{let i=JSON.parse(localStorage.getItem(Yh));i&&!i.designDelta&&(Y("designDelta").value=0),Qr(i),Qr(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}var Zn=Nh(Y("scene"));Y("render").textContent=Zn.webgl?"WebGL 2":"Canvas 3D";var we,Ka=0,Fc=[],ja,Ee,Wi,Dc,Fn,ge,$n,Pn,Qa,to,ri=!1,Sn=-1,Si="scene",ni=0,Gh="",Yn,eo,ts=i=>Y(i).getAttribute("aria-pressed")==="true",Bn=(i,t)=>Y(i).setAttribute("aria-pressed",String(t));function Jn(){clearTimeout(Qa),Qa=null,Y("play").textContent="\u25B6 Simular"}function Fs(){cancelAnimationFrame(to),to=null,Bn("spin",!1)}function Oc(i){ri=!1,Ka++,Jn(),Y("status").hidden=!1,Y("status").textContent=i,Y("scene").hidden=!0;for(let t of["play","export","audit","block","save","auto","minute"])Y(t).disabled=!0}function zn(i=!0){if(ja){Y("fit").disabled=!1,ni++,Jn(),clearTimeout(eo),Y("report").textContent="";try{if(Nc.some(n=>!["col","row"].includes(n.id)&&!n.checkValidity()))throw Error("Revisa los valores y l\xEDmites del dise\xF1o.");Fn=Y("center").valueAsNumber/6e4,$n=parseInt(Y("interval").value);let t=De("count");if(!Number.isInteger(Fn)||!t||!$n||t%2===0||t>97||t<3||(t-1)*$n>480)throw Error("Elige un n\xFAmero impar de estados y un m\xE1ximo de ocho horas.");if(bi&&(t!==3||Fn!==720||$n!==30))throw Error("Par\xE1metros de calendario incorrectos.");if(ge=Array.from({length:t},(n,r)=>Fn+(r-(t-1)/2)*$n),ge[0]<0||ge[t-1]>=1440)throw Error("La ventana debe caber en el d\xEDa solar.");Ic(Y("date").value,Fn,De("lon"),Y("zone").value),Dc=es.frames(ge,{$:Y,letters:io,clock:Rn,declination:mn});let e=JSON.stringify([Dc,De("diam"),De("width"),$n,Sn,De("ratio"),De("designDelta")]);if(e!==Gh){let n=xo(Dc,De("diam")/2,De("width"),$n,bi,Sn);Qe==="digital"&&Mo(n,De("designDelta"),$n),n.seasonal=bi;let r=De("ratio")/100;n.axial*=r,n.slot*=r,n.length=n.cols*n.axial+n.radius*.44;for(let s of n.columns)s.x*=r;for(let s of n.cells)s.x*=r;if(n.width>=n.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.");if(n.columns.reduce((s,a)=>s+a.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");Wi=jc(ja,n),Ee=n,Gh=e}for(let[n,r]of[["col",Ee.cols],["row",Ee.rows]])Y(n).max=r,Y(n).value=Math.max(1,Math.min(r,Math.round(De(n))||1));we=Qc(De("lat"),mn(Y("date").value)),Y("minute").min=we.start,Y("minute").max=we.end,Y("rise").textContent=we.kind==="normal"?"\u2191 "+Rn(we.start):we.kind==="day"?"D\xEDa polar":"Noche polar",Y("set").textContent=(we.kind==="normal"?"\u2193 ":"")+Rn(we.end),Y("minute").disabled=Y("play").disabled=!1,Y("strip").replaceChildren();for(let n of ge){let r=document.createElement("button");r.textContent=Rn(n),r.disabled=n<we.start||n>we.end||we.kind==="night",r.onclick=()=>{Jn(),On(n)},Y("strip").append(r)}Y("span").textContent=Ee.cols+" \xD7 "+Ee.rows+" celdas \xB7 "+Rn(ge[0])+" \u2013 "+Rn(ge[t-1]),Y("size").textContent=Y("dimensions").textContent=Ee.length.toFixed(1)+" \xD7 "+(2*Ee.radius).toFixed(1)+" \xD7 "+Ee.radius.toFixed(1)+" mm \xB7 Tabique "+(Ee.axial-Ee.slot).toFixed(2)+" mm \xB7 "+(Wi.volume/1e3).toFixed(1)+" cm\xB3",Y("status").hidden=!0,Y("scene").hidden=!1;for(let n of["play","export","audit","block","save","auto","minute"])Y(n).disabled=!1;ri=!0,Fc=[],Mv(++Ka),On(i?Fn:Pn??Fn);try{localStorage.setItem(Yh,JSON.stringify(ro())),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(vv.map(n=>[n,Y(n).value]))))}catch{}}catch(t){Oc(t instanceof RangeError?"Revisa fecha y zona horaria.":t.message)}}}var ii=(i,t)=>Gs(De("lat"),t,i,Fn,De("trim"),bi,De("offset")),Us=(i,t)=>bi?t<-11.72?0:t>11.72?2:1:Math.round((i-ge[0])/$n);function xv(i=!1){if(ri){Si==="flat"&&Y("receiver").value==="off"&&(Si="scene",Bn("flat",!1),Bn("sceneView",!0)),Y("scene").hidden=!1;let t=Zn.update(Ee,Wi,Yn,{receiver:Pc(),follow:ts("follow"),view:Si,references:[720,Fn].map(e=>ii(e,mn(Y("date").value))),fast:i,rays:ts("rays"),explode:ts("explode"),lift:De("lift"),finish:Y("finish").value});Ph(t,Si==="flat")}}function On(i,t=!1){if(!ri)return;Pn=i=Math.min(we.end,Math.max(we.start,Math.round(i))),Y("minute").value=i;let e=Y("date").value,n=mn(e);Yn=ii(i,n);let r=Jh(i,n),s=li(Ee,Yn,r,!t);Y("state").textContent=yv[yo(Yn,s,r>=0)],Uc(),Ns("output").textContent=Rn(i),Y("civil").textContent=Ic(e,i,De("lon"),Y("zone").value),Y("metrics").innerHTML=["Altura "+Yn.alt.toFixed(1)+"\xB0","Se\xF1al "+Hh(s.signal),"Fuga "+Hh(s.leak),s.ghosts+" intrusos",s.lost+" apagados","\u03B4 "+n.toFixed(1)+"\xB0"].map(o=>"<span>"+o+"</span>").join(""),Y("notice").textContent=[r<0?"Fuera del horario del dise\xF1o":"",Yn.alt<=0?"Sol bajo el horizonte":Yn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ee.axial-Ee.slot<.35?"Tabiques menores de 0,35 mm":"",ts("explode")?"Despiece ilustrativo. Vuelve al montaje para medir la sombra.":"",Sn>=0?"P\xEDxel cegado":"",t?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(Y("strip").children).forEach((o,l)=>o.setAttribute("aria-pressed",String(ge[l]===i)));let a=Y("strip").querySelector('[aria-pressed="true"]');if(a){let o=Y("strip");o.scrollLeft+=a.getBoundingClientRect().left-o.getBoundingClientRect().left-(o.clientWidth-a.offsetWidth)/2}xv(t),Zh()}var no=()=>Ee.cells[(De("row")-1)*Ee.cols+De("col")-1];function Zh(){if(!ri||!no())return;let i=Y("cut").getContext("2d"),t=no(),e=Ee.radius,n=275/e;i.setTransform(1,0,0,1,0,0),i.fillStyle="#efe5cd",i.fillRect(0,0,600,340),i.translate(300,307),i.scale(n,-n),i.beginPath(),i.arc(0,0,e,0,Math.PI),i.closePath(),i.fillStyle="#263437",i.fill(),i.save(),i.clip(),i.fillStyle="#efe5cd";for(let{z:s,slope:a}of Ee.columns[t.col].cuts)i.beginPath(),i.moveTo(s-Ee.width/2,0),i.lineTo(s+Ee.width/2,0),i.lineTo(s+Ee.width/2+a*e,e),i.lineTo(s-Ee.width/2+a*e,e),i.fill();i.restore();let r=Qi(Ee,t,Yn.local);i.lineWidth=3/n,i.strokeStyle=r.open?"#c06a00":"#fa5132",i.beginPath(),i.moveTo(t.z,0),i.lineTo(t.z+r.end*Yn.local[2]/Math.max(Yn.local[1],1e-8),r.end),i.stroke(),i.beginPath(),i.arc(t.z,0,5/n,0,Math.PI*2),i.fillStyle=i.strokeStyle,i.fill(),Y("probe").textContent=Yn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",Y("block").textContent=Sn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}Y("block").onclick=()=>{no()&&(Sn=Sn>=0?-1:no().id,zn(!1))};Y("city").onchange=()=>{let i=mv[Y("city").selectedIndex];i&&["lat","lon","zone"].forEach((t,e)=>Y(t).value=i[e])};Y("date").onchange=()=>zn(!1);Ns("aside").onchange=i=>{if(i.target.type!=="file"){if(i.target.id==="interval"&&Qe==="digital"){let t=(De("count")-1)*$n/2;Y("count").value=1+2*Math.max(1,Math.min(48,Math.floor(t/parseInt(Y("interval").value))))}if(["lat","lon","zone"].includes(i.target.id)&&(Y("city").value="Personalizada"),["row","col"].includes(i.target.id))return Zh();["count","center","interval","font"].includes(i.target.id)&&(Sn=-1),zn(["count","center","interval"].includes(i.target.id))}};Y("align").onclick=()=>{let i=mn(Y("date").value);Y("trim").value=(Qe==="digital"&&De("designDelta")!==0?Ws(i,(De("count")-1)*parseInt(Y("interval").value)/2):i).toFixed(2),zn(!1)};Y("auto").onclick=async()=>{Jn();let i=++ni,t=mn(Y("date").value),e=Math.min(6,Ee.pitch*.89,Ee.radius*Math.tan($n*Math.PI/720)*1.32),n=-1/0,r=Ee.width;Y("auto").disabled=!0,Y("audit").disabled=!0,Y("fit").disabled=!0;let s=Math.max(1,Math.ceil((ge[ge.length-1]-ge[0])*Ee.cells.length*ge.length/18e4));for(let a=4;a<=13;a++){if(Y("notice").textContent="Evaluando ranura "+(a-3)+" de 10\u2026",await new Promise(u=>setTimeout(u,0)),i!==ni)return;let o={...Ee,width:Math.max(.05,a*e/13)},l=0,c=new Set(ge);for(let u=ge[0];u<=ge[ge.length-1];u+=s)c.add(u);for(let u of c){let f=li(o,ii(u,t),Us(u,t),!0);l+=(ge.includes(u)?3:1)*((f.signal>=.6&&!f.ghosts&&!f.lost?1:0)+f.signal*.1-f.leak*.25)}l>n&&(n=l,r=o.width)}Y("width").value=r.toFixed(3),zn(!1),Y("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min."};Y("minute").oninput=i=>{Jn(),On(+i.target.value,!0),clearTimeout(eo),eo=setTimeout(()=>On(Pn),160)};Y("play").onclick=()=>{if(clearTimeout(eo),Qa){Jn(),On(Pn);return}Pn>=we.end&&On(we.start,!0),Y("play").textContent="\u2161 Pausa";let i=performance.now(),t=Pn>=we.end?we.start:Pn;function e(){let n=performance.now();if(t+=Math.min(1,(n-i)/1e3)*De("speed"),i=n,t>=we.end){Jn(),On(we.end);return}Math.floor(t)!==Pn&&On(Math.floor(t),!0),Qa=setTimeout(e,32)}e()};Y("scene").addEventListener("pointerdown",Fs);document.addEventListener("visibilitychange",()=>{document.hidden&&(Jn(),Fs())});function Xi(i){Si=i;for(let t of["sceneView","shadow","sun","detail","flat"])Bn(t,(t==="sceneView"?"scene":t)===Si);i!=="scene"&&(Fs(),Bn("explode",!1),Bn("rays",!1)),Zn.state.home(),On(Pn)}Y("flat").onclick=()=>Xi("flat");Y("follow").onclick=()=>{Bn("follow",!ts("follow")),On(Pn)};Y("sceneView").onclick=()=>Xi("scene");Y("detail").onclick=()=>Xi("detail");Y("shadow").onclick=()=>Xi("shadow");Y("sun").onclick=()=>Xi("sun");for(let i of["rays","explode"])Y(i).onclick=()=>{let t=ts(i);Si!=="scene"&&Xi("scene"),Bn(i,!t),Bn(i==="rays"?"explode":"rays",!1),On(Pn)};Y("spin").onclick=()=>{if(to)return Fs();Si!=="scene"&&Xi("scene"),Bn("spin",!0);function i(){Zn.state.yaw+=.009,Zn.draw(),to=requestAnimationFrame(i)}i()};Y("reset").onclick=()=>{Fs(),Bn("explode",!1),Bn("rays",!1),Xi("scene")};for(let i of["minus","plus"])Y(i).onclick=()=>{Zn.state.magnify=Math.max(.32,Math.min(8,Zn.state.magnify*(i==="plus"?1.25:.8))),Zn.draw()};Y("audit").onclick=async()=>{let i=++ni,t=+Y("date").value.slice(0,4),e=(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5,n=c=>c.signal>=.6&&!c.ghosts&&!c.lost,r=0,s=0,a=0;Y("audit").disabled=!0,Y("auto").disabled=!0,Y("fit").disabled=!0;let o=()=>new Promise(c=>setTimeout(c,0));for(let c=0;c<e;c++){if(c%8===0&&(Y("report").textContent="D\xEDa "+(c+1)+" de "+e,await o(),i!==ni))return;let u=mn(new Date(Date.UTC(t,0,c+1)).toISOString().slice(0,10));n(li(Ee,ii(Fn,u),Us(Fn,u),!1))&&r++}let l=mn(Y("date").value);for(let c=ge[0];c<=ge[ge.length-1];c++){if(c%5===0&&(Y("report").textContent="Comprobando "+Rn(c),await o(),i!==ni))return;n(li(Ee,ii(c,l),Us(c,l),!0))?ge.includes(c)&&a++:s++}Y("report").textContent=r+" de "+e+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+a+" de "+ge.length+" estados y "+s+" minutos d\xE9biles de "+(ge[ge.length-1]-ge[0]+1)+" en la fecha elegida (35 muestras por celda). Umbral medio 60 %, intrusos y p\xE9rdidas al 25 %.",Y("audit").disabled=!1,Y("auto").disabled=!1,Y("fit").disabled=!1};function Ds(i,t,e="gnomon"){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([t])),n.download="sun"+Qe+"-"+e+"."+i,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4)}Vh(Y("guide"),Qe,es.name);Ns("#guide h2").insertAdjacentHTML("afterbegin",SunIdentity.icon(Qe)+" ");Y("help").textContent="Manual";Y("help").onclick=()=>{Y("guide").showModal(),Y("guide").scrollTop=0};Y("export").onclick=()=>Y("files").showModal();Y("save").onclick=()=>Ds("json",JSON.stringify({mode:Qe,version:3,values:ro(),blocked:Sn}));Y("formats").onclick=i=>{if(i.target.tagName!=="BUTTON"||!ri)return;let t=i.target.textContent.toLowerCase();if(t==="json")return Y("save").click();if(t==="png")return Zn.draw(),(Si==="flat"?Zn.surface:Y("scene")).toBlob(r=>Ds(t,r));if(t==="step"&&Wi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let e=[],n=[];for(let r=0;r<Wi.points.length;r+=3)e.push(Array.from(Wi.points.subarray(r,r+3)));for(let r=0;r<Wi.indices.length;r+=3)n.push(Array.from(Wi.indices.subarray(r,r+3)));if(t==="openscad")return Ds("scad","polyhedron(points="+JSON.stringify(e)+",faces="+JSON.stringify(n.map(r=>r.reverse()))+",convexity=30);");Ds(t,(t==="step"?Za:Ya)({vertices:e,faces:n}))};Y("load").onchange=async i=>{let t=ro(),e=Sn;try{let n=i.target.files[0];if(!n||n.size>3e6)throw Error();let r=JSON.parse(await n.text());if(r.mode!==Qe||![2,3].includes(r.version)||typeof r.values!="object"||(r.version===2&&(delete r.values.width,Qr($h)),r.values.designDelta||(Y("designDelta").value=0),Qr(r.values),Sn=Number.isInteger(r.blocked)?r.blocked:-1,zn(),!ri))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Para los planos originales usa el taller de l\xE1minas.")}catch{Qr(t),Sn=e,zn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}i.target.value=""};Y("defaults").onclick=()=>{Qr($h),Sn=-1,zn(),Y("reset").click()};var yv={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Jh=(i,t)=>bi?Us(i,t):i<ge[0]||i>ge[ge.length-1]?-1:Us(i,t);function Uc(){let i=Y("curve"),t=Math.max(500,Math.round(i.clientWidth*1.8));i.width!==t&&(i.width=t);let e=i.getContext("2d"),n=i.width,r=i.height,s=o=>n*(o-we.start)/Math.max(1,we.end-we.start);e.fillStyle="#10181b",e.fillRect(0,0,n,r),e.fillStyle="#243134",e.fillRect(s(ge[0]),0,s(ge[ge.length-1])-s(ge[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[o,l,c,u,f]of Fc)e.fillStyle=a[u],e.fillRect(s(o),109,Math.ceil(s(o+f)-s(o)),10),e.fillStyle="#81d6bc",e.fillRect(s(o),104-l*96,Math.ceil(s(o+f)-s(o)),l*96),e.fillStyle="#ff857c",c&&e.fillRect(s(o),104-c*96,Math.ceil(s(o+f)-s(o)),4);e.fillStyle="#c7d0cf",e.font="19px system-ui",e.textAlign="center";for(let o=0;o<1440;o+=120)s(o)>29&&s(o)<n-29&&e.fillText(Rn(o),s(o),145);Number.isFinite(Pn)&&(e.fillStyle="#fff",e.fillRect(Math.min(n-3,s(Pn)),0,3,118))}async function Mv(i){let t=mn(Y("date").value),e=Math.max(1,Math.ceil((we.end-we.start)/350));Y("summary").textContent="Calculando el d\xEDa\u2026";let n=[...new Set([...ge.filter(o=>o>=we.start&&o<=we.end),we.end])];for(let o=we.start;o<we.end;o+=e)n.push(o);let r=[...new Set(n)].sort((o,l)=>o-l),s=0,a=performance.now();for(let[o,l]of r.entries()){if(i!==Ka)return;let c=ii(l,t),u=Jh(l,t),f=li(Ee,c,u,!1),_=yo(c,f,u>=0);Fc.push([l,f.signal,f.leak,_,(r[o+1]??l+1)-l]),_==="clear"&&s++,performance.now()-a>14&&(Uc(),await new Promise(m=>setTimeout(m,10)),a=performance.now())}i===Ka&&(Uc(),Y("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+e+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}Y("curve").onclick=i=>{if(!ri)return;Jn();let t=i.target.getBoundingClientRect();On(we.start+(we.end-we.start)*(i.clientX-t.left)/t.width)};Y("six").hidden=Qe!=="digital";Y("six").onclick=()=>{Y("center").value="13:00",Y("count").value=1+360/parseInt(Y("interval").value),Sn=-1,Y("width").value=(.66*De("diam")/30).toFixed(3),Y("designDelta").value=mn(Y("date").value).toFixed(2),Y("align").click()};Y("fit").onclick=async()=>{if(!ri||Qe!=="digital")return;Jn();let i=++ni,t=mn(Y("date").value),e=(ge[ge.length-1]-ge[0])/2,n=[5,10,15,20,30,60].filter(a=>e%a===0&&e/a<=48),r,s=[];Y("fit").disabled=!0,Y("auto").disabled=Y("audit").disabled=!0;try{for(let a of n){let o=Array.from({length:1+2*e/a},(c,u)=>Fn-e+u*a),l=es.frames(o,{$:Y,clock:Rn,letters:io,declination:mn});if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set([18,24,30,40,De("diam")])]){let u=xo(l,c/2,.5,a,!1,Sn);Mo(u,De("designDelta"),a);let f=De("ratio")/100;if(u.slot*=f,u.axial*=f,!(u.axial-u.slot<.35)){for(let _ of[.32,.48,.66,.72,1.05]){if(_>=u.pitch*.9)continue;u.width=_;let m=0,v=0,x=Math.ceil(o.length/13),h=0;for(let d=0;d<o.length;d+=x){let T=li(u,ii(o[d],t),d,!1),S=T.signal>=.6&&!T.lost&&!T.ghosts;if(S&&v++,m+=Number(S)+T.signal*.3-T.leak*.45,h++,d+1<o.length){let R=li(u,ii(o[d]+a*.35,t),d,!1);m+=.2*R.signal-.15*R.leak}}m=m/h-.003*c-.003*a,s.push({score:m,diameter:c,width:_,interval:a,count:o.length,clear:v,n:h,base:{...u},seq:o})}if(Y("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+a+" min\u2026",await new Promise(_=>setTimeout(_,0)),i!==ni)return}}}for(let a of s.sort((o,l)=>l.score-o.score).slice(0,4)){let o=0;for(let[c,u]of a.seq.entries()){let f=li(a.base,ii(u,t),c,!0);if(!f.lost&&!f.ghosts&&f.signal>=.6&&o++,c%3===0&&(Y("notice").textContent="Validando finalistas \xB7 "+Rn(u),await new Promise(_=>setTimeout(_,0)),i!==ni))return}let l=a.score+2*o/a.count;(!r||l>r.score)&&(r={...a,score:l,clear:o,n:a.count})}if(!r){Y("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}Y("diam").value=r.diameter,Y("width").value=r.width,Y("count").value=r.count,Y("interval").value=r.interval+" min",zn(!1),Y("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{ri&&(Y("fit").disabled=Y("audit").disabled=Y("auto").disabled=!1)}};Ih({refresh:()=>zn(!1),save:Ds,viewer:Zn,get:()=>({m:Ee,times:ge,position:i=>ii(i,mn(Y("date").value)),token:ni}),stop:Jn});Oc("Preparando geometr\xEDa\u2026");Lh({locateFile:()=>new URL("geometry.wasm",qh).href}).then(i=>{ja=i,ja.setup(),zn()}).catch(i=>{Oc("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(i)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
