(()=>{var sg=Object.create;var Xl=Object.defineProperty;var og=Object.getOwnPropertyDescriptor;var ag=Object.getOwnPropertyNames;var lg=Object.getPrototypeOf,cg=Object.prototype.hasOwnProperty;var ug=(n,e,t)=>e in n?Xl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var dg=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var bs=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var hg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of ag(e))!cg.call(n,r)&&r!==t&&Xl(n,r,{get:()=>e[r],enumerable:!(i=og(e,r))||i.enumerable});return n};var Xd=(n,e,t)=>(t=n!=null?sg(lg(n)):{},hg(e||!n||!n.__esModule?Xl(t,"default",{value:n,enumerable:!0}):t,n));var jd=(n,e,t)=>ug(n,typeof e!="symbol"?e+"":e,t);var oc=bs(gr=>{"use strict";Object.defineProperty(gr,"__esModule",{value:!0});gr.loop=gr.conditional=gr.parse=void 0;var Bg=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};gr.parse=Bg;var zg=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};gr.conditional=zg;var Vg=function(e,t){return function(i,r,s,o){for(var a=[],l=i.pos;t(i,r,s);){var c={};if(o(i,e,r,c),i.pos===l)break;l=i.pos,a.push(c)}return a}};gr.loop=Vg});var ac=bs(pn=>{"use strict";Object.defineProperty(pn,"__esModule",{value:!0});pn.readBits=pn.readArray=pn.readUnsigned=pn.readString=pn.peekBytes=pn.readBytes=pn.peekByte=pn.readByte=pn.buildStream=void 0;var Hg=function(e){return{data:e,pos:0}};pn.buildStream=Hg;var yh=function(){return function(e){return e.data[e.pos++]}};pn.readByte=yh;var Gg=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};pn.peekByte=Gg;var ca=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};pn.readBytes=ca;var Wg=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};pn.peekBytes=Wg;var qg=function(e){return function(t){return Array.from(ca(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};pn.readString=qg;var Xg=function(e){return function(t){var i=ca(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};pn.readUnsigned=Xg;var jg=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=ca(e),l=new Array(o),c=0;c<o;c++)l[c]=a(i);return l}};pn.readArray=jg;var Yg=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},$g=function(e){return function(t){for(var i=yh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var l=e[a];return l.length?o[a]=Yg(r,l.index,l.length):o[a]=r[l.index],o},{})}};pn.readBits=$g});var xh=bs(da=>{"use strict";Object.defineProperty(da,"__esModule",{value:!0});da.default=void 0;var vr=oc(),Pt=ac(),ua={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Pt.readByte)()(e);o!==t&&o;o=(0,Pt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Pt.readBytes)(a)(e)),s+=a;break}i.push((0,Pt.readBytes)(o)(e)),s+=o}for(var l=new Uint8Array(s),c=0,u=0;u<i.length;u++)l.set(i[u],c),c+=i[u].length;return l}},Zg=(0,vr.conditional)({gce:[{codes:(0,Pt.readBytes)(2)},{byteSize:(0,Pt.readByte)()},{extras:(0,Pt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Pt.readUnsigned)(!0)},{transparentColorIndex:(0,Pt.readByte)()},{terminator:(0,Pt.readByte)()}]},function(n){var e=(0,Pt.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Jg=(0,vr.conditional)({image:[{code:(0,Pt.readByte)()},{descriptor:[{left:(0,Pt.readUnsigned)(!0)},{top:(0,Pt.readUnsigned)(!0)},{width:(0,Pt.readUnsigned)(!0)},{height:(0,Pt.readUnsigned)(!0)},{lct:(0,Pt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,vr.conditional)({lct:(0,Pt.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Pt.readByte)()},ua]}]},function(n){return(0,Pt.peekByte)()(n)===44}),Kg=(0,vr.conditional)({text:[{codes:(0,Pt.readBytes)(2)},{blockSize:(0,Pt.readByte)()},{preData:function(e,t,i){return(0,Pt.readBytes)(i.text.blockSize)(e)}},ua]},function(n){var e=(0,Pt.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Qg=(0,vr.conditional)({application:[{codes:(0,Pt.readBytes)(2)},{blockSize:(0,Pt.readByte)()},{id:function(e,t,i){return(0,Pt.readString)(i.blockSize)(e)}},ua]},function(n){var e=(0,Pt.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),e0=(0,vr.conditional)({comment:[{codes:(0,Pt.readBytes)(2)},ua]},function(n){var e=(0,Pt.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),t0=[{header:[{signature:(0,Pt.readString)(3)},{version:(0,Pt.readString)(3)}]},{lsd:[{width:(0,Pt.readUnsigned)(!0)},{height:(0,Pt.readUnsigned)(!0)},{gct:(0,Pt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Pt.readByte)()},{pixelAspectRatio:(0,Pt.readByte)()}]},(0,vr.conditional)({gct:(0,Pt.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,vr.loop)([Zg,Qg,e0,Jg,Kg],function(n){var e=(0,Pt.peekByte)()(n);return e===33||e===44})}],n0=t0;da.default=n0});var _h=bs(ha=>{"use strict";Object.defineProperty(ha,"__esModule",{value:!0});ha.deinterlace=void 0;var i0=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(f,p){var g=e.slice(p*t,(p+1)*t);i.splice.apply(i,[f*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],l=0,c=0;c<4;c++)for(var u=o[c];u<r;u+=a[c])s(u,l),l++;return i};ha.deinterlace=i0});var bh=bs(fa=>{"use strict";Object.defineProperty(fa,"__esModule",{value:!0});fa.lzw=void 0;var r0=function(e,t,i){var r=4096,s=-1,o=i,a,l,c,u,d,f,p,E,g,v,C,m,N,V,_,b,h=new Array(i),w=new Array(r),M=new Array(r),A=new Array(r+1);for(m=e,l=1<<m,d=l+1,a=l+2,p=s,u=m+1,c=(1<<u)-1,g=0;g<l;g++)w[g]=0,M[g]=g;var C,E,S,N,V,b,_;for(C=E=S=N=V=b=_=0,v=0;v<o;){if(V===0){if(E<u){C+=t[_]<<E,E+=8,_++;continue}if(g=C&c,C>>=u,E-=u,g>a||g==d)break;if(g==l){u=m+1,c=(1<<u)-1,a=l+2,p=s;continue}if(p==s){A[V++]=M[g],p=g,N=g;continue}for(f=g,g==a&&(A[V++]=N,g=p);g>l;)A[V++]=M[g],g=w[g];N=M[g]&255,A[V++]=N,a<r&&(w[a]=p,M[a]=N,a++,(a&c)===0&&a<r&&(u++,c+=a)),p=f}V--,h[b++]=A[V],v++}for(v=b;v<o;v++)h[v]=0;return h};fa.lzw=r0});var wh=bs(yr=>{"use strict";Object.defineProperty(yr,"__esModule",{value:!0});yr.decompressFrames=yr.decompressFrame=yr.parseGIF=void 0;var s0=u0(xh()),o0=oc(),a0=ac(),l0=_h(),c0=bh();function u0(n){return n&&n.__esModule?n:{default:n}}var d0=function(e){var t=new Uint8Array(e);return(0,o0.parse)((0,a0.buildStream)(t),s0.default)};yr.parseGIF=d0;var h0=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Mh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,c0.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,l0.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=h0(a)),a};yr.decompressFrame=Mh;var f0=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Mh(i,e.gct,t)})};yr.decompressFrames=f0});var fg={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},pg={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function jl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&pg[r],o=s?5:3,a=s||fg[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,l=>Array.from({length:o},(c,u)=>+l>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function Yd(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,l)=>n[o-r]?.[l-i]||0))}var hr=Math.PI/180,{sin:yo,cos:xo,tan:mg,sqrt:$d,abs:Yl,min:Ms,max:fr}=Math;function ea(n,e,t){let i=t*hr,r=xo(i),s=yo(i),o=(e+1)%3,a=(e+2)%3,l=[...n];return l[o]=r*n[o]-s*n[a],l[a]=s*n[o]+r*n[a],l}function qr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,l=e*hr,c=ea(ea([yo(l),xo(l),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=p=>u.reduce((g,[v,m])=>ea(g,v,m),p),f=p=>u.reduceRight((g,[v,m])=>ea(g,v,-m),p);return{world:c,forward:d,inverse:f,local:f(c),alt:Math.asin(Ms(1,fr(-1,c[1])))/hr}}function $l(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(v=>v.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,d=a*c+e*.44,f=Array.from({length:a},(g,v)=>({x:(v-(a-1)/2)*c,cuts:[]})),p=[];for(let g=0;g<o;g++)for(let v=0;v<a;v++){let m=f[v],h=(g-(o-1)/2)*l,w=g*a+v;p.push({id:w,x:m.x,z:h,col:v}),w!==s&&n.forEach((M,A)=>{M[g][v]&&m.cuts.push({z:h,slope:mg((A-(n.length-1)/2)*(r?23.44:-i/4)*hr),id:w,k:A})})}return{rows:o,cols:a,columns:f,cells:p,radius:e,width:t,slot:u,length:d,pitch:l,axial:c,frames:n,block:s}}function Zl(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=($d((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return gg(n,e.x+i,a,s,o,l);let c=Yl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Yl(s),u=n.columns[e.col].walls;if(u){let[g]=Jl(u,a,o),v=Ms(l,c,g?fr(0,g[0]):1/0);return{open:v>=l-1e-6,end:v}}let d=0,f=[];for(let g of n.columns[e.col].cuts){let v=o-g.slope,m=g.z-a-n.width/2,h=m+n.width;if(Yl(v)<1e-10){m<=0&&h>=0&&f.push([0,l]);continue}let w=Ms(m/v,h/v),M=fr(m/v,h/v);M>=0&&w<=l&&f.push([w,M])}f.sort((g,v)=>g[0]-v[0]);for(let[g,v]of f)if(g>d+1e-8||(d=fr(d,v),d>=l))break;let p=Ms(l,c,d);return{open:p>=l-1e-8,end:p}}function gg(n,e,t,i,r,s){let o=[];for(let l of n.columns)for(let c of l.cuts){let u=0,d=s,f=i-c.axialSlope,p=r-c.slope,g=l.x-e,v=c.z-t;if(Math.abs(f)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let m=g/f,h=n.slot/2/Math.abs(f);if(u=fr(u,m-h),d=Ms(d,m+h),u>d)continue}if(Math.abs(p)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let m=v/p,h=n.width/2/Math.abs(p);if(u=fr(u,m-h),d=Ms(d,m+h),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((l,c)=>l[0]-c[0]);let a=0;for(let[l,c]of o){if(l>a+1e-8)break;a=fr(a,c)}return{open:a>=s-1e-8,end:a}}function Zd(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Xr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,d=Math.tan(.266*hr)*$d(c/e);return n.map((f,p)=>f+d*(o[p]*xo(u)+a[p]*yo(u)))})}function Jd(n,e,t,i=!0){let r=Xr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(p=>{let g=0;if(e.alt>0)for(let m of r)for(let[h,w]of s)Zl(n,p,m,h*n.slot,w*n.width).open&&g++;let v=g/(r.length*s.length);return d[p.id]?(o++,a+=v,v<.25&&c++):(l=fr(l,v),v>=.25&&u++),v}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function Jl(n,e,t){let i=[];for(let s of n)for(let o=0,a=s.length;o<a;o++){let[l,c]=s[o],[u,d]=s[o+1===a?0:o+1],f=l-e-t*c,p=u-e-t*d;f>0!=p>0&&i.push(c+(d-c)*f/(f-p))}i.sort((s,o)=>s-o);let r=[];for(let s=0;s+1<i.length;s+=2)i[s+1]-i[s]>1e-6&&r.push([i[s],i[s+1]]);return r}function Kd(n,e){let t=n*hr,i=e*hr,r=yo(t)*yo(i),s=xo(t)*xo(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/hr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function pr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}var vg=n=>n.map(e=>e.map(([t,i])=>[i,t])),yg=(n,e)=>Jl(vg(n),e,0);function xg(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let l=0,c=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let f=n.radius*d/17,p=Math.sqrt(n.radius**2-f**2);if(u.walls){for(let[v,m]of yg(u.walls,f).slice(1,-1))c++,m-v<e-1e-8&&l++;continue}let g=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*f)<=n.slot/2).map(v=>v.z+f*v.slope).filter(v=>Math.abs(v)<p+n.width/2).sort((v,m)=>v-m);for(let v=1;v<g.length;v++){let m=g[v]-g[v-1]-n.width;m>1e-6&&(c++,m<e-1e-8&&l++)}}return l&&o.push("Secciones interiores bajo el l\xEDmite en "+l+" de "+c+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:l,axial:i,transverse:r,detail:s}}function Qd(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function eh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=xg(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let l=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=l,n("exportAdvice").textContent=a+". "+l}var ki={magic:"0.23.0",dial:"0.13.0",digital:"0.14.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.12.0",engine:"0.8.0",custom:"0.8.0",planar:"0.15.0",shadow:"0.5.2"};var Rt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',wt=n=>'<path d="'+n+'"/>',_o=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',xn={place:wt("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+_o(146,34,5)+Rt("M214 14L156 31"),hours:wt("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Rt("M74 50V33",!1)+Rt("M194 50L208 38"),file:wt("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Rt("M148 50H196M184 38L196 50 184 62"),library:wt("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Rt("M136 50H186M174 38L186 50 174 62")+wt("M200 26V74"),matrix:wt("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Rt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:wt("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Rt("M66 10L122 50 178 90"),sequence:wt("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Rt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:wt("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Rt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:wt("M38 80H230M38 80V16")+Rt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:wt("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Rt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:wt("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Rt("M84 66Q134 20 184 66")+wt("M116 74H152"),mechanics:wt("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Rt("M142 50H70M80 42L70 50 80 58"),channel:wt("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Rt("M40 34L82 45 186 55 228 66"),warning:wt("M88 14H122V86H88ZM132 14H166V86H132Z")+Rt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:wt("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Rt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:wt("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Rt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:wt("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Rt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+_o(134,50,8),axis:wt("M50 84H218M134 84L190 18M134 84V22")+Rt("M134 40A44 44 0 0 1 162 51"),balance:wt("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Rt("M134 18V82"),grating:wt("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Rt("M40 30L77 40 177 66 232 80"),hanging:wt("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Rt("M104 62Q134 78 164 54"),spindle:wt("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Rt("M60 26L128 50"),prism:wt("M102 16H166L196 84H72Z")+Rt("M96 2L134 16 126 84"),ticks:wt("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Rt("M112 14L120 48"),band:wt("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Rt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:wt("M60 10L208 90")+_o(134,50,12)+Rt("M92 34L112 44M156 56L176 66",!1),style:wt("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Rt("M126 28L150 56"),dome:wt("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Rt("M190 24L134 82 86 44"),height:wt("M92 20H176V80H92Z")+Rt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:wt("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Rt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:wt("M56 12V88H216")+Rt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:wt("M104 18H164V82H104Z")+Rt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:wt("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Rt("M88 50H180"),silhouette:wt("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Rt("M100 50H124M116 43L124 50 116 57"),lamp:wt("M236 10V90M124 28Q88 56 132 72L146 36Z")+_o(20,50,8)+Rt("M32 48L232 14M32 52L232 86"),pieces:wt("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Rt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:wt("M40 8H236M88 8V42M186 8V42")+wt("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Rt("M128 66H148"),about:wt("M42 84H226M134 84V36")+_o(70,22,9)+Rt("M134 36L200 84")},bg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),th=(n,e)=>{let t=bg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},nh={title:"Sol y ubicaci\xF3n",art:xn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},Mg=[[/^Secuenciador/,{art:xn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:xn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:xn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:xn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:xn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:xn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:xn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:xn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,nh],[/^Inspección/,{art:xn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:xn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],wg={art:xn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},Sg={art:xn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},Eg=[[/^Sol y aro/,{art:xn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:xn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:xn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,nh]];function Kl(n,e,t){return e==="ring"?Eg.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?axes:/^Instrumento/.test(n)?t?Sg:wg:Mg.find(([i])=>i.test(n))?.[1]}var Bb={title:"Simulaci\xF3n solar",art:xn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},zb={title:"Equilibrio",art:xn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},Vb={title:"\xD3ptica y fabricaci\xF3n",art:xn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var Ag={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ut=n=>document.getElementById(n),Tg={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},ih=n=>Tg[n]||"Sun"+n[0].toUpperCase()+n.slice(1),Cg=`
[hidden]{display:none!important}
body :is(button,input,select,textarea,summary,a):focus-visible,body .lit{outline:2px solid var(--gold)!important;outline-offset:-2px}
body :is(input,textarea,select).modified{border-left:3px solid var(--gold)!important}
body [aria-invalid=true],body input:invalid{outline:2px solid #e86c55!important}
body :disabled{opacity:.55}
body summary{position:relative;padding-right:42px!important}
#infobox{max-width:min(440px,93vw);max-height:85vh;overflow:auto;border:1px solid var(--line);border-radius:16px;padding:24px}
#infobox::backdrop{background:#08131399}
#infobox svg{max-width:100%;color:var(--gold)}
#inspection[hidden]{display:none!important}
body #stage #pan{display:grid;place-items:center;padding:0;touch-action:manipulation;min-width:36px;min-height:36px;line-height:1}
body #stage #pan svg{width:21px;height:21px;position:static;transform:none;flex:none}
body #pan svg{display:block!important;color:inherit!important;stroke:currentColor!important;pointer-events:none}
body #pan[aria-pressed=true] svg{stroke:#111!important}
body summary:not(:focus-visible){outline:none!important;box-shadow:none!important}
#pan[aria-pressed=true],body #timeline button[aria-pressed=true]{color:#111!important;background:#edc489!important;opacity:1!important}
.workspace.adjust,main.adjust{position:relative}
@media(min-width:961px){.workspace.adjust,main.adjust{display:grid!important;grid-template-columns:minmax(0,1fr) 18px var(--side,380px)!important;gap:0!important}.adjust>aside{min-width:0}.adjust.fold{--side:0px!important}.fold>aside{display:none}.splitter{grid-column:2;grid-row:1;cursor:col-resize;min-height:240px;display:grid;place-items:center;touch-action:none;background:linear-gradient(90deg,transparent 46%,var(--line) 46% 54%,transparent 54%)}.splitter button{min-width:18px!important;width:18px;padding:0!important;height:48px}}
@media(max-width:960px){.splitter{display:none}}
.sizer{cursor:row-resize;height:17px;text-align:center;line-height:13px;color:var(--gold);touch-action:none}
.splitter:hover,.sizer:hover{background:#cf9e5344}
#timeline,.row{display:flex;gap:5px;flex-wrap:wrap;margin:8px 0}
#timeline{overflow-x:auto;flex-wrap:nowrap;padding:6px 0}
#timeline button{flex:0 0 var(--thumb,60px);font-size:12px;padding:3px}
#timeline canvas,#frame{width:100%;height:auto;display:block}
#frame{cursor:crosshair;touch-action:none}#paintTools button,.row button{padding:5px;min-height:38px}
.eventRow{display:grid;grid-template-columns:30px minmax(0,1.35fr) minmax(0,1fr) 46px 32px 32px;gap:2px;margin:6px 0}
.eventRow :is(input,button){min-width:0!important;font-size:12px;padding:2px;width:100%}
@media(max-width:480px){.eventRow{grid-template-columns:34px 1.4fr 1fr}.eventRow input{font-size:14px}}
#working{position:fixed;bottom:15px;left:50%;transform:translateX(-50%);background:var(--paper);color:var(--ink);border:1px solid var(--gold);box-shadow:0 5px 25px #0005;padding:12px;border-radius:12px;width:min(92vw,425px);z-index:2000}#working progress{width:100%;accent-color:#dbac61}
#matrix .pair:not([hidden]),#sequence .pair{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px}#seriesFields .pair label:first-child{grid-column:span 2}#sequence :is(input,textarea,select,label){min-width:0;max-width:100%;width:100%}#matrix .pair:empty{display:none}#matrix .lock[aria-pressed=true]{background:#e8bc78!important;color:#163037!important}#pending{color:var(--gold)}#frameLabel,#rangeInfo{display:block;margin:10px 0}#matrix .actions button{font-size:21px;min-width:50px}#sequence #generate{width:100%;margin-bottom:6px}#sequence summary{cursor:pointer}#sequence :is(#prev,#next,#grow,#shrink){min-width:40px}
#matrix label{min-width:0}#matrix button.lock{padding:2px;min-width:31px;min-height:28px;float:right;color:var(--gold)}
#history{display:flex;flex-wrap:wrap;align-items:center}#history button{font-size:12px;min-height:34px;padding:5px;border:0;background:transparent}
`;function Rg(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;s.setAttribute("aria-valuemin",r?310:240),s.setAttribute("aria-valuenow",Math.round(l()));function c(d,f=!0){let p=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",p+"px"):t.style.setProperty("height",p+"px","important"),s.setAttribute("aria-valuenow",p),f&&localStorage.setItem(a,p)}let u=()=>{+localStorage.getItem(a)&&c(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let f=l(),p=r?d.clientX:d.clientY;s.onpointermove=g=>c(f+(r?p-g.clientX:g.clientY-p)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),c(l()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Ql(n,e,t,i){let r=n==="ring",s=ut(r?"stage":"viewport"),o=ut(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Cg})),Rg(document.querySelector(r?".workspace":"main"),s,r?s:o),ut("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){ut("follow")?.getAttribute("aria-pressed")==="true"&&ut("follow").click()}ut("pan").onclick=()=>{let I=ut("pan").getAttribute("aria-pressed")!=="true";ut("pan").setAttribute("aria-pressed",I),o.style.cursor=I?"move":"grab",ut("pan").title=I?"Volver a girar":"Desplazar vista",I&&(a(),r&&ut("turn")?.getAttribute("aria-pressed")==="true"&&ut("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=ut("infobox"),c=ut("working");c.querySelector("button").onclick=t;function u(I,P){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+P,l.querySelector("h2").textContent=I,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,f=I=>I.textContent.trim().replace(/^⚠\s*/,""),p=I=>I.parentNode.parentNode.closest("details");function g(){for(let I of document.querySelectorAll("aside summary,#orn summary")){if(I.querySelector(".infoBtn")||p(I))continue;let P=I.textContent.trim();I.append(SunIdentity.infoButton(P,()=>{let U=I.textContent.trim(),k=document.body.dataset.family==="planar",B=Kl(U,n,k),Y=[...I.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(q=>q!==I&&!q.parentNode.parentNode.closest("[hidden]")).map(q=>({title:f(q),...Kl(q.textContent.trim(),n,k)})).filter(q=>q.lead);B&&SunIdentity.help({title:f(I),...B,rows:th(B.rows,I.parentNode),more:Y,link:["Manual de "+(k?"SunPlanar":ih(n)),d]})}))}}g(),new MutationObserver(g).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",I=>I.target.classList.add("modified"));let v=document.createElement("div");v.id="history",(r?document.querySelector(".left"):ut("render").parentElement).append(v);function m(I){v.replaceChildren();for(let P of["magic",...I?["planar"]:[],n,...r?[]:["engine"]]){let U=document.createElement("button"),k="read."+P,B=ih(P)+" "+ki[P];U.textContent=B+(localStorage.getItem(k)===ki[P]?"":" \u2022"),U.onclick=()=>{localStorage.setItem(k,ki[P]),U.textContent=B,u(B,"<p>"+(ki[P]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+Ag[P]+"</p><a href='"+new URL("changelog.html#"+P,e)+"'>Historial completo</a>")},v.append(U)}}m(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(I=>I.json()).then(I=>{if(I[n]!==ki[n]){let P=document.createElement("button");P.textContent="Actualizar a "+I[n],P.onclick=()=>location.reload(),v.append(P)}}).catch(()=>{});let h=document.createElement("a");if(h.textContent="Cuaderno de uso \xB7 PDF",h.href=d+"#pdf",r?ut("outputs").before(h):ut("files").append(h),r)return;let w=I=>ut(I).closest("label");for(let I of["finish","lockD","lockW","tracking","trim","offset","lift"])w(I).hidden=!0;ut("dial").hidden=ut("align").hidden=!0;let M=document.createElement("div");M.className="pair",ut("matrix").querySelector("summary").after(M),M.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),M.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let A=!1,C=!1,E=1;function S(I,P){let U=document.createElement("button");U.className="lock",U.type="button";function k(){let B=P?ut(P).value==="yes":I==="lengthMm"?A:C;U.title=(B?"Desbloquear ":"Bloquear ")+(I==="mx"?"proporciones":w(I).firstChild.textContent),U.setAttribute("aria-label",U.title),U.setAttribute("aria-pressed",B);let Y=I==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(B?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):B?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";U.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+Y+'"/></svg>'}return U.onclick=B=>{B.preventDefault(),P?ut(P).value=ut(P).value==="yes"?"no":"yes":I==="lengthMm"?A=!A:(C=!C,E=+ut("mx").value/+ut("my").value),k(),P&&ut(P).dispatchEvent(new Event("change",{bubbles:!0}))},ut(I).before(U),k(),k}let N=[S("diam","lockD"),S("width","lockW"),S("lengthMm"),S("mx")];for(let I of["mx","my"])ut(I).addEventListener("change",()=>{C&&(I==="mx"?ut("my").value=Math.round(ut("mx").value/E):ut("mx").value=Math.round(ut("my").value*E))},!0);ut("lengthMm").onchange=()=>{A=!0,N[2]()},ut("ratio").step="any";let V=ut("align").parentElement;ut("matrix").append(V);for(let[I,P]of[["auto","\u2194"],["fit","\u2699"]]){let U=ut(I);U.hidden=!1,U.title=U.textContent,U.setAttribute("aria-label",U.title),U.textContent=P}document.querySelector("aside").prepend(ut("matrix"),ut("sequence"));let b=[ut("matrix"),ut("panel"),document.querySelector("#matrix")];b[2]=[...document.querySelectorAll("aside details")].find(I=>/Mecánica/.test(I.querySelector("summary")?.textContent))||b[0],b.forEach((I,P)=>{for(let U of["pointerenter","pointerleave"])I.addEventListener(U,()=>o.dispatchEvent(new CustomEvent("part",{detail:U==="pointerenter"?P:-1})))}),o.addEventListener("pick",I=>{let P=b[I.detail];P.open=!0,P.scrollIntoView({block:"nearest"}),P.classList.add("lit"),setTimeout(()=>P.classList.remove("lit"),1300)});let _;return{profile(I,P){n=I,d=new URL("guia.html?instrument="+n+(P?"&family=planar":""),e).href,h.href=d+"#pdf",m(P),C=A=!1;for(let U of["diam","ratio","lengthMm"])w(U).hidden=P;w("width").querySelector("button").hidden=P;for(let U of["coupon","fit","auto","reviewLimits"])ut(U).hidden=P;ut("plates").hidden=!P},dimensions(I){if(A){let P=+ut("diam").value,U=(ut("lengthMm").value-.22*P)*100*I.length/(I[0].length*P*.68*.96);if(U<45||U>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ut("ratio").value=U}},sync(I){N.forEach(P=>P()),ut("resolution").value==="native"&&(ut("mx").value=I.cols,ut("my").value=I.rows),ut("lengthMm").value=I.length.toFixed(5),ut("dimensions").textContent+=" \xB7 Paso "+I.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(I.pitch-I.width).toFixed(3)+" mm \xB7 Inclinaci\xF3n para la fecha "+(+ut("trim").value).toFixed(1).replace(".",",")+"\xB0"},busy(I,P=!0){c.querySelector("button").hidden=!P,clearInterval(_);let U=performance.now();c.hidden=!1;function k(){c.firstChild.textContent=I+" \xB7 "+((performance.now()-U)/1e3).toFixed(1)+" s"}k(),_=setInterval(k,200)},idle(){clearInterval(_),c.hidden=!0}}}if(ut("stage")&&ut("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0230",document.head.append(n);let e=ut("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}Ql("ring",new URL("/sunmagic/",location.href))}var bo=Math.PI/180,{sin:jr,cos:ta,tan:Xb,atan2:Pg,asin:Ig,max:jb,min:Yb,abs:$b}=Math;function Lg(n){let e=n/864e5-10957.5,t=280.46+.9856474*e,i=(357.528+.9856003*e)*bo,r=(t+1.915*jr(i)+.02*jr(2*i))*bo,s=(23.439-4e-7*e)*bo,o=Pg(ta(s)*jr(r),ta(r))/bo;return{dec:Ig(jr(s)*jr(r))/bo,equation:4*(((t-o+180)%360+360)%360-180)}}var Dg=n=>Lg(Date.parse(n+"T12:00Z")),Kt=n=>Dg(n).dec;function Mo(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*ta(a)-.032077*jr(a)-.014615*ta(2*a)-.040849*jr(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}function Yr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function ec(n,e,t){let i=(n.frames.length-1)/2,r=Yr(e,i*t),s=n.frames.map((o,a)=>{let[l,c,u]=qr(0,e,720+(a-i)*t,720,r).local;return u/c});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var Ng={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Ug(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||Ng[e]||""}var rh=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],sh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function oh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let l=n.querySelector("#atlas"),c=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),l.after(u);let d,f=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",f),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function p([v,m,h,w]){if(h<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=v,e.value=(+h).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,c.replaceChildren();let M=Ug(v,m,+w);M&&(s.value=M),u.textContent=M?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",f(),a()}if(!o.options.length)for(let v of[...rh.map(m=>m[0]),"Personalizada"])o.add(new Option(v,v));o.value="Personalizada",o.onchange=v=>{v.stopPropagation();let m=rh[o.selectedIndex];m&&p(m)};function g(){l.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=l.firstChild;d=v.lastChild,f(),v.onclick=m=>{let h=new DOMPoint(m.clientX,m.clientY).matrixTransform(v.getScreenCTM().inverse());p(["","",Math.max(-90,Math.min(90,90-h.y)),Math.max(-180,Math.min(180,h.x-180))])},i.oninput=()=>{let m=sh(i.value.trim());if(c.replaceChildren(),m.length<2)return;let h={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(M=>sh(M[0]).startsWith(m)||h[M[0]]?.startsWith(m)).slice(0,6)){let M=document.createElement("button");M.type="button",M.textContent=w[0]+" \xB7 "+w[1],M.onclick=()=>p(w),c.append(M)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{g(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return f}function tc(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function l(p,g){let v=p+","+g;return o.has(v)||(o.set(v,r.length),r.push([p,g,0],[p,g,t])),o.get(v)}let c=n[e],u=(p,g)=>p-g,d=[...new Set([0,n.height,...c.flatMap(p=>[p.y,p.y+p.h]),...i])].sort(u),f=d.map(p=>[0,...c.filter(g=>g.y<=p&&g.y+g.h>=p).flatMap(g=>[g.x,g.x+g.w]),n.length].sort(u));for(let p=1;p<d.length;p++){let g=d[p-1],v=d[p],m=[0,...c.filter(h=>h.y<=g&&h.y+h.h>=v).flatMap(h=>[h.x,h.x+h.w]),n.length].sort(u);for(let h=0;h<m.length;h+=2){let w=m[h],M=m[h+1],A=S=>f[S].filter(N=>N>=w&&N<=M).map(N=>l(N,d[S])),C=[...A(p-1),...A(p).reverse()],E=l((w+M)/2,(g+v)/2);C.forEach((S,N)=>{let V=C[(N+1)%C.length];s.push([V,S,E],[S+1,V+1,E+1]),a.delete(V+","+S)||a.set(S+","+V,[S,V])})}}for(let[p,g]of a.values())s.push([p,g,g+1],[p,g+1,p+1]);return{vertices:r,faces:s}}function Ei({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(p=>n[p]),c=a.map((p,g)=>p-o[g]),u=l.map((p,g)=>p-o[g]),d=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],f=Math.hypot(...d);if(!f)throw Error("Tri\xE1ngulo degenerado");for(let p of[...d.map(g=>g/f),...o,...a,...l])i.setFloat32(r,p,!0),r+=4;r+=2}return t}function $r({vertices:n,faces:e}){let t=[];function i(A){let C="#"+(t.length+1);return t.push(C+"="+A+";"),C}let r=n.map(A=>i("CARTESIAN_POINT('',("+A.map(C=>C.toFixed(8)).join(",")+"))")),s=e.map(A=>{let C=i("POLY_LOOP('',("+A.map(B=>r[B]).join(",")+"))"),E=i("FACE_OUTER_BOUND('',"+C+",.T.)"),[S,N,V]=A.map(B=>n[B]),b=N.map((B,Y)=>B-S[Y]),_=V.map((B,Y)=>B-S[Y]),I=[b[1]*_[2]-b[2]*_[1],b[2]*_[0]-b[0]*_[2],b[0]*_[1]-b[1]*_[0]],P=B=>i("DIRECTION('',("+B.map(Y=>(Y/Math.hypot(...B)).toFixed(10)).join(",")+"))"),U=i("AXIS2_PLACEMENT_3D('',"+r[A[0]]+","+P(I)+","+P(b)+")"),k=i("PLANE('',"+U+")");return i("FACE_SURFACE('',("+E+"),"+k+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),l=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),f=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),p=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+p+")");let g=i("PRODUCT_CONTEXT('',"+p+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+g+"))"),m=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),h=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+p+",'design')"),w=i("PRODUCT_DEFINITION('','',"+m+","+h+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+f+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:Jr,cos:Kr,asin:na,atan2:Fg,hypot:nc,sqrt:Zr,abs:Oi,min:hi,max:fn,PI:ic}=Math,rc=ic/180,lh=80*rc,ws={wall:2.4,cover:1.4,lip:1},ch=([,n,e])=>Fg(e,n),ia=n=>na(fn(-1,hi(1,n)));function ah(n,e,t,i,r){let s=ch(e),o=e[0]/nc(e[1],e[2]),a=[t,t+r].map(g=>[g*Jr(n.lo-s),g*Jr(n.hi-s)]),l=fn(...a.map(g=>g[0])),c=hi(...a.map(g=>g[1])),u=c-l;if(Kr(n.phi-s)<Kr(lh)||fn(Oi(l),Oi(c))>=t)return{clear:0};let d=(g,v)=>.0047*(Zr(v*v-g*g)-Zr(t*t-g*g))/Zr(v*v-g*g),f=[],p=[];for(let g of[l,c])for(let v of[t+i,t+i+r]){f.push(s+ia(g/v)-d(g,v),s+ia(g/v)+d(g,v));for(let m of[t,t+r])p.push(o*(Zr(v*v-g*g)-Zr(m*m-g*g)))}for(let g of[l,c])for(let v of[t-ws.cover,t+i+r+ws.cover])f.push(s+ia(g/v));return{rail:fn(...f.map(Oi)),clear:fn(0,u)/hi(...a.map(g=>g[1]-g[0])),lo:hi(...f.slice(0,8)),hi:fn(...f.slice(0,8)),l:hi(...p),r:fn(...p)}}function kg(n,e,t,i,r,s,o){let a=n.width/2,l=n.rows*o/2,c=l/Jr(s/2*rc),u=Array.from({length:n.rows},(g,v)=>{let m=(v-(n.rows-1)/2)*o,h={z:m,phi:na(m/c)},w=a;for(let M=0;M<4;M++){h.lo=na((m-w)/c),h.hi=na((m+w)/c);let A=e.vectors.map(E=>ah(h,E.local,c,t,i)).filter(E=>E.clear>0).sort((E,S)=>E.lo-S.lo),C=0;for(let E=1;E<A.length;E++){let[S,N]=[A[E-1],A[E]];(N.lo-S.lo)*(c+t)>n.width/2&&(C=fn(C,n.width/3-(N.lo-S.hi)*(c+t)))}if(C<1e-4||w<=a*.6)break;w=fn(a*.6,w-C/2*Kr(h.phi))}return h}),d=1/0,f=0,p=0;for(let[g,v]of u.entries()){v.beams=e.vectors.map((h,w)=>{let M=ah(v,h.local,c,t,i);return M.lost=M.clear<.5,M.lit=n.frames[w][g].some(Boolean),M});let m=v.beams.filter(h=>h.clear>0);if(v.from=hi(v.phi,...m.map(h=>h.lo)),v.to=fn(v.phi,...m.map(h=>h.hi)),p=fn(p,...m.map(h=>fn(Oi(h.l),Oi(h.r)))),f=fn(f,Oi(v.lo),Oi(v.hi),...m.map(h=>h.rail)),g){let h=u[g-1];d=hi(d,(v.from-h.to)*(c+t),(v.lo-h.hi)*c)}}return{R:c,rows:u,room:d,side:p,edge:f+(ws.lip+r)/c}}var ra=[90,80,70,60,50,40,30,20];function Og(n,e,t,i,r){let s;for(let o of ra)try{let a=sc({...n,columns:n.columns.map(l=>({...l})),cells:n.cells.map(l=>({...l}))},e,t,i,r,o);if(o===ra.at(-1)||!a.missed.length)return Object.assign(n,a)}catch(a){s=a}throw s}function sc(n,e,t,i,r,s){if(s==="auto")return Og(n,e,t,i,r);let o=+s,a=fn(.4,r),l=n.width/2;if(!(o>=10&&o<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,b]}of e.vectors)if(b<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let b of e.slots)if(Math.tan((b.duration||0)*ic/1440)*t>l)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let c=b=>kg(n,e,t,i,a,o,b),u=n.width+a,d=u;for(;c(d).room<a;)if(u=d,d*=1.3,d*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(d>u)for(let b=0;b<24;b++){let _=(u+d)/2;c(_).room<a?u=_:d=_}let f=d,{R:p,rows:g,side:v,edge:m}=c(f);if(m>lh)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let h=2*(l+v)+a,w=n.cols*h+4,M={front:p+i/2,back:p+t+i/2},A={front:2*m*M.front,back:2*m*M.back},C=2*(p+t+i)*Jr(m);if(fn(w,...Object.values(A))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let E=[],S=[],N=new Map;Object.assign(n,{planar:!0,curved:!0,arc:o,bend:p,edge:m,rowsAt:g,fold:M,spans:A,axial:h,pitch:f,length:w,height:C,radius:C/2,slot:n.width,separation:t,thickness:i,front:E,back:S,merged:0,web:a});let V=(b,_,I,P,U)=>({x:_+w/2,y:(I+m)*M[b],w:P,h:(U-I)*M[b]});for(let b of n.cells){let _=Math.floor(b.id/n.cols),I=g[_],P=b.x=(b.col-(n.cols-1)/2)*h;if(b.z=I.z,b.phi=I.phi,b.y=p*(Kr(I.phi)-1),n.columns[b.col].x=P,b.windows=[],n.block!==b.id){for(let[U,k]of I.beams.entries()){if(!n.frames[U][_][b.col])continue;if(k.lost){N.set(U,(N.get(U)||0)+1);continue}let B=P+k.l-l,Y=P+k.r+l,{lo:q,hi:xe}=k;for(let ve=0;ve<b.windows.length;){let ye=b.windows[ve];if(ye.l>Y+1e-6||B>ye.r+1e-6||ye.lo>xe+1e-8||q>ye.hi+1e-8){ve++;continue}B=hi(B,ye.l),Y=fn(Y,ye.r),q=hi(q,ye.lo),xe=fn(xe,ye.hi),b.windows.splice(ve,1),n.merged++,ve=0}b.windows.push({l:B,r:Y,lo:q,hi:xe})}if(b.windows.length){E.push(V("front",P-l,I.lo,n.width,I.hi));for(let U of b.windows){S.push(V("back",U.l,U.lo,U.r-U.l,U.hi));for(let k of b.windows)U!==k&&(n.web=hi(n.web,nc(fn(0,U.l-k.r,k.l-U.r),fn(0,U.lo-k.hi,k.lo-U.hi)*(p+t))))}}}}if(n.reach=hi(...g.flatMap(b=>b.beams.filter(_=>_.lit).map(_=>_.clear))),n.missed=[...N].map(([b,_])=>({k:b,cells:_})).sort((b,_)=>b.k-_.k),!E.length)throw Error(N.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(S.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function uh(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,l=n.width/2,c=n.rowsAt[Math.floor(e.id/n.cols)];if(fn(Oi(i),Oi(r))>l)return{open:!1,end:0};let u=ch(t),d=nc(t[1],t[2]),f=(c.lo+c.hi)/2,p=f+(c.hi-c.lo)/2*r/l;if(Kr(p-u)<=0)return{open:!1,end:0};let g=s*Jr(p-u),v=Zr(s*s-g*g),m=C=>{let E=Zr(C*C-g*g)-v;return{phi:u+ia(g/C),x:e.x+i+E*t[0]/d,end:E*t[1]/d}},h=m(s+a);if(h.phi<c.lo-1e-12||h.phi>c.hi+1e-12||Oi(h.x-e.x)>l)return{open:!1,end:0};let w=m(s+o),M=m(s+o+a),A=Math.round(w.x/n.axial+(n.cols-1)/2);if(A>=0&&A<n.cols){for(let C=0;C<n.rows;C++)if(!(w.phi<n.rowsAt[C].from-.2||w.phi>n.rowsAt[C].to+.2)){for(let E of n.cells[C*n.cols+A].windows)if([w,M].every(S=>S.x>=E.l-1e-9&&S.x<=E.r+1e-9&&S.phi>=E.lo-1e-12&&S.phi<=E.hi+1e-12))return{open:!0,end:M.end}}}return{open:!1,end:w.end}}var dh=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*rc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function hh(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*Kr(s)-n.bend,o*Jr(s)]}function fh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=hi(ic/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*Kr(o)-n.bend,hi:s-n.bend,half:s*Jr(o)}}function ph(n,e,t,i,r,s="flat",o="auto"){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return sc(n,e,t,i,r,o);let a=e.vectors.map(({local:[w,M,A]},C)=>{if(M<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[C].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[w/M,A/M]}),l=n.width/2,c=Math.max(.4,r),u=w=>2*(l+Math.max(...a.map(M=>Math.abs(M[w])))*(t+i))+c,d=u(0),f=u(1),p=n.rows*f+4,g=n.cols*d+4;if(Math.max(g,p)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let v=[],m=[];Object.assign(n,{planar:!0,axial:d,pitch:f,length:g,height:p,radius:p/2,slot:n.width,separation:t,thickness:i,front:v,back:m,merged:0,web:c});let h=(w,M,A,C)=>({x:w+g/2,y:M+p/2,w:A,h:C});for(let w of n.cells){let M=w.x=(w.col-(n.cols-1)/2)*d,A=w.z=(Math.floor(w.id/n.cols)-(n.rows-1)/2)*f;if(n.columns[w.col].x=M,w.windows=[],n.block===w.id)continue;let C=Math.floor(w.id/n.cols);for(let[E,[S,N]]of a.entries()){if(!n.frames[E][C][w.col])continue;let V=t+i/2,b=M+V*S-l-Math.abs(S)*i/2,_=M+V*S+l+Math.abs(S)*i/2,I=A+V*N-l-Math.abs(N)*i/2,P=A+V*N+l+Math.abs(N)*i/2;for(let U=0;U<w.windows.length;){let k=w.windows[U];if(k.l>_+1e-6||b>k.r+1e-6||k.lo>P+1e-6||I>k.hi+1e-6){U++;continue}b=Math.min(b,k.l),_=Math.max(_,k.r),I=Math.min(I,k.lo),P=Math.max(P,k.hi),w.windows.splice(U,1),n.merged++,U=0}w.windows.push({l:b,r:_,lo:I,hi:P})}if(w.windows.length){v.push(h(M-l,A-l,n.width,n.width));for(let E of w.windows){m.push(h(E.l,E.lo,E.r-E.l,E.hi-E.lo));for(let S of w.windows)E!==S&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,E.l-S.r,S.l-E.r),Math.max(0,E.lo-S.hi,S.lo-E.hi))))}}}if(!v.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(m.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function mr(n,e,t,i=0,r=0){if(!n.planar)return Zl(n,e,t,i,r);if(n.curved)return uh(n,e,t,i,r);let[s,o,a]=t,l=n.thickness,c=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*l),Math.abs(r+d*l))>n.width/2)return{open:!1,end:0};let f=e.x+i+u*c,p=e.z+r+d*c,g=Math.round(f/n.axial+(n.cols-1)/2),v=Math.round(p/n.pitch+(n.rows-1)/2),m=g<0||g>=n.cols?[]:n.cells[v*n.cols+g]?.windows||[];for(let h of m)if(f>=h.l&&f<=h.r&&p>=h.lo&&p<=h.hi&&f+l*u>=h.l&&f+l*u<=h.r&&p+l*d>=h.lo&&p+l*d<=h.hi)return{open:!0,end:c+l};return{open:!1,end:c}}function ii(n,e,t,i=!0){if(!n.planar)return Jd(n,e,t,i);let r=Xr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],l=0,c=0,u=0,d=0,f=0;return{flux:n.cells.map(g=>{let v=0;if(e.alt>0)for(let h of r)for(let[w,M]of o)mr(n,g,h,w,M).open&&v++;let m=v/(r.length*o.length);return a[g.id]?(l++,c+=m,m<.25&&f++):(u=Math.max(u,m),m>=.25&&d++),m}),signal:c/(l||1),leak:u,ghosts:d,lost:f}}var mh=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function sa(n,e){if(!n.curved)return tc(n,e,n.thickness);let t=tc(mh(n,e),e,n.thickness,dh(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=hh(n,e,i);return[o,s,r+n.length/2]})}}function oa(n,e){let t=mh(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var Ve=n=>document.getElementById(n),xt=n=>Ve(n).value,cn=n=>+xt(n),wo=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",fi=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',aa=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function la(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),d=l+.85-1.7*t;return n==="video"?+[Math.abs(c-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(i))**3<l*l*c*c*c,u<.75&&Math.hypot(d,c)>.62,u<.23||Math.hypot(l-Math.cos(i),c-.7*Math.sin(i))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(d,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([f,p])=>Math.hypot(l-f,c-p)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function gh(){let n=(e,t)=>Ve(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+fi("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+wo("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+fi("mx","Columnas",24,2,128,1)+fi("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",wo("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ve("trim").closest("label").insertAdjacentHTML("afterend",wo("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function vh(n,e){Ve("resolution").onchange=()=>{xt("resolution").includes("\xD7")&&([Ve("mx").value,Ve("my").value]=xt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||xt("lockW")==="yes"||xt("resolution")!=="native"&&(Ve("width").value=Math.max(.05,Math.min(cn("width"),cn("diam")*.42/cn("my"))).toFixed(3))}for(let i of["mx","my"])Ve(i).onchange=()=>{Ve("resolution").value="Personalizada",t()};return Ve("trim").onchange=()=>Ve("tracking").value="manual",Ve("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=Ve("yearMap").getContext("2d"),l=xt("date").slice(0,4);if(!i)return;let c=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=Kt(l+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),c.forEach((f,p)=>{let g=s(f,d),v=o(f,d),m=pr(g,ii(i,g,v,!1),!0);a.fillStyle=g.alt<=0?"#445255":m==="clear"?"#56be94":m==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*p/c.length,u*25,505/c.length-1,23)}),await new Promise(requestAnimationFrame)}},Ve("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let l=0,c=0,u=Kt(xt("date")),d=i.seasonal?[720]:o;for(let p of d){let g=s(p,u),v=ii(i,g,a(p,u),!1);c+=v.signal-v.leak,l+=pr(g,v,!0)==="clear"}let f=document.createElement("p");f.textContent=xt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+l+"/"+d.length+" claras \xB7 contraste medio "+Math.round(c*100/d.length)+" %",Ve("compareRows").prepend(f),Ve("compareRows").children.length>2&&Ve("compareRows").lastChild.remove()},oh({root:Ve("city").closest("details"),lat:Ve("lat"),lon:Ve("lon"),name:Ve("locality"),elev:Ve("elev"),zone:Ve("zone"),select:Ve("city"),commit:()=>e(!1)}),()=>{Ve("lat").dispatchEvent(new Event("input")),Ve("programHint").textContent=xt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var ma=Xd(wh(),1),vt=n=>document.getElementById(n),Bi=n=>JSON.parse(JSON.stringify(n)),So=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),pa=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Eh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function Yi(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:pa(r.hour),delta:Kt(r.date)}})}let e=+n.n,t=pa(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Kt(n.date)}))}function ga(n,e){let t=Yi(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(l=>l.t))+Math.max(...t.map(l=>l.t)))/2):pa(n.center),s=i&&t.length>1&&t.every(l=>l.t===r),o=s?0:i?t.reduce((l,c)=>l+c.delta,0)/t.length:Yr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:l,delta:c})=>qr(e,c,l,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Ah(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Th(n,e){Zd(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Sh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Ch(n,e,t,i,r,s){let o=vt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Sh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Sh([5,10,15,20,30,60].map($=>[$,$+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label class="stack">Tipograf\xEDa<select id="seqFont">${vt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map(($,K)=>'<button data-pen="'+K+'">'+$+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map(($,K)=>'<option value="'+K+'">'+$+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json" aria-label="Abrir secuencia JSON"><div id="stored"></div></details>`;let l={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},c,u=0,d,f=[],p=new Set,g=60,v,m=[],h=[],w=1,M=!1,A="sunmagic.sequences",C=0,E="sunmagic.draft."+n;function S($){vt("pending").textContent=$}function N(){M=!0;try{sessionStorage.setItem(E,JSON.stringify(c))}catch{}S("Cambios pendientes de aplicar")}function V(){for(let[K,X]of Object.entries(l))vt(K).value=c[X];let $=c.kind==="point";vt("seriesFields").hidden=$,vt("points").hidden=vt("addPoint").hidden=!$,vt("contentKind").closest("label").hidden=$,vt("preset").closest("label").hidden=c.type!=="clock",vt("points").replaceChildren(),$&&c.points.forEach((K,X)=>{let ie=document.createElement("div");ie.className="eventRow",ie.innerHTML='<button title="Seleccionar">'+(X+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ue,he,_e]=ie.querySelectorAll("button");ue.onclick=()=>I(X),ie.querySelectorAll("input").forEach((fe,Ee)=>{let Le=["date","hour","duration"][Ee];fe.value=K[Le],fe.onchange=()=>{K[Le]=Ee===2?+fe.value:fe.value,u=X,N(),P()}});function oe(fe){if(!fe&&c.points.length===1||fe===2&&c.points.length>=97)return;let Ee=c.points.map((H,lt)=>c.texts?.[lt]);Ee.splice(X,1,...Array(fe).fill(Ee[X])),c.texts=Object.fromEntries(Ee.map((H,lt)=>[lt,H]).filter(H=>H[1]));let Le=c.points.map((H,lt)=>c.art[lt]||f[lt]);Le.splice(X,1,...Array(fe).fill(Le[X])),c.points.splice(X,1,...Array.from({length:fe},()=>Bi(K))),c.art=Object.fromEntries(Le.map((H,lt)=>[lt,H]).filter(H=>H[1])),N(),V(),P()}he.onclick=()=>oe(2),_e.onclick=()=>oe(0),vt("points").append(ie)}),$&&vt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b($,K){let X=$.getContext("2d");X.fillStyle="#101b20",X.fillRect(0,0,$.width,$.height),X.fillStyle="#f1c783";let ie=$.width/K[0].length,ue=$.height/K.length;K.forEach((he,_e)=>he.forEach((oe,fe)=>{X.fillStyle=oe?"#f1c783":"#213537",X.fillRect(ie*fe,ue*_e,ie*.92,ue*.92)}))}function _(){if(!f.length)return;let $=f[u],K=Yi(c)[u];b(vt("frame"),$),vt("frameLabel").textContent=u+1+" / "+f.length+" \xB7 "+K.date+" \xB7 "+So(K.t)+" \xB7 "+$[0].length+" \xD7 "+$.length+" \xB7 Declinaci\xF3n de dise\xF1o "+K.delta.toFixed(2)+"\xB0",[...vt("timeline").children].forEach((X,ie)=>{if(X.setAttribute("aria-pressed",ie===u||p.has(ie)),ie===u){b(X.firstChild,$);let ue=vt("timeline");ue.scrollLeft+=X.getBoundingClientRect().left-ue.getBoundingClientRect().left-(ue.clientWidth-X.offsetWidth)/2}})}function I($,K=!0){f.length&&(u=($+f.length)%f.length,_(),K&&i(Yi(c)[u]))}function P(){try{let{slots:$,vectors:K}=ga(c,+vt("lat").value);f=e(c),u=Math.min(u,f.length-1),vt("rangeInfo").textContent=So($[0].t)+" \u2013 "+So($[$.length-1].t)+" \xB7 "+$.length+" estados"+(c.kind==="series"?" \xB7 "+c.step/4+"\xB0 entre lecturas":""),K.some(X=>X.alt<=0)&&(vt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),c.kind==="point"&&$.some((X,ie)=>$.slice(0,ie).some(ue=>Math.hypot(X.delta-ue.delta,(X.t-ue.t)/4)<.53))&&(vt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),vt("timeline").replaceChildren(),f.forEach((X,ie)=>{let ue=document.createElement("button"),he=document.createElement("canvas");he.width=100,he.height=64,b(he,X),ue.append(he,So($[ie].t)),ue.onclick=_e=>{_e.ctrlKey||_e.shiftKey||_e.metaKey?p.has(ie)?p.delete(ie):p.add(ie):p.clear(),I(ie)},vt("timeline").append(ue)}),_()}catch($){f=[],S($.message)}}function U($,K=!1){if(k(),c=Bi($),M=!1,m=[],h=[],p.clear(),u=0,K||sessionStorage.removeItem(E),K)try{let X=sessionStorage.getItem(E);X&&(c=JSON.parse(X),M=!0)}catch{}V(),S(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),P()}a.addEventListener("change",$=>$.stopPropagation());for(let[$,K]of Object.entries(l))vt($).onchange=()=>{if(c[K]=["step","n"].includes(K)?+vt($).value:vt($).value,K==="font")try{let X={...c.art};for(let[ie,ue]of Object.entries(c.texts||{}))X[ie]=s(ue,c.font);c.art=X}catch(X){S(X.message);return}["step","center","n","kind","type"].includes(K)&&(c.preset="custom"),K==="preset"&&c.preset!=="custom"&&(c.center=["am","dual"].includes(c.preset)?"09:00":c.preset==="pm"?"15:00":"12:00",c.step=20,c.n=c.preset==="full"?35:19),K==="kind"&&c.kind==="point"&&(c.type==="clock"&&(c.base=Bi(f)),c.type="custom"),N(),V(),P()};vt("addPoint").onclick=()=>{if(c.points.length>=97)return;let $=c.points[c.points.length-1];c.points.push({...$,hour:So((pa($.hour)+20)%1440)}),u=c.points.length-1,N(),V(),P()},vt("prev").onclick=()=>I(u-1),vt("next").onclick=()=>I(u+1);function k(){clearInterval(d),d=null,vt("previewPlay").textContent="\u25B6 Vista previa"}vt("previewPlay").onclick=()=>{if(d)return k();d=setInterval(()=>I(u+1,!1),420),vt("previewPlay").textContent="\u2161 Pausa"};for(let $ of["grow","shrink"])vt($).onclick=()=>{vt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+($==="grow"?14:-14))))+"px")};function B(){m.push(Bi([c.art,c.texts||{}])),m.length>24&&m.shift(),h=[]}let Y=vt("frame"),q=vt("paintTools");Y.onkeydown=$=>{$.key==="Enter"&&(q.hidden=!1)},Y.onpointerdown=$=>{if(!f.length)return;if(k(),q.hidden){q.hidden=!1;return}Y.setPointerCapture($.pointerId),B(),c.texts&&delete c.texts[u];let K=c.art[u]=Bi(f[u]);f[u]=K;let X=ie=>{let ue=Y.getBoundingClientRect(),he=Math.floor(K[0].length*(ie.clientX-ue.left)/ue.width),_e=Math.floor(K.length*(ie.clientY-ue.top)/ue.height);K[_e]?.[he]!=null&&(K[_e][he]=w,_(),N())};Y.onpointermove=X,Y.onlostpointercapture=()=>Y.onpointermove=null,X($)},q.onclick=$=>{if(!$.target.dataset.pen||!f.length)return;let K=+$.target.dataset.pen;if(K<2){w=1-K;for(let X of q.children)X.setAttribute("aria-pressed",X===$.target);return}if(K===8){q.hidden=!0;return}if(K===4){v=Bi(f[u]);return}if(K===6||K===7){let X=K===6?m:h,ie=K===6?h:m;if(!X.length)return;ie.push(Bi([c.art,c.texts||{}])),[c.art,c.texts]=X.pop()}else{B();for(let X of new Set([u,...p]))f[X]&&(c.texts&&delete c.texts[X],c.art[X]=K===5&&v?Bi(v):f[X].map(ie=>ie.map(ue=>K===2?1-ue:K===3?0:ue)))}N(),P()};function xe($,K){!f.length||!$.length||(B(),$.slice(0,f.length-u).forEach((X,ie)=>{c.art[u+ie]=X,c.texts??(c.texts={}),K?c.texts[u+ie]=K[ie]:delete c.texts[u+ie]}),N(),P(),$.length>f.length-u&&S("Se insertaron "+(f.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}vt("putText").onclick=()=>{try{let $=vt("caption").value.split(`
`);xe($.map(K=>s(K,c.font)),$)}catch($){S($.message)}},vt("examples").onchange=$=>{if(!$.target.value)return;let K=+$.target.value;K>=10?(vt("caption").value=aa[K-10],vt("putText").click()):xe(Array.from({length:K<5?f.length-u:1},(X,ie)=>la(K<5?"video":"picture",K%5,ie/Math.max(1,f.length-u-1)))),$.target.value=""},vt("importMedia").onchange=async $=>{let K=C,X=[...$.target.files];$.target.value="";let ie=document.createElement("canvas"),ue=ie.getContext("2d",{willReadFrequently:!0}),he=[];if(!f.length)return;ie.width=f[0][0].length,ie.height=f[0].length;function _e(fe){if(K!==C)throw Error();ue.fillStyle="#000",ue.fillRect(0,0,ie.width,ie.height),ue.drawImage(fe,0,0,ie.width,ie.height);let Ee=ue.getImageData(0,0,ie.width,ie.height).data;he.push(f[0].map((Le,H)=>Le.map((lt,ct)=>{let dt=4*(ct+H*ie.width);return+(Ee[dt]*.3+Ee[dt+1]*.59+Ee[dt+2]*.11>127)})))}let oe=f.length-u;try{S("Leyendo archivos\u2026");for(let fe of X){if(he.length>=oe)break;if(fe.type==="image/gif"){let Ee=(0,ma.parseGIF)(await fe.arrayBuffer()),Le=document.createElement("canvas"),H=Le.getContext("2d");if(Le.width=Ee.lsd.width,Le.height=Ee.lsd.height,Le.width*Le.height*Ee.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let lt of(0,ma.decompressFrames)(Ee,!0)){let{left:ct,top:dt,width:we,height:Ge}=lt.dims,Re=document.createElement("canvas");Re.width=we,Re.height=Ge,Re.getContext("2d").putImageData(new ImageData(lt.patch,we,Ge),0,0);let R=lt.disposalType===3?H.getImageData(0,0,Le.width,Le.height):null;if(H.drawImage(Re,ct,dt),_e(Le),he.length>=oe)break;lt.disposalType===2&&H.clearRect(ct,dt,we,Ge),R&&H.putImageData(R,0,0)}}else if(fe.type.startsWith("video")){let Ee=document.createElement("video"),Le=URL.createObjectURL(fe);try{await new Promise((lt,ct)=>{Ee.onloadeddata=lt,Ee.onerror=ct,Ee.src=Le});let H=oe-he.length;for(let lt=0;lt<H;lt++)await new Promise((ct,dt)=>{Ee.onseeked=ct,Ee.onerror=dt,Ee.currentTime=Ee.duration*(lt+.5)/H}),_e(Ee)}finally{URL.revokeObjectURL(Le)}}else{let Ee=await createImageBitmap(fe);_e(Ee),Ee.close()}}K===C&&xe(he)}catch(fe){K===C&&S(fe.message||"No se pudo leer el archivo.")}};function ve($){if(Yi($),!["series","point"].includes($.kind)||!["clock","custom"].includes($.type)||!Array.isArray($.points)||!$.points.length||$.points.length>97)throw Error();if(e($),!Array.isArray($.points)||!$.art||!Array.isArray($.base)||!$.base.length)throw Error("Formato incompatible");U($),N()}function ye(){let $=JSON.parse(localStorage.getItem(A)||"[]");return vt("stored").replaceChildren(),$.forEach((K,X)=>{let ie=document.createElement("button");ie.textContent=K.name,ie.onclick=()=>ve(K.data),vt("stored").append(ie)}),$}vt("storeSeq").onclick=()=>{let $=prompt("Nombre de la secuencia");if($)try{localStorage.setItem(A,JSON.stringify([{name:$,data:c},...ye().filter(K=>K.name!==$)])),ye()}catch{S("Sin espacio. Exporta el JSON.")}},vt("downloadSeq").onclick=()=>{let $=document.createElement("a");$.href=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),$.download="secuencia-solar.json",$.click(),setTimeout(()=>URL.revokeObjectURL($.href),3e3)},vt("loadSeq").onchange=async $=>{try{ve(JSON.parse(await $.target.files[0].text()))}catch{S("Secuencia incompatible.")}$.target.value=""};try{ye()}catch{}return vt("discard").onclick=()=>{k(),sessionStorage.removeItem(E),U(r())},vt("generate").onclick=async()=>{k();let $=C;try{Yi(c);let K=JSON.stringify(c);S("Calculando geometr\xEDa\u2026");let X=await t(Bi(c));if($!==C)return;X&&JSON.stringify(c)===K?(M=!1,sessionStorage.removeItem(E),S("Modelo actualizado.")):S("Revisa los cambios pendientes.")}catch(K){S(K.message)}},{recover:U,refresh:P,pause:k,loadDraft:ve,snapshot(){return Yi(c),e(c),Bi(c)},profile($){C++,k(),E="sunmagic.draft."+$,v=null,q.hidden=!0}}}var Ss=n=>pr({alt:1},n,!0)==="clear";function Rh(n,e,t,i,r,s,o){let a=.68/n,l=a*.96*i/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Ph(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=n.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let d=10+u%n.cols*o,f=40+Math.floor(u/n.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(d,f,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(d+309,f,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),d=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),f=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(d<0||f<0||d>=n.cols||f>=n.rows)return;let p=document.getElementById("col");p.value=d+1,document.getElementById("row").value=f+1,p.closest("details").open=!0,i(),p.scrollIntoView({block:"center"})}}function Ih(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div></div>'),n("viewport").prepend(n("scene"),n("unfold"));for(let o of["plus","minus","reset"])n("lens").append(n(o));SunIdentity.dock(n("views"),n("viewport")),n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var p0=0,Lh=1,m0=2;var Of=1,g0=2,er=3,Cr=0,Vn=1,Dn=2,Ar=0,zs=1,Dh=2,Nh=3,Uh=4,v0=5,os=100,y0=101,x0=102,_0=103,b0=104,M0=200,w0=201,S0=202,E0=203,Hc=204,Gc=205,A0=206,T0=207,C0=208,R0=209,P0=210,I0=211,L0=212,D0=213,N0=214,Wc=0,qc=1,Xc=2,Ws=3,jc=4,Yc=5,$c=6,Zc=7,Bf=0,U0=1,F0=2,Tr=0,k0=1,O0=2,B0=3,sd=4,z0=5,V0=6,H0=7;var zf=300,qs=301,Xs=302,Jc=303,Kc=304,vl=306,Qc=1e3,ir=1001,eu=1002,mi=1003,G0=1004;var va=1005;var Ri=1006,lc=1007;var ls=1008;var or=1009,Vf=1010,Hf=1011,Uo=1012,od=1013,cs=1014,rr=1015,Go=1016,ad=1017,ld=1018,js=1020,Gf=35902,Wf=1021,qf=1022,Pi=1023,Xf=1024,jf=1025,Vs=1026,Ys=1027,Yf=1028,cd=1029,$f=1030,ud=1031;var dd=1033,Ha=33776,Ga=33777,Wa=33778,qa=33779,tu=35840,nu=35841,iu=35842,ru=35843,su=36196,ou=37492,au=37496,lu=37808,cu=37809,uu=37810,du=37811,hu=37812,fu=37813,pu=37814,mu=37815,gu=37816,vu=37817,yu=37818,xu=37819,_u=37820,bu=37821,Xa=36492,Mu=36494,wu=36495,Zf=36283,Su=36284,Eu=36285,Au=36286;var Ya=2300,Tu=2301,cc=2302,Fh=2400,kh=2401,Oh=2402;var W0=3200,q0=3201;var Jf=0,X0=1,Er="",oi="srgb",Dr="srgb-linear",hd="display-p3",yl="display-p3-linear",$a="linear",Qt="srgb",Za="rec709",Ja="p3";var Es=7680;var Bh=519,j0=512,Y0=513,$0=514,Kf=515,Z0=516,J0=517,K0=518,Q0=519,zh=35044;var Vh="300 es",sr=2e3,Ka=2001,Rr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,Cu=180/Math.PI;function Wo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Xn(n,e,t){return Math.max(e,Math.min(t,n))}function ev(n,e){return(n%e+e)%e}function dc(n,e,t){return(1-t)*n+t*e}function Eo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Dt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],v=r[0],m=r[3],h=r[6],w=r[1],M=r[4],A=r[7],C=r[2],E=r[5],S=r[8];return s[0]=o*v+a*w+l*C,s[3]=o*m+a*M+l*E,s[6]=o*h+a*A+l*S,s[1]=c*v+u*w+d*C,s[4]=c*m+u*M+d*E,s[7]=c*h+u*A+d*S,s[2]=f*v+p*w+g*C,s[5]=f*m+p*M+g*E,s[8]=f*h+p*A+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hc.makeScale(e,t)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new Tt;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tv(){let n=Qa("canvas");return n.style.display="block",n}var Hh={};function ja(n){n in Hh||(Hh[n]=!0,console.warn(n))}function nv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function iv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Gh=new Tt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wh=new Tt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ao={[Dr]:{transfer:$a,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[oi]:{transfer:Qt,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[yl]:{transfer:$a,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Wh),fromReference:n=>n.applyMatrix3(Gh)},[hd]:{transfer:Qt,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Wh),fromReference:n=>n.applyMatrix3(Gh).convertLinearToSRGB()}},sv=new Set([Dr,yl]),Wt={enabled:!0,_workingColorSpace:Dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!sv.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Ao[e].toReference,r=Ao[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ao[n].primaries},getTransfer:function(n){return n===Er?$a:Ao[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Ao[e].luminanceCoefficients)}};function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,Ru=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=Qa("canvas")),As.width=e.width,As.height=e.height;let i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hs(t[i]/255)*255):t[i]=Hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ov=0,el=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pc(r[o].image)):s.push(pc(r[o]))}else s=pc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ru.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var av=0,ai=class n extends Rr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ir,r=ir,s=Ri,o=ls,a=Pi,l=or,c=n.DEFAULT_ANISOTROPY,u=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Wo(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qc:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case eu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qc:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case eu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=zf;ai.DEFAULT_ANISOTROPY=1;var jt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,A=(p+1)/2,C=(h+1)/2,E=(u+f)/4,S=(d+v)/4,N=(g+m)/4;return M>A&&M>C?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=S/i):A>C?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=E/r,s=N/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=S/s,r=N/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-v)/w,this.z=(f-u)/w,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pu=class extends Rr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new ai(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new el(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ar=class extends Pu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tl=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Iu=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==f||c!==p||u!==g){let m=1-a,h=l*f+c*p+u*g+d*v,w=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){let C=Math.sqrt(M),E=Math.atan2(C,h*w);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let A=a*w;if(l=l*m+f*A,c=c*m+p*A,u=u*m+g*A,d=d*m+v*A,m===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-a*p,e[t+2]=c*g+u*p+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new Z,qh=new Pr,gi=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ya.copy(i.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),xa.subVectors(this.max,To),Ts.subVectors(e.a,To),Cs.subVectors(e.b,To),Rs.subVectors(e.c,To),xr.subVectors(Cs,Ts),_r.subVectors(Rs,Cs),Qr.subVectors(Ts,Rs);let t=[0,-xr.z,xr.y,0,-_r.z,_r.y,0,-Qr.z,Qr.y,xr.z,0,-xr.x,_r.z,0,-_r.x,Qr.z,0,-Qr.x,-xr.y,xr.x,0,-_r.y,_r.x,0,-Qr.y,Qr.x,0];return!gc(t,Ts,Cs,Rs,xa)||(t=[1,0,0,0,1,0,0,0,1],!gc(t,Ts,Cs,Rs,xa))?!1:(_a.crossVectors(xr,_r),t=[_a.x,_a.y,_a.z],gc(t,Ts,Cs,Rs,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$i=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ai=new Z,ya=new gi,Ts=new Z,Cs=new Z,Rs=new Z,xr=new Z,_r=new Z,Qr=new Z,To=new Z,xa=new Z,_a=new Z,es=new Z;function gc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){es.fromArray(n,s);let a=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),u=i.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var lv=new gi,Co=new Z,vc=new Z,$s=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Co,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(vc)),this.expandByPoint(Co.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new Z,yc=new Z,ba=new Z,br=new Z,xc=new Z,Ma=new Z,_c=new Z,Fo=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yc.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),br.copy(this.origin).sub(yc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=br.dot(this.direction),l=-br.dot(ba),c=br.lengthSq(),u=Math.abs(1-o*o),d,f,p,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let v=1/u;d*=v,f*=v,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(yc).addScaledVector(ba,f),p}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){xc.subVectors(t,e),Ma.subVectors(i,e),_c.crossVectors(xc,Ma);let o=this.direction.dot(_c),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;br.subVectors(this.origin,e);let l=a*this.direction.dot(Ma.crossVectors(br,Ma));if(l<0)return null;let c=a*this.direction.dot(xc.cross(br));if(c<0||l+c>o)return null;let u=-a*br.dot(_c);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(e,t,i,r,s,o,a,l,c,u,d,f,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,p,g,v,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,p,g,v,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ps.setFromMatrixColumn(e,0).length(),s=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*d,g=c*u,v=c*d;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*d,g=c*u,v=c*d;t[0]=f-v*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cv,e,uv)}lookAt(e,t,i){let r=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Mr.crossVectors(i,ri),Mr.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Mr.crossVectors(i,ri)),Mr.normalize(),wa.crossVectors(ri,Mr),r[0]=Mr.x,r[4]=wa.x,r[8]=ri.x,r[1]=Mr.y,r[5]=wa.y,r[9]=ri.y,r[2]=Mr.z,r[6]=wa.z,r[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],h=i[14],w=i[3],M=i[7],A=i[11],C=i[15],E=r[0],S=r[4],N=r[8],V=r[12],b=r[1],_=r[5],I=r[9],P=r[13],U=r[2],k=r[6],B=r[10],Y=r[14],q=r[3],xe=r[7],ve=r[11],ye=r[15];return s[0]=o*E+a*b+l*U+c*q,s[4]=o*S+a*_+l*k+c*xe,s[8]=o*N+a*I+l*B+c*ve,s[12]=o*V+a*P+l*Y+c*ye,s[1]=u*E+d*b+f*U+p*q,s[5]=u*S+d*_+f*k+p*xe,s[9]=u*N+d*I+f*B+p*ve,s[13]=u*V+d*P+f*Y+p*ye,s[2]=g*E+v*b+m*U+h*q,s[6]=g*S+v*_+m*k+h*xe,s[10]=g*N+v*I+m*B+h*ve,s[14]=g*V+v*P+m*Y+h*ye,s[3]=w*E+M*b+A*U+C*q,s[7]=w*S+M*_+A*k+C*xe,s[11]=w*N+M*I+A*B+C*ve,s[15]=w*V+M*P+A*Y+C*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*p-i*l*p)+v*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+t*c*d-t*a*p-s*o*d+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-t*l*d+t*a*f+r*o*d-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],h=e[15],w=d*m*c-v*f*c+v*l*p-a*m*p-d*l*h+a*f*h,M=g*f*c-u*m*c-g*l*p+o*m*p+u*l*h-o*f*h,A=u*v*c-g*d*c+g*a*p-o*v*p-u*a*h+o*d*h,C=g*d*l-u*v*l-g*a*f+o*v*f+u*a*m-o*d*m,E=t*w+i*M+r*A+s*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=w*S,e[1]=(v*f*s-d*m*s-v*r*p+i*m*p+d*r*h-i*f*h)*S,e[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*h+i*l*h)*S,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*p-i*l*p)*S,e[4]=M*S,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*h+t*f*h)*S,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*h-t*l*h)*S,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*S,e[8]=A*S,e[9]=(g*d*s-u*v*s-g*i*p+t*v*p+u*i*h-t*d*h)*S,e[10]=(o*v*s-g*a*s+g*i*c-t*v*c-o*i*h+t*a*h)*S,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*p-t*a*p)*S,e[12]=C*S,e[13]=(u*v*r-g*d*r+g*i*f-t*v*f-u*i*m+t*d*m)*S,e[14]=(g*a*r-o*v*r-g*i*l+t*v*l+o*i*m-t*a*m)*S,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,p=s*u,g=s*d,v=o*u,m=o*d,h=a*d,w=l*c,M=l*u,A=l*d,C=i.x,E=i.y,S=i.z;return r[0]=(1-(v+h))*C,r[1]=(p+A)*C,r[2]=(g-M)*C,r[3]=0,r[4]=(p-A)*E,r[5]=(1-(f+h))*E,r[6]=(m+w)*E,r[7]=0,r[8]=(g+M)*S,r[9]=(m-w)*S,r[10]=(1-(f+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ps.set(r[0],r[1],r[2]).length(),o=Ps.set(r[4],r[5],r[6]).length(),a=Ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ti.copy(this);let c=1/s,u=1/o,d=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,t.setFromRotationMatrix(Ti),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=sr){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,g;if(a===sr)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ka)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=sr){let l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(o-s),f=(t+e)*c,p=(i+r)*u,g,v;if(a===sr)g=(o+s)*d,v=-2*d;else if(a===Ka)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ps=new Z,Ti=new Jt,cv=new Z(0,0,0),uv=new Z(1,1,1),Mr=new Z,wa=new Z,ri=new Z,Xh=new Jt,jh=new Pr,Hi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dv=0,Yh=new Z,Is=new Pr,Ji=new Jt,Sa=new Z,Ro=new Z,hv=new Z,fv=new Pr,$h=new Z(1,0,0),Zh=new Z(0,1,0),Jh=new Z(0,0,1),Kh={type:"added"},pv={type:"removed"},Ls={type:"childadded",child:null},bc={type:"childremoved",child:null},Hn=class n extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Z,t=new Hi,i=new Pr,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Tt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sa.copy(e):Sa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ro,Sa,this.up):Ji.lookAt(Sa,Ro,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(Ji),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kh),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pv),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kh),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,hv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Hn.DEFAULT_UP=new Z(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new Z,Ki=new Z,Mc=new Z,Qi=new Z,Ds=new Z,Ns=new Z,Qh=new Z,wc=new Z,Sc=new Z,Ec=new Z,Ac=new jt,Tc=new jt,Cc=new jt,nr=class n{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ci.subVectors(e,t),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ci.subVectors(r,t),Ki.subVectors(i,t),Mc.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(Ki),l=Ci.dot(Mc),c=Ki.dot(Ki),u=Ki.dot(Mc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ac.setScalar(0),Tc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ac,s.x),o.addScaledVector(Tc,s.y),o.addScaledVector(Cc,s.z),o}static isFrontFacing(e,t,i,r){return Ci.subVectors(i,t),Ki.subVectors(e,t),Ci.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ci.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ds.subVectors(r,i),Ns.subVectors(s,i),wc.subVectors(e,i);let l=Ds.dot(wc),c=Ns.dot(wc);if(l<=0&&c<=0)return t.copy(i);Sc.subVectors(e,r);let u=Ds.dot(Sc),d=Ns.dot(Sc);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ds,o);Ec.subVectors(e,s);let p=Ds.dot(Ec),g=Ns.dot(Ec);if(g>=0&&p<=g)return t.copy(s);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ns,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Qh.subVectors(s,r),a=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Qh,a);let h=1/(m+v+f);return o=v*h,a=f*h,t.copy(i).addScaledVector(Ds,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Rc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Wt.workingColorSpace){if(e=ev(e,1),t=Xn(t,0,1),i=Xn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rc(o,s,e+1/3),this.g=Rc(o,s,e),this.b=Rc(o,s,e-1/3)}return Wt.toWorkingColorSpace(this,r),this}setStyle(e,t=oi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=fc(e.r),this.g=fc(e.g),this.b=fc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Wt.fromWorkingColorSpace(zn.copy(this),e),Math.round(Xn(zn.r*255,0,255))*65536+Math.round(Xn(zn.g*255,0,255))*256+Math.round(Xn(zn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(zn.copy(this),t);let i=zn.r,r=zn.g,s=zn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=oi){Wt.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,r=zn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Ea);let i=dc(wr.h,Ea.h,t),r=dc(wr.s,Ea.s,t),s=dc(wr.l,Ea.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Mt;Mt.NAMES=ep;var mv=0,Ir=class extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=zs,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Cr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hc&&(i.blendSrc=this.blendSrc),this.blendDst!==Gc&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mn=new Z,Aa=new Dt,_n=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zh,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Eo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),r=Kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kn(t,this.array),i=Kn(i,this.array),r=Kn(r,this.array),s=Kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zh&&(e.usage=this.usage),e}};var nl=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var il=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var un=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},gv=0,pi=new Jt,Pc=new Hn,Us=new Z,si=new gi,Po=new gi,An=new Z,Nn=class n extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?il:nl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new un(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];si.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(si.min,Po.min),si.expandByPoint(An),An.addVectors(si.max,Po.max),si.expandByPoint(An)):(si.expandByPoint(Po.min),si.expandByPoint(Po.max))}si.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)An.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(An));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)An.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(e,c),An.add(Us)),r=Math.max(r,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<i.count;N++)a[N]=new Z,l[N]=new Z;let c=new Z,u=new Z,d=new Z,f=new Dt,p=new Dt,g=new Dt,v=new Z,m=new Z;function h(N,V,b){c.fromBufferAttribute(i,N),u.fromBufferAttribute(i,V),d.fromBufferAttribute(i,b),f.fromBufferAttribute(s,N),p.fromBufferAttribute(s,V),g.fromBufferAttribute(s,b),u.sub(c),d.sub(c),p.sub(f),g.sub(f);let _=1/(p.x*g.y-g.x*p.y);isFinite(_)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(_),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(_),a[N].add(v),a[V].add(v),a[b].add(v),l[N].add(m),l[V].add(m),l[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,V=w.length;N<V;++N){let b=w[N],_=b.start,I=b.count;for(let P=_,U=_+I;P<U;P+=3)h(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new Z,A=new Z,C=new Z,E=new Z;function S(N){C.fromBufferAttribute(r,N),E.copy(C);let V=a[N];M.copy(V),M.sub(C.multiplyScalar(C.dot(V))).normalize(),A.crossVectors(E,V);let _=A.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,_)}for(let N=0,V=w.length;N<V;++N){let b=w[N],_=b.start,I=b.count;for(let P=_,U=_+I;P<U;P+=3)S(e.getX(P+0)),S(e.getX(P+1)),S(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new _n(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new Jt,ts=new Fo,Ta=new $s,tf=new Z,Ca=new Z,Ra=new Z,Pa=new Z,Ic=new Z,Ia=new Z,nf=new Z,La=new Z,qt=class extends Hn{constructor(e=new Nn,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ia.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Ic.fromBufferAttribute(d,e),o?Ia.addScaledVector(Ic,u):Ia.addScaledVector(Ic.sub(t),u))}t.add(Ia)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(Ta.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ta,tf)===null||ts.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(s).invert(),ts.copy(e.ray).applyMatrix4(ef),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],h=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let A=w,C=M;A<C;A+=3){let E=a.getX(A),S=a.getX(A+1),N=a.getX(A+2);r=Da(this,h,e,i,c,u,d,E,S,N),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let w=a.getX(m),M=a.getX(m+1),A=a.getX(m+2);r=Da(this,o,e,i,c,u,d,w,M,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],h=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=w,C=M;A<C;A+=3){let E=A,S=A+1,N=A+2;r=Da(this,h,e,i,c,u,d,E,S,N),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let w=m,M=m+1,A=m+2;r=Da(this,o,e,i,c,u,d,w,M,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function vv(n,e,t,i,r,s,o,a){let l;if(e.side===Vn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Cr,a),l===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:n}}function Da(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ca),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Pa);let u=vv(n,e,t,i,Ca,Ra,Pa,nf);if(u){let d=new Z;nr.getBarycoord(nf,Ca,Ra,Pa,d),r&&(u.uv=nr.getInterpolatedAttribute(r,a,l,c,d,new Dt)),s&&(u.uv1=nr.getInterpolatedAttribute(s,a,l,c,d,new Dt)),o&&(u.normal=nr.getInterpolatedAttribute(o,a,l,c,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Z,materialIndex:0};nr.getNormal(Ca,Ra,Pa,f.normal),u.face=f,u.barycoord=d}return u}var us=class n extends Nn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(d,2));function g(v,m,h,w,M,A,C,E,S,N,V){let b=A/S,_=C/N,I=A/2,P=C/2,U=E/2,k=S+1,B=N+1,Y=0,q=0,xe=new Z;for(let ve=0;ve<B;ve++){let ye=ve*_-P;for(let $=0;$<k;$++){let K=$*b-I;xe[v]=K*w,xe[m]=ye*M,xe[h]=U,c.push(xe.x,xe.y,xe.z),xe[v]=0,xe[m]=0,xe[h]=E>0?1:-1,u.push(xe.x,xe.y,xe.z),d.push($/S),d.push(1-ve/N),Y+=1}}for(let ve=0;ve<N;ve++)for(let ye=0;ye<S;ye++){let $=f+ye+k*ve,K=f+ye+k*(ve+1),X=f+(ye+1)+k*(ve+1),ie=f+(ye+1)+k*ve;l.push($,K,ie),l.push(K,X,ie),q+=6}a.addGroup(p,q,V),p+=q,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let r in i)e[r]=i[r]}return e}function yv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var xv={clone:Zs,merge:qn},_v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_v,this.fragmentShader=bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=yv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rl=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sr=new Z,rf=new Dt,sf=new Dt,Qn=class extends rl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cu*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,rf,sf),t.subVectors(sf,rf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fs=-90,ks=1,Lu=class extends Hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qn(Fs,ks,e,t);r.layers=this.layers,this.add(r);let s=new Qn(Fs,ks,e,t);s.layers=this.layers,this.add(s);let o=new Qn(Fs,ks,e,t);o.layers=this.layers,this.add(o);let a=new Qn(Fs,ks,e,t);a.layers=this.layers,this.add(a);let l=new Qn(Fs,ks,e,t);l.layers=this.layers,this.add(l);let c=new Qn(Fs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sl=class extends ai{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:qs,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Du=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new us(5,5,5),s=new Gi({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Ar});s.uniforms.tEquirect.value=t;let o=new qt(r,s),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=Ri),new Lu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Lc=new Z,Mv=new Z,wv=new Tt,tr=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Lc.subVectors(i,t).cross(Mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wv.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new $s,Na=new Z,Oo=class{constructor(e=new tr,t=new tr,i=new tr,r=new tr,s=new tr,o=new tr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],v=r[10],m=r[11],h=r[12],w=r[13],M=r[14],A=r[15];if(i[0].setComponents(l-s,f-c,m-p,A-h).normalize(),i[1].setComponents(l+s,f+c,m+p,A+h).normalize(),i[2].setComponents(l+o,f+u,m+g,A+w).normalize(),i[3].setComponents(l-o,f-u,m-g,A-w).normalize(),i[4].setComponents(l-a,f-d,m-v,A-M).normalize(),t===sr)i[5].setComponents(l+a,f+d,m+v,A+M).normalize();else if(t===Ka)i[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function np(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Sv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Js=class n extends Nn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,p=[],g=[],v=[],m=[];for(let h=0;h<u;h++){let w=h*f-o;for(let M=0;M<c;M++){let A=M*d-s;g.push(A,-w,0),v.push(0,0,1),m.push(M/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<a;w++){let M=w+c*h,A=w+c*(h+1),C=w+1+c*(h+1),E=w+1+c*h;p.push(M,A,E),p.push(A,C,E)}this.setIndex(p),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Av=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iv=`#ifdef USE_AOMAP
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
#endif`,Lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dv=`#ifdef USE_BATCHING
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
#endif`,Nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ov=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yv=`#define PI 3.141592653589793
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
} // validated`,$v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zv=`vec3 transformedNormal = objectNormal;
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
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",ny=`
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
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hy=`#ifdef USE_GRADIENTMAP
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
}`,fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gy=`uniform bool receiveShadow;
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
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,My=`PhysicalMaterial material;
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
#endif`,wy=`struct PhysicalMaterial {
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
}`,Sy=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ny=`#if defined( USE_POINTS_UV )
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
#endif`,Uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Oy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,By=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:Ev,alphahash_pars_fragment:Av,alphamap_fragment:Tv,alphamap_pars_fragment:Cv,alphatest_fragment:Rv,alphatest_pars_fragment:Pv,aomap_fragment:Iv,aomap_pars_fragment:Lv,batching_pars_vertex:Dv,batching_vertex:Nv,begin_vertex:Uv,beginnormal_vertex:Fv,bsdfs:kv,iridescence_fragment:Ov,bumpmap_pars_fragment:Bv,clipping_planes_fragment:zv,clipping_planes_pars_fragment:Vv,clipping_planes_pars_vertex:Hv,clipping_planes_vertex:Gv,color_fragment:Wv,color_pars_fragment:qv,color_pars_vertex:Xv,color_vertex:jv,common:Yv,cube_uv_reflection_fragment:$v,defaultnormal_vertex:Zv,displacementmap_pars_vertex:Jv,displacementmap_vertex:Kv,emissivemap_fragment:Qv,emissivemap_pars_fragment:ey,colorspace_fragment:ty,colorspace_pars_fragment:ny,envmap_fragment:iy,envmap_common_pars_fragment:ry,envmap_pars_fragment:sy,envmap_pars_vertex:oy,envmap_physical_pars_fragment:vy,envmap_vertex:ay,fog_vertex:ly,fog_pars_vertex:cy,fog_fragment:uy,fog_pars_fragment:dy,gradientmap_pars_fragment:hy,lightmap_pars_fragment:fy,lights_lambert_fragment:py,lights_lambert_pars_fragment:my,lights_pars_begin:gy,lights_toon_fragment:yy,lights_toon_pars_fragment:xy,lights_phong_fragment:_y,lights_phong_pars_fragment:by,lights_physical_fragment:My,lights_physical_pars_fragment:wy,lights_fragment_begin:Sy,lights_fragment_maps:Ey,lights_fragment_end:Ay,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Cy,logdepthbuf_pars_vertex:Ry,logdepthbuf_vertex:Py,map_fragment:Iy,map_pars_fragment:Ly,map_particle_fragment:Dy,map_particle_pars_fragment:Ny,metalnessmap_fragment:Uy,metalnessmap_pars_fragment:Fy,morphinstance_vertex:ky,morphcolor_vertex:Oy,morphnormal_vertex:By,morphtarget_pars_vertex:zy,morphtarget_vertex:Vy,normal_fragment_begin:Hy,normal_fragment_maps:Gy,normal_pars_fragment:Wy,normal_pars_vertex:qy,normal_vertex:Xy,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:$y,clearcoat_pars_fragment:Zy,iridescence_pars_fragment:Jy,opaque_fragment:Ky,packing:Qy,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:rx,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:ax,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:ux,skinning_pars_vertex:dx,skinning_vertex:hx,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:vx,transmission_fragment:yx,transmission_pars_fragment:xx,uv_pars_fragment:_x,uv_pars_vertex:bx,uv_vertex:Mx,worldpos_vertex:wx,background_vert:Sx,background_frag:Ex,backgroundCube_vert:Ax,backgroundCube_frag:Tx,cube_vert:Cx,cube_frag:Rx,depth_vert:Px,depth_frag:Ix,distanceRGBA_vert:Lx,distanceRGBA_frag:Dx,equirect_vert:Nx,equirect_frag:Ux,linedashed_vert:Fx,linedashed_frag:kx,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:Vx,meshmatcap_vert:Hx,meshmatcap_frag:Gx,meshnormal_vert:Wx,meshnormal_frag:qx,meshphong_vert:Xx,meshphong_frag:jx,meshphysical_vert:Yx,meshphysical_frag:$x,meshtoon_vert:Zx,meshtoon_frag:Jx,points_vert:Kx,points_frag:Qx,shadow_vert:e_,shadow_frag:t_,sprite_vert:n_,sprite_frag:i_},qe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},zi={basic:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:qn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:qn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:qn([qe.points,qe.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:qn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:qn([qe.common,qe.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:qn([qe.sprite,qe.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:qn([qe.common,qe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:qn([qe.lights,qe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};zi.physical={uniforms:qn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Ua={r:0,b:0,g:0},is=new Hi,r_=new Jt;function s_(n,e,t,i,r,s,o){let a=new Mt(0),l=s===!0?0:1,c,u,d=null,f=0,p=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1,A=g(w);A===null?h(a,l):A&&A.isColor&&(h(A,1),M=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){let A=g(M);A&&(A.isCubeTexture||A.mapping===vl)?(u===void 0&&(u=new qt(new us(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Zs(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),is.copy(M.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(is)),u.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Qt,(d!==A||f!==A.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=A,f=A.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new qt(new Js(2,2),new Gi({name:"BackgroundMaterial",uniforms:Zs(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Qt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=A,f=A.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,M){w.getRGB(Ua,tp(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:v,addToRenderList:m}}function o_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(b,_,I,P,U){let k=!1,B=d(P,I,_);s!==B&&(s=B,c(s.object)),k=p(b,P,I,U),k&&g(b,P,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,A(b,_,I,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,_,I){let P=I.wireframe===!0,U=i[b.id];U===void 0&&(U={},i[b.id]=U);let k=U[_.id];k===void 0&&(k={},U[_.id]=k);let B=k[P];return B===void 0&&(B=f(l()),k[P]=B),B}function f(b){let _=[],I=[],P=[];for(let U=0;U<t;U++)_[U]=0,I[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:I,attributeDivisors:P,object:b,attributes:{},index:null}}function p(b,_,I,P){let U=s.attributes,k=_.attributes,B=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let ve=U[q],ye=k[q];if(ye===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),ve===void 0||ve.attribute!==ye||ye&&ve.data!==ye.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function g(b,_,I,P){let U={},k=_.attributes,B=0,Y=I.getAttributes();for(let q in Y)if(Y[q].location>=0){let ve=k[q];ve===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor));let ye={};ye.attribute=ve,ve&&ve.data&&(ye.data=ve.data),U[q]=ye,B++}s.attributes=U,s.attributesNum=B,s.index=P}function v(){let b=s.newAttributes;for(let _=0,I=b.length;_<I;_++)b[_]=0}function m(b){h(b,0)}function h(b,_){let I=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;I[b]=1,P[b]===0&&(n.enableVertexAttribArray(b),P[b]=1),U[b]!==_&&(n.vertexAttribDivisor(b,_),U[b]=_)}function w(){let b=s.newAttributes,_=s.enabledAttributes;for(let I=0,P=_.length;I<P;I++)_[I]!==b[I]&&(n.disableVertexAttribArray(I),_[I]=0)}function M(b,_,I,P,U,k,B){B===!0?n.vertexAttribIPointer(b,_,I,U,k):n.vertexAttribPointer(b,_,I,P,U,k)}function A(b,_,I,P){v();let U=P.attributes,k=I.getAttributes(),B=_.defaultAttributeValues;for(let Y in k){let q=k[Y];if(q.location>=0){let xe=U[Y];if(xe===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor)),xe!==void 0){let ve=xe.normalized,ye=xe.itemSize,$=e.get(xe);if($===void 0)continue;let K=$.buffer,X=$.type,ie=$.bytesPerElement,ue=X===n.INT||X===n.UNSIGNED_INT||xe.gpuType===od;if(xe.isInterleavedBufferAttribute){let he=xe.data,_e=he.stride,oe=xe.offset;if(he.isInstancedInterleavedBuffer){for(let fe=0;fe<q.locationSize;fe++)h(q.location+fe,he.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<q.locationSize;fe++)m(q.location+fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let fe=0;fe<q.locationSize;fe++)M(q.location+fe,ye/q.locationSize,X,ve,_e*ie,(oe+ye/q.locationSize*fe)*ie,ue)}else{if(xe.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)h(q.location+he,xe.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let he=0;he<q.locationSize;he++)m(q.location+he);n.bindBuffer(n.ARRAY_BUFFER,K);for(let he=0;he<q.locationSize;he++)M(q.location+he,ye/q.locationSize,X,ve,ye*ie,ye/q.locationSize*he*ie,ue)}}else if(B!==void 0){let ve=B[Y];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(q.location,ve);break;case 3:n.vertexAttrib3fv(q.location,ve);break;case 4:n.vertexAttrib4fv(q.location,ve);break;default:n.vertexAttrib1fv(q.location,ve)}}}}w()}function C(){N();for(let b in i){let _=i[b];for(let I in _){let P=_[I];for(let U in P)u(P[U].object),delete P[U];delete _[I]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let _=i[b.id];for(let I in _){let P=_[I];for(let U in P)u(P[U].object),delete P[U];delete _[I]}delete i[b.id]}function S(b){for(let _ in i){let I=i[_];if(I[b.id]===void 0)continue;let P=I[b.id];for(let U in P)u(P[U].object),delete P[U];delete I[b.id]}}function N(){V(),o=!0,s!==r&&(s=r,c(s.object))}function V(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:V,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function a_(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function l(c,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];for(let v=0;v<f.length;v++)t.update(g,i,f[v])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function l_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Pi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let N=S===Go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==or&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==rr&&!N)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let S=e.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:A,vertexTextures:C,maxSamples:E}}function c_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new tr,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let w=s?0:i,M=w*4,A=h.clippingState||null;l.value=A,A=u(g,f,M,p);for(let C=0;C!==M;++C)A[C]=t[C];h.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let h=p+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,A=p;M!==v;++M,A+=4)o.copy(d[M]).applyMatrix4(w,a),o.normal.toArray(m,A),m[A+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function u_(n){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=qs:a===Kc&&(o.mapping=Xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===Kc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Du(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ks=class extends rl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bs=4,of=[.125,.215,.35,.446,.526,.582],as=20,Dc=new Ks,af=new Mt,Nc=null,Uc=0,Fc=0,kc=!1,ss=(1+Math.sqrt(5))/2,Os=1/ss,lf=[new Z(-ss,Os,0),new Z(ss,Os,0),new Z(-Os,0,ss),new Z(Os,0,ss),new Z(0,ss,-Os),new Z(0,ss,Os),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Uc,Fc),this._renderer.xr.enabled=kc,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:Go,format:Pi,colorSpace:Dr,depthBuffer:!1},r=cf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d_(s)),this._blurMaterial=h_(s,e,t)}return r}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,i,r){let a=new Qn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(af),u.toneMapping=Tr,u.autoClear=!1;let p=new li({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),g=new qt(new us,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(af),v=!0);for(let h=0;h<6;h++){let w=h%3;w===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):w===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));let M=this._cubeSize;Fa(r,w*M,h>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===qs||e.mapping===Xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Dc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lf[(r-s-1)%lf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new qt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*as-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):as;m>as&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let h=[],w=0;for(let S=0;S<as;++S){let N=S/v,V=Math.exp(-N*N/2);h.push(V),S===0?w+=V:S<m&&(w+=2*V)}for(let S=0;S<h.length;S++)h[S]=h[S]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let A=this._sizeLods[r],C=3*A*(r>M-Bs?r-M+Bs:0),E=4*(this._cubeSize-A);Fa(t,C,E,3*A,2*A),l.setRenderTarget(t),l.render(d,Dc)}};function d_(n){let e=[],t=[],i=[],r=n,s=n-Bs+1+of.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Bs?l=of[o-n+Bs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,m=2,h=1,w=new Float32Array(v*g*p),M=new Float32Array(m*g*p),A=new Float32Array(h*g*p);for(let E=0;E<p;E++){let S=E%3*2/3-1,N=E>2?0:-1,V=[S,N,0,S+2/3,N,0,S+2/3,N+1,0,S,N,0,S+2/3,N+1,0,S,N+1,0];w.set(V,v*g*E),M.set(f,m*g*E);let b=[E,E,E,E,E,E];A.set(b,h*g*E)}let C=new Nn;C.setAttribute("position",new _n(w,v)),C.setAttribute("uv",new _n(M,m)),C.setAttribute("faceIndex",new _n(A,h)),e.push(C),r>Bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cf(n,e,t){let i=new ar(n,e,t);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function h_(n,e,t){let i=new Float32Array(as),r=new Z(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fd(),fragmentShader:`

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
		`,blending:Ar,depthTest:!1,depthWrite:!1})}function uf(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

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
		`,blending:Ar,depthTest:!1,depthWrite:!1})}function df(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ar,depthTest:!1,depthWrite:!1})}function fd(){return`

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
	`}function f_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Jc||l===Kc,u=l===qs||l===Xs;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Qs(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Qs(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function p_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ja("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function m_(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,h=v.length;m<h;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let v=p[g];for(let m=0,h=v.length;m<h;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let M=0,A=w.length;M<A;M+=3){let C=w[M+0],E=w[M+1],S=w[M+2];f.push(C,E,E,S,S,C)}}else if(g!==void 0){let w=g.array;v=g.version;for(let M=0,A=w.length/3-1;M<A;M+=3){let C=M+0,E=M+1,S=M+2;f.push(C,E,E,S,S,C)}}else return;let m=new(Qf(f)?il:nl)(f,1);m.version=v;let h=s.get(d);h&&e.remove(h),s.set(d,m)}function u(d){let f=s.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function g_(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function d(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/o,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,v,0,g);let h=0;for(let w=0;w<g;w++)h+=p[w];for(let w=0;w<v.length;w++)t.update(h,i,v[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function v_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function y_(n,e,t){let i=new WeakMap,r=new jt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let V=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",V)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let A=a.attributes.position.count*M,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let E=new Float32Array(A*C*4*d),S=new tl(E,A,C,d);S.type=rr,S.needsUpdate=!0;let N=M*4;for(let b=0;b<d;b++){let _=m[b],I=h[b],P=w[b],U=A*C*4*b;for(let k=0;k<_.count;k++){let B=k*N;p===!0&&(r.fromBufferAttribute(_,k),E[U+B+0]=r.x,E[U+B+1]=r.y,E[U+B+2]=r.z,E[U+B+3]=0),g===!0&&(r.fromBufferAttribute(I,k),E[U+B+4]=r.x,E[U+B+5]=r.y,E[U+B+6]=r.z,E[U+B+7]=0),v===!0&&(r.fromBufferAttribute(P,k),E[U+B+8]=r.x,E[U+B+9]=r.y,E[U+B+10]=r.z,E[U+B+11]=P.itemSize===4?r.w:1)}}f={count:d,texture:S,size:new Dt(A,C)},i.set(a,f),a.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function x_(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ol=class extends ai{constructor(e,t,i,r,s,o,a,l,c,u=Vs){if(u!==Vs&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Vs&&(i=cs),i===void 0&&u===Ys&&(i=js),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mi,this.minFilter=l!==void 0?l:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ip=new ai,hf=new ol(1,1),rp=new tl,sp=new Iu,op=new sl,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),vf=new Float32Array(4);function io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ff[r];if(s===void 0&&(s=new Float32Array(r),ff[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xl(n,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function __(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;vf.set(i),n.uniformMatrix2fv(this.addr,!1,vf),Mn(t,i)}}function E_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;gf.set(i),n.uniformMatrix3fv(this.addr,!1,gf),Mn(t,i)}}function A_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;mf.set(i),n.uniformMatrix4fv(this.addr,!1,mf),Mn(t,i)}}function T_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function I_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function U_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(hf.compareFunction=Kf,s=hf):s=ip,t.setTexture2D(e||s,r)}function F_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sp,r)}function k_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||op,r)}function O_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rp,r)}function B_(n){switch(n){case 5126:return __;case 35664:return b_;case 35665:return M_;case 35666:return w_;case 35674:return S_;case 35675:return E_;case 35676:return A_;case 5124:case 35670:return T_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(n,e){n.uniform1fv(this.addr,e)}function V_(n,e){let t=io(e,this.size,2);n.uniform2fv(this.addr,t)}function H_(n,e){let t=io(e,this.size,3);n.uniform3fv(this.addr,t)}function G_(n,e){let t=io(e,this.size,4);n.uniform4fv(this.addr,t)}function W_(n,e){let t=io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function q_(n,e){let t=io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function X_(n,e){let t=io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j_(n,e){n.uniform1iv(this.addr,e)}function Y_(n,e){n.uniform2iv(this.addr,e)}function $_(n,e){n.uniform3iv(this.addr,e)}function Z_(n,e){n.uniform4iv(this.addr,e)}function J_(n,e){n.uniform1uiv(this.addr,e)}function K_(n,e){n.uniform2uiv(this.addr,e)}function Q_(n,e){n.uniform3uiv(this.addr,e)}function e1(n,e){n.uniform4uiv(this.addr,e)}function t1(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ip,s[o])}function n1(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||sp,s[o])}function i1(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||op,s[o])}function r1(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||rp,s[o])}function s1(n){switch(n){case 5126:return z_;case 35664:return V_;case 35665:return H_;case 35666:return G_;case 35674:return W_;case 35675:return q_;case 35676:return X_;case 5124:case 35670:return j_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return K_;case 36295:return Q_;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return r1}}var Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}},Uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function yf(n,e){n.seq.push(e),n.map[e.id]=e}function o1(n,e,t){let i=n.name,r=i.length;for(Oc.lastIndex=0;;){let s=Oc.exec(i),o=Oc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){yf(t,c===void 0?new Nu(a,n,e):new Uu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Fu(a),yf(t,d)),t=d}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);o1(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var a1=37297,l1=0;function c1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function u1(n){let e=Wt.getPrimaries(Wt.workingColorSpace),t=Wt.getPrimaries(n),i;switch(e===t?i="":e===Ja&&t===Za?i="LinearDisplayP3ToLinearSRGB":e===Za&&t===Ja&&(i="LinearSRGBToLinearDisplayP3"),n){case Dr:case yl:return[i,"LinearTransferOETF"];case oi:case hd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function _f(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+c1(n.getShaderSource(e),o)}else return r}function d1(n,e){let t=u1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function h1(n,e){let t;switch(e){case k0:t="Linear";break;case O0:t="Reinhard";break;case B0:t="Cineon";break;case sd:t="ACESFilmic";break;case V0:t="AgX";break;case H0:t="Neutral";break;case z0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ka=new Z;function f1(){Wt.getLuminanceCoefficients(ka);let n=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function m1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Do(n){return n!==""}function bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(v1,x1)}var y1=new Map;function x1(n,e){let t=At[e];if(t===void 0){let i=y1.get(e);if(i!==void 0)t=At[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ku(t)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(n){return n.replace(_1,b1)}function b1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function M1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===g0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function w1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case Xs:e="ENVMAP_TYPE_CUBE";break;case vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function E1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bf:e="ENVMAP_BLENDING_MULTIPLY";break;case U0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function A1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function T1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=M1(t),c=w1(t),u=S1(t),d=E1(t),f=A1(t),p=p1(t),g=m1(s),v=r.createProgram(),m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),h.length>0&&(h+=`
`)):(m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),h=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?At.tonemapping_pars_fragment:"",t.toneMapping!==Tr?h1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,d1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=ku(o),o=bf(o,t),o=Mf(o,t),a=ku(a),a=bf(a,t),a=Mf(a,t),o=wf(o),a=wf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=w+m+o,A=w+h+a,C=xf(r,r.VERTEX_SHADER,M),E=xf(r,r.FRAGMENT_SHADER,A);r.attachShader(v,C),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(_){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(v).trim(),P=r.getShaderInfoLog(C).trim(),U=r.getShaderInfoLog(E).trim(),k=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,E);else{let Y=_f(r,C,"vertex"),q=_f(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+I+`
`+Y+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||U==="")&&(B=!1);B&&(_.diagnostics={runnable:k,programLog:I,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:h}})}r.deleteShader(C),r.deleteShader(E),N=new Gs(r,v),V=g1(r,v)}let N;this.getUniforms=function(){return N===void 0&&S(this),N};let V;this.getAttributes=function(){return V===void 0&&S(this),V};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,a1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}var C1=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bu(e),t.set(e,i)),i}},Bu=class{constructor(e){this.id=C1++,this.code=e,this.usedTimes=0}};function R1(n,e,t,i,r,s,o){let a=new ko,l=new Ou,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,p=r.vertexTextures,g=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function h(b,_,I,P,U){let k=P.fog,B=U.geometry,Y=b.isMeshStandardMaterial?P.environment:null,q=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),xe=q&&q.mapping===vl?q.image.height:null,ve=v[b.type];b.precision!==null&&(g=r.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let ye=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=ye!==void 0?ye.length:0,K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let X,ie,ue,he;if(ve){let Lt=zi[ve];X=Lt.vertexShader,ie=Lt.fragmentShader}else X=b.vertexShader,ie=b.fragmentShader,l.update(b),ue=l.getVertexShaderID(b),he=l.getFragmentShaderID(b);let _e=n.getRenderTarget(),oe=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,Ee=!!b.map,Le=!!b.matcap,H=!!q,lt=!!b.aoMap,ct=!!b.lightMap,dt=!!b.bumpMap,we=!!b.normalMap,Ge=!!b.displacementMap,Re=!!b.emissiveMap,R=!!b.metalnessMap,T=!!b.roughnessMap,J=b.anisotropy>0,se=b.clearcoat>0,be=b.dispersion>0,ge=b.iridescence>0,Ue=b.sheen>0,Oe=b.transmission>0,Be=J&&!!b.anisotropyMap,st=se&&!!b.clearcoatMap,Ae=se&&!!b.clearcoatNormalMap,He=se&&!!b.clearcoatRoughnessMap,ot=ge&&!!b.iridescenceMap,$e=ge&&!!b.iridescenceThicknessMap,Ne=Ue&&!!b.sheenColorMap,pt=Ue&&!!b.sheenRoughnessMap,We=!!b.specularMap,Ct=!!b.specularColorMap,W=!!b.specularIntensityMap,Xe=Oe&&!!b.transmissionMap,ce=Oe&&!!b.thicknessMap,Se=!!b.gradientMap,ae=!!b.alphaMap,Me=b.alphaTest>0,Fe=!!b.alphaHash,it=!!b.extensions,yt=Tr;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(yt=n.toneMapping);let Ke={shaderID:ve,shaderType:b.type,shaderName:b.name,vertexShader:X,fragmentShader:ie,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:fe,batchingColor:fe&&U._colorsTexture!==null,instancing:oe,instancingColor:oe&&U.instanceColor!==null,instancingMorph:oe&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Dr,alphaToCoverage:!!b.alphaToCoverage,map:Ee,matcap:Le,envMap:H,envMapMode:H&&q.mapping,envMapCubeUVHeight:xe,aoMap:lt,lightMap:ct,bumpMap:dt,normalMap:we,displacementMap:p&&Ge,emissiveMap:Re,normalMapObjectSpace:we&&b.normalMapType===X0,normalMapTangentSpace:we&&b.normalMapType===Jf,metalnessMap:R,roughnessMap:T,anisotropy:J,anisotropyMap:Be,clearcoat:se,clearcoatMap:st,clearcoatNormalMap:Ae,clearcoatRoughnessMap:He,dispersion:be,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:$e,sheen:Ue,sheenColorMap:Ne,sheenRoughnessMap:pt,specularMap:We,specularColorMap:Ct,specularIntensityMap:W,transmission:Oe,transmissionMap:Xe,thicknessMap:ce,gradientMap:Se,opaque:b.transparent===!1&&b.blending===zs&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:Me,alphaHash:Fe,combine:b.combine,mapUv:Ee&&m(b.map.channel),aoMapUv:lt&&m(b.aoMap.channel),lightMapUv:ct&&m(b.lightMap.channel),bumpMapUv:dt&&m(b.bumpMap.channel),normalMapUv:we&&m(b.normalMap.channel),displacementMapUv:Ge&&m(b.displacementMap.channel),emissiveMapUv:Re&&m(b.emissiveMap.channel),metalnessMapUv:R&&m(b.metalnessMap.channel),roughnessMapUv:T&&m(b.roughnessMap.channel),anisotropyMapUv:Be&&m(b.anisotropyMap.channel),clearcoatMapUv:st&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&m(b.sheenRoughnessMap.channel),specularMapUv:We&&m(b.specularMap.channel),specularColorMapUv:Ct&&m(b.specularColorMap.channel),specularIntensityMapUv:W&&m(b.specularIntensityMap.channel),transmissionMapUv:Xe&&m(b.transmissionMap.channel),thicknessMapUv:ce&&m(b.thicknessMap.channel),alphaMapUv:ae&&m(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(we||J),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ee||ae),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:K,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ee&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dn,flipSided:b.side===Vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:it&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&b.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function w(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)_.push(I),_.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(_,b),A(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function A(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.alphaToCoverage&&a.enable(20),b.push(a.mask)}function C(b){let _=v[b.type],I;if(_){let P=zi[_];I=xv.clone(P.uniforms)}else I=b.uniforms;return I}function E(b,_){let I;for(let P=0,U=u.length;P<U;P++){let k=u[P];if(k.cacheKey===_){I=k,++I.usedTimes;break}}return I===void 0&&(I=new T1(n,_,b,s),u.push(I)),I}function S(b){if(--b.usedTimes===0){let _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function N(b){l.remove(b)}function V(){l.dispose()}return{getParameters:h,getProgramCacheKey:w,getUniforms:C,acquireProgram:E,releaseProgram:S,releaseShaderCache:N,programs:u,dispose:V}}function P1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function I1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ef(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Af(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,p,g,v,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=m),e++,h}function a(d,f,p,g,v,m){let h=o(d,f,p,g,v,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(d,f,p,g,v,m){let h=o(d,f,p,g,v,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||I1),i.length>1&&i.sort(f||Ef),r.length>1&&r.sort(f||Ef)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function L1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Af,n.set(i,[o])):r>=s.length?(o=new Af,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function D1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Mt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function N1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var U1=0;function F1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function k1(n){let e=new D1,t=N1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let r=new Z,s=new Jt,o=new Jt;function a(c){let u=0,d=0,f=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,w=0,M=0,A=0,C=0,E=0,S=0;c.sort(F1);for(let V=0,b=c.length;V<b;V++){let _=c[V],I=_.color,P=_.intensity,U=_.distance,k=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)u+=I.r*P,d+=I.g*P,f+=I.b*P;else if(_.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(_.sh.coefficients[B],P);S++}else if(_.isDirectionalLight){let B=e.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let Y=_.shadow,q=t.get(_);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=_.shadow.matrix,w++}i.directional[p]=B,p++}else if(_.isSpotLight){let B=e.get(_);B.position.setFromMatrixPosition(_.matrixWorld),B.color.copy(I).multiplyScalar(P),B.distance=U,B.coneCos=Math.cos(_.angle),B.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),B.decay=_.decay,i.spot[v]=B;let Y=_.shadow;if(_.map&&(i.spotLightMap[C]=_.map,C++,Y.updateMatrices(_),_.castShadow&&E++),i.spotLightMatrix[v]=Y.matrix,_.castShadow){let q=t.get(_);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=k,A++}v++}else if(_.isRectAreaLight){let B=e.get(_);B.color.copy(I).multiplyScalar(P),B.halfWidth.set(_.width*.5,0,0),B.halfHeight.set(0,_.height*.5,0),i.rectArea[m]=B,m++}else if(_.isPointLight){let B=e.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity),B.distance=_.distance,B.decay=_.decay,_.castShadow){let Y=_.shadow,q=t.get(_);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=_.shadow.matrix,M++}i.point[g]=B,g++}else if(_.isHemisphereLight){let B=e.get(_);B.skyColor.copy(_.color).multiplyScalar(P),B.groundColor.copy(_.groundColor).multiplyScalar(P),i.hemi[h]=B,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let N=i.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==h||N.numDirectionalShadows!==w||N.numPointShadows!==M||N.numSpotShadows!==A||N.numSpotMaps!==C||N.numLightProbes!==S)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=A+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=S,N.directionalLength=p,N.pointLength=g,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=h,N.numDirectionalShadows=w,N.numPointShadows=M,N.numSpotShadows=A,N.numSpotMaps=C,N.numLightProbes=S,i.version=U1++)}function l(c,u){let d=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){let M=c[h];if(M.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let A=i.rectArea[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=i.hemi[v];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Tf(n){let e=new k1(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function O1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Tf(n),e.set(r,[a])):s>=o.length?(a=new Tf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var zu=class extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vu=class extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`;function V1(n,e,t){let i=new Oo,r=new Dt,s=new Dt,o=new jt,a=new zu({depthPacking:q0}),l=new Vu,c={},u=t.maxTextureSize,d={[Cr]:Vn,[Vn]:Cr,[Dn]:Dn},f=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:B1,fragmentShader:z1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Nn;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let h=this.type;this.render=function(E,S,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let V=n.getRenderTarget(),b=n.getActiveCubeFace(),_=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ar),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=h!==er&&this.type===er,U=h===er&&this.type!==er;for(let k=0,B=E.length;k<B;k++){let Y=E[k],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let xe=q.getFrameExtents();if(r.multiply(xe),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/xe.x),r.x=s.x*xe.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/xe.y),r.y=s.y*xe.y,q.mapSize.y=s.y)),q.map===null||P===!0||U===!0){let ye=this.type!==er?{minFilter:mi,magFilter:mi}:{};q.map!==null&&q.map.dispose(),q.map=new ar(r.x,r.y,ye),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ve=q.getViewportCount();for(let ye=0;ye<ve;ye++){let $=q.getViewport(ye);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),I.viewport(o),q.updateMatrices(Y,ye),i=q.getFrustum(),A(S,N,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===er&&w(q,N),q.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(V,b,_)};function w(E,S){let N=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ar(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(S,null,N,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(S,null,N,p,v,null)}function M(E,S,N,V){let b=null,_=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(_!==void 0)b=_;else if(b=N.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let I=b.uuid,P=S.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let k=U[P];k===void 0&&(k=b.clone(),U[P]=k,S.addEventListener("dispose",C)),b=k}if(b.visible=S.visible,b.wireframe=S.wireframe,V===er?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:d[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=N}return b}function A(E,S,N,V,b){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===er)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let P=e.update(E),U=E.material;if(Array.isArray(U)){let k=P.groups;for(let B=0,Y=k.length;B<Y;B++){let q=k[B],xe=U[q.materialIndex];if(xe&&xe.visible){let ve=M(E,xe,V,b);E.onBeforeShadow(n,E,S,N,P,ve,q),n.renderBufferDirect(N,null,P,ve,E,q),E.onAfterShadow(n,E,S,N,P,ve,q)}}}else if(U.visible){let k=M(E,U,V,b);E.onBeforeShadow(n,E,S,N,P,k,null),n.renderBufferDirect(N,null,P,k,E,null),E.onAfterShadow(n,E,S,N,P,k,null)}}let I=E.children;for(let P=0,U=I.length;P<U;P++)A(I[P],S,N,V,b)}function C(E){E.target.removeEventListener("dispose",C);for(let N in c){let V=c[N],b=E.target.uuid;b in V&&(V[b].dispose(),delete V[b])}}}var H1={[Wc]:qc,[Xc]:$c,[jc]:Zc,[Ws]:Yc,[qc]:Wc,[$c]:Xc,[Zc]:jc,[Yc]:Ws};function G1(n){function e(){let W=!1,Xe=new jt,ce=null,Se=new jt(0,0,0,0);return{setMask:function(ae){ce!==ae&&!W&&(n.colorMask(ae,ae,ae,ae),ce=ae)},setLocked:function(ae){W=ae},setClear:function(ae,Me,Fe,it,yt){yt===!0&&(ae*=it,Me*=it,Fe*=it),Xe.set(ae,Me,Fe,it),Se.equals(Xe)===!1&&(n.clearColor(ae,Me,Fe,it),Se.copy(Xe))},reset:function(){W=!1,ce=null,Se.set(-1,0,0,0)}}}function t(){let W=!1,Xe=!1,ce=null,Se=null,ae=null;return{setReversed:function(Me){Xe=Me},setTest:function(Me){Me?ue(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Me){ce!==Me&&!W&&(n.depthMask(Me),ce=Me)},setFunc:function(Me){if(Xe&&(Me=H1[Me]),Se!==Me){switch(Me){case Wc:n.depthFunc(n.NEVER);break;case qc:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case jc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case $c:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Me}},setLocked:function(Me){W=Me},setClear:function(Me){ae!==Me&&(n.clearDepth(Me),ae=Me)},reset:function(){W=!1,ce=null,Se=null,ae=null}}}function i(){let W=!1,Xe=null,ce=null,Se=null,ae=null,Me=null,Fe=null,it=null,yt=null;return{setTest:function(Ke){W||(Ke?ue(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Ke){Xe!==Ke&&!W&&(n.stencilMask(Ke),Xe=Ke)},setFunc:function(Ke,Lt,Bt){(ce!==Ke||Se!==Lt||ae!==Bt)&&(n.stencilFunc(Ke,Lt,Bt),ce=Ke,Se=Lt,ae=Bt)},setOp:function(Ke,Lt,Bt){(Me!==Ke||Fe!==Lt||it!==Bt)&&(n.stencilOp(Ke,Lt,Bt),Me=Ke,Fe=Lt,it=Bt)},setLocked:function(Ke){W=Ke},setClear:function(Ke){yt!==Ke&&(n.clearStencil(Ke),yt=Ke)},reset:function(){W=!1,Xe=null,ce=null,Se=null,ae=null,Me=null,Fe=null,it=null,yt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,f=[],p=null,g=!1,v=null,m=null,h=null,w=null,M=null,A=null,C=null,E=new Mt(0,0,0),S=0,N=!1,V=null,b=null,_=null,I=null,P=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=B>=1):Y.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=B>=2);let q=null,xe={},ve=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),$=new jt().fromArray(ve),K=new jt().fromArray(ye);function X(W,Xe,ce,Se){let ae=new Uint8Array(4),Me=n.createTexture();n.bindTexture(W,Me),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ce;Fe++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Xe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Xe+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return Me}let ie={};ie[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),s.setFunc(Ws),ct(!1),dt(Lh),ue(n.CULL_FACE),H(Ar);function ue(W){c[W]!==!0&&(n.enable(W),c[W]=!0)}function he(W){c[W]!==!1&&(n.disable(W),c[W]=!1)}function _e(W,Xe){return u[W]!==Xe?(n.bindFramebuffer(W,Xe),u[W]=Xe,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Xe),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Xe),!0):!1}function oe(W,Xe){let ce=f,Se=!1;if(W){ce=d.get(Xe),ce===void 0&&(ce=[],d.set(Xe,ce));let ae=W.textures;if(ce.length!==ae.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Fe=ae.length;Me<Fe;Me++)ce[Me]=n.COLOR_ATTACHMENT0+Me;ce.length=ae.length,Se=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ce)}function fe(W){return p!==W?(n.useProgram(W),p=W,!0):!1}let Ee={[os]:n.FUNC_ADD,[y0]:n.FUNC_SUBTRACT,[x0]:n.FUNC_REVERSE_SUBTRACT};Ee[_0]=n.MIN,Ee[b0]=n.MAX;let Le={[M0]:n.ZERO,[w0]:n.ONE,[S0]:n.SRC_COLOR,[Hc]:n.SRC_ALPHA,[P0]:n.SRC_ALPHA_SATURATE,[C0]:n.DST_COLOR,[A0]:n.DST_ALPHA,[E0]:n.ONE_MINUS_SRC_COLOR,[Gc]:n.ONE_MINUS_SRC_ALPHA,[R0]:n.ONE_MINUS_DST_COLOR,[T0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[L0]:n.ONE_MINUS_CONSTANT_COLOR,[D0]:n.CONSTANT_ALPHA,[N0]:n.ONE_MINUS_CONSTANT_ALPHA};function H(W,Xe,ce,Se,ae,Me,Fe,it,yt,Ke){if(W===Ar){g===!0&&(he(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),W!==v0){if(W!==v||Ke!==N){if((m!==os||M!==os)&&(n.blendEquation(n.FUNC_ADD),m=os,M=os),Ke)switch(W){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}h=null,w=null,A=null,C=null,E.set(0,0,0),S=0,v=W,N=Ke}return}ae=ae||Xe,Me=Me||ce,Fe=Fe||Se,(Xe!==m||ae!==M)&&(n.blendEquationSeparate(Ee[Xe],Ee[ae]),m=Xe,M=ae),(ce!==h||Se!==w||Me!==A||Fe!==C)&&(n.blendFuncSeparate(Le[ce],Le[Se],Le[Me],Le[Fe]),h=ce,w=Se,A=Me,C=Fe),(it.equals(E)===!1||yt!==S)&&(n.blendColor(it.r,it.g,it.b,yt),E.copy(it),S=yt),v=W,N=!1}function lt(W,Xe){W.side===Dn?he(n.CULL_FACE):ue(n.CULL_FACE);let ce=W.side===Vn;Xe&&(ce=!ce),ct(ce),W.blending===zs&&W.transparent===!1?H(Ar):H(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),s.setFunc(W.depthFunc),s.setTest(W.depthTest),s.setMask(W.depthWrite),r.setMask(W.colorWrite);let Se=W.stencilWrite;o.setTest(Se),Se&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ge(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(W){V!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),V=W)}function dt(W){W!==p0?(ue(n.CULL_FACE),W!==b&&(W===Lh?n.cullFace(n.BACK):W===m0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),b=W}function we(W){W!==_&&(k&&n.lineWidth(W),_=W)}function Ge(W,Xe,ce){W?(ue(n.POLYGON_OFFSET_FILL),(I!==Xe||P!==ce)&&(n.polygonOffset(Xe,ce),I=Xe,P=ce)):he(n.POLYGON_OFFSET_FILL)}function Re(W){W?ue(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function R(W){W===void 0&&(W=n.TEXTURE0+U-1),q!==W&&(n.activeTexture(W),q=W)}function T(W,Xe,ce){ce===void 0&&(q===null?ce=n.TEXTURE0+U-1:ce=q);let Se=xe[ce];Se===void 0&&(Se={type:void 0,texture:void 0},xe[ce]=Se),(Se.type!==W||Se.texture!==Xe)&&(q!==ce&&(n.activeTexture(ce),q=ce),n.bindTexture(W,Xe||ie[W]),Se.type=W,Se.texture=Xe)}function J(){let W=xe[q];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(W){$.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),$.copy(W))}function Ne(W){K.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function pt(W,Xe){let ce=l.get(Xe);ce===void 0&&(ce=new WeakMap,l.set(Xe,ce));let Se=ce.get(W);Se===void 0&&(Se=n.getUniformBlockIndex(Xe,W.name),ce.set(W,Se))}function We(W,Xe){let Se=l.get(Xe).get(W);a.get(Xe)!==Se&&(n.uniformBlockBinding(Xe,Se,W.__bindingPointIndex),a.set(Xe,Se))}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},q=null,xe={},u={},d=new WeakMap,f=[],p=null,g=!1,v=null,m=null,h=null,w=null,M=null,A=null,C=null,E=new Mt(0,0,0),S=0,N=!1,V=null,b=null,_=null,I=null,P=null,$.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ue,disable:he,bindFramebuffer:_e,drawBuffers:oe,useProgram:fe,setBlending:H,setMaterial:lt,setFlipSided:ct,setCullFace:dt,setLineWidth:we,setPolygonOffset:Ge,setScissorTest:Re,activeTexture:R,bindTexture:T,unbindTexture:J,compressedTexImage2D:se,compressedTexImage3D:be,texImage2D:He,texImage3D:ot,updateUBOMapping:pt,uniformBlockBinding:We,texStorage2D:st,texStorage3D:Ae,texSubImage2D:ge,texSubImage3D:Ue,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Be,scissor:$e,viewport:Ne,reset:Ct}}function Cf(n,e,t,i){let r=W1(i);switch(t){case Wf:return n*e;case Xf:return n*e;case jf:return n*e*2;case Yf:return n*e/r.components*r.byteLength;case cd:return n*e/r.components*r.byteLength;case $f:return n*e*2/r.components*r.byteLength;case ud:return n*e*2/r.components*r.byteLength;case qf:return n*e*3/r.components*r.byteLength;case Pi:return n*e*4/r.components*r.byteLength;case dd:return n*e*4/r.components*r.byteLength;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nu:case ru:return Math.max(n,16)*Math.max(e,8)/4;case tu:case iu:return Math.max(n,8)*Math.max(e,8)/2;case su:case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xa:case Mu:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zf:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Eu:case Au:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W1(n){switch(n){case or:case Vf:return{byteLength:1,components:1};case Uo:case Hf:case Go:return{byteLength:2,components:1};case ad:case ld:return{byteLength:2,components:4};case cs:case od:case rr:return{byteLength:4,components:1};case Gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function q1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):Qa("canvas")}function v(R,T,J){let se=1,be=Re(R);if((be.width>J||be.height>J)&&(se=J/Math.max(be.width,be.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(se*be.width),Ue=Math.floor(se*be.height);d===void 0&&(d=g(ge,Ue));let Oe=T?g(ge,Ue):d;return Oe.width=ge,Oe.height=Ue,Oe.getContext("2d").drawImage(R,0,0,ge,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ge+"x"+Ue+")."),Oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),R;return R}function m(R){return R.generateMipmaps&&R.minFilter!==mi&&R.minFilter!==Ri}function h(R){n.generateMipmap(R)}function w(R,T,J,se,be=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge=T;if(T===n.RED&&(J===n.FLOAT&&(ge=n.R32F),J===n.HALF_FLOAT&&(ge=n.R16F),J===n.UNSIGNED_BYTE&&(ge=n.R8)),T===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.R8UI),J===n.UNSIGNED_SHORT&&(ge=n.R16UI),J===n.UNSIGNED_INT&&(ge=n.R32UI),J===n.BYTE&&(ge=n.R8I),J===n.SHORT&&(ge=n.R16I),J===n.INT&&(ge=n.R32I)),T===n.RG&&(J===n.FLOAT&&(ge=n.RG32F),J===n.HALF_FLOAT&&(ge=n.RG16F),J===n.UNSIGNED_BYTE&&(ge=n.RG8)),T===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RG8UI),J===n.UNSIGNED_SHORT&&(ge=n.RG16UI),J===n.UNSIGNED_INT&&(ge=n.RG32UI),J===n.BYTE&&(ge=n.RG8I),J===n.SHORT&&(ge=n.RG16I),J===n.INT&&(ge=n.RG32I)),T===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),J===n.UNSIGNED_INT&&(ge=n.RGB32UI),J===n.BYTE&&(ge=n.RGB8I),J===n.SHORT&&(ge=n.RGB16I),J===n.INT&&(ge=n.RGB32I)),T===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),J===n.UNSIGNED_INT&&(ge=n.RGBA32UI),J===n.BYTE&&(ge=n.RGBA8I),J===n.SHORT&&(ge=n.RGBA16I),J===n.INT&&(ge=n.RGBA32I)),T===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),T===n.RGBA){let Ue=be?$a:Wt.getTransfer(se);J===n.FLOAT&&(ge=n.RGBA32F),J===n.HALF_FLOAT&&(ge=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ge=Ue===Qt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function M(R,T){let J;return R?T===null||T===cs||T===js?J=n.DEPTH24_STENCIL8:T===rr?J=n.DEPTH32F_STENCIL8:T===Uo&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===js?J=n.DEPTH_COMPONENT24:T===rr?J=n.DEPTH_COMPONENT32F:T===Uo&&(J=n.DEPTH_COMPONENT16),J}function A(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==mi&&R.minFilter!==Ri?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=R.target;T.removeEventListener("dispose",C),S(T),T.isVideoTexture&&u.delete(T)}function E(R){let T=R.target;T.removeEventListener("dispose",E),V(T)}function S(R){let T=i.get(R);if(T.__webglInit===void 0)return;let J=R.source,se=f.get(J);if(se){let be=se[T.__cacheKey];be.usedTimes--,be.usedTimes===0&&N(R),Object.keys(se).length===0&&f.delete(J)}i.remove(R)}function N(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let J=R.source,se=f.get(J);delete se[T.__cacheKey],o.memory.textures--}function V(R){let T=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let be=0;be<T.__webglFramebuffer[se].length;be++)n.deleteFramebuffer(T.__webglFramebuffer[se][be]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=R.textures;for(let se=0,be=J.length;se<be;se++){let ge=i.get(J[se]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(J[se])}i.remove(R)}let b=0;function _(){b=0}function I(){let R=b;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),b+=1,R}function P(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function U(R,T){let J=i.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){let se=R.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(J,R,T);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+T)}function k(R,T){let J=i.get(R);if(R.version>0&&J.__version!==R.version){K(J,R,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+T)}function B(R,T){let J=i.get(R);if(R.version>0&&J.__version!==R.version){K(J,R,T);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+T)}function Y(R,T){let J=i.get(R);if(R.version>0&&J.__version!==R.version){X(J,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+T)}let q={[Qc]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[eu]:n.MIRRORED_REPEAT},xe={[mi]:n.NEAREST,[G0]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[Ri]:n.LINEAR,[lc]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},ve={[j0]:n.NEVER,[Q0]:n.ALWAYS,[Y0]:n.LESS,[Kf]:n.LEQUAL,[$0]:n.EQUAL,[K0]:n.GEQUAL,[Z0]:n.GREATER,[J0]:n.NOTEQUAL};function ye(R,T){if(T.type===rr&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ri||T.magFilter===lc||T.magFilter===va||T.magFilter===ls||T.minFilter===Ri||T.minFilter===lc||T.minFilter===va||T.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,q[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,q[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,q[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,xe[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,xe[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mi||T.minFilter!==va&&T.minFilter!==ls||T.type===rr&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $(R,T){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C));let se=T.source,be=f.get(se);be===void 0&&(be={},f.set(se,be));let ge=P(T);if(ge!==R.__cacheKey){be[ge]===void 0&&(be[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),be[ge].usedTimes++;let Ue=be[R.__cacheKey];Ue!==void 0&&(be[R.__cacheKey].usedTimes--,Ue.usedTimes===0&&N(T)),R.__cacheKey=ge,R.__webglTexture=be[ge].texture}return J}function K(R,T,J){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let be=$(R,T),ge=T.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+J);let Ue=i.get(ge);if(ge.version!==Ue.__version||be===!0){t.activeTexture(n.TEXTURE0+J);let Oe=Wt.getPrimaries(Wt.workingColorSpace),Be=T.colorSpace===Er?null:Wt.getPrimaries(T.colorSpace),st=T.colorSpace===Er||Oe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ae=v(T.image,!1,r.maxTextureSize);Ae=Ge(T,Ae);let He=s.convert(T.format,T.colorSpace),ot=s.convert(T.type),$e=w(T.internalFormat,He,ot,T.colorSpace,T.isVideoTexture);ye(se,T);let Ne,pt=T.mipmaps,We=T.isVideoTexture!==!0,Ct=Ue.__version===void 0||be===!0,W=ge.dataReady,Xe=A(T,Ae);if(T.isDepthTexture)$e=M(T.format===Ys,T.type),Ct&&(We?t.texStorage2D(n.TEXTURE_2D,1,$e,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,$e,Ae.width,Ae.height,0,He,ot,null));else if(T.isDataTexture)if(pt.length>0){We&&Ct&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,pt[0].width,pt[0].height);for(let ce=0,Se=pt.length;ce<Se;ce++)Ne=pt[ce],We?W&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,He,ot,Ne.data):t.texImage2D(n.TEXTURE_2D,ce,$e,Ne.width,Ne.height,0,He,ot,Ne.data);T.generateMipmaps=!1}else We?(Ct&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,Ae.width,Ae.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae.width,Ae.height,He,ot,Ae.data)):t.texImage2D(n.TEXTURE_2D,0,$e,Ae.width,Ae.height,0,He,ot,Ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){We&&Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$e,pt[0].width,pt[0].height,Ae.depth);for(let ce=0,Se=pt.length;ce<Se;ce++)if(Ne=pt[ce],T.format!==Pi)if(He!==null)if(We){if(W)if(T.layerUpdates.size>0){let ae=Cf(Ne.width,Ne.height,T.format,T.type);for(let Me of T.layerUpdates){let Fe=Ne.data.subarray(Me*ae/Ne.data.BYTES_PER_ELEMENT,(Me+1)*ae/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Ne.width,Ne.height,1,He,Fe,0,0)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ne.width,Ne.height,Ae.depth,He,Ne.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,$e,Ne.width,Ne.height,Ae.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ne.width,Ne.height,Ae.depth,He,ot,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,$e,Ne.width,Ne.height,Ae.depth,0,He,ot,Ne.data)}else{We&&Ct&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,pt[0].width,pt[0].height);for(let ce=0,Se=pt.length;ce<Se;ce++)Ne=pt[ce],T.format!==Pi?He!==null?We?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,He,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,$e,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?W&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,He,ot,Ne.data):t.texImage2D(n.TEXTURE_2D,ce,$e,Ne.width,Ne.height,0,He,ot,Ne.data)}else if(T.isDataArrayTexture)if(We){if(Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$e,Ae.width,Ae.height,Ae.depth),W)if(T.layerUpdates.size>0){let ce=Cf(Ae.width,Ae.height,T.format,T.type);for(let Se of T.layerUpdates){let ae=Ae.data.subarray(Se*ce/Ae.data.BYTES_PER_ELEMENT,(Se+1)*ce/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,Ae.width,Ae.height,1,He,ot,ae)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,He,ot,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,Ae.width,Ae.height,Ae.depth,0,He,ot,Ae.data);else if(T.isData3DTexture)We?(Ct&&t.texStorage3D(n.TEXTURE_3D,Xe,$e,Ae.width,Ae.height,Ae.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,He,ot,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,$e,Ae.width,Ae.height,Ae.depth,0,He,ot,Ae.data);else if(T.isFramebufferTexture){if(Ct)if(We)t.texStorage2D(n.TEXTURE_2D,Xe,$e,Ae.width,Ae.height);else{let ce=Ae.width,Se=Ae.height;for(let ae=0;ae<Xe;ae++)t.texImage2D(n.TEXTURE_2D,ae,$e,ce,Se,0,He,ot,null),ce>>=1,Se>>=1}}else if(pt.length>0){if(We&&Ct){let ce=Re(pt[0]);t.texStorage2D(n.TEXTURE_2D,Xe,$e,ce.width,ce.height)}for(let ce=0,Se=pt.length;ce<Se;ce++)Ne=pt[ce],We?W&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,He,ot,Ne):t.texImage2D(n.TEXTURE_2D,ce,$e,He,ot,Ne);T.generateMipmaps=!1}else if(We){if(Ct){let ce=Re(Ae);t.texStorage2D(n.TEXTURE_2D,Xe,$e,ce.width,ce.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,ot,Ae)}else t.texImage2D(n.TEXTURE_2D,0,$e,He,ot,Ae);m(T)&&h(se),Ue.__version=ge.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function X(R,T,J){if(T.image.length!==6)return;let se=$(R,T),be=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);let ge=i.get(be);if(be.version!==ge.__version||se===!0){t.activeTexture(n.TEXTURE0+J);let Ue=Wt.getPrimaries(Wt.workingColorSpace),Oe=T.colorSpace===Er?null:Wt.getPrimaries(T.colorSpace),Be=T.colorSpace===Er||Ue===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let st=T.isCompressedTexture||T.image[0].isCompressedTexture,Ae=T.image[0]&&T.image[0].isDataTexture,He=[];for(let Se=0;Se<6;Se++)!st&&!Ae?He[Se]=v(T.image[Se],!0,r.maxCubemapSize):He[Se]=Ae?T.image[Se].image:T.image[Se],He[Se]=Ge(T,He[Se]);let ot=He[0],$e=s.convert(T.format,T.colorSpace),Ne=s.convert(T.type),pt=w(T.internalFormat,$e,Ne,T.colorSpace),We=T.isVideoTexture!==!0,Ct=ge.__version===void 0||se===!0,W=be.dataReady,Xe=A(T,ot);ye(n.TEXTURE_CUBE_MAP,T);let ce;if(st){We&&Ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,pt,ot.width,ot.height);for(let Se=0;Se<6;Se++){ce=He[Se].mipmaps;for(let ae=0;ae<ce.length;ae++){let Me=ce[ae];T.format!==Pi?$e!==null?We?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,0,0,Me.width,Me.height,$e,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,pt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,0,0,Me.width,Me.height,$e,Ne,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,pt,Me.width,Me.height,0,$e,Ne,Me.data)}}}else{if(ce=T.mipmaps,We&&Ct){ce.length>0&&Xe++;let Se=Re(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,pt,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ae){We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,He[Se].width,He[Se].height,$e,Ne,He[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pt,He[Se].width,He[Se].height,0,$e,Ne,He[Se].data);for(let ae=0;ae<ce.length;ae++){let Fe=ce[ae].image[Se].image;We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,0,0,Fe.width,Fe.height,$e,Ne,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,pt,Fe.width,Fe.height,0,$e,Ne,Fe.data)}}else{We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,$e,Ne,He[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pt,$e,Ne,He[Se]);for(let ae=0;ae<ce.length;ae++){let Me=ce[ae];We?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,0,0,$e,Ne,Me.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,pt,$e,Ne,Me.image[Se])}}}m(T)&&h(n.TEXTURE_CUBE_MAP),ge.__version=be.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ie(R,T,J,se,be,ge){let Ue=s.convert(J.format,J.colorSpace),Oe=s.convert(J.type),Be=w(J.internalFormat,Ue,Oe,J.colorSpace);if(!i.get(T).__hasExternalTextures){let Ae=Math.max(1,T.width>>ge),He=Math.max(1,T.height>>ge);be===n.TEXTURE_3D||be===n.TEXTURE_2D_ARRAY?t.texImage3D(be,ge,Be,Ae,He,T.depth,0,Ue,Oe,null):t.texImage2D(be,ge,Be,Ae,He,0,Ue,Oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,be,i.get(J).__webglTexture,0,ct(T)):(be===n.TEXTURE_2D||be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,be,i.get(J).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(R,T,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let se=T.depthTexture,be=se&&se.isDepthTexture?se.type:null,ge=M(T.stencilBuffer,be),Ue=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=ct(T);dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,ge,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ge,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ge,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,R)}else{let se=T.textures;for(let be=0;be<se.length;be++){let ge=se[be],Ue=s.convert(ge.format,ge.colorSpace),Oe=s.convert(ge.type),Be=w(ge.internalFormat,Ue,Oe,ge.colorSpace),st=ct(T);J&&dt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Be,T.width,T.height):dt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Be,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Be,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let se=i.get(T.depthTexture).__webglTexture,be=ct(T);if(T.depthTexture.format===Vs)dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(T.depthTexture.format===Ys)dt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function _e(R){let T=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let be=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",be)};se.addEventListener("dispose",be),T.__depthDisposeCallback=be}T.__boundDepthTexture=se}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");he(T.__webglFramebuffer,R)}else if(J){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),ue(T.__webglDepthbuffer[se],R,!1);else{let be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ue(T.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(R,T,J){let se=i.get(R);T!==void 0&&ie(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&_e(R)}function fe(R){let T=R.texture,J=i.get(R),se=i.get(T);R.addEventListener("dispose",E);let be=R.textures,ge=R.isWebGLCubeRenderTarget===!0,Ue=be.length>1;if(Ue||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,o.memory.textures++),ge){J.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[Oe]=[];for(let Be=0;Be<T.mipmaps.length;Be++)J.__webglFramebuffer[Oe][Be]=n.createFramebuffer()}else J.__webglFramebuffer[Oe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let Oe=0;Oe<T.mipmaps.length;Oe++)J.__webglFramebuffer[Oe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let Oe=0,Be=be.length;Oe<Be;Oe++){let st=i.get(be[Oe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&dt(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Oe=0;Oe<be.length;Oe++){let Be=be[Oe];J.__webglColorRenderbuffer[Oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Oe]);let st=s.convert(Be.format,Be.colorSpace),Ae=s.convert(Be.type),He=w(Be.internalFormat,st,Ae,Be.colorSpace,R.isXRRenderTarget===!0),ot=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,He,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,J.__webglColorRenderbuffer[Oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ye(n.TEXTURE_CUBE_MAP,T);for(let Oe=0;Oe<6;Oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Be=0;Be<T.mipmaps.length;Be++)ie(J.__webglFramebuffer[Oe][Be],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Be);else ie(J.__webglFramebuffer[Oe],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);m(T)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Oe=0,Be=be.length;Oe<Be;Oe++){let st=be[Oe],Ae=i.get(st);t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture),ye(n.TEXTURE_2D,st),ie(J.__webglFramebuffer,R,st,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,0),m(st)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Oe,se.__webglTexture),ye(Oe,T),T.mipmaps&&T.mipmaps.length>0)for(let Be=0;Be<T.mipmaps.length;Be++)ie(J.__webglFramebuffer[Be],R,T,n.COLOR_ATTACHMENT0,Oe,Be);else ie(J.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,Oe,0);m(T)&&h(Oe),t.unbindTexture()}R.depthBuffer&&_e(R)}function Ee(R){let T=R.textures;for(let J=0,se=T.length;J<se;J++){let be=T[J];if(m(be)){let ge=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ue=i.get(be).__webglTexture;t.bindTexture(ge,Ue),h(ge),t.unbindTexture()}}}let Le=[],H=[];function lt(R){if(R.samples>0){if(dt(R)===!1){let T=R.textures,J=R.width,se=R.height,be=n.COLOR_BUFFER_BIT,ge=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(R),Oe=T.length>1;if(Oe)for(let Be=0;Be<T.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(be|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(be|=n.STENCIL_BUFFER_BIT)),Oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let st=i.get(T[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,J,se,0,0,J,se,be,n.NEAREST),l===!0&&(Le.length=0,H.length=0,Le.push(n.COLOR_ATTACHMENT0+Be),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Le.push(ge),H.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Oe)for(let Be=0;Be<T.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let st=i.get(T[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ct(R){return Math.min(r.maxSamples,R.samples)}function dt(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Ge(R,T){let J=R.colorSpace,se=R.format,be=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Dr&&J!==Er&&(Wt.getTransfer(J)===Qt?(se!==Pi||be!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=_,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=B,this.setTextureCube=Y,this.rebindTextures=oe,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=dt}function X1(n,e){function t(i,r=Er){let s,o=Wt.getTransfer(r);if(i===or)return n.UNSIGNED_BYTE;if(i===ad)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===Uo)return n.UNSIGNED_SHORT;if(i===od)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===rr)return n.FLOAT;if(i===Go)return n.HALF_FLOAT;if(i===Wf)return n.ALPHA;if(i===qf)return n.RGB;if(i===Pi)return n.RGBA;if(i===Xf)return n.LUMINANCE;if(i===jf)return n.LUMINANCE_ALPHA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===Yf)return n.RED;if(i===cd)return n.RED_INTEGER;if(i===$f)return n.RG;if(i===ud)return n.RG_INTEGER;if(i===dd)return n.RGBA_INTEGER;if(i===Ha||i===Ga||i===Wa||i===qa)if(o===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tu||i===nu||i===iu||i===ru)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===iu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ru)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===su||i===ou||i===au)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===su||i===ou)return o===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===au)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===yu||i===xu||i===_u||i===bu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===du)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_u)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===Mu||i===wu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xa)return o===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zf||i===Su||i===Eu||i===Au)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Su)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hu=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Vi=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),h=this._getHandJoint(c,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new ai,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gi({vertexShader:Y1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Rr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null,v=new Gu,m=t.getContextAttributes(),h=null,w=null,M=[],A=[],C=new Dt,E=null,S=new Qn;S.layers.enable(1),S.viewport=new jt;let N=new Qn;N.layers.enable(2),N.viewport=new jt;let V=[S,N],b=new Hu;b.layers.enable(1),b.layers.enable(2);let _=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=M[X];return ie===void 0&&(ie=new No,M[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=M[X];return ie===void 0&&(ie=new No,M[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=M[X];return ie===void 0&&(ie=new No,M[X]=ie),ie.getHandSpace()};function P(X){let ie=A.indexOf(X.inputSource);if(ie===-1)return;let ue=M[ie];ue!==void 0&&(ue.update(X.inputSource,X.frame,c||o),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let X=0;X<M.length;X++){let ie=A[X];ie!==null&&(A[X]=null,M[X].disconnect(ie))}_=null,I=null,v.reset(),e.setRenderTarget(h),p=null,f=null,d=null,r=null,w=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ar(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:or,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,ue=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Ys:Vs,ue=m.stencil?js:cs);let _e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(_e),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new ar(f.textureWidth,f.textureHeight,{format:Pi,type:or,depthTexture:new ol(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(X){for(let ie=0;ie<X.removed.length;ie++){let ue=X.removed[ie],he=A.indexOf(ue);he>=0&&(A[he]=null,M[he].disconnect(ue))}for(let ie=0;ie<X.added.length;ie++){let ue=X.added[ie],he=A.indexOf(ue);if(he===-1){for(let oe=0;oe<M.length;oe++)if(oe>=A.length){A.push(ue),he=oe;break}else if(A[oe]===null){A[oe]=ue,he=oe;break}if(he===-1)break}let _e=M[he];_e&&_e.connect(ue)}}let B=new Z,Y=new Z;function q(X,ie,ue){B.setFromMatrixPosition(ie.matrixWorld),Y.setFromMatrixPosition(ue.matrixWorld);let he=B.distanceTo(Y),_e=ie.projectionMatrix.elements,oe=ue.projectionMatrix.elements,fe=_e[14]/(_e[10]-1),Ee=_e[14]/(_e[10]+1),Le=(_e[9]+1)/_e[5],H=(_e[9]-1)/_e[5],lt=(_e[8]-1)/_e[0],ct=(oe[8]+1)/oe[0],dt=fe*lt,we=fe*ct,Ge=he/(-lt+ct),Re=Ge*-lt;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Re),X.translateZ(Ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_e[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let R=fe+Ge,T=Ee+Ge,J=dt-Re,se=we+(he-Re),be=Le*Ee/T*R,ge=H*Ee/T*R;X.projectionMatrix.makePerspective(J,se,be,ge,R,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function xe(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ie=X.near,ue=X.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),b.near=N.near=S.near=ie,b.far=N.far=S.far=ue,(_!==b.near||I!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),_=b.near,I=b.far);let he=X.parent,_e=b.cameras;xe(b,he);for(let oe=0;oe<_e.length;oe++)xe(_e[oe],he);_e.length===2?q(b,S,N):b.projectionMatrix.copy(S.projectionMatrix),ve(X,b,he)};function ve(X,ie,ue){ue===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Cu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ye=null;function $(X,ie){if(u=ie.getViewerPose(c||o),g=ie,u!==null){let ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let he=!1;ue.length!==b.cameras.length&&(b.cameras.length=0,he=!0);for(let oe=0;oe<ue.length;oe++){let fe=ue[oe],Ee=null;if(p!==null)Ee=p.getViewport(fe);else{let H=d.getViewSubImage(f,fe);Ee=H.viewport,oe===0&&(e.setRenderTargetTextures(w,H.colorTexture,f.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(w))}let Le=V[oe];Le===void 0&&(Le=new Qn,Le.layers.enable(oe),Le.viewport=new jt,V[oe]=Le),Le.matrix.fromArray(fe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(fe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),oe===0&&(b.matrix.copy(Le.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),he===!0&&b.cameras.push(Le)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let oe=d.getDepthInformation(ue[0]);oe&&oe.isValid&&oe.texture&&v.init(e,oe,r.renderState)}}for(let ue=0;ue<M.length;ue++){let he=A[ue],_e=M[ue];he!==null&&_e!==void 0&&_e.update(he,ie,c||o)}ye&&ye(X,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let K=new np;K.setAnimationLoop($),this.setAnimationLoop=function(X){ye=X},this.dispose=function(){}}},rs=new Hi,Z1=new Jt;function J1(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,tp(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,M,A){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),d(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,A)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,w,M):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Vn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Vn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let w=e.get(h),M=w.envMap,A=w.envMapRotation;M&&(m.envMap.value=M,rs.copy(A),rs.x*=-1,rs.y*=-1,rs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(rs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,w,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=M*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){let w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function K1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let A=M.program;i.uniformBlockBinding(w,A)}function c(w,M){let A=r[w.id];A===void 0&&(g(w),A=u(w),r[w.id]=A,w.addEventListener("dispose",m));let C=M.program;i.updateUBOMapping(w,C);let E=e.render.frame;s[w.id]!==E&&(f(w),s[w.id]=E)}function u(w){let M=d();w.__bindingPointIndex=M;let A=n.createBuffer(),C=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,A),A}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let M=r[w.id],A=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,S=A.length;E<S;E++){let N=Array.isArray(A[E])?A[E]:[A[E]];for(let V=0,b=N.length;V<b;V++){let _=N[V];if(p(_,E,V,C)===!0){let I=_.__offset,P=Array.isArray(_.value)?_.value:[_.value],U=0;for(let k=0;k<P.length;k++){let B=P[k],Y=v(B);typeof B=="number"||typeof B=="boolean"?(_.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+U,_.__data)):B.isMatrix3?(_.__data[0]=B.elements[0],_.__data[1]=B.elements[1],_.__data[2]=B.elements[2],_.__data[3]=0,_.__data[4]=B.elements[3],_.__data[5]=B.elements[4],_.__data[6]=B.elements[5],_.__data[7]=0,_.__data[8]=B.elements[6],_.__data[9]=B.elements[7],_.__data[10]=B.elements[8],_.__data[11]=0):(B.toArray(_.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,_.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,M,A,C){let E=w.value,S=M+"_"+A;if(C[S]===void 0)return typeof E=="number"||typeof E=="boolean"?C[S]=E:C[S]=E.clone(),!0;{let N=C[S];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return C[S]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function g(w){let M=w.uniforms,A=0,C=16;for(let S=0,N=M.length;S<N;S++){let V=Array.isArray(M[S])?M[S]:[M[S]];for(let b=0,_=V.length;b<_;b++){let I=V[b],P=Array.isArray(I.value)?I.value:[I.value];for(let U=0,k=P.length;U<k;U++){let B=P[U],Y=v(B),q=A%C,xe=q%Y.boundary,ve=q+xe;A+=xe,ve!==0&&C-ve<Y.storage&&(A+=C-ve),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=A,A+=Y.storage}}}let E=A%C;return E>0&&(A+=C-E),w.__size=A,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let A=o.indexOf(M.__bindingPointIndex);o.splice(A,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var al=class{constructor(e={}){let{canvas:t=tv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,h=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Tr,this.toneMappingExposure=1;let M=this,A=!1,C=0,E=0,S=null,N=-1,V=null,b=new jt,_=new jt,I=null,P=new Mt(0),U=0,k=t.width,B=t.height,Y=1,q=null,xe=null,ve=new jt(0,0,k,B),ye=new jt(0,0,k,B),$=!1,K=new Oo,X=!1,ie=!1,ue=new Jt,he=new Jt,_e=new Z,oe=new jt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Le(){return S===null?Y:1}let H=i;function lt(D,Q){return t.getContext(D,Q)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Me,!1),H===null){let Q="webgl2";if(H=lt(Q,D),H===null)throw lt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ct,dt,we,Ge,Re,R,T,J,se,be,ge,Ue,Oe,Be,st,Ae,He,ot,$e,Ne,pt,We,Ct,W;function Xe(){ct=new p_(H),ct.init(),We=new X1(H,ct),dt=new l_(H,ct,e,We),we=new G1(H),dt.reverseDepthBuffer&&we.buffers.depth.setReversed(!0),Ge=new v_(H),Re=new P1,R=new q1(H,ct,we,Re,dt,We,Ge),T=new u_(M),J=new f_(M),se=new Sv(H),Ct=new o_(H,se),be=new m_(H,se,Ge,Ct),ge=new x_(H,be,se,Ge),$e=new y_(H,dt,R),Ae=new c_(Re),Ue=new R1(M,T,J,ct,dt,Ct,Ae),Oe=new J1(M,Re),Be=new L1,st=new O1(ct),ot=new s_(M,T,J,we,ge,f,l),He=new V1(M,ge,dt),W=new K1(H,Ge,dt,we),Ne=new a_(H,ct,Ge),pt=new g_(H,ct,Ge),Ge.programs=Ue.programs,M.capabilities=dt,M.extensions=ct,M.properties=Re,M.renderLists=Be,M.shadowMap=He,M.state=we,M.info=Ge}Xe();let ce=new Wu(M,H);this.xr=ce,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let D=ct.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ct.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(D){D!==void 0&&(Y=D,this.setSize(k,B,!1))},this.getSize=function(D){return D.set(k,B)},this.setSize=function(D,Q,le=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,B=Q,t.width=Math.floor(D*Y),t.height=Math.floor(Q*Y),le===!0&&(t.style.width=D+"px",t.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(k*Y,B*Y).floor()},this.setDrawingBufferSize=function(D,Q,le){k=D,B=Q,Y=le,t.width=Math.floor(D*le),t.height=Math.floor(Q*le),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(b)},this.getViewport=function(D){return D.copy(ve)},this.setViewport=function(D,Q,le,de){D.isVector4?ve.set(D.x,D.y,D.z,D.w):ve.set(D,Q,le,de),we.viewport(b.copy(ve).multiplyScalar(Y).round())},this.getScissor=function(D){return D.copy(ye)},this.setScissor=function(D,Q,le,de){D.isVector4?ye.set(D.x,D.y,D.z,D.w):ye.set(D,Q,le,de),we.scissor(_.copy(ye).multiplyScalar(Y).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(D){we.setScissorTest($=D)},this.setOpaqueSort=function(D){q=D},this.setTransparentSort=function(D){xe=D},this.getClearColor=function(D){return D.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(D=!0,Q=!0,le=!0){let de=0;if(D){let ne=!1;if(S!==null){let ke=S.texture.format;ne=ke===dd||ke===ud||ke===cd}if(ne){let ke=S.texture.type,Ye=ke===or||ke===cs||ke===Uo||ke===js||ke===ad||ke===ld,Qe=ot.getClearColor(),tt=ot.getClearAlpha(),ft=Qe.r,gt=Qe.g,rt=Qe.b;Ye?(p[0]=ft,p[1]=gt,p[2]=rt,p[3]=tt,H.clearBufferuiv(H.COLOR,0,p)):(g[0]=ft,g[1]=gt,g[2]=rt,g[3]=tt,H.clearBufferiv(H.COLOR,0,g))}else de|=H.COLOR_BUFFER_BIT}Q&&(de|=H.DEPTH_BUFFER_BIT,H.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),le&&(de|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Be.dispose(),st.dispose(),Re.dispose(),T.dispose(),J.dispose(),ge.dispose(),Ct.dispose(),W.dispose(),Ue.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ln),ce.removeEventListener("sessionend",di),Cn.stop()};function Se(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=Ge.autoReset,Q=He.enabled,le=He.autoUpdate,de=He.needsUpdate,ne=He.type;Xe(),Ge.autoReset=D,He.enabled=Q,He.autoUpdate=le,He.needsUpdate=de,He.type=ne}function Me(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Fe(D){let Q=D.target;Q.removeEventListener("dispose",Fe),it(Q)}function it(D){yt(D),Re.remove(D)}function yt(D){let Q=Re.get(D).programs;Q!==void 0&&(Q.forEach(function(le){Ue.releaseProgram(le)}),D.isShaderMaterial&&Ue.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,le,de,ne,ke){Q===null&&(Q=fe);let Ye=ne.isMesh&&ne.matrixWorld.determinant()<0,Qe=xs(D,Q,le,de,ne);we.setMaterial(de,Ye);let tt=le.index,ft=1;if(de.wireframe===!0){if(tt=be.getWireframeAttribute(le),tt===void 0)return;ft=2}let gt=le.drawRange,rt=le.attributes.position,Nt=gt.start*ft,Xt=(gt.start+gt.count)*ft;ke!==null&&(Nt=Math.max(Nt,ke.start*ft),Xt=Math.min(Xt,(ke.start+ke.count)*ft)),tt!==null?(Nt=Math.max(Nt,0),Xt=Math.min(Xt,tt.count)):rt!=null&&(Nt=Math.max(Nt,0),Xt=Math.min(Xt,rt.count));let $t=Xt-Nt;if($t<0||$t===1/0)return;Ct.setup(ne,de,Qe,le,tt);let Wn,kt=Ne;if(tt!==null&&(Wn=se.get(tt),kt=pt,kt.setIndex(Wn)),ne.isMesh)de.wireframe===!0?(we.setLineWidth(de.wireframeLinewidth*Le()),kt.setMode(H.LINES)):kt.setMode(H.TRIANGLES);else if(ne.isLine){let Je=de.linewidth;Je===void 0&&(Je=1),we.setLineWidth(Je*Le()),ne.isLineSegments?kt.setMode(H.LINES):ne.isLineLoop?kt.setMode(H.LINE_LOOP):kt.setMode(H.LINE_STRIP)}else ne.isPoints?kt.setMode(H.POINTS):ne.isSprite&&kt.setMode(H.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)kt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))kt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Je=ne._multiDrawStarts,vn=ne._multiDrawCounts,Ft=ne._multiDrawCount,On=tt?se.get(tt).bytesPerElement:1,dr=Re.get(de).currentProgram.getUniforms();for(let Pn=0;Pn<Ft;Pn++)dr.setValue(H,"_gl_DrawID",Pn),kt.render(Je[Pn]/On,vn[Pn])}else if(ne.isInstancedMesh)kt.renderInstances(Nt,$t,ne.count);else if(le.isInstancedBufferGeometry){let Je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,vn=Math.min(le.instanceCount,Je);kt.renderInstances(Nt,$t,vn)}else kt.render(Nt,$t)};function Ke(D,Q,le){D.transparent===!0&&D.side===Dn&&D.forceSinglePass===!1?(D.side=Vn,D.needsUpdate=!0,Rn(D,Q,le),D.side=Cr,D.needsUpdate=!0,Rn(D,Q,le),D.side=Dn):Rn(D,Q,le)}this.compile=function(D,Q,le=null){le===null&&(le=D),m=st.get(le),m.init(Q),w.push(m),le.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),D!==le&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),m.setupLights();let de=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let ke=ne.material;if(ke)if(Array.isArray(ke))for(let Ye=0;Ye<ke.length;Ye++){let Qe=ke[Ye];Ke(Qe,le,ne),de.add(Qe)}else Ke(ke,le,ne),de.add(ke)}),w.pop(),m=null,de},this.compileAsync=function(D,Q,le=null){let de=this.compile(D,Q,le);return new Promise(ne=>{function ke(){if(de.forEach(function(Ye){Re.get(Ye).currentProgram.isReady()&&de.delete(Ye)}),de.size===0){ne(D);return}setTimeout(ke,10)}ct.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Lt=null;function Bt(D){Lt&&Lt(D)}function ln(){Cn.stop()}function di(){Cn.start()}let Cn=new np;Cn.setAnimationLoop(Bt),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(D){Lt=D,ce.setAnimationLoop(D),D===null?Cn.stop():Cn.start()},ce.addEventListener("sessionstart",ln),ce.addEventListener("sessionend",di),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Q),Q=ce.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,Q,S),m=st.get(D,w.length),m.init(Q),w.push(m),he.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),K.setFromProjectionMatrix(he),ie=this.localClippingEnabled,X=Ae.init(this.clippingPlanes,ie),v=Be.get(D,h.length),v.init(),h.push(v),ce.enabled===!0&&ce.isPresenting===!0){let ke=M.xr.getDepthSensingMesh();ke!==null&&bi(ke,Q,-1/0,M.sortObjects)}bi(D,Q,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(q,xe),Ee=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ee&&ot.addToRenderList(v,D),this.info.render.frame++,X===!0&&Ae.beginShadows();let le=m.state.shadowsArray;He.render(le,D,Q),X===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=v.opaque,ne=v.transmissive;if(m.setupLights(),Q.isArrayCamera){let ke=Q.cameras;if(ne.length>0)for(let Ye=0,Qe=ke.length;Ye<Qe;Ye++){let tt=ke[Ye];wi(de,ne,D,tt)}Ee&&ot.render(D);for(let Ye=0,Qe=ke.length;Ye<Qe;Ye++){let tt=ke[Ye];Mi(v,D,tt,tt.viewport)}}else ne.length>0&&wi(de,ne,D,Q),Ee&&ot.render(D),Mi(v,D,Q);S!==null&&(R.updateMultisampleRenderTarget(S),R.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(M,D,Q),Ct.resetDefaultState(),N=-1,V=null,w.pop(),w.length>0?(m=w[w.length-1],X===!0&&Ae.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function bi(D,Q,le,de){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)le=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||K.intersectsSprite(D)){de&&oe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(he);let Ye=ge.update(D),Qe=D.material;Qe.visible&&v.push(D,Ye,Qe,le,oe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||K.intersectsObject(D))){let Ye=ge.update(D),Qe=D.material;if(de&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),oe.copy(D.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),oe.copy(Ye.boundingSphere.center)),oe.applyMatrix4(D.matrixWorld).applyMatrix4(he)),Array.isArray(Qe)){let tt=Ye.groups;for(let ft=0,gt=tt.length;ft<gt;ft++){let rt=tt[ft],Nt=Qe[rt.materialIndex];Nt&&Nt.visible&&v.push(D,Ye,Nt,le,oe.z,rt)}}else Qe.visible&&v.push(D,Ye,Qe,le,oe.z,null)}}let ke=D.children;for(let Ye=0,Qe=ke.length;Ye<Qe;Ye++)bi(ke[Ye],Q,le,de)}function Mi(D,Q,le,de){let ne=D.opaque,ke=D.transmissive,Ye=D.transparent;m.setupLightsView(le),X===!0&&Ae.setGlobalState(M.clippingPlanes,le),de&&we.viewport(b.copy(de)),ne.length>0&&Si(ne,Q,le),ke.length>0&&Si(ke,Q,le),Ye.length>0&&Si(Ye,Q,le),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function wi(D,Q,le,de){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[de.id]===void 0&&(m.state.transmissionRenderTarget[de.id]=new ar(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Go:or,minFilter:ls,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let ke=m.state.transmissionRenderTarget[de.id],Ye=de.viewport||b;ke.setSize(Ye.z,Ye.w);let Qe=M.getRenderTarget();M.setRenderTarget(ke),M.getClearColor(P),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Ee&&ot.render(le);let tt=M.toneMapping;M.toneMapping=Tr;let ft=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),m.setupLightsView(de),X===!0&&Ae.setGlobalState(M.clippingPlanes,de),Si(D,le,de),R.updateMultisampleRenderTarget(ke),R.updateRenderTargetMipmap(ke),ct.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let rt=0,Nt=Q.length;rt<Nt;rt++){let Xt=Q[rt],$t=Xt.object,Wn=Xt.geometry,kt=Xt.material,Je=Xt.group;if(kt.side===Dn&&$t.layers.test(de.layers)){let vn=kt.side;kt.side=Vn,kt.needsUpdate=!0,on($t,le,de,Wn,kt,Je),kt.side=vn,kt.needsUpdate=!0,gt=!0}}gt===!0&&(R.updateMultisampleRenderTarget(ke),R.updateRenderTargetMipmap(ke))}M.setRenderTarget(Qe),M.setClearColor(P,U),ft!==void 0&&(de.viewport=ft),M.toneMapping=tt}function Si(D,Q,le){let de=Q.isScene===!0?Q.overrideMaterial:null;for(let ne=0,ke=D.length;ne<ke;ne++){let Ye=D[ne],Qe=Ye.object,tt=Ye.geometry,ft=de===null?Ye.material:de,gt=Ye.group;Qe.layers.test(le.layers)&&on(Qe,Q,le,tt,ft,gt)}}function on(D,Q,le,de,ne,ke){D.onBeforeRender(M,Q,le,de,ne,ke),D.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(M,Q,le,de,D,ke),ne.transparent===!0&&ne.side===Dn&&ne.forceSinglePass===!1?(ne.side=Vn,ne.needsUpdate=!0,M.renderBufferDirect(le,Q,de,ne,D,ke),ne.side=Cr,ne.needsUpdate=!0,M.renderBufferDirect(le,Q,de,ne,D,ke),ne.side=Dn):M.renderBufferDirect(le,Q,de,ne,D,ke),D.onAfterRender(M,Q,le,de,ne,ke)}function Rn(D,Q,le){Q.isScene!==!0&&(Q=fe);let de=Re.get(D),ne=m.state.lights,ke=m.state.shadowsArray,Ye=ne.state.version,Qe=Ue.getParameters(D,ne.state,ke,Q,le),tt=Ue.getProgramCacheKey(Qe),ft=de.programs;de.environment=D.isMeshStandardMaterial?Q.environment:null,de.fog=Q.fog,de.envMap=(D.isMeshStandardMaterial?J:T).get(D.envMap||de.environment),de.envMapRotation=de.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,ft===void 0&&(D.addEventListener("dispose",Fe),ft=new Map,de.programs=ft);let gt=ft.get(tt);if(gt!==void 0){if(de.currentProgram===gt&&de.lightsStateVersion===Ye)return zr(D,Qe),gt}else Qe.uniforms=Ue.getUniforms(D),D.onBeforeCompile(Qe,M),gt=Ue.acquireProgram(Qe,tt),ft.set(tt,gt),de.uniforms=Qe.uniforms;let rt=de.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(rt.clippingPlanes=Ae.uniform),zr(D,Qe),de.needsLights=Ol(D),de.lightsStateVersion=Ye,de.needsLights&&(rt.ambientLightColor.value=ne.state.ambient,rt.lightProbe.value=ne.state.probe,rt.directionalLights.value=ne.state.directional,rt.directionalLightShadows.value=ne.state.directionalShadow,rt.spotLights.value=ne.state.spot,rt.spotLightShadows.value=ne.state.spotShadow,rt.rectAreaLights.value=ne.state.rectArea,rt.ltc_1.value=ne.state.rectAreaLTC1,rt.ltc_2.value=ne.state.rectAreaLTC2,rt.pointLights.value=ne.state.point,rt.pointLightShadows.value=ne.state.pointShadow,rt.hemisphereLights.value=ne.state.hemi,rt.directionalShadowMap.value=ne.state.directionalShadowMap,rt.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,rt.spotShadowMap.value=ne.state.spotShadowMap,rt.spotLightMatrix.value=ne.state.spotLightMatrix,rt.spotLightMap.value=ne.state.spotLightMap,rt.pointShadowMap.value=ne.state.pointShadowMap,rt.pointShadowMatrix.value=ne.state.pointShadowMatrix),de.currentProgram=gt,de.uniformsList=null,gt}function $n(D){if(D.uniformsList===null){let Q=D.currentProgram.getUniforms();D.uniformsList=Gs.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function zr(D,Q){let le=Re.get(D);le.outputColorSpace=Q.outputColorSpace,le.batching=Q.batching,le.batchingColor=Q.batchingColor,le.instancing=Q.instancing,le.instancingColor=Q.instancingColor,le.instancingMorph=Q.instancingMorph,le.skinning=Q.skinning,le.morphTargets=Q.morphTargets,le.morphNormals=Q.morphNormals,le.morphColors=Q.morphColors,le.morphTargetsCount=Q.morphTargetsCount,le.numClippingPlanes=Q.numClippingPlanes,le.numIntersection=Q.numClipIntersection,le.vertexAlphas=Q.vertexAlphas,le.vertexTangents=Q.vertexTangents,le.toneMapping=Q.toneMapping}function xs(D,Q,le,de,ne){Q.isScene!==!0&&(Q=fe),R.resetTextureUnits();let ke=Q.fog,Ye=de.isMeshStandardMaterial?Q.environment:null,Qe=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Dr,tt=(de.isMeshStandardMaterial?J:T).get(de.envMap||Ye),ft=de.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,gt=!!le.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),rt=!!le.morphAttributes.position,Nt=!!le.morphAttributes.normal,Xt=!!le.morphAttributes.color,$t=Tr;de.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&($t=M.toneMapping);let Wn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,kt=Wn!==void 0?Wn.length:0,Je=Re.get(de),vn=m.state.lights;if(X===!0&&(ie===!0||D!==V)){let Zn=D===V&&de.id===N;Ae.setState(de,D,Zn)}let Ft=!1;de.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==vn.state.version||Je.outputColorSpace!==Qe||ne.isBatchedMesh&&Je.batching===!1||!ne.isBatchedMesh&&Je.batching===!0||ne.isBatchedMesh&&Je.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Je.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Je.instancing===!1||!ne.isInstancedMesh&&Je.instancing===!0||ne.isSkinnedMesh&&Je.skinning===!1||!ne.isSkinnedMesh&&Je.skinning===!0||ne.isInstancedMesh&&Je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Je.instancingMorph===!1&&ne.morphTexture!==null||Je.envMap!==tt||de.fog===!0&&Je.fog!==ke||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ae.numPlanes||Je.numIntersection!==Ae.numIntersection)||Je.vertexAlphas!==ft||Je.vertexTangents!==gt||Je.morphTargets!==rt||Je.morphNormals!==Nt||Je.morphColors!==Xt||Je.toneMapping!==$t||Je.morphTargetsCount!==kt)&&(Ft=!0):(Ft=!0,Je.__version=de.version);let On=Je.currentProgram;Ft===!0&&(On=Rn(de,Q,ne));let dr=!1,Pn=!1,po=!1,rn=On.getUniforms(),Fi=Je.uniforms;if(we.useProgram(On.program)&&(dr=!0,Pn=!0,po=!0),de.id!==N&&(N=de.id,Pn=!0),dr||V!==D){dt.reverseDepthBuffer?(ue.copy(D.projectionMatrix),iv(ue),rv(ue),rn.setValue(H,"projectionMatrix",ue)):rn.setValue(H,"projectionMatrix",D.projectionMatrix),rn.setValue(H,"viewMatrix",D.matrixWorldInverse);let Zn=rn.map.cameraPosition;Zn!==void 0&&Zn.setValue(H,_e.setFromMatrixPosition(D.matrixWorld)),dt.logarithmicDepthBuffer&&rn.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&rn.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),V!==D&&(V=D,Pn=!0,po=!0)}if(ne.isSkinnedMesh){rn.setOptional(H,ne,"bindMatrix"),rn.setOptional(H,ne,"bindMatrixInverse");let Zn=ne.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),rn.setValue(H,"boneTexture",Zn.boneTexture,R))}ne.isBatchedMesh&&(rn.setOptional(H,ne,"batchingTexture"),rn.setValue(H,"batchingTexture",ne._matricesTexture,R),rn.setOptional(H,ne,"batchingIdTexture"),rn.setValue(H,"batchingIdTexture",ne._indirectTexture,R),rn.setOptional(H,ne,"batchingColorTexture"),ne._colorsTexture!==null&&rn.setValue(H,"batchingColorTexture",ne._colorsTexture,R));let Vr=le.morphAttributes;if((Vr.position!==void 0||Vr.normal!==void 0||Vr.color!==void 0)&&$e.update(ne,le,On),(Pn||Je.receiveShadow!==ne.receiveShadow)&&(Je.receiveShadow=ne.receiveShadow,rn.setValue(H,"receiveShadow",ne.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Fi.envMap.value=tt,Fi.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&Q.environment!==null&&(Fi.envMapIntensity.value=Q.environmentIntensity),Pn&&(rn.setValue(H,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&kl(Fi,po),ke&&de.fog===!0&&Oe.refreshFogUniforms(Fi,ke),Oe.refreshMaterialUniforms(Fi,de,Y,B,m.state.transmissionRenderTarget[D.id]),Gs.upload(H,$n(Je),Fi,R)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Gs.upload(H,$n(Je),Fi,R),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&rn.setValue(H,"center",ne.center),rn.setValue(H,"modelViewMatrix",ne.modelViewMatrix),rn.setValue(H,"normalMatrix",ne.normalMatrix),rn.setValue(H,"modelMatrix",ne.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let Zn=de.uniformsGroups;for(let _s=0,Bl=Zn.length;_s<Bl;_s++){let Ko=Zn[_s];W.update(Ko,On),W.bind(Ko,On)}}return On}function kl(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function Ol(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,Q,le){Re.get(D.texture).__webglTexture=Q,Re.get(D.depthTexture).__webglTexture=le;let de=Re.get(D);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=le===void 0,de.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){let le=Re.get(D);le.__webglFramebuffer=Q,le.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,le=0){S=D,C=Q,E=le;let de=!0,ne=null,ke=!1,Ye=!1;if(D){let tt=Re.get(D);if(tt.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(H.FRAMEBUFFER,null),de=!1;else if(tt.__webglFramebuffer===void 0)R.setupRenderTarget(D);else if(tt.__hasExternalTextures)R.rebindTextures(D,Re.get(D.texture).__webglTexture,Re.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let rt=D.depthTexture;if(tt.__boundDepthTexture!==rt){if(rt!==null&&Re.has(rt)&&(D.width!==rt.image.width||D.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(D)}}let ft=D.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Ye=!0);let gt=Re.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(gt[Q])?ne=gt[Q][le]:ne=gt[Q],ke=!0):D.samples>0&&R.useMultisampledRTT(D)===!1?ne=Re.get(D).__webglMultisampledFramebuffer:Array.isArray(gt)?ne=gt[le]:ne=gt,b.copy(D.viewport),_.copy(D.scissor),I=D.scissorTest}else b.copy(ve).multiplyScalar(Y).floor(),_.copy(ye).multiplyScalar(Y).floor(),I=$;if(we.bindFramebuffer(H.FRAMEBUFFER,ne)&&de&&we.drawBuffers(D,ne),we.viewport(b),we.scissor(_),we.setScissorTest(I),ke){let tt=Re.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt.__webglTexture,le)}else if(Ye){let tt=Re.get(D.texture),ft=Q||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.__webglTexture,le||0,ft)}N=-1},this.readRenderTargetPixels=function(D,Q,le,de,ne,ke,Ye){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){we.bindFramebuffer(H.FRAMEBUFFER,Qe);try{let tt=D.texture,ft=tt.format,gt=tt.type;if(!dt.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-de&&le>=0&&le<=D.height-ne&&H.readPixels(Q,le,de,ne,We.convert(ft),We.convert(gt),ke)}finally{let tt=S!==null?Re.get(S).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(D,Q,le,de,ne,ke,Ye){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){let tt=D.texture,ft=tt.format,gt=tt.type;if(!dt.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-de&&le>=0&&le<=D.height-ne){we.bindFramebuffer(H.FRAMEBUFFER,Qe);let rt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.bufferData(H.PIXEL_PACK_BUFFER,ke.byteLength,H.STREAM_READ),H.readPixels(Q,le,de,ne,We.convert(ft),We.convert(gt),0);let Nt=S!==null?Re.get(S).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Nt);let Xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await nv(H,Xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ke),H.deleteBuffer(rt),H.deleteSync(Xt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,le=0){D.isTexture!==!0&&(ja("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);let de=Math.pow(2,-le),ne=Math.floor(D.image.width*de),ke=Math.floor(D.image.height*de),Ye=Q!==null?Q.x:0,Qe=Q!==null?Q.y:0;R.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,le,0,0,Ye,Qe,ne,ke),we.unbindTexture()},this.copyTextureToTexture=function(D,Q,le=null,de=null,ne=0){D.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,D=arguments[1],Q=arguments[2],ne=arguments[3]||0,le=null);let ke,Ye,Qe,tt,ft,gt;le!==null?(ke=le.max.x-le.min.x,Ye=le.max.y-le.min.y,Qe=le.min.x,tt=le.min.y):(ke=D.image.width,Ye=D.image.height,Qe=0,tt=0),de!==null?(ft=de.x,gt=de.y):(ft=0,gt=0);let rt=We.convert(Q.format),Nt=We.convert(Q.type);R.setTexture2D(Q,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let Xt=H.getParameter(H.UNPACK_ROW_LENGTH),$t=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Wn=H.getParameter(H.UNPACK_SKIP_PIXELS),kt=H.getParameter(H.UNPACK_SKIP_ROWS),Je=H.getParameter(H.UNPACK_SKIP_IMAGES),vn=D.isCompressedTexture?D.mipmaps[ne]:D.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,vn.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vn.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Qe),H.pixelStorei(H.UNPACK_SKIP_ROWS,tt),D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ne,ft,gt,ke,Ye,rt,Nt,vn.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ne,ft,gt,vn.width,vn.height,rt,vn.data):H.texSubImage2D(H.TEXTURE_2D,ne,ft,gt,ke,Ye,rt,Nt,vn),H.pixelStorei(H.UNPACK_ROW_LENGTH,Xt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,$t),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Wn),H.pixelStorei(H.UNPACK_SKIP_ROWS,kt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Je),ne===0&&Q.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),we.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,le=null,de=null,ne=0){D.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,de=arguments[1]||null,D=arguments[2],Q=arguments[3],ne=arguments[4]||0);let ke,Ye,Qe,tt,ft,gt,rt,Nt,Xt,$t=D.isCompressedTexture?D.mipmaps[ne]:D.image;le!==null?(ke=le.max.x-le.min.x,Ye=le.max.y-le.min.y,Qe=le.max.z-le.min.z,tt=le.min.x,ft=le.min.y,gt=le.min.z):(ke=$t.width,Ye=$t.height,Qe=$t.depth,tt=0,ft=0,gt=0),de!==null?(rt=de.x,Nt=de.y,Xt=de.z):(rt=0,Nt=0,Xt=0);let Wn=We.convert(Q.format),kt=We.convert(Q.type),Je;if(Q.isData3DTexture)R.setTexture3D(Q,0),Je=H.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)R.setTexture2DArray(Q,0),Je=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let vn=H.getParameter(H.UNPACK_ROW_LENGTH),Ft=H.getParameter(H.UNPACK_IMAGE_HEIGHT),On=H.getParameter(H.UNPACK_SKIP_PIXELS),dr=H.getParameter(H.UNPACK_SKIP_ROWS),Pn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,$t.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,$t.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,tt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ft),H.pixelStorei(H.UNPACK_SKIP_IMAGES,gt),D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Je,ne,rt,Nt,Xt,ke,Ye,Qe,Wn,kt,$t.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(Je,ne,rt,Nt,Xt,ke,Ye,Qe,Wn,$t.data):H.texSubImage3D(Je,ne,rt,Nt,Xt,ke,Ye,Qe,Wn,kt,$t),H.pixelStorei(H.UNPACK_ROW_LENGTH,vn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft),H.pixelStorei(H.UNPACK_SKIP_PIXELS,On),H.pixelStorei(H.UNPACK_SKIP_ROWS,dr),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Pn),ne===0&&Q.generateMipmaps&&H.generateMipmap(Je),we.unbindTexture()},this.initRenderTarget=function(D){Re.get(D).__webglFramebuffer===void 0&&R.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),we.unbindTexture()},this.resetState=function(){C=0,E=0,S=null,we.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===hd?"display-p3":"srgb",t.unpackColorSpace=Wt.workingColorSpace===yl?"display-p3":"srgb"}};var eo=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var to=class extends Ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new Z,cl=new Z,Rf=new Jt,Io=new Fo,Oa=new $s,Bc=new Z,Pf=new Z,Bo=class extends Hn{constructor(e=new Nn,t=new to){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ll.fromBufferAttribute(t,r-1),cl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=s,e.ray.intersectsSphere(Oa)===!1)return;Rf.copy(r).invert(),Io.copy(e.ray).applyMatrix4(Rf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let h=u.getX(v),w=u.getX(v+1),M=Ba(this,e,Io,l,h,w);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),h=Ba(this,e,Io,l,v,m);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let h=Ba(this,e,Io,l,v,v+1);h&&t.push(h)}if(this.isLineLoop){let v=Ba(this,e,Io,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ba(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(ll.fromBufferAttribute(o,r),cl.fromBufferAttribute(o,s),t.distanceSqToSegment(ll,cl,Bc,Pf)>i)return;Bc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Bc);if(!(l<e.near||l>e.far))return{distance:l,point:Pf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var If=new Z,Lf=new Z,qu=class extends Bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)If.fromBufferAttribute(t,r),Lf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+If.distanceTo(Lf);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zo=class extends ai{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ul=class n extends Nn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new Z,f=new Z,p=[],g=[],v=[],m=[];for(let h=0;h<=i;h++){let w=[],M=h/i,A=0;h===0&&o===0?A=.5/t:h===i&&l===Math.PI&&(A=-.5/t);for(let C=0;C<=t;C++){let E=C/t;d.x=-e*Math.cos(r+E*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+E*s)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(E+A,1-M),w.push(c++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){let M=u[h][w+1],A=u[h][w],C=u[h+1][w],E=u[h+1][w+1];(h!==0||o>0)&&p.push(M,A,E),(h!==i-1||l<Math.PI)&&p.push(A,C,E)}this.setIndex(p),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lr=class extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jf,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends Lr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function za(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Q1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var no=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xu=class extends no{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case kh:s=e,a=2*t-i;break;case Oh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:o=e,l=2*i-t;break;case Oh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,h=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*v+.5*g,A=p*m-p*v;for(let C=0;C!==a;++C)s[C]=h*o[u+C]+w*o[c+C]+M*o[l+C]+A*o[d+C];return s}},ju=class extends no{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},Yu=class extends no{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Tu:t=this.InterpolantFactoryMethodLinear;break;case cc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Tu;case this.InterpolantFactoryMethodSmooth:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Q1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Tu;var ds=class extends Ii{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ya;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends Ii{};$u.prototype.ValueTypeName="color";var Zu=class extends Ii{};Zu.prototype.ValueTypeName="number";var Ju=class extends no{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Pr.slerpFlat(s,0,o,c-a,o,c,l);return s}},hl=class extends Ii{InterpolantFactoryMethodLinear(e){return new Ju(this.times,this.values,this.getValueSize(),e)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Ii{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ya;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ku=class extends Ii{};Ku.prototype.ValueTypeName="vector";var Qu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},eb=new Qu,ed=class{constructor(e){this.manager=e!==void 0?e:eb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends Hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fl=class extends Vo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zc=new Jt,Df=new Z,Nf=new Z,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uf=new Jt,Lo=new Z,Vc=new Z,td=class extends pl{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Lo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Lo),Vc.copy(i.position),Vc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vc),i.updateMatrixWorld(),r.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Uf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf)}},ml=class extends Vo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nd=class extends pl{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pd="\\[\\]\\.:\\/",tb=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",nb="[^"+pd.replace("\\.","")+"]",ib=/((?:WC+[\/:])*)/.source.replace("WC",md),rb=/(WCOD+)?/.source.replace("WCOD",nb),sb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),ob=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),ab=new RegExp("^"+ib+rb+sb+ob+"$"),lb=["material","materials","bones","map"],id=class{constructor(e,t,i){let r=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tb,"")}static parseTrackName(e){let t=ab.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);lb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=id;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);var Ff=new Jt,fs=class{constructor(e,t,i=0,r=1/0){this.ray=new Fo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(e,t=!0,i=[]){return rd(e,this,i,t),i.sort(kf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)rd(e[r],this,i,t);return i.sort(kf),i}};function kf(n,e){return n.distance-e.distance}function rd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)rd(s[o],e,t,!0)}}var Va=new gi,gl=class extends qu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Nn;s.setIndex(new _n(i,1)),s.setAttribute("position",new _n(r,3)),super(s,new to({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Va.setFromObject(this.object),Va.isEmpty())return;let t=Va.min,i=Va.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var ro=(n,e,t)=>wo(n,e,Object.entries(t)),lr=Math.PI/180,ci=n=>+n.toFixed(3),cb=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),ps=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function gd(){let n=xt("date"),e=Date.parse(xt("fromDay")),t=Date.parse(xt("toDay"));if(xt("period")==="day")return[n];if(xt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function vd(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let l=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*l,Math.atan2(i-o*l,s*l)/lr]}function ub({m:n,times:e,position:t,mode:i}){let r=Math.max(cn("radius"),Math.ceil(n.radius+3)),s=cn("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of gd())for(let f of a){let p=t(f,Kt(d));for(let g of[-1,1])for(let v=-6;v<=6;v++){let m=vd(p,r,g*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);m&&o.push(m)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((d,f)=>Math.max(d,Math.abs(f[1])*2),15)+2*s/r/lr)),c=Array.from({length:41},(d,f)=>{let p=(f/40-.5)*l,g=o.filter(h=>Math.abs(p-h[1])<l/40+8+s/r/lr);g.length||(g=[o.reduce((h,w)=>Math.abs(h[1]-p)<Math.abs(w[1]-p)?h:w)]);let v=g.reduce((h,w)=>Math.min(h,w[0]),1/0)-s,m=g.reduce((h,w)=>Math.max(h,w[0]),-1/0)+s;return[ci((v+m)/2),ci(Math.max(n.length*.55,m-v))]}),u=Math.max(...c.map(([d,f])=>2*Math.abs(d)+f));if(u>cn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ve("radius").value=r,Ve("aperture").value=l;for(let d of["rx","ry","rz","tilt"])Ve(d).value=0;return["orbit","sella","petal","double"].includes(xt("receiver"))||(Ve("receiver").value="orbit"),Ve("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+gd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function lp({m:n,marks:e,scale:t,titles:i,back:r=!1,color:s="#26363a"}){let o=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),a=14,l=r?Math.ceil(5*Math.sqrt(Math.max(30,Math.min(260,Math.max(n.radius*t,n.length*.14*t)))/60)):0,c=n.planar?n.height/2:n.radius,u=[];for(let{s:M}of e.filter(A=>A.program))for(let A of[-1,1])for(let C of[-1,1]){let E=vd(M,o,A*n.length/2,C*c);E&&Math.abs(E[1])<150&&u.push(E)}if(!u.length)return null;let d=Math.min(300,Math.ceil(2*Math.max(...u.map(M=>Math.abs(M[1])))+22/o/lr)),f=Math.min(...u.map(M=>M[0]))-a-l,p=Math.max(...u.map(M=>M[0]))+a,g=ci(p-f),v=o*d*lr,m={hours:[],frame:[],signature:[]},h=3.6;m.frame.push([[1,1],[g-1,1],[g-1,v-1],[1,v-1],[1,1]]);let w=[];for(let{s:M,label:A,major:C}of e){let E=vd(M,o,0,0);if(!E)continue;let S=ci((E[1]/d+.5)*v);if(S<9||S>v-9)continue;let N=C?3.4:1.7;m.hours.push([[1,S],[1+N,S]],[[g-1-l-N,S],[g-1-l,S]]),C&&A&&w.every(V=>Math.abs(V-S)>h*1.25)&&w.push(S)&&m.signature.push({x:5.4,y:S+h*.35,t:A,f:h},{x:g-l-5.4,y:S+h*.35,t:A,f:h,a:"end"})}return m.signature.push({x:g/2,y:6,t:i[0],f:h*.86,a:"middle"},{x:g/2,y:v-4,t:i[1],f:h*.86,a:"middle"}),{r:o,arc:d,profile:{rows:[[ci((f+p)/2),g],[ci((f+p)/2),g]],width:g},art:{layers:m,w:g,h:v,stroke:.3,font:h,exclusion:0,color:s}}}function yd(n,{position:e}){let t=n.o.back,i=t&&n.o.r?1+n.o.thick/n.o.r:1,r=n.width,s=n.height,o=xt("date").slice(0,4),a=xt("date"),l={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},c=(h,w,M)=>l.signature.push({x:h,y:w,t:M}),u=(h,w)=>{w.length>1&&l[h].push(w)};function d(h,w){let M=e(h,Kt(w));if(M.alt<=0)return null;let A=n.trace(new Z,new Z(...M.world).negate());return A?.face.materialIndex===0?[ci((t?1-A.uv.x:A.uv.x)*r),ci((1-A.uv.y)*s)]:null}function f(h,w){let M=[];for(let A of w)(!A||M.length&&Math.abs(M.at(-1)[1]-A[1])>s*.55)&&(u(h,M),M=[]),A&&M.push(A);u(h,M)}let p=Math.max(1,cn("spacing"));if(xt("grid")==="polar"){for(let h=0;h<360;h+=30)u("grid",[[r/2,s/2],[r/2+Math.min(r,s)*.47*Math.cos(h*lr),s/2+Math.min(r,s)*.47*Math.sin(h*lr)]]);for(let h=p;h<Math.min(r,s)/2;h+=p)u("grid",Array.from({length:73},(w,M)=>[r/2+h*Math.cos(M*5*lr),s/2+h*Math.sin(M*5*lr)]))}else if(xt("grid")!=="off"){for(let h=p;h<r;h+=p)u("grid",[[h,0],[h,s]]);for(let h=p;h<s;h+=p)u("grid",[[0,h],[r,h]])}let g=Array.from({length:12},(h,w)=>o+"-"+String(w+1).padStart(2,"0")+"-21"),v=[o+"-12-21",o+"-03-20",o+"-06-21"];if(xt("lines")!=="off"){for(let h of xt("lines")==="monthly"?g:[a,...v])f("tracks",Array.from({length:73},(w,M)=>d(360+M*10,h)));for(let h=360;h<=1080;h+=Math.max(1,cn("hourStep")))f("hours",Array.from({length:13},(w,M)=>d(h,new Date(Date.UTC(+o,5,21+M*15)).toISOString().slice(0,10)))),h%60===0&&xt("lines")==="monthly"&&f("analemmas",[...g,g[0]].map(w=>{let M=Mo(w,h,cn("lon"),xt("zone")).match(/(\d\d):(\d\d)/);if(!M)return null;let A=60*+M[1]+ +M[2]-h;return A-=1440*Math.round(A/1440),d(h-A,w)}))}if(xt("border")!=="off")for(let h of xt("border")==="two"?[.6,1.2]:[.6])u("frame",[[h,h],[r-h,h],[r-h,s-h],[h,s-h],[h,h]]);let m=n.o.kind==="screen"&&xt("marks")?JSON.parse(xt("marks")):null;if(m&&(l.hours.push(...m.layers.hours),l.signature.push(...m.layers.signature),xt("border")==="off"&&l.frame.push(...m.layers.frame)),xt("importArt")&&(l.external=JSON.parse(xt("importArt")).map(h=>h.map(([w,M])=>[w*r,M*s]))),xt("legendText")&&!m&&c(cn("tx"),cn("ty"),xt("legendText")),xt("coords")==="yes"&&c(2,s-2,xt("lat")+"\xB0  "+xt("lon")+"\xB0  "+xt("elev")+" m"),i!==1)for(let h in l)l[h]=l[h].map(w=>Array.isArray(w)?w.map(([M,A])=>[M,ci(A*i)]):{...w,y:ci(w.y*i)});return{layers:l,w:r,h:ci(s*i),stroke:cn("stroke"),font:cn("letterSize"),exclusion:cn("reserve"),color:m&&xt("inkColor")==="#885627"?m.color:xt("inkColor")}}function qo(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[d,f]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let p of f){if(p.t!=null){if(![p.x,p.y].every(Number.isFinite))continue;let v=Number.isFinite(p.f)?p.f:a,m=["middle","end"].includes(p.a)?p.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=m==="middle"?"center":m,e.fillText(p.t,p.x,p.y)),u+='<text x="'+p.x+'" y="'+p.y+'" font-size="'+v+'" text-anchor="'+m+'" font-family="Georgia" stroke="none" fill="'+o+'">'+cb(p.t)+"</text>";continue}let g="M"+p.map(v=>v.map(ci).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),ps(i,r,u)}function cp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ve("receiver").add(new Option(e,n));Ve("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+ro("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+fi("margin","Margen \xB7 mm",3,0,25)+fi("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ve("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+ro("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+ro("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+ro("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+ro("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+ro("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+fi("spacing","Paso \xB7 mm",5,1,50)+fi("stroke","Trazo \xB7 mm",.12,.02,1)+fi("letterSize","Texto \xB7 mm",2,.5,8)+fi("reserve","Franja libre \xB7 mm",0,0,100)+fi("tx","X \xB7 mm",2,0,600)+fi("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function up(n,e,t,i){Ve("emptyLines").onclick=()=>{Ve("importArt").value="",Ve("applyArt").click()},Ve("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(f=>u.getAttribute(f)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let f of d.split("M").filter(Boolean)){let p=f.trim().split(/[ ,L\s]+/).map(Number);if(p.length<4||p.length%2||!p.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:p.length/2},(g,v)=>[(p[2*v]-l[0])/l[2],(p[2*v+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");Ve("importArt").value=JSON.stringify(c),Ve("applyArt").click()}catch(o){Ve("artInfo").textContent=o.message}finally{s.target.value=""}},Ve("adapt").onclick=async()=>{let s=Ve("adaptInfo");try{let o=ub(n());Ve("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:d}=n(),f=l.receiver,p=d==="calendar"?[720]:c,g=gd(),v=Ve("cover"),m=v.getContext("2d");v.hidden=!1,m.clearRect(0,0,480,180);let h=0,w=0;for(let[M,A]of g.entries()){if(l.receiver!==f)return;for(let[C,E]of p.entries()){let S=i(f,a,u(E,Kt(A)));m.fillStyle=S.open?S.hits===S.open?"#479f83":S.hits?"#d19a41":"#c55043":"#566465",m.fillRect(480*C/p.length,180*M/g.length,480/p.length-1,180/g.length-1),h+=S.open,w+=S.hits}s.textContent=o+" "+w+"/"+h+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ve("artInfo").textContent="Activa primero un receptor.";return}return yd(s,n())}Ve("applyArt").onclick=()=>{let s=r();s&&(Ve("art").value=JSON.stringify(s),e(!1),Ve("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ve("clearArt").onclick=()=>{Ve("art").value="",e(!1)},Ve("svgArt").onclick=()=>{let s=r();s&&t("svg",qo(s),"inscripciones")}}function dp(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,l=i.radius+25,c=ci,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(U,k,B,Y)=>u+='<rect x="'+U+'" y="'+k+'" width="'+B+'" height="'+Y+'"/>';d(a+t.B,l-i.radius*.58,i.length,i.radius),d(a-5,l+18,10,r),d(a-t.foot,l+t.H,2*t.foot,7),d(a-6,l-6,12,24),d(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let f=(U,k,B)=>'<text x="'+U+'" y="'+k+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+B+"</text>";u+=f(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+f(a+t.B,l-i.radius*.58-3,"L "+c(i.length)+" \xD7 R "+i.radius)+f(a+8,l+18,"Eje \xD84 \xB7 Z")+f(a+8,l+20+r/2,"\xD810 \xD7 "+r)+f(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let p={"planos/alzado.svg":ps(s,o,u)};if(!n)return p;p["receptor/completo.svg"]=qo(e);for(let U of Object.keys(e.layers))p["receptor/"+U+".svg"]=qo(e,null,U);let{o:g,width:v}=n,m=e.h,h=["screen","orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(U,k)=>h?n.section(k/120):[0,v]),M=Math.min(...w.map(([U,k])=>U-k/2)),A=Math.max(...w.map(([U,k])=>U+k/2));function C([U,k]){let[B,Y]=h?n.section(Math.max(0,Math.min(1,k/m))):[0,v];return[c(g.back?A-B+(U/v-.5)*Y:B-M+(U/v-.5)*Y),c(k)]}let E=[...w.map((U,k)=>C([0,m*k/120])),...w.map((U,k)=>C([v,m*k/120])).reverse()],S=["sphere","sella","spiral"].includes(g.kind),N=S?"receptor/mapa-uv":"receptor/desarrollo-"+(g.back?"exterior":"interior");E.push(E[0]);let V=[[S?"UV":"CUT",E]];for(let[U,k]of Object.entries(e.layers))for(let B of k)if(Array.isArray(B)){let Y=[];for(let q=1;q<B.length;q++){let[xe,ve]=B[q-1],[ye,$]=B[q],K=Math.min(240,Math.max(1,Math.ceil(Math.hypot(ye-xe,$-ve))));for(let X=0;X<=K;X++){let ie=[xe+(ye-xe)*X/K,ve+($-ve)*X/K];e.exclusion>0&&Math.abs(ie[0]-v/2)<e.exclusion/2?(Y.length>1&&V.push([U,Y]),Y=[]):Y.push(C(ie))}}Y.length>1&&V.push([U,Y])}let b=V.map(([U,k])=>'<polyline data-layer="'+U+'" stroke="'+(U==="CUT"?"#d02824":"#175791")+'" points="'+k.map(B=>B.join(",")).join(" ")+'"/>'),_=U=>ps(c(A-M),c(m),'<g fill="none" stroke-width="'+e.stroke+'">'+U+"</g>");p[N+".svg"]=_(b.join("")),p[N+"-contorno.svg"]=_(b[0]);let I=["0","SECTION","2","ENTITIES"];for(let[U,k]of V)for(let B=1;B<k.length;B++){let[Y,q]=k[B-1],[xe,ve]=k[B];(Y!==xe||q!==ve)&&I.push(0,"LINE",8,U,10,c(Y),20,c(m-q),30,0,11,c(xe),21,c(m-ve),31,0)}p[N+".dxf"]=I.concat(0,"ENDSEC",0,"EOF","").join(`
`);let P=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let U=0;U<=12;U++){let k=0;for(let Y=0;Y<80;Y++)k+=n.point(Y/80,U/12).distanceTo(n.point((Y+1)/80,U/12));let B=w[U*10][1];P.push([c(U/12),c(B),c(k),c(k-B)].join(";"))}return p["receptor/deformacion.csv"]=P.join(`
`),p}var hp={magic:"0.23.0",dial:"0.13.0",digital:"0.14.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.12.0",engine:"0.8.0",custom:"0.8.0",planar:"0.15.0",shadow:"0.5.2"};var so=n=>!["off","flat","cylinder"].includes(n),xd=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),fp=(n,e,t)=>n+(e-n)*t,mp=(n,e,t)=>Math.max(e,Math.min(t,n)),_d=n=>Math.sqrt(mp(n,30,260)/60),gp=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2,e.o.back?e.width/2-e.section(.5)[0]-n.length/2:0),clear:3.4*_d(e.o.r)+2.5});function vp(n,e){let{rim:t,clear:i}=gp(n,e),r=_d(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function pp(n,e){let t=r=>n[mp(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,l,c,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(l.map((d,f)=>.5*(2*l[f]+(c[f]-a[f])*o+(2*a[f]-5*l[f]+4*c[f]-u[f])*o*o+(3*l[f]-a[f]-3*c[f]+u[f])*o**3)))}return[...i,n.at(-1)]}function yp({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=C=>(o.push(C),C),l={mounts:[],error:"",parts:[]},{r:c,thick:u,arc:d}=r.o,f=r.width,p=r.height,g=_d(c),{rim:v,clear:m}=gp(e,r),h=(C,E,S)=>t.inverse(r.point(C/f,.5+E/p,S).toArray()),w=(C,E)=>{let S=V=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(C.flat()),triVerts:new Uint32Array(V.flat())}))),N=S(E);if(N.status()!=="NoError"||Math.abs(N.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return N.volume()<0?S(E.map(V=>[V[0],V[2],V[1]])):N},M=C=>{let E=a(s.sphere(1,28)),S=C.map(([N,V,b,_])=>a(a(E.scale(_)).translate([N,V,b])));return a(s.union(S.slice(1).map((N,V)=>a(s.hull([S[V],N])))))};function A(C){let E=Math.max(24,Math.ceil(d/3)),S=12,N=(E+1)*(S+1),V=[],b=[];for(let P of[-C,u])for(let U=0;U<=E;U++)for(let k=0;k<=S;k++)V.push(t.inverse(r.point(k/S,U/E,P).toArray()));let _=(P,U,k)=>P*N+U*(S+1)+k,I=(P,U,k,B)=>b.push([P,U,k],[P,k,B]);for(let P=0;P<E;P++){for(let U=0;U<S;U++)I(_(0,P,U),_(0,P+1,U),_(0,P+1,U+1),_(0,P,U+1)),I(_(1,P,U),_(1,P,U+1),_(1,P+1,U+1),_(1,P+1,U));I(_(0,P,0),_(1,P,0),_(1,P+1,0),_(0,P+1,0)),I(_(0,P,S),_(0,P+1,S),_(1,P+1,S),_(1,P,S))}for(let P=0;P<S;P++)I(_(0,0,P),_(0,0,P+1),_(1,0,P+1),_(1,0,P)),I(_(0,E,P),_(1,E,P),_(1,E,P+1),_(0,E,P+1));return w(V,b)}try{let C=w(r.mesh.vertices.map(q=>t.inverse(q)),r.mesh.faces),E=w(i.parts[0].mesh.vertices.map(q=>t.inverse(xd(q,i.center,-1))),i.parts[0].mesh.faces),S=h(-m*.55,0,u+2.6*g),N=[-(e.length/2+v+m+1.5),-i.y-3.2],V=S[1]-N[1],b=pp([[N[0]+1,N[1]+1,0,3.7],[N[0],N[1]-4,0,4.2],[N[0]-2.2*g,N[1]+V*.42,fp(0,S[2],.42),3.2*g],[N[0]-1.2*g,N[1]+V*.78,fp(0,S[2],.78),3.5*g],[...S,4.4*g],[...h(r.o.back?0:f*.16,0,u+2*g),4.5*g]],9),_=Math.min(p*.43,c*1.35),I=q=>pp(r.o.back?[[0,0,3.9*g],[0,q*_*.3,3.4*g],[0,q*_*.65,2.8*g],[0,q*_,2*g]]:[[f*.05,0,3.9*g],[f*.3,q*_*.07,3.6*g],[f*.47,q*_*.3,3.2*g],[f*.52,q*_*.65,2.6*g],[f*.5,q*_,1.9*g]],7).map(([xe,ve,ye])=>[...h(xe,ve,u+ye*.35),ye]),U=a(s.difference([a(s.union([M(b),M(I(-1)),M(I(1))])),A(Math.min(12,c*.3)),C,E])).decompose().map(a).sort((q,xe)=>xe.volume()-q.volume())[0];if(!U||U.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let k=U.getMesh(),B=[],Y=[];for(let q=0;q<k.vertProperties.length;q+=k.numProp)B.push(xd(t.forward(Array.from(k.vertProperties.slice(q,q+3))),i.center));for(let q=0;q<k.triVerts.length;q+=3)Y.push(Array.from(k.triVerts.slice(q,q+3)));l.mounts=[-1,1].map(q=>xd(t.forward(h(r.o.back?1:f*.5,q*_*.9,u)),i.center)),l.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+U.volume().toFixed(3),mesh:{vertices:B,faces:Y},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(C){l.error=C.message}finally{o.reverse().forEach(C=>C.delete())}return l}function xp(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let l=new Uint8Array(a.reduce((d,f)=>d+(Array.isArray(f)?4:2),0)),c=new DataView(l.buffer),u=0;for(let d of a)Array.isArray(d)?(c.setUint32(u,d[0],!0),u+=4):(c.setUint16(u,d,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(n)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),d=-1;for(let v of u){d^=v;for(let m=0;m<8;m++)d=d>>>1^(d&1?3988292384:0)}let f=[20,2048,0,0,33,[~d],[u.length],[u.length],c.length,0],p=r([67324752],...f),g=r([33639248],20,...f,0,0,0,[0],[s]);t.push(p,c,u),i.push(g,c),s+=p.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Vt=n=>+n.toFixed(3),vi=Math.PI/180;function yi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function bd(n,e,t,i,r,s=0,o=!0,a=0,l=0){let c=n.Manifold,u=[],d=b=>(u.push(b),b),f=(b,_,I,P)=>d(b.translate([_,I,P])),p=(b,_,I,P,U,k)=>f(d(c.cube([P,U,k],!0)),b,_,I),g=(b,_,I=0,P=0,U=0,k=2,B=72)=>{let Y=d(c.cylinder(_,b,b,B,!0));return k!==2&&(Y=d(Y.rotate(k===0?[0,90,0]:[-90,0,0]))),f(Y,I,P,U)},v=(...b)=>d(c.difference(b)),m=(...b)=>d(c.union(b)),h=e.radius,w=e.length,M=19+h*.67+(e.reach||0),A=i+18,C=Math.max(32,h*1.54+6)+l,E=Math.min(3.2,h*.185),S=[],N=[];function V(b,_,I,P,U,k=!1){if(I.status()!=="NoError"||I.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let B=k?d(I.rotate([0,0,r])):I,Y=B.getMesh(),q={vertices:yi(Y.vertProperties),faces:yi(Y.triVerts)};return S.push({name:b,material:_,mesh:q,note:P,dir:U,volume:Vt(B.volume())}),I}try{let Y=function(R,T,J,se,be){let ge=Math.max(8,Math.ceil(J/vi)),Ue=[];for(let[Be,st]of[[R,1],[T,-1]])for(let Ae=0;Ae<=ge;Ae++){let He=st*J*(2*Ae/ge-1);Ue.push([Be*Math.sin(He),Be*Math.cos(He)-e.bend])}let Oe=d(new n.CrossSection([Ue]));return f(d(d(Oe.extrude(be-se)).rotate([0,90,0])),se,I,0)},q=function(R,T){let{inner:J,outer:se,angle:be}=_,ge=Math.min(t,.1);return v(Y(J,se,be,R,T),Y(Math.max(.1,J-9),se+9,e.edge-k/e.bend,M+k,M+w-k),...[0,e.separation].map(Ue=>Y(e.bend+Ue-ge,e.bend+Ue+e.thickness+ge,e.edge+t/e.bend,M-t,M+w+t)))},xe=function(R,T){if(_)return q(R,T);let J=(R+T)/2,se=T-R;return v(p(J,I+b/2,0,se,b+2*U,2*(h+t+P)),p(M+w/2,I+b/2,0,w-2*k,b+20,2*(h-k)),...B())},ve=function(R,T){let J=R+T*(E-2)/2,se=v(g(h+t+1,E+2,J,I,0,0),p(J,I-h-2,0,E+4,2*h+2,2*h+8)),be=g(h+t,E+1,R+T*(E+1)/2,I,0,0);return v(se,be,p(R+T*(E+1)/2,I-h,0,E+1,2*h,2*h+6))},b=e.planar?e.separation+e.thickness:0,_=e.curved?fh(e,t,ws):null,I=_?-(_.lo+_.hi)/2:e.planar?-b/2:-h*.42,{wall:P,cover:U,lip:k}=ws,B=()=>[0,e.separation].map(R=>p(M+w/2,I+R+e.thickness/2,0,w+2*t,e.thickness+2*Math.min(t,.1),2*(h+t))),ye=d(c.hull([p(14,0,0,1,6,9),_?Y(_.inner,_.outer,_.angle*.7,M-2.4,M-1.3):e.planar?p(M-2,0,0,1.3,b+2*U,h*1.35):p(M-1.6,0,0,1.3,Math.max(3,h*.65),h*1.35)])),$=v(m(g(5.8,11.8),p(8,0,0,13,6,9),ye,e.planar?xe(M-2.4,M+w-1.4):ve(M,1)),g(3.025,14)),K=e.planar?null:f(d(d(c.sphere(h,64)).scale([.68,1,1])),M+w+1,I,0),X=e.planar?null:d(c.intersection([K,p(M+w+1+h/2,I+h/2,0,h,h,2*h+2)])),ie=e.planar?xe(M+w-1.4,M+w+2.4):m(ve(M+w,-1),X);V("01-portacartucho","Aluminio",$,(e.planar?(_?"Marco curvo de radio interior "+Vt(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Vt(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Vt(h+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),V(e.planar?"02-cierre":"02-nariz","Resina opaca",ie,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Vt(h+t)+" \xB7 fondo 2 \xB7 labio "+Vt(E),[2,0,0],!0);let ue=v(m(p(-9,-15.9,0,9,4.2,12),p(-13,-7,0,5,17,12),g(4,27,-24.5,0,0,0),...[-1,1].map(R=>m(p(0,-7,R*7.8,12,14,3.6),g(6,3.6,0,0,R*7.8))),p(0,-15.9,0,12,4.2,19.2)),g(2.15,24),g(1.05,12,-27,0,0,2),g(1.05,12,-27,0,0,1));V("03-horquilla","Aluminio",ue,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let he=v(g(3,11.7),g(2.05,14));V("04-casquillo","Bronce",he,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let _e=(R,T,J,se)=>f(d(d(c.cylinder(J,R,T,96,!0)).rotate([-90,0,0])),0,se+J/2,0),oe=C*.88,fe=i-12,Ee=m(_e(oe,oe,3,-A),_e(oe,oe*.95,fe*.49,-A+2),_e(oe*.95,10,fe*.51+1,-A+2+fe*.49),_e(10,8,7,-27.5),g(6,4,0,-20,0,1)),Le=v(_e(oe-3,6,fe,-A-.1),g(6,i+1,0,-A+i/2,0,1)),H=v(Ee,Le,g(1.65,14,0,-24,0,1),g(1.65,14,0,-A+6,0,1));V("05-pedestal","Aluminio",H,"Campana \xD8"+Vt(2*oe)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let lt=v(m(g(C,5,0,-A-4.5,0,1),_e(C,C-2,2,-A-2)),g(2.2,10,0,-A-3,0,1),g(4,5,0,-A-5.3,0,1));V("06-base","Lat\xF3n",lt,"\xD8"+Vt(2*C)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),V("07-apoyo","Elast\xF3mero",v(g(C-1,1,0,-A-7.5,0,1),g(5,3,0,-A-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let ct=v(g(13,.8,0,0,-10),g(2.25,2,0,0,-10));V("08-limbo","Lat\xF3n",ct,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),V("09-eje","Acero",m(g(2,25,0,0,2.1),g(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),V("10-tuerca","Acero",v(g(4.04,3.2,0,0,11.2,2,6),g(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let dt=(R,T,J)=>m(g(3.5,J,0,R+T*J/2,0,1),g(1.63,12.1,0,R-T*5.95,0,1));V("11-fijacion-superior","Acero",g(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),V("12-fijacion-inferior","Acero",dt(-A-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let we=d(g(4.075,65,0,0,0,0).rotate([0,0,s])),Ge=(R,T)=>d(d(g(R,T).rotate([a,0,0])).rotate([0,0,s])),Re=v(m(d(g(9,18,0,0,0,0).rotate([0,0,s])),g(5,15,0,-10.5,0,1)),we,Ge(1.1,28),g(1.65,10,0,-14,0,1));V("14-cojinete-polar","Bronce",Re,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),V("15-pasador","Acero",Ge(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Vt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let R of o?[...new Set([...Array.from({length:61},(T,J)=>J-30),r])]:[]){let T=d($.rotate([0,0,R])),J=d(c.intersection([T,ue])).volume();N.push([R,Vt(J)])}return{parts:S,tests:N,B:M,H:A,y:I,angle:r,foot:C,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function Mp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/vi,s=Math.atan2(-i,e)/vi,o=d=>{let f=Math.cos(s*vi),p=Math.sin(s*vi);return[d[0]*f-d[2]*p,d[1],d[0]*p+d[2]*f]},[a,l,c]=o(n.forward([0,1,0])),u=-a*Math.sin(r*vi)+l*Math.cos(r*vi);return{lat:Vt(r),turn:s,index:Vt(Math.atan2(c,u)/vi)}}function wp(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(c=>-c),l=(c,u)=>c.map((d,f)=>d+u[f]);n.center=l(t.forward([n.B+e.length/2,n.y,0]),a);for(let c of n.parts){let u=parseInt(c.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let f=Math.cos(s*vi),p=Math.sin(s*vi);c.mesh.vertices=c.mesh.vertices.map(([g,v,m])=>[g*f+m*p,v,-g*p+m*f])}d&&(c.mesh.vertices=c.mesh.vertices.map(f=>l(d(f),a)),c.dir=d(c.dir))}return n.lat=r,n}function _l(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function Sp(n,e,t,i,r,s,o){let a=i&&so(i.o.kind);e.reach=a?Math.max(0,vp(e,i)-19-e.radius*.67):0;let l=0,c=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(g=>g.map((v,m)=>v+u.center[m])),faces:i.mesh.faces}});if(a){let g=12-(u.center[1]+u.H+8+i.minY);g>0&&(u=s(l=Math.ceil(g),0));let v=()=>Ep(n,[...u.parts.filter(m=>/^(05|06|07|14)-/.test(m.name)),d()]).some(m=>m.includes("13-receptor"));for(let m=0;m<10&&v();m++)u=s(l+=15,c)}let f=()=>{if(i&&o)try{hb(n,e,t,u,i)}catch(g){u.mountError=g.message}};f();let p={name:"00",material:"Resina opaca",mesh:{vertices:yi(r.points).map(g=>t.forward(g).map((v,m)=>v+u.center[m])),faces:yi(r.indices)}};for(let g=0;g<16;g++){let{weight:v,X:m,Z:h}=Ap([p,...u.parts,...a?[d()]:[]]),w=u.foot-1-Math.hypot(m,h)/v;if(w>=10)break;u=s(l,c+=Math.ceil((13-w)/2.4)),f()}return u}function hb(n,e,t,i,r){if(!so(r.o.kind))return fb(n,i,r);let s=yp({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function fb(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(_l(n,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(f=>Array.from({length:15},(p,g)=>t.point(f,.15+.05*g,t.o.thick).toArray().map((v,m)=>v+e.center[m]))).sort((f,p)=>f[1]-p[1]),u=[],d=0;for(let[f,p,g]of c){if(p-o<12||Math.hypot(f,g)<e.foot+8||u.some(S=>Math.hypot(S[0]-f,S[1]-g)<18))continue;if(++d>24)break;let v=(S,N,V)=>s(s(i.cylinder(N,S,S,32)).rotate([-90,0,0])).translate([f,V,g]),m=s(v(2.5,p-o+10,o)),h=s(v(7,3,o)),w=s(v(1.25,10,o-1)),C=s(i.difference([s(i.union([m,h])),w,l])).decompose().map(s).find(S=>S.boundingBox().min[1]<o+.01);if(!C||C.boundingBox().max[1]>p+9.99)continue;let E=C.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:C.volume(),mesh:{vertices:yi(E.vertProperties),faces:yi(E.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Vt(f)+" Z "+Vt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([f,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Ep(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=_l(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((f,p)=>f>=u.max[p]-1e-5||a[p]<=u.min[p]+1e-5))continue;let d=n.Manifold.intersection([s,c]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let f=d.volume();f>1e-4&&i.push([e[l].name,r.name,f.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function _p(n,e,t,i){let r=(l,c)=>[Vt(13+c*Math.sin(l*vi)),Vt(13-c*Math.cos(l*vi))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[d,f]=r(l,12-c),[p,g]=r(l,12);if(s+='<path d="M'+d+" "+f+"L"+p+" "+g+'"/>',u!=null){let[v,m]=r(l,9.3);o+='<text x="'+v+'" y="'+m+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let l=1;l<=12;l++){let c=Kt(xt("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?Yr(c,Math.min(330,i)):c,d=r(u,12),f=l<7?1.8:24.2,p=5+(l-1)%6*3;s+='<path d="M'+d.join(" ")+"L"+f+" "+p+'"/>',o+='<text x="'+(f-1)+'" y="'+p+'">'+l+"</text>"}else if(n==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return ps(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function bp({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let f=e.columns.slice(d,d+i).reduce((p,g)=>p+g.cuts.length,0);f>s&&(s=f,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=_l(n,{vertices:yi(t.points),faces:yi(t.indices)}),l=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),c=l.translate([o,0,0]),u=n.Manifold.intersection([a,c]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:yi(d.vertProperties).map(([f,p,g])=>[f-o,-g,p]),faces:yi(d.triVerts)}}}finally{for(let d of[u,c,l,a])d.delete()}}var pb={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function Ap(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:l}}of n){let c=0,u=0,d=0;for(let[m,h,w]of l){let[M,A,C]=a[m],[E,S,N]=a[h],[V,b,_]=a[w],I=M*(S*_-N*b)-A*(E*_-N*V)+C*(E*b-S*V);c+=I,u+=I*(M+E+V),d+=I*(C+N+_)}if(Math.abs(c)<1e-8)throw Error("Volumen nulo \xB7 "+s);let f=pb[o]||1,p=f*Math.abs(c)/6e3,g=u/(4*c),v=d/(4*c);r.push([s,f,Vt(p),Vt(g),Vt(v)].join(";")),e+=p,t+=p*g,i+=p*v}return{weight:e,X:t,Z:i,rows:r}}function Tp(){Ve("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ve("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Cp(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=n();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=bd(a,s,u.gap,u.H-18,-cn("trim"),cn("lat")).tests;let d={vertices:yi(o.points).map(([C,E,S])=>n().sun.forward([C,E,S]).map((N,V)=>N+u.center[V])),faces:yi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:o.volume,material:xt("process")==="filament"?"Filamento opaco":xt("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(C=>C.map((E,S)=>E+u.center[S])),faces:c.receiver.mesh.faces},material:xt("surface"),note:c.receiver.o.back?"Pantalla transl\xFAcida de "+String(c.receiver.o.thick).replace(".",",")+" mm, en porcelana fina o resina blanca. Prueba antes una muestra a contraluz. La escala va en la cara exterior":"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Ep(a,t);let f=u.tests.some(C=>C[1]>1e-4),p=s.axial-s.slot,g=d.vertices.reduce((C,E)=>Math.min(C,E[1]),1/0)+u.H+8;Ve("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Vt(p)+" mm"+(p<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Vt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:v,X:m,Z:h,rows:w}=Ap(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...w];let M=u.foot-1-Math.hypot(m,h)/v;u.balance="Masa estimada "+Vt(v)+" g \xB7 margen est\xE1tico "+Vt(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ve("measures").textContent+=" "+u.balance+(c.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let A=Ve("parts");A.replaceChildren();for(let C of t){let E=document.createElement("button");E.textContent=C.name+" \xB7 STL",E.onclick=()=>e("stl",Ei(C.mesh),C.name);let S=document.createElement("p");S.textContent=C.note,A.append(E,S)}return u}function r(s){try{s()}catch(o){Ve("measures").textContent=o.message,console.error(o)}}return Ve("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=bp(s);e("stl",Ei(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ve("inspect").onclick=()=>r(i),Ve("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ve("collection").selectedIndex];Ve("finish").value=s,Ve("surface").value=o,Ve("sheen").value=a,Ve("inkColor").value=l},Ve("scale").onclick=()=>e("svg",_p("angular",cn("tick")),"limbo"),Ve("exportKit").onclick=()=>{Ve("files").close(),Ve("machine").open=!0,Ve("machine").scrollIntoView(),Ve("package").click()},Ve("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,l={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:hp},null,2)},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[d,f]of t.entries()){let p=(d===0||f.name.startsWith("02-")||o.m.planar&&d===1?"aditiva/":d===7?"corte/":d>=9&&d<=12?"comerciales/":f.name.startsWith("13-")?"receptor/":f.name.startsWith("15-")?"comerciales/":"cnc/")+f.name;l[p+".stl"]=Ei(f.mesh),f.mesh.faces.length<=35e3&&(l[p+".step"]=$r(f.mesh)),c.push([f.name,1,f.material,f.note].join(";")),u.push('color("'+(d===0?"DimGray":d%2?"Goldenrod":"Silver")+'") import("'+p+'.stl");')}if(a&&!s.arms?.length){let d=(s.mounts||[]).map(([f,p])=>'<circle cx="'+Vt(f+300)+'" cy="'+Vt(p+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=ps(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+d+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[d,f]of[["front","salida"],["back","entrada"]])l["laminas/"+f+".svg"]=oa(o.m,d),o.m.curved&&(l["laminas/"+f+"-curva.stl"]=Ei(sa(o.m,d)));else try{let d=bp(o);l["control/probeta.stl"]=Ei(d.mesh),l["control/probeta.txt"]="Columnas "+d.first+" a "+(d.first+d.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(d){l["control/probeta.txt"]=d.message}l["solapes.csv"]=s.clashes.join(`
`),l["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,l["masas.csv"]=s.mass.join(`
`),l["equilibrio.txt"]=s.balance,l["limites-de-fabricacion.txt"]=Ve("buildAdvice").textContent+`
`+Ve("measures").textContent,l["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",l["bom.csv"]=c.join(`
`),l["montaje.scad"]=u.join(`
`),l["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(d=>d.join(";")).join(`
`),l["montaje.txt"]=[o.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",o.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":o.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla la base desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Presenta el soporte bajo el portacartucho y apoya la pantalla en sus dos ramas, con el borde inferior junto al codo. Comprueba que las cifras caen dentro. Pega las dos uniones con epoxi y sujeta el conjunto hasta que cure.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.",...a?.o.back?["","LECTURA POR DETR\xC1S. Las cifras de esta pieza van invertidas. La hora se lee por la cara exterior de la pantalla y por delante se ve en espejo. No sirve para una pantalla opaca."]:[],"","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF no llevan texto.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let d of["angular","calendar","vernier"])l["escalas/"+d+".svg"]=_p(d,cn("tick"),o.mode,(cn("count")-1)*o.step/2);Object.assign(l,dp(a,a?yd(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=mb(o.lib,t),e("zip",xp(l),"fabricacion")}),()=>{Ve("parts").replaceChildren(),Ve("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function mb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=_l(n,c.mesh);try{let d=u.project();try{let f="";for(let p of d.toPolygons()){for(let[g,[v,m]]of p.entries())t=Math.min(t,v),i=Math.max(i,v),r=Math.min(r,m),s=Math.max(s,m),f+=(g?"L":"M")+Vt(v)+" "+Vt(-m);f+="Z"}o.push('<path id="p-'+c.name+'" d="'+f+'"/>')}finally{d.delete()}}finally{u.delete()}}let a=Vt(i-t),l=Vt(s-r);return ps(Math.max(110,a+16),l+26,'<g transform="translate('+Vt(8-t)+" "+Vt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var bl=Math.PI/180,Tn=(...n)=>new Z(...n),Ur="Negro de proyecci\xF3n",ao="Resina blanca",Nr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Pp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),back:n("reading")==="back",engrave:n("marking")}}function Ml(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",l=i==="sphere",c=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,f=s*bl,p=d?.width||e.length+6,g=Math.min(2.6,p/r),[v,m,h]=i==="cylinder"||i==="flat"?[Tn(0,1,0),Tn(-1,0,0),Tn(0,0,1)]:[Tn(...t.forward([1,0,0])),Tn(...t.forward([0,1,0])),Tn(...t.forward([0,0,1]))];m.applyAxisAngle(v,n.tilt*bl),h.applyAxisAngle(v,n.tilt*bl);let w=Tn(n.x,n.y,n.z),M=s===360&&!a&&!c,A=l?32:i==="sella"?12:1,C=a?1:Math.max(8,Math.ceil(s/3)),E=l?r*g:p,S=a?p:r*f*(c?1.2:1);function N(ue){let he=d?.rows.length-1,_e=Math.floor(ue*he),oe=ue*he-_e,[fe,Ee]=d?d.rows[_e].map((H,lt)=>H*(1-oe)+d.rows[Math.min(_e+1,he)][lt]*oe):[0,p],Le=i==="double"?1+.15*Math.sin(2*Math.PI*ue)**2:i==="petal"?1+.12*Math.sin(Math.PI*ue):1;return[fe,Ee*Le]}function V(ue,he,_e=0){let oe=(he-.5)*f,fe=(ue-.5)*g,Ee=r*(c?1+.4*he:i==="sella"?1+.12*((2*ue-1)**2-Math.sin(Math.PI*he)**2):1)+_e,Le=Ee*(l?Math.cos(fe):1),[H,lt]=N(he);return w.clone().addScaledVector(v,l?Ee*Math.sin(fe):H+(ue-.5)*lt).addScaledVector(m,a?-Ee:-Le*Math.cos(oe)).addScaledVector(h,a?(he-.5)*p:Le*Math.sin(oe))}let b=[],_=[],I=[],P=[],U=[],k=[];for(let ue=0;ue<2;ue++)for(let he=0;he<=C;he++)for(let _e=0;_e<=A;_e++)b.push(V(_e/A,he/C,ue*o).toArray()),I.push(_e/A,1-he/C);let B=(A+1)*(C+1);function Y(ue,he,_e,oe,fe){ue.push([he,_e,oe],[he,oe,fe])}for(let ue=0;ue<C;ue++)for(let he=0;he<A;he++){let _e=ue*(A+1)+he,oe=_e+1,fe=oe+A+1,Ee=fe-1;Y(P,_e,Ee,fe,oe),Y(U,_e+B,oe+B,fe+B,Ee+B),he===0&&Y(k,_e,_e+B,Ee+B,Ee),he===A-1&&Y(k,oe,fe,fe+B,oe+B),!M&&ue===0&&Y(k,_e,oe,oe+B,_e+B),!M&&ue===C-1&&Y(k,Ee,Ee+B,fe+B,fe)}let q=new Map,xe=[],ve=b.map((ue,he)=>{let _e=M&&he%B>=B-(A+1)?he-C*(A+1):he;return q.has(_e)||(q.set(_e,xe.length),xe.push(b[_e])),q.get(_e)});for(let ue of[...P,...U,...k])_.push(ue.map(he=>ve[he]));let ye=new Nn;ye.setAttribute("position",new un(b.flat(),3)),ye.setAttribute("uv",new un(I,2)),ye.setIndex([...P,...U,...k].flat()),ye.addGroup(0,P.length*3,0),ye.addGroup(P.length*3,U.length*3,1),ye.addGroup(3*(P.length+U.length),k.length*3,2),ye.computeVertexNormals();let $=new li({side:Dn}),K=new qt(ye,[$,$,$]),X=Math.min(...b.map(ue=>ue[1]));function ie(ue,he){return new fs(ue,he,.001).intersectObject(K,!1)[0]}return{point:V,section:N,width:E,height:S,minY:X,g:ye,trace:ie,inner:P,vertices:b,mesh:{vertices:xe,faces:_},o:n,dispose(){ye.dispose(),$.dispose()}}}var gb=.533*bl;function Ip(n,e){let t=n*gb,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function Rp(n,e,t,i,r){let s=Tn(...e).normalize(),o=Tn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:f}of n){let p=new Float32Array(d.length),g=Tn();for(let v=0;v<d.length;v+=3)g.fromArray(d,v),p[v]=g.dot(o)+l,p[v+1]=g.dot(a)+c,p[v+2]=g.dot(s);for(let v=0;v<f.length;v+=3){let m=3*f[v],h=3*f[v+1],w=3*f[v+2];p[m+1]>p[h+1]&&([m,h]=[h,m]),p[h+1]>p[w+1]&&([h,w]=[w,h]),p[m+1]>p[h+1]&&([m,h]=[h,m]);let M=p[m+1],A=p[h+1],C=p[w+1];for(let E=Math.max(0,Math.ceil(M-.5));E<Math.min(r,C-.5);E++){let S=E+.5,N=S<A?m:h,V=S<A?h:w,b=(S-M)/(C-M),_=(S-p[N+1])/(p[V+1]-p[N+1]),I=p[m]+(p[w]-p[m])*b,P=p[N]+(p[V]-p[N])*_,U=p[m+2]+(p[w+2]-p[m+2])*b,k=p[N+2]+(p[V+2]-p[N+2])*_;I>P&&([I,P]=[P,I],[U,k]=[k,U]);let B=(k-U)/(P-I);for(let Y=Math.max(0,Math.ceil(I-.5));Y<Math.min(r,P-.5);Y++){let q=E*r+Y;u[q]=Math.max(u[q],U+(Y+.5-I)*B)}}}}return(d,f)=>{let p=Math.floor(d.dot(o)+l),g=Math.floor(d.dot(a)+c);return p>=0&&p<r&&g>=0&&g<r&&u[g*r+p]>d.dot(s)+f}}function Md(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],l=[];for(let c=0;c<=o;c++){let u=n.edge*(2*c/o-1);for(let d of[-i,i])a.push(...Tn(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());c&&l.push(2*c-2,2*c-1,2*c,2*c-1,2*c+1,2*c)}return{points:new Float32Array(a),indices:l,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>Tn(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var oo;function Lp(n,e,t,i,r,s,o){let a=r,l=a.getContext("2d");oo??(oo=document.createElement("canvas"));let c=oo.width=s?a.width/2:a.width,u=oo.height=s?a.height/2:a.height,d=oo.getContext("2d"),f=d.createImageData(c,u),p=f.data,g=2.1*Math.max(...n.vertices.map(_=>Tn(..._).length())),v=o?.fine&&!s?2048:1024,m=Xr(t.world,s?1:7),h=new Uint8Array(c*u),w=new Uint8Array(c*u),M=Tn();if(n.coords?.length!==c*u*3){let _=n.coords=new Float32Array(c*u*3);for(let I=0;I<u;I++)for(let P=0;P<c;P++)n.point((P+.5)/c,(I+.5)/u).toArray(_,3*(I*c+P))}if(n.facing?.length!==c*u*3){let _=n.facing=new Float32Array(c*u*3),I=Tn();for(let P=0;P<u;P++)for(let U=0;U<c;U++){let k=(U+.5)/c,B=(P+.5)/u;I.copy(n.point(k,B,0)).sub(n.point(k,B,1)).normalize().toArray(_,3*(P*c+U))}}let A=Tn(...t.world).normalize(),C=new Float32Array(c*u),E=g/v;for(let _=0;_<C.length;_++){let I=Math.max(.05,M.fromArray(n.facing,3*_).dot(A));C[_]=E*Math.min(8,1.6+Math.sqrt(1-Math.min(1,I*I))/I)}if(t.alt>0)for(let _ of m){if(_[1]<=0)continue;let I=Rp(e,_,i,g,v),P=o&&Rp([o],_,i,g,v);for(let U=0;U<h.length;U++)I(M.fromArray(n.coords,3*U).add(i),C[U])||(h[U]++,P?.(M,E*1.6)&&w[U]++)}let S={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[ao]:[250,249,245]}[n.o.material],N=n.o.material===Ur,V=m.length,b=_=>Math.max(0,Math.min(1,M.fromArray(n.facing,3*_).dot(A)*1.6));for(let _=0;_<h.length;_++){if(N){let P=b(_),U=P*(h[_]-w[_])/V,k=P*(w[_]/V)**(o?.fine?.5:.8);for(let B=0;B<3;B++)p[4*_+B]=Nr.shadow[B]*Math.max(0,1-U-k)+Nr.direct[B]*U+Nr.signal[B]*k;p[4*_+3]=255;continue}let I=.17+.83*b(_)*((h[_]-w[_])/V+(w[_]/V)**(o?.fine?.5:.8));for(let P=0;P<3;P++)p[4*_+P]=S[P]*I;p[4*_+3]=255}if(d.putImageData(f,0,0),l.imageSmoothingEnabled=!0,l.drawImage(oo,0,0,a.width,a.height),l.save(),n.o.back&&(l.translate(a.width,0),l.scale(-1,1)),n.o.art&&qo(JSON.parse(n.o.art),l),n.o.engrave!=="Ninguno"){let{width:_,height:I}=a;l.fillStyle=N?"#e9d9b4":[ao,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let P=0;P<=20;P++)l.fillRect(0,P*(I-2)/20,P%5?7:15,2);n.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}l.restore()}function lo(n,e,t,i=!1){let r=0,s=0,o=0,a=0,l=Tn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!mr(e,u,t.local).open)continue;r++;let d=Tn(...t.forward([u.x,u.y||0,u.z])),f=n.trace(d,c);if(!(!f||f.face.materialIndex!==0)){if(n.trace(d,l)){o++;continue}s++,a+=1-Math.abs(f.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=g=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[g]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=g=>g==="custom"?n[g]:"Sun"+n[g],a=g=>g==="digital"?"SunClock":o(g);function l(g){try{return localStorage.getItem("solar.nav."+g)}catch{}}function c(g,v){try{localStorage.setItem("solar.nav."+g,v)}catch{}}function u(g){let v=l(g);return r.includes(v)?v:"digital"}function d(g,v){return"#"+(g==="ring"?"ring":(g==="planar"?"planar/":"")+v)}function f(){let g=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||l("last")||"digital",[v,m]=g.split("/"),h=v==="planar"||v==="lab"?"planar":v==="ring"?"ring":"digital",w=h==="planar"||m&&v==="digital"?m:v;return{family:h,mode:r.includes(w)?w:u(h)}}function p(g,v=!1,m=!1){let h=k=>document.querySelector(k),w=v?"lab":g,M=document.createElement("style");M.textContent=`
header#bar,nav#tools{margin:auto;box-sizing:border-box;width:100%;max-width:1480px;background:#111719;color:#f4efe6;gap:4px;padding:7px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:nowrap;border:0;border-bottom:1px solid #354044;height:auto}
header#bar{position:sticky;top:0;z-index:25}
#bar #brand,#bar .actions,.instrument{display:flex;align-items:center;gap:6px;flex-wrap:nowrap;margin:0;padding:0}
#bar #brand,.instrument{font:normal clamp(19px,4vw,27px) Georgia,serif;color:#f4efe6;text-decoration:none}
#bar #brand svg,#tools svg,.instrument svg,#guide h2 svg{color:#edc489;vertical-align:middle;width:24px;height:24px;flex:none}
#bar .actions>*,.instrument a,#tools>*{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:0;min-height:40px;padding:5px 9px;border-radius:10px;font:500 14px system-ui;color:#efeee9;background:#131a1c;border:1px solid #354044;text-decoration:none;cursor:pointer}
#bar #export{background:#edc489;color:#181917;font-weight:700}
nav#tools{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:static;overflow:visible}
#tools>*{flex-direction:row;gap:6px;border-color:transparent;padding:4px 0}
#tools>[aria-current],#tools>*:hover,.instrument a:hover{color:#f5d399;border-color:#a68756;background:#382f25}
.instrument{margin:12px auto;max-width:1480px}.instrument a{margin-left:auto;font-size:13px;min-height:36px}
@media(max-width:780px){#tools>*{flex-direction:column;gap:2px;font-size:clamp(10px,2.95vw,13px)}#bar .actions>*{font-size:13px;padding:5px 7px}nav#tools{gap:1px}}
@media(max-width:340px){#bar #brand{font-size:16px}#bar .actions>*{font-size:12px;padding:4px}#bar .actions{gap:2px}}
@media(prefers-reduced-motion:no-preference){#tools [aria-current] svg,.instrument svg{animation:sundial .55s ease-out}@keyframes sundial{from{transform:rotate(-25deg);opacity:.4}}}
@media print{header#bar,nav#tools{display:none}}`,M.textContent+=`
html[data-theme] body{--paper:#111719;--ink:#f3f4ed;--panel:#1b2225;--muted:#b3bfc1;--gold:#edc489;--line:#415052;background:var(--paper);color:var(--ink);color-scheme:dark}
html[data-theme=light] body{--paper:#f5f4ed;--panel:#fffef9;--ink:#193831;--muted:#48635e;--gold:#865320;--line:#c5cec5;color-scheme:light}
html[data-theme] body :is(header#bar,nav#tools,dialog,summary,.panel,details,.instrument,#guide,.settings,.toolbar,.controls,article,aside,.card,section,.pad,.mainbar,.matrix,.matrix tr:nth-child(even),.matrix thead,.matrix th:first-child){color:var(--ink);background:var(--panel);border-color:var(--line)}
html[data-theme] body :is(#brand,.instrument,h1,h2,h3,label,summary,th,td){color:var(--ink)!important}
html[data-theme] body .hero h1{color:#fff4db!important}
html[data-theme] body :is(small,.intro,.hint,.locnote,dialog p,dialog li){color:var(--muted)}
html[data-theme] body :is(button,input,select,textarea,.actions a,#tools a,.instrument a,.close){background:var(--paper);color:var(--ink);border-color:var(--line)}
html[data-theme] body :is(a,output,#tools svg,.instrument svg,#brand svg,h2 svg){color:var(--gold)}
html[data-theme] body :is(.primary,#export,button[aria-pressed=true],#tools [aria-current],.local-tabs .active,.matrix .current){background:#edc489!important;color:#221e15!important;border-color:#ce9b58}
html[data-theme] body #tools [aria-current] svg{color:#694016}
.folio{background:#172d2c;color:#fff4db;border-radius:18px;padding:24px;margin:12px 0 22px}
.folio strong{font:normal clamp(27px,4vw,45px)/1.07 Georgia;display:block;margin:18px 0}
.folio em{color:#ecc683;font:11px system-ui;letter-spacing:2px;text-transform:uppercase}
#guide{max-width:min(780px,96vw);line-height:1.6}#guide h3{margin-top:24px}#guide .folio svg{width:44px;height:44px;vertical-align:middle}
#bar #tone{font-size:18px!important;min-width:32px;padding:4px!important;cursor:pointer}
@media(max-width:410px){#bar #brand{font-size:16px!important;gap:3px}#bar #brand svg{width:20px}#bar .actions{gap:3px!important}#bar .actions>*:not(#tone){font-size:12px!important;padding:4px!important}#bar #tone{min-width:28px}}
@media(max-width:335px){#brand span{display:none}}
`,document.head.append(M);let A=document.createElement("button"),C=matchMedia("(prefers-color-scheme: light)");A.id="tone",h("#help").before(A);let E="auto";try{E=localStorage.getItem("solar.theme")||E}catch{}function S(){document.documentElement.dataset.theme=E==="auto"?C.matches?"light":"dark":E;let k=Y=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+Y+"</svg>";A.innerHTML=k({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[E]);let B=h("button#reset[aria-label*=Restablecer]");B&&(B.innerHTML=k('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),A.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[E]+" \xB7 Cambiar",A.setAttribute("aria-label",A.title)}A.onclick=()=>{E={auto:"light",light:"dark",dark:"auto"}[E];try{localStorage.setItem("solar.theme",E)}catch{}S()},C.addListener(S),S(),document.addEventListener("DOMContentLoaded",S),addEventListener("storage",k=>{k.key==="solar.theme"&&(E=k.newValue||"auto",S())}),h("header").id="bar",h("#brand").href="/sunmagic/",h("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",h("#help").textContent=m?"Taller":"Manual";let N=h("nav");N.id="tools",N.setAttribute("aria-label","Instrumentos");let V=h("h1");V.className=m?"guideTitle":"instrument",M.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,_={};for(let k of i){let B=_[k]=document.createElement("a");B.innerHTML=t(k)+"<span>"+o(k)+"</span>",B.onclick=Y=>{Y.ctrlKey||Y.metaKey||Y.shiftKey||Y.altKey||(k==="shadow"||k==="dial")&&g!==k||(b&&k!=="ring"?(Y.preventDefault(),parent.postMessage({sunFamily:k},location.origin)):!m&&B.hasAttribute("aria-current")&&Y.preventDefault())},N.append(B)}let I=h("link[rel=icon]")||document.createElement("link");I.rel="icon",document.head.append(I);function P(k,B,Y=""){let q=k==="ring";!m&&k!=="shadow"&&k!=="dial"&&(c("last",d(k,B).slice(1)),q||c(k,B));for(let ve of i){let ye=_[ve];ye.removeAttribute("aria-current"),ve===k&&ye.setAttribute("aria-current","page"),ye.href=ve==="dial"||ve==="shadow"?"/sunmagic/"+ve+"/":(m||q||g==="shadow"||g==="dial"?"/sunmagic/":"")+d(ve,u(ve)),b&&(ye.target="_top")}V.innerHTML="";let xe=q?"ring":B;if(m)V.innerHTML=t(xe)+"Manual \xB7 "+(k==="planar"?"SunPlanar \xB7 ":"")+a(xe);else if(k==="dial"){V.innerHTML="";let ve=document.createElement("span");ve.className="caption",ve.textContent=Y,V.append(ve)}else{let ve=document.createElement("label"),ye=document.createElement("select");ve.innerHTML=t(xe),ye.id="variant",ye.setAttribute("aria-label","Modo de "+o(k));for(let K of q?Object.keys(s):r)ye.add(new Option(q?s[K]:a(K),K));ye.value=B,ye.onchange=()=>{q?h('#forms [data-mode="'+ye.value+'"]')?.click():location.hash=d(k,ye.value)},ve.append(ye),V.append(ve);let $=document.createElement("span");$.className="caption",$.textContent=Y,V.append($)}I.href="data:image/svg+xml,"+encodeURIComponent(t(k).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=P,P(g==="dial"?"dial":g==="shadow"?"shadow":g==="ring"?"ring":v?"planar":"digital",g==="ring"?"movil1":g),h("#brand").href="/sunmagic/changelog.html#magic",h("#brand").title="Versiones e historial de SunMagic",m&&b&&(h("#help").href="./")}globalThis.SunIdentity={mount:p,icon:t,route:f,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
@media(min-width:961px){
body .adjust>.splitter{align-self:stretch!important;position:relative;display:flex;align-items:center;justify-content:center;min-height:100%;background:linear-gradient(90deg,transparent 45%,var(--line) 45% 55%,transparent 55%)}
body .adjust>.splitter button{position:sticky;top:48vh;align-self:flex-start;flex:none;margin:0;min-height:54px;border-radius:12px}
body .adjust>.splitter:is(:hover,:focus-within,:active){background:linear-gradient(90deg,transparent,#d5994844 35%,var(--gold) 48% 52%,#d5994844 65%,transparent)}
}
html body :is(button,select,a,input):is(:hover,:focus-visible),html body .infoBtn:hover{box-shadow:0 0 0 2px var(--gold,#dcad62),0 3px 12px #cd873944!important;z-index:2}
html body button:active,html body button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #ad712c!important;filter:brightness(1.09)}
.touchPending{box-shadow:inset 0 0 0 3px #efc477;outline:2px solid #efc47788;outline-offset:-3px}
/* Bot\xF3n de ayuda y su ventana. Son los mismos en los cinco talleres. */
html[data-theme] body button.infoBtn{box-sizing:border-box;display:inline-grid;place-items:center;flex:none;width:36px;min-width:36px;height:36px;min-height:36px;margin:0;padding:0;border:0!important;border-radius:50%;background:transparent!important;color:var(--gold)!important}
html[data-theme] body button.infoBtn svg{display:block;width:20px;height:20px;color:inherit}
html body summary{position:relative!important}
html[data-theme] body summary>button.infoBtn{position:absolute;right:4px;top:50%;transform:translateY(-50%)}
/* Un apartado dentro de un panel es una secci\xF3n sencilla, sin otra caja. */
html[data-theme] body aside details details{margin:16px 0 0!important;padding:10px 0 0!important;border:0!important;border-top:1px solid var(--line)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible}
html body aside details details>summary{padding:4px 0!important;font-size:15px!important}
html body aside details>button{margin:4px 6px 4px 0}
.projectInset{padding:4px 14px 14px}#forms~#project .projectInset{padding-inline:0}#project small{display:block;margin:10px 0 0;line-height:1.5}.projectActions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.projectActions button{width:100%;min-height:42px;margin:0!important}#projectNote{margin:10px 0 0;font-size:14px}#projectNote:empty{display:none}
html body aside details>small{display:block;margin:4px 0 12px}
/* El t\xEDtulo queda centrado con su bot\xF3n y no se mueve al abrir el panel. */
html[data-theme] body:has(:is(#viewport,#view)) aside details>summary:has(>.infoBtn){padding-block:9px!important}
html[data-theme] body:has(:is(#viewport,#view)) aside>details:not([open]){padding-block:6px!important}
html[data-theme] body aside details p{color:var(--muted)}
.shareNote{position:fixed;z-index:60;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);box-sizing:border-box;display:flex;align-items:center;gap:10px;width:max-content;max-width:min(560px,94vw);padding:10px 10px 10px 18px;border:1px solid var(--gold);border-radius:14px;background:var(--panel);color:var(--ink);font:15px/1.4 system-ui;box-shadow:0 10px 40px #0005}
.shareNote span{flex:1}html[data-theme] body .shareNote button{flex:none;min-height:40px;margin:0;padding:6px 12px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink);font:600 14px system-ui;cursor:pointer}html[data-theme] body .shareNote button:last-child{width:40px;padding:0;font-size:20px}
@media print{.shareNote{display:none}}
html body dialog#helpBox{box-sizing:border-box;inset:0;margin:auto;width:min(480px,93vw);max-width:93vw;max-height:84dvh;overflow:auto;padding:0;border:1px solid var(--line);border-radius:18px;background:var(--panel);color:var(--ink);font:15px/1.5 system-ui}
#helpBox::backdrop{background:#071719b0}
#helpBox .helpBar{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:10px;padding:12px 14px 12px 20px;background:var(--panel);border-bottom:1px solid var(--line)}
#helpBox .helpBar h2{flex:1;min-width:0;margin:0;font:normal 22px/1.25 Georgia,serif}
html[data-theme] body #helpBox .helpBar button{flex:none;width:40px;min-width:40px;height:40px;min-height:40px;margin:0;padding:0;border:1px solid var(--line);border-radius:10px;background:var(--paper)!important;color:var(--ink)!important;font-size:20px}
#helpBox .helpText{padding:16px 20px 20px}
#helpBox figure{margin:0 0 14px;padding:12px;border-radius:12px;background:radial-gradient(ellipse at 48% 40%,#355357,#15292e 70%,#0d1a1e);color:#cfe3dc}
html[data-theme] body #helpBox figure svg{color:#cfe3dc!important;display:block;width:100%;height:auto;max-height:118px}
#helpBox p{margin:0 0 12px}#helpBox dl{margin:0;border-top:1px solid var(--line)}
#helpBox dt{margin-top:11px;font-weight:650}#helpBox dd{margin:1px 0 0;color:var(--muted)}
#helpBox h3{margin:20px 0 4px;font:normal 19px/1.3 Georgia,serif}
#helpBox a{display:inline-block;margin-top:16px;color:var(--gold);text-decoration:underline}
body .modeMenu{box-sizing:border-box;width:min(760px,94vw);max-width:94vw;max-height:88dvh;margin:auto;padding:0;overflow:auto;border:1px solid var(--line);border-radius:18px;background:var(--panel);color:var(--ink)}
body .modeMenu::backdrop{background:#071719b0;touch-action:none}
.menuGrid{position:relative;z-index:0;isolation:isolate}
.menuBar{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:12px 14px 12px 18px;background:var(--panel);border-bottom:1px solid var(--line)}
.menuBar strong{font:normal 20px Georgia,serif}
body .menuBar button{width:40px;min-height:40px;padding:0;font:22px/1 system-ui;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink);cursor:pointer}
.menuGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(158px,44%),1fr));gap:10px;padding:14px}
body .menuGrid button{display:flex;flex-direction:column;align-items:stretch;gap:9px;width:100%;margin:0;padding:8px 8px 11px;text-align:left;white-space:normal;border-radius:13px;cursor:pointer}
.menuGrid i{display:grid;place-items:center;aspect-ratio:3/2;overflow:hidden;border-radius:9px;background:radial-gradient(ellipse at 48% 40%,#355357,#15292e 70%,#0d1a1e);color:#f3cd8a}
.menuGrid i svg{width:44%;height:auto;color:#f3cd8a!important}
.menuGrid span{display:grid;gap:3px;padding:0 3px}.menuGrid strong{font:600 15px/1.25 system-ui}.menuGrid small{font:13px/1.35 system-ui;color:var(--muted)}html[data-theme] body .menuGrid button[aria-pressed=true] :is(strong,small){color:#221e15!important}
html[data-theme] body :is(.menuGrid button,.modeOpen,button.lock){color:var(--ink)!important;background:var(--panel)!important;border:1px solid var(--line)!important;opacity:1!important;filter:none}
html[data-theme] body .menuGrid button[aria-pressed=true]{border-color:var(--gold)!important;box-shadow:inset 0 0 0 1px var(--gold)!important}
html[data-theme] body :is(button.lock,#tools [aria-current],button[aria-pressed=true]:not(.menuGrid button)) :is(svg,strong,span,small){color:inherit!important;opacity:1!important}
html[data-theme] body button.lock{display:inline-grid;place-items:center;min-width:31px;min-height:30px;padding:3px!important;opacity:1!important}
html[data-theme] body button.lock svg{width:20px;height:20px;stroke:currentColor!important;fill:none!important}
body .instrument select.enhanced{position:absolute!important;width:1px!important;height:1px!important;opacity:0;pointer-events:none;min-height:1px!important;padding:0;order:-1}
.instrument label:has(.modeOpen)>svg,.instrument:has(#mode)>svg{display:none}
/* Barra de taller. Una sola l\xEDnea en los cinco instrumentos y a cualquier ancho. */
html body h1.instrument{position:relative;display:flex;flex-wrap:nowrap;align-items:center;gap:8px;width:100%;max-width:1480px;margin:10px auto;padding:0;min-width:0;height:42px;box-sizing:border-box;font:500 14px system-ui;overflow:visible}
html body h1.instrument>*{flex:none;margin:0}
html body h1.instrument>label{display:flex;min-width:0;flex:0 1 auto}
html body h1.instrument :is(button,select:not(.enhanced)){box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:7px;height:42px;min-height:42px;margin:0;padding:0 12px;border:1px solid var(--line)!important;border-radius:10px;background:var(--panel)!important;color:var(--ink)!important;font:500 14px system-ui;white-space:nowrap;letter-spacing:0;cursor:pointer}
html body h1.instrument .modeOpen{font-weight:650;min-width:0;max-width:100%;order:1;border-color:var(--gold)!important}
html body h1.instrument .modeOpen span{overflow:hidden;text-overflow:ellipsis}
html body h1.instrument .modeOpen em{font:normal 11px system-ui;opacity:.7}
html body h1.instrument .modeOpen svg{width:30px;height:22px;flex:none;color:var(--gold)}
html body h1.instrument>select.jump.jump.jump{order:2;flex:0 1 170px;min-width:64px;appearance:none;-webkit-appearance:none;padding-right:26px;text-overflow:ellipsis;background:var(--panel) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' fill='none' stroke='%23a8793f' stroke-width='1.8'%3E%3Cpath d='m1 1 4 4 4-4'/%3E%3C/svg%3E") no-repeat right 10px center!important}
html body h1.instrument>.caption{order:3;flex:1 1 0;min-width:0;max-width:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:14px system-ui;color:var(--muted)}
html body h1.instrument>:is(#reference,#defaults){order:4;margin-left:auto}
html body h1.instrument>.caption~:is(#reference,#defaults),html body h1.instrument:has(>.caption)>:is(#reference,#defaults){margin-left:0}
html body h1.instrument>.teachLauncher{order:5}html body h1.instrument .teachLauncher .short{display:none}
html body h1.instrument :is(#reference,#defaults,.teachLauncher) svg{width:18px;height:18px;flex:none;color:var(--gold)}
@media(max-width:900px){
 html body h1.instrument>.caption{display:none}
 html body h1.instrument{gap:6px;margin-block:8px}
 html body h1.instrument>select.jump.jump.jump{flex:1 1 0}
 html body h1.instrument>:is(#reference,#defaults){width:42px;padding:0;margin-left:0}
 html body h1.instrument>:is(#reference,#defaults) span,html body h1.instrument .teachLauncher .long{display:none}html body h1.instrument .teachLauncher .short{display:inline}
}
@media(max-width:480px){
 html body h1.instrument :is(button,select:not(.enhanced)){padding-inline:9px;font-size:13px;gap:5px}
 html body h1.instrument>label,html body h1.instrument>.modeOpen{flex:1 1 auto;max-width:none}
 html body h1.instrument .modeOpen svg{width:24px}
 /* En el m\xF3vil Secciones queda en un bot\xF3n con icono y deja sitio al nombre. */
 html body h1.instrument>select.jump.jump.jump{flex:none;min-width:42px;width:42px;padding:0;color:transparent!important;background-position:center!important;background-size:20px!important;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b8792f' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01'/%3E%3C/svg%3E")!important}
 html body h1.instrument>select.jump option{color:var(--ink)}
}
@media(max-width:345px){html body h1.instrument .teachLauncher{width:42px;padding:0}html body h1.instrument .teachLauncher span.short.short{display:none}html body h1.instrument .modeOpen svg{display:none}}
@media print{html body h1.instrument{display:none}}
html body h1.guideTitle{display:flex;align-items:center;gap:10px;margin:16px 0;font:normal clamp(21px,5vw,28px) Georgia,serif;color:var(--ink)}html body h1.guideTitle svg{width:28px;height:28px;color:var(--gold)}
/* Cabecera, m\xE1rgenes y tipograf\xEDa iguales en toda la suite. */
html body{box-sizing:border-box;max-width:1480px;margin-inline:auto;padding-inline:clamp(12px,2.2vw,32px);font-family:system-ui,sans-serif}
html body :is(header#bar,nav#tools){width:100%;padding-inline:0;margin-inline:0}
html body header#bar{height:56px;background:var(--paper)!important}
html body #bar .actions>*{height:40px;min-height:40px;border-radius:10px}
html body #bar #tone{width:40px;min-width:40px;padding:0!important}html body #bar #tone svg{color:var(--gold)}
html[data-theme] body #bar .actions>*:not(#export){color:var(--ink)!important;background:var(--panel)!important;border:1px solid var(--line)}
body dialog.guideBook{margin:auto;padding:0;width:min(860px,96vw);max-width:96vw;max-height:92dvh;overflow:auto;background:var(--panel);color:var(--ink);font:16px/1.55 system-ui}
body dialog.guideBook .guideBar{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:8px;padding:11px 16px;background:var(--panel);border-bottom:1px solid var(--line)}
body dialog.guideBook .guideBar h2{flex:1;min-width:0;margin:0;font:normal clamp(19px,4.6vw,25px)/1.2 Georgia,serif}
body dialog.guideBook .guideBar button{flex:none}body dialog.guideBook .guideBar button:last-child{width:40px;padding:0;font-size:21px}
body .guideBook .guideText{padding:16px clamp(14px,3.4vw,30px) 28px}
body dialog.guideBook img{display:block;width:100%;height:auto;border-radius:14px;background:#15292e}
body dialog.guideBook .lead{font:normal clamp(20px,3.4vw,26px)/1.35 Georgia,serif;margin:20px 0 10px}
body dialog.guideBook h3{font:600 18px/1.3 system-ui;margin:28px 0 8px}
body dialog.guideBook .trio{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:22px;margin-top:22px}body dialog.guideBook .trio h3{margin-top:0}
body dialog.guideBook ol{counter-reset:n;list-style:none;margin:16px 0 0;padding:0}
body dialog.guideBook li{counter-increment:n;position:relative;margin:0 0 13px;padding-left:40px;min-height:28px}
body dialog.guideBook li::before{content:counter(n);position:absolute;left:0;top:0;width:27px;height:27px;border-radius:50%;background:#edc489;color:#221e15;font:600 14px/27px system-ui;text-align:center}
body dialog.guideBook table{width:100%;border-collapse:collapse;font-size:14px}body dialog.guideBook :is(th,td){padding:8px 10px 8px 0;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}body dialog.guideBook th{font-weight:600}body dialog.guideBook td:nth-child(n+3){color:var(--muted)}
body dialog.guideBook .warn{margin-top:26px;padding:13px 16px;border-radius:12px;background:var(--paper);font-weight:600}
/* Mandos del visor con la misma forma en todos los talleres. */
html body :is(#stage .toolbar,#tools3d,#lens){gap:6px}
html body :is(#stage .toolbar,#tools3d,#lens) button{width:40px;min-width:40px;height:40px;min-height:40px;padding:0;border-radius:10px;border:1px solid var(--line);background:var(--panel)!important;color:var(--ink)!important;font:18px/1 system-ui;display:grid;place-items:center}
html body :is(#stage .toolbar,#tools3d,#lens) button svg{color:inherit}
html body :is(#stage .toolbar,#tools3d,#lens) button[aria-pressed=true]{background:#edc489!important;color:#221e15!important}
/* Vistas y acciones: columna de iconos en el borde izquierdo del visor, frente a los mandos de la c\xE1mara. */
html[data-theme] body .dock{position:absolute;z-index:4;left:10px;top:50%;transform:translateY(-50%);box-sizing:border-box;display:flex;flex-direction:column;flex-wrap:nowrap;gap:2px;width:auto;max-height:calc(100% - 16px);margin:0;padding:4px;overflow:hidden auto;scrollbar-width:none;border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--panel) 94%,transparent)}
html[data-theme] body .dock[hidden],html[data-theme] body .dock button[hidden]{display:none}
html[data-theme] body .dock button{box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:center;gap:0;width:36px;min-width:36px;height:36px;min-height:36px;margin:0;padding:0;border:0!important;border-radius:9px;background:transparent!important;color:var(--ink)!important;font-size:0;box-shadow:none!important}
html[data-theme] body .dock button:hover{background:var(--paper)!important}
html[data-theme] body .dock.dock button[aria-pressed=true]{background:#edc489!important;color:#221e15!important;border:0!important;box-shadow:none!important}
html[data-theme] body .dock button:not(:focus-visible){outline:0!important}
html body .dock button::before{content:"";flex:none;width:21px;height:21px;background:currentColor;-webkit-mask:var(--icon) center/contain no-repeat;mask:var(--icon) center/contain no-repeat}
.dockTip{position:absolute;z-index:5;left:62px;transform:translateY(-50%);padding:6px 10px;border-radius:8px;background:#0d1a1ef2;color:#fff4db;font:500 13px/1.2 system-ui;white-space:nowrap;pointer-events:none}
.dockTip[hidden]{display:none}
@media(max-width:480px){html[data-theme] body .dock{left:6px;padding:3px}.dockTip{left:54px}}
/* Visor con las esquinas redondeadas en todos los talleres. En modo museo ocupa la pantalla entera. */
html body:not(.museum) :is(#viewport,#stage .view),html body .visual #stage{margin:0;border-radius:12px;overflow:hidden}
/* La vista 3D va en su propia tarjeta y los mandos en otra, igual en los cinco talleres. */
html[data-theme] body:not(.museum) .splitCards.splitCards{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none;overflow:visible!important}
html[data-theme] body article:has(>.splitCards){background:transparent!important}
html[data-theme] body:not(.museum) :is(.visorCard,.underCard){box-sizing:border-box;border:1px solid var(--line);border-radius:16px;background:var(--panel)!important}
html[data-theme] body:not(.museum) .visorCard{margin:0 0 12px;padding:7px}
html[data-theme] body:not(.museum) .underCard{overflow:hidden}
html body .underCard>:first-child{border-top:0}
html body .visorCard .visorHint{margin:2px 0;padding:0 8px;color:var(--muted);font-size:13px;line-height:19px}
html body .visorCard:has(#scene[hidden]) .visorHint{visibility:hidden}
html body .visorCard:has(>#stage[hidden]),html body .underCard:not(:has(>:not([hidden],:empty))){display:none}
html body.museum :is(.visorCard,.underCard){display:contents}html body.museum .visorHint{display:none}
@media(max-width:600px){html[data-theme] body:not(.museum) .visorCard{padding:4px}html body .visorCard .visorHint{font-size:12px;padding:0 6px}}
html body #stage .toolbar{background:transparent!important}
/* Las horas usan la letra de la interfaz y cifras del mismo ancho, para que no bailen al simular. */
html body output{font-family:system-ui,sans-serif;font-variant-numeric:tabular-nums}
html body output.readout{font:500 clamp(24px,2.3vw,32px)/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
/* Cada panel lleva su propia caja: entre ellos se ve el fondo de la p\xE1gina. */
html[data-theme] body :is(main,.workspace)>aside:not(.panel){background:transparent!important}
/* Los navegadores terminan la barra en negro sobre fondo claro: se dibuja aqu\xED. */
html[data-theme] body input[type=range]{appearance:none;-webkit-appearance:none;height:24px;padding:0;background:transparent!important;border:0!important}
html[data-theme] body input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:var(--line)}
html[data-theme] body input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:var(--line)}
html[data-theme] body input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:#c19452;border:3px solid var(--panel);box-shadow:0 0 0 1px #a5763b}
html[data-theme] body input[type=range]::-moz-range-thumb{box-sizing:border-box;width:20px;height:20px;border-radius:50%;background:#c19452;border:3px solid var(--panel);box-shadow:0 0 0 1px #a5763b}
html body nav#tools{gap:6px;padding-block:8px;background:transparent!important}
html body nav#tools a{border:1px solid var(--line);background:var(--panel);border-radius:10px;height:46px}
@media(max-width:600px){html body nav#tools{gap:4px}html body nav#tools a{height:50px}html body #bar #tone{width:36px;min-width:36px}html body #bar .actions>*:not(#tone){padding-inline:10px!important;font-size:13px!important}html body #bar .actions{gap:5px!important}}
@media(max-width:540px){body .sizer{height:25px;line-height:24px}body #stage #scene{height:clamp(240px,45dvh,460px)}}
@media(prefers-reduced-motion:no-preference){button,select{transition:box-shadow .16s,filter .16s}.menuGrid button:is(:hover,:focus-visible) svg,#helpBox svg .moving{animation:solarPulse 2.4s ease-in-out infinite alternate;transform-origin:center;transform-box:fill-box}@keyframes solarPulse{to{transform:translateX(4px) rotate(9deg)}}}
`,document.head.append(e);let t='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',i='<path d="M12 2.5l7 3-7 3-7-3zM5 12l7 3 7-3M5 18l7 3 7-3"/>',r='<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5"/>',s='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',o='<path d="M3 4l12 12M9 3l9 9M3 10l9 9M18 21h-6M21 18v-6"/>',l={sceneView:t,scene:t,detail:s,piece:s,shadow:'<circle cx="8" cy="7" r="4"/><path d="M11 11l9 9M4 20h16M7 11.5V20"/>',rays:o,beamView:o,explode:i,splitView:i,spin:r,turn:r,readView:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',mounted:'<circle cx="12" cy="8" r="5"/><path d="M12 13v5M5 21h14M8 18h8"/>',fold:'<path d="M12 5v15M12 5C9 3 5 3 3 4v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 1"/>',flat:'<path d="M3 6h18v12H3zM8 6v12M13 6v12M18 6v12"/>',follow:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',aim:'<circle cx="12" cy="17" r="4"/><circle cx="12" cy="17" r=".8"/><path d="M20 3l-6.5 10M13 9.5v4l4-1"/>',source:'<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v1.5h-7z"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="12" cy="12" r="2.5"/>',museum:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'};function c(C){if(C.closest(".visorCard"))return;let E=C.parentElement,S=document.createElement("div"),N=document.createElement("div"),V=document.createElement("p");S.className="visorCard",N.className="underCard",V.className="visorHint",V.textContent="Arrastra para girar. Pellizca o usa la rueda para ampliar.";let b=C.nextElementSibling;for(C.before(S),S.append(C);b;){let _=b;b=_.nextElementSibling,(_.matches(".sizer")?S:N).append(_)}S.append(V),S.after(N),E.classList.add("splitCards")}SunIdentity.dock=function(C,E){let S=document.createElement("span"),N;S.className="dockTip",S.hidden=!0,S.setAttribute("aria-hidden","true"),C.className="dock";let V=()=>{clearTimeout(N),S.hidden=!0},b=(_,I)=>{V(),S.textContent=_.textContent.trim(),S.hidden=!1;let P=_.getBoundingClientRect(),U=E.getBoundingClientRect();S.style.top=P.top-U.top+P.height/2+"px",I&&(N=setTimeout(V,I))};for(let _ of C.querySelectorAll("button")){let I=l[_.dataset.view||_.id];if(!I)throw Error("Falta el icono de "+_.textContent);_.style.setProperty("--icon",'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+I+"</svg>")+'")'),_.title&&(_.setAttribute("aria-description",_.title),_.removeAttribute("title")),_.addEventListener("pointerenter",P=>{P.pointerType==="mouse"&&b(_)}),_.addEventListener("pointerleave",P=>{P.pointerType==="mouse"&&V()}),_.addEventListener("focus",()=>{_.matches(":focus-visible")&&b(_)}),_.addEventListener("blur",V),_.addEventListener("click",()=>setTimeout(()=>b(_,1400)))}E.append(C,S),c(E)};let u=C=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[C][1]+'"/></svg>';SunIdentity.glyph=u,SunIdentity.about=C=>n[C]?.[0]||"",SunIdentity.help=function({title:C,art:E,lead:S,rows:N=[],more:V=[],link:b}){let _=document.getElementById("helpBox"),I=(Y,q)=>{let xe=document.createElement(Y);return q&&(xe.textContent=q),xe};_||(_=I("dialog"),_.id="helpBox",_.onclick=Y=>{Y.target===_&&_.close()},document.body.append(_));let P=I("div"),U=I("button","\xD7"),k=I("div");if(P.className="helpBar",U.type="button",U.setAttribute("aria-label","Cerrar"),U.onclick=()=>_.close(),P.append(I("h2",C),U),k.className="helpText",E){let Y=I("figure");Y.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+E+"</svg>",k.append(Y)}for(let Y of[S].flat().filter(Boolean))k.append(I("p",Y));let B=Y=>{let q=I("dl");for(let[xe,ve]of Y)q.append(I("dt",xe),I("dd",ve));k.append(q)};N.length&&B(N);for(let Y of V)k.append(I("h3",Y.title),I("p",Y.lead)),Y.rows?.length&&B(Y.rows);if(b){let Y=I("a",b[0]);Y.href=b[1],k.append(Y)}_.setAttribute("aria-label",C),_.replaceChildren(P,k),_.showModal(),_.scrollTop=0},SunIdentity.infoButton=function(C,E){let S=document.createElement("button");return S.type="button",S.className="infoBtn",S.setAttribute("aria-label","Informaci\xF3n \xB7 "+C),S.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',S.onclick=N=>{N.preventDefault(),N.stopPropagation(),E()},S};let d="solar.open",f="solar.before",p="/sunmagic/abrir/",g=16e3,v=3e7,m=C=>{let E="";for(let S=0;S<C.length;S+=8192)E+=String.fromCharCode(...C.subarray(S,S+8192));return btoa(E).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},h=C=>Uint8Array.from(atob(C.replaceAll("-","+").replaceAll("_","/")),E=>E.charCodeAt(0));async function w(C){let E=[],S=C.getReader(),N=0;for(;;){let{done:V,value:b}=await S.read();if(V)break;if(N+=b.length,N>v)throw S.cancel(),Error("tama\xF1o");E.push(b)}return new Uint8Array(await new Blob(E).arrayBuffer())}SunIdentity.pack=async function(C){let E=new TextEncoder().encode(JSON.stringify(C));return globalThis.CompressionStream?"z"+m(await w(new Blob([E]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+m(E)},SunIdentity.unpack=async function(C){let E=h(C.slice(1));if(C[0]==="z")E=await w(new Blob([E]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(C[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(E))},SunIdentity.receive=async function(C){try{let E=await SunIdentity.unpack(location.hash.slice(1)),S=SunIdentity.owner(E);if(!S)throw Error("tipo");sessionStorage.setItem(d,JSON.stringify(E)),sessionStorage.setItem(d+".shared","1"),location.replace(S.url)}catch(E){console.warn(E),C()}},SunIdentity.owner=function(C){if(!C||typeof C!="object")return null;if(typeof C.type=="string"&&C.type.startsWith("sundial-")){let E=C.model||"libra";return/^[a-z]+$/.test(E)?{family:"dial",mode:E,url:"/sunmagic/dial/#"+E}:null}if(C.type==="sunshadow-1"||C.state?.parts&&Array.isArray(C.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(C.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof C.mode=="string"&&C.values&&typeof C.values=="object"){let E=C.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(C.mode)?{family:E,mode:C.mode,url:"/sunmagic/"+SunIdentity.hash(E,C.mode)}:null}return null},SunIdentity.project=function({panel:C,here:E,save:S,open:N,restore:V,inset:b=!1}){let _=(oe,fe,Ee)=>{let Le=document.createElement(oe);return fe&&!document.getElementById(fe)&&(Le.id=fe),Ee&&(Le.textContent=Ee),Le},I=_("summary","","Proyecto"),P=_("div"),U=_("p","projectNote"),k=_("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),B=_("button","save","Guardar archivo"),Y=_("button","open","Abrir archivo"),q=_("button","","Restaurar modelo"),xe=_("button","share","Copiar enlace"),ve=_("input","load");for(let oe of[B,Y,xe,q])oe.type="button";P.className="projectActions",U.setAttribute("role","status"),ve.type="file",ve.accept=".json,application/json",ve.hidden=!0,ve.setAttribute("aria-label","Archivo de proyecto");let ye=_("div");ye.className=b?"projectInset":"",P.append(B,Y,xe,q),ye.append(P,ve,U,k),C.append(I,ye);let $=oe=>U.textContent=oe;I.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),B.onclick=()=>{try{let oe=E(),fe=S(),Ee=document.createElement("a"),Le=new Date,H=lt=>String(lt).padStart(2,"0");Ee.href=URL.createObjectURL(new Blob([JSON.stringify(fe,null,1)],{type:"application/json"})),Ee.download="sun"+oe.family+(oe.mode===oe.family?"":"-"+oe.mode)+"-"+Le.getFullYear()+H(Le.getMonth()+1)+H(Le.getDate())+".json",Ee.click(),setTimeout(()=>URL.revokeObjectURL(Ee.href),3e4),$("Proyecto guardado en "+Ee.download+".")}catch(oe){$("No se pudo guardar el proyecto."),console.error(oe)}},Y.onclick=()=>ve.click(),q.onclick=()=>{V(),$("Modelo restaurado.")};async function K(oe){try{return await N(oe),$("Proyecto abierto."),!0}catch(fe){$("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(fe)}}ve.onchange=async()=>{let oe=ve.files[0];if(oe)try{if(oe.size>3e7)throw Error("tama\xF1o");let fe=JSON.parse(await oe.text()),Ee=SunIdentity.owner(fe),Le=E();if(!Ee)throw Error("tipo");if(Ee.family===Le.family&&(Ee.mode===Le.mode||!["digital","planar"].includes(Ee.family)))return await K(fe);try{sessionStorage.setItem(d,JSON.stringify(fe))}catch{return $("Este proyecto es de Sun"+Ee.family[0].toUpperCase()+Ee.family.slice(1)+". \xC1brelo desde ese taller.")}let H=window.top,lt=new URL(Ee.url,location.origin).pathname===H.location.pathname;H.location.href=Ee.url,lt&&H.location.reload()}catch(fe){$("El archivo no es un proyecto de SunMagic."),console.warn(fe)}finally{ve.value=""}};async function X(){let oe=await SunIdentity.pack(S());if(oe.length>g)throw RangeError("largo");return location.origin+p+"#"+oe}xe.onclick=async()=>{xe.disabled=!0;try{let oe=X(),fe=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":oe.then(Ee=>new Blob([Ee],{type:"text/plain"}))})])}catch{let Ee=await oe;try{await navigator.clipboard.writeText(Ee)}catch{fe=!1,ie(Ee)}}await oe,fe&&$("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(oe){$(oe instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),oe instanceof RangeError||console.error(oe)}finally{xe.disabled=!1}};function ie(oe){let fe=_("input");fe.readOnly=!0,fe.value=oe,fe.setAttribute("aria-label","Enlace del dise\xF1o"),U.replaceChildren("Copia este enlace:",fe),fe.focus(),fe.select()}let ue=()=>{let{family:oe,mode:fe}=E();return f+"."+(["ring","shadow"].includes(oe)?oe:oe+"."+fe)};function he(){let oe=ue(),fe;try{fe=JSON.parse(localStorage.getItem(oe))}catch{}SunIdentity.owner(fe)&&_e("Est\xE1s viendo un dise\xF1o compartido.",fe,oe)}function _e(oe,fe,Ee){document.querySelector(".shareNote")?.remove();let Le=_("div"),H=_("span","",oe),lt=_("button","","Volver al m\xEDo"),ct=_("button","","\xD7");Le.className="shareNote",Le.setAttribute("role","status"),ct.setAttribute("aria-label",fe?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let we of[lt,ct])we.type="button";let dt=()=>{Le.remove(),Ee&&localStorage.removeItem(Ee)};lt.onclick=async()=>{lt.disabled=!0,await K(fe),dt()},ct.onclick=dt,Le.append(...fe?[H,lt,ct]:[H,ct]),document.body.append(Le)}return{say:$,resume(){let oe;try{oe=JSON.parse(sessionStorage.getItem(d))}catch{}let fe=SunIdentity.owner(oe),Ee=E();if(!fe||fe.family!==Ee.family||["digital","planar"].includes(fe.family)&&fe.mode!==Ee.mode)return he(),!1;let Le=sessionStorage.getItem(d+".shared");if(sessionStorage.removeItem(d),sessionStorage.removeItem(d+".shared"),C.open=!0,Le){let H=ue();try{localStorage.getItem(H)||localStorage.setItem(H,JSON.stringify(S()))}catch{}K(oe).then(lt=>{lt?he():(localStorage.removeItem(H),_e("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else K(oe);return!0}}},SunIdentity.chooser=function(C,E,S){let N=document.createElement("dialog");N.className="modeMenu",N.setAttribute("aria-label",C);let V=document.createElement("div"),b=document.createElement("strong"),_=document.createElement("button"),I=document.createElement("div");return V.className="menuBar",b.textContent=C,_.type="button",_.textContent="\xD7",_.setAttribute("aria-label","Cerrar"),_.onclick=()=>N.close(),V.append(b,_),I.className="menuGrid",N.append(V,I),document.body.append(N),N.onclick=P=>{P.target===N&&N.close()},N.fill=P=>{I.replaceChildren();for(let U of E()){let k=document.createElement("button"),B=document.createElement("span"),Y=document.createElement("strong"),q=document.createElement("small"),xe=document.createElement("i");k.type="button",k.dataset.model=U.key,xe.innerHTML=u(U.key),Y.textContent=U.name,q.textContent=U.text||n[U.key][0],B.append(Y,q),k.append(xe,B),k.setAttribute("aria-pressed",String(U.key===P)),k.onclick=()=>{N.close(),U.key!==P&&S(U.key)},I.append(k)}},N.show_=P=>{N.fill(P),N.showModal(),N.querySelector("[aria-pressed=true]")?.focus()},N},SunIdentity.face=(C,E,S)=>{C.innerHTML=u(E)+'<span></span><em aria-hidden="true">\u25BE</em>',C.children[1].textContent=S};function M(C){let E=document.createElement("button");E.type="button",E.className="modeOpen",E.setAttribute("aria-haspopup","dialog");let S=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",N=SunIdentity.chooser(S+" \xB7 Elige modalidad",()=>[...C.options].map(_=>({key:_.value,name:_.text})),_=>{C.value=_,C.dispatchEvent(new Event("change",{bubbles:!0}))});C.after(E),C.classList.add("enhanced"),C.tabIndex=-1,C.setAttribute("aria-hidden","true");function V(){let _=C.selectedOptions[0];!_||!n[_.value]||(SunIdentity.face(E,_.value,_.text),E.setAttribute("aria-label","Modo \xB7 "+_.text))}C.addEventListener("change",()=>queueMicrotask(V)),C.syncMenu=V,V(),E.onclick=_=>{_.preventDefault(),N.show_(C.value)};let b=new MutationObserver(()=>{C.isConnected||(N.remove(),b.disconnect())});b.observe(C.closest("h1")||C.parentNode,{childList:!0,subtree:!0})}function A(){for(let C of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))C.options.length&&[...C.options].every(E=>n[E.value])&&M(C)}addEventListener("DOMContentLoaded",()=>{A(),new MutationObserver(A).observe(document.body,{childList:!0,subtree:!0})})})();var Yt=n=>document.getElementById(n),wd=()=>Pp(n=>Yt(n).value);function Dp({receptor:n,height:e,check:t},i,r){Yt("scene").hidden=i,Yt("unfold").hidden=!i,Yt("surfaceInfo").hidden=!n,Yt("controls").hidden=Yt("flat").hidden=Yt("wallFormats").hidden=!n,Yt("shadow").hidden=!!n,Yt("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])Yt(o).closest("label").hidden=s;if(Yt("screenSize").closest("label").hidden=!s,Yt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?"":" Elige la geometr\xEDa del receptor."),!!n){if(r&&so(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=Ip(n.o.r,r);Yt("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),Yt("wallInfo").classList.toggle("warn",a<.6)}else Yt("wallInfo").classList.remove("warn");n.o.back&&(Yt("wallInfo").textContent+=" La hora se lee por detr\xE1s. Las cifras del "+(document.body.dataset.family==="planar"?"par de l\xE1minas":"gnomon")+" van invertidas y por delante se ven en espejo."),Yt("mounts").options[0].text=so(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",Yt("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",Yt("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.back?"Vista desde atr\xE1s":n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function Np({refresh:n,save:e,viewer:t,get:i,stop:r}){Yt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height*(o.o.back?1+o.o.thick/o.o.r:1),u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(f,p)=>'<path d="M0 '+p*c/20+"h"+(p%5?7:15)*l/512+'"/>').join(""),d='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?d:a==="step"?$r(o.mesh):Ei(o.mesh),"receptor")},Yt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=i();if(!s)return;r();let c,u=Yt("searchResult");Yt("searchWall").disabled=!0;try{let d=o.filter((f,p)=>p%Math.ceil(o.length/7)===0);for(let f of["coax","cylinder","sphere","spiral","flat"])for(let p of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...wd(),kind:f,r:p,arc:f==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(p<10||p>180)continue;let v=Ml(g,s,a(o[0])),m=0,h=0,w=0;for(let M of d){let A=lo(v,s,a(M));h+=A.hits,w+=A.open,m+=(A.hits*(1-.35*A.stretch)-A.blocked)/(A.open||1)}if(m=m/d.length-8e-4*(2*p+Math.max(0,-v.minY)),v.dispose(),w&&h&&(!c||c.score<m)&&(c={o:g,score:m,hits:h,total:w}),u.textContent="Comparando "+f+" \xB7 "+p+" mm\u2026",await new Promise(M=>setTimeout(M,0)),l!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Yt("receiver").value=c.o.kind,Yt("radius").value=c.o.r,Yt("aperture").value=c.o.arc;for(let f of["rx","ry","rz","tilt"])Yt(f).value=0;n(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Yt("searchWall").disabled=!1}}}async function vb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:y}=await import("node:module");var o=y(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function y(z,j,pe=(Ie=>Ie)){if(j)for(let Ie of j)z.push_back(pe(Ie));return z}function x(z=0){return typeof z!="object"&&(z={segments:z}),{...t._DefaultCircularQuality(),...z}}t.segmentsFor=function(z,j){return t._SegmentsFor(x(j),z)},t.forDivisions=function(z,j){return t._ForDivisions(z,j)};function L(z,j=(pe=>pe)){let pe=[],Ie=z.size();for(let ze=0;ze<Ie;ze++)pe.push(j(z.get(ze)));return pe}function F(z,j,pe){let Ie={failed:!1,failure:void 0},ze=Gd(z(Ie),j),nt;try{nt=pe(ze)}finally{Wd(ze)}if(Ie.failed)throw nt.delete(),Ie.failure;return nt}function G(z){return z._IsEmpty()?z.status():"NoError"}function ee(z){let j=G(z);if(j!=="NoError")throw new t.ManifoldError(j)}function re(z){for(let j of z){let pe=G(j);if(pe!=="NoError"){for(let Ie of z)Ie.delete();throw new t.ManifoldError(pe)}}return z}function te(z){return re([z])[0]}function me(z){return typeof z?.[0]=="number"||typeof z?.x=="number"}function Te(z){let j=Array.isArray(z)?z:[...z];if(j.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};me(j[0])&&(j=[j]);let pe=j.length,Ie=0,ze=j!==z;for(let an=0;an<pe;an++){let ni=j[an];Array.isArray(ni)||(ze||(j=j.slice(),ze=!0),ni=[...ni],j[an]=ni),Ie+=ni.length}let nt=new Float64Array(Ie*2),zt=new Uint32Array(pe+1),bt=0,Zt=0;for(let an=0;an<pe;an++){let ni=j[an],en=ni.length;for(let go=0;go<en;go++){let vo=ni[go];Array.isArray(vo)?(nt[bt++]=vo[0],nt[bt++]=vo[1]):(nt[bt++]=vo.x,nt[bt++]=vo.y)}Zt+=en,zt[an+1]=Zt}return{points:nt,offsets:zt}}function Pe(z){return z[0]instanceof Array?{x:z[0][0],y:z[0][1]}:typeof z[0]=="number"?{x:z[0],y:z[1]??0}:z[0]}function De(z){return z[0]instanceof Array?{x:z[0][0],y:z[0][1],z:z[0][2]}:typeof z[0]=="number"?{x:z[0],y:z[1]??0,z:z[2]??0}:z[0]}function je(z){if(z==="Square")return 0;if(z==="Round")return 1;if(z==="Miter")return 2;if(z==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ze(z,j){if(z.length!==j)throw new TypeError(`Expected matrix with ${j} elements`)}let et=t.CrossSection;function at(z,j){if(z instanceof et)return j(z);let pe=new t.CrossSection(z);try{return j(pe)}finally{pe.delete()}}t.CrossSection.prototype.translate=function(...z){return this._Translate(Pe(z))},t.CrossSection.prototype.scale=function(z){return typeof z=="number"?this._Scale({x:z,y:z}):this._Scale(Pe([z]))},t.CrossSection.prototype.transform=function(z){return Ze(z,9),this._Transform(z)},t.CrossSection.prototype.mirror=function(z){return this._Mirror(Pe([z]))},t.CrossSection.prototype.warp=function(z){return F(j=>function(pe){if(!j.failed)try{let Ie=Ge(pe,"double"),ze=Ge(pe+8,"double"),nt=[Ie,ze];z(nt),R(pe,nt[0],"double"),R(pe+8,nt[1],"double")}catch(Ie){j.failed=!0,j.failure=Ie}},"vi",j=>this._Warp(j))},t.CrossSection.prototype.warpBatch=function(z){return F(j=>function(pe,Ie){if(!j.failed)try{let ze=t.HEAPF64??k;if(!ze)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let nt=new Float64Array(ze.buffer,pe,Ie*2).slice();z(nt,Ie);let zt=t.HEAPF64??k;new Float64Array(zt.buffer,pe,Ie*2).set(nt)}catch(ze){j.failed=!0,j.failure=ze}},"vii",j=>this._WarpBatch(j))},t.CrossSection.prototype.decompose=function(){let z=this._Decompose(),j=L(z);return z.delete(),j},t.CrossSection.prototype.bounds=function(){let z=this._Bounds();return{min:["x","y"].map(j=>z.min[j]),max:["x","y"].map(j=>z.max[j])}},t.CrossSection.prototype.windingNumber=function(z){let j=new t.Vector_vec2;for(let ze of z)j.push_back(Pe([ze]));let pe=this._WindingNumber(j);j.delete();let Ie=L(pe);return pe.delete(),Ie},t.CrossSection.prototype.offset=function(z,j="Round",pe=2,Ie=0){return this._Offset(z,je(j),pe,x(Ie))},t.CrossSection.prototype.simplify=function(z=0){return this._Simplify(z)},t.CrossSection.prototype.extrude=function(z,j=0,pe=0,Ie=[1,1],ze=!1){typeof Ie=="number"&&(Ie=[Ie,Ie]),Ie=Pe([Ie]);let nt=this._ToPolygons(),zt=t._Extrude(nt,z,j,pe,Ie);nt.delete();let bt=te(zt);if(!ze)return bt;let Zt=bt._Translate({x:0,y:0,z:-z/2});return bt.delete(),Zt},t.CrossSection.prototype.revolve=function(z=0,j=360){let pe=this._ToPolygons(),Ie=t._Revolve(pe,x(z),j);return pe.delete(),te(Ie)},t.CrossSection.prototype.add=function(z){return at(z,j=>this._add(j))},t.CrossSection.prototype.subtract=function(z){return at(z,j=>this._subtract(j))},t.CrossSection.prototype.intersect=function(z){return at(z,j=>this._intersect(j))},t.CrossSection.prototype.toPolygons=function(){let{points:z,offsets:j}=this._ToPolygonsPacked(),pe=j.length-1,Ie=new Array(pe);for(let ze=0;ze<pe;ze++){let nt=j[ze],zt=j[ze+1],bt=new Array(zt-nt);for(let Zt=nt,an=0;Zt<zt;Zt++,an++)bt[an]=[z[Zt*2],z[Zt*2+1]];Ie[ze]=bt}return Ie},t.Manifold.prototype.warp=function(z){let j=F(pe=>function(Ie){if(!pe.failed)try{let ze=Ge(Ie,"double"),nt=Ge(Ie+8,"double"),zt=Ge(Ie+16,"double"),bt=[ze,nt,zt];z(bt),R(Ie,bt[0],"double"),R(Ie+8,bt[1],"double"),R(Ie+16,bt[2],"double")}catch(ze){pe.failed=!0,pe.failure=ze}},"vi",pe=>this._Warp(pe));return te(j)},t.Manifold.prototype.warpBatch=function(z){let j=F(pe=>function(Ie,ze){if(!pe.failed)try{let nt=t.HEAPF64??k;if(!nt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let zt=new Float64Array(nt.buffer,Ie,ze*3).slice();z(zt,ze);let bt=t.HEAPF64??k;new Float64Array(bt.buffer,Ie,ze*3).set(zt)}catch(nt){pe.failed=!0,pe.failure=nt}},"vii",pe=>this._WarpBatch(pe));return te(j)};for(let z of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let j=t.Manifold.prototype["_"+z[0].toUpperCase()+z.slice(1)];t.Manifold.prototype[z]=function(...pe){return te(j.apply(this,pe))}}t.Manifold.prototype.asOriginal=function(z=-1){return te(this._AsOriginal(z))};for(let z of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let j=t.Manifold.prototype["_"+z[0].toUpperCase()+z.slice(1)];t.Manifold.prototype[z]=function(...pe){return ee(this),j.apply(this,pe)}}t.Manifold.prototype.getPrecision=function(){let z=this._GetPrecision();return ee(this),z},t.Manifold.prototype.minGap=function(z,j){return ee(this),ee(z),this._MinGap(z,j)},t.Manifold.prototype.calculateNormals=function(z=52.5){return te(this._CalculateNormals(z))},t.Manifold.prototype.smoothByNormals=function(){return te(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(z,j){let pe=this._NumProp(),Ie=F(ze=>function(nt,zt,bt){if(!ze.failed)try{let Zt=[];for(let en=0;en<z;++en)Zt[en]=Ge(nt+8*en,"double");let an=[];for(let en=0;en<3;++en)an[en]=Ge(zt+8*en,"double");let ni=[];for(let en=0;en<pe;++en)ni[en]=Ge(bt+8*en,"double");j(Zt,an,ni);for(let en=0;en<z;++en)R(nt+8*en,Zt[en],"double")}catch(Zt){ze.failed=!0,ze.failure=Zt}},"viii",ze=>this._SetProperties(z,ze));return te(Ie)},t.Manifold.prototype.translate=function(...z){return this._Translate(De(z))},t.Manifold.prototype.rotate=function(z,j,pe){return Array.isArray(z)?this._Rotate(...z):this._Rotate(z,j??0,pe??0)},t.Manifold.prototype.scale=function(z){return typeof z=="number"?this._Scale({x:z,y:z,z}):this._Scale(De([z]))},t.Manifold.prototype.transform=function(z){return Ze(z,16),this._Transform(z)},t.Manifold.prototype.mirror=function(z){return this._Mirror(De([z]))},t.Manifold.prototype.trimByPlane=function(z,j=0){return this._TrimByPlane(De([z]),j)},t.Manifold.prototype.slice=function(z=0){ee(this);let j=this._Slice(z),pe=new et(j);return j.delete(),pe},t.Manifold.prototype.project=function(){ee(this);let z=this._Project(),j=new et(z);return z.delete(),j},t.Manifold.prototype.windingNumber=function(z){ee(this);let j=new t.Vector_vec3;for(let ze of z)j.push_back(De([ze]));let pe=this._WindingNumber(j);j.delete();let Ie=L(pe);return pe.delete(),Ie},t.Manifold.prototype.rayCast=function(z,j){ee(this);let pe=this._RayCast(De([z]),De([j])),Ie=L(pe,ze=>({originalID:ze.originalID,faceID:ze.faceID,distance:ze.distance,position:["x","y","z"].map(nt=>ze.position[nt]),normal:["x","y","z"].map(nt=>ze.normal[nt]),crossing:ze.crossing}));return pe.delete(),Ie},t.Manifold.prototype.split=function(z){let j=this._Split(z),pe=L(j);return j.delete(),re(pe)},t.Manifold.prototype.splitByPlane=function(z,j=0){let pe=this._SplitByPlane(De([z]),j),Ie=L(pe);return pe.delete(),re(Ie)},t.Manifold.prototype.decompose=function(){let z=this._Decompose(),j=L(z);return z.delete(),re(j)},t.Manifold.prototype.boundingBox=function(){ee(this);let z=this._boundingBox();return{min:["x","y","z"].map(j=>z.min[j]),max:["x","y","z"].map(j=>z.max[j])}},t.Manifold.prototype.simplify=function(z=0){return te(this._Simplify(z))};class mt{constructor(j,{numProp:pe=3,triVerts:Ie=new Uint32Array,vertProperties:ze=new j,mergeFromVert:nt=new Uint32Array,mergeToVert:zt=new Uint32Array,runIndex:bt=new Uint32Array,runOriginalID:Zt=new Uint32Array,faceID:an=new Uint32Array,halfedgeTangent:ni=new j,runTransform:en=new j,runFlags:go=new Uint8Array}={}){this.numProp=pe,this.triVerts=Ie,this.vertProperties=ze,this.mergeFromVert=nt,this.mergeToVert=zt,this.runIndex=bt,this.runOriginalID=Zt,this.faceID=an,this.halfedgeTangent=ni,this.runTransform=en,this.runFlags=go}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(j){return this.triVerts.subarray(3*j,3*(j+1))}position(j){return this.vertProperties.subarray(this.numProp*j,this.numProp*j+3)}extras(j){return this.vertProperties.subarray(this.numProp*j+3,this.numProp*(j+1))}tangent(j){return this.halfedgeTangent.subarray(4*j,4*(j+1))}transform(j){let pe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(j>=0&&12*(j+1)<=(this.runTransform?.length??0)))return pe;for(let Ie of[0,1,2,3])for(let ze of[0,1,2])pe[4*Ie+ze]=this.runTransform[12*j+3*Ie+ze];return pe}backside(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&1)!==0}hasNormals(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&2)!==0}}class _t extends mt{constructor(j){super(Float32Array,j)}merge(j=0){return new _t(t._Merge(this,j))}}class Ht extends mt{constructor(j){super(Float64Array,j)}merge(j=0){return new Ht(t._Merge64(this,j))}}let Gt=Symbol.for("manifold-3d.Mesh64");Ht.prototype[Gt]=!0,t.Mesh=_t,t.Mesh64=Ht,t.Manifold.prototype.getMesh=function(){return ee(this),new _t(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return ee(this),new Ht(this._GetMesh64JS())},t.ManifoldError=function(j,...pe){let Ie=t._ErrorMessage(t.status[j]?.value??-1),ze=Error.apply(this,[Ie,...pe]);ze.name=this.name="ManifoldError",this.message=ze.message,this.stack=ze.stack,this.code=j},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(z){let{points:j,offsets:pe}=Te(z);return t._OfPolygonsPacked(j,pe)},t.CrossSection.evenOdd=function(z){let{points:j,offsets:pe}=Te(z);return t._EvenOdd(j,pe)},t.CrossSection.nonZero=function(z){let{points:j,offsets:pe}=Te(z);return t._NonZero(j,pe)},t.CrossSection.square=function(...z){let j;z.length==0?j={x:1,y:1}:typeof z[0]=="number"?j={x:z[0],y:z[0]}:j=Pe(z);let pe=z[1]||!1;return t._Square(j,pe)},t.CrossSection.circle=function(z,j=0){return t._Circle(z,x(j))};function En(z){return function(...j){j.length==1&&(j=j[0]);let pe=new t.Vector_crossSection;for(let ze of j)at(ze,nt=>pe.push_back(nt));let Ie=t["_crossSection"+z](pe);return pe.delete(),Ie}}t.CrossSection.union=En("UnionN"),t.CrossSection.difference=En("DifferenceN"),t.CrossSection.intersection=En("IntersectionN");function yn(z,j){y(z,j,pe=>pe instanceof Array?{x:pe[0],y:pe[1]}:pe)}t.CrossSection.hull=function(...z){z.length==1&&(z=z[0]);let j=new t.Vector_vec2;for(let Ie of z)if(Ie instanceof et)t._crossSectionCollectVertices(j,Ie);else if(me(Ie))yn(j,[Ie]);else{let ze=me(Ie[0])?[Ie]:Ie;for(let nt of ze)yn(j,nt)}let pe=t._crossSectionHullPoints(j);return j.delete(),pe},t.CrossSection.prototype=Object.create(et.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>z=>z instanceof et});let In=t.Manifold;t.Manifold=function(z){return te(z?.[Gt]?t._FromMesh64(z):t._FromMesh(z))},t.Manifold.tetrahedron=function(){return te(t._Tetrahedron())},t.Manifold.cube=function(...z){let j;z.length==0?j={x:1,y:1,z:1}:typeof z[0]=="number"?j={x:z[0],y:z[0],z:z[0]}:j=De(z);let pe=z[1]||!1;return te(t._Cube(j,pe))},t.Manifold.cylinder=function(z,j,pe=-1,Ie=0,ze=!1){return te(t._Cylinder(z,j,pe,x(Ie),ze))},t.Manifold.sphere=function(z,j=0){return te(t._Sphere(z,x(j)))},t.Manifold.extrude=function(z,j,pe=0,Ie=0,ze=[1,1],nt=!1){return at(z,zt=>zt.extrude(j,pe,Ie,ze,nt))},t.Manifold.revolve=function(z,j=0,pe=360){return at(z,Ie=>Ie.revolve(j,pe))},t.Manifold.reserveIDs=function(z){return t._ReserveIDs(z)};function Ln(z){return function(...j){j.length==1&&(j=j[0]);let pe=new t.Vector_manifold;for(let ze of j)pe.push_back(ze);let Ie=t["_manifold"+z+"N"](pe);return pe.delete(),Ie}}t.Manifold.union=Ln("Union"),t.Manifold.difference=Ln("Difference"),t.Manifold.intersection=Ln("Intersection");function Jn(z,j,pe){return F(Ie=>function(ze){if(Ie.failed)return j-1;try{let nt=Ge(ze,"double"),zt=Ge(ze+8,"double"),bt=Ge(ze+16,"double");return z([nt,zt,bt])}catch(nt){return Ie.failed=!0,Ie.failure=nt,j-1}},"di",pe)}t.Manifold.levelSet=function(z,j,pe,Ie=0,ze=-1){let nt={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return te(Jn(z,Ie,zt=>t._LevelSet(zt,nt,pe,Ie,ze)))},t.ExecutionContext.prototype.fromMesh=function(z){return te(z?.[Gt]?this._FromMesh64(z):this._FromMesh(z))},t.ExecutionContext.prototype.levelSet=function(z,j,pe,Ie=0,ze=-1){let nt={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return te(Jn(z,Ie,zt=>this._LevelSet(zt,nt,pe,Ie,ze)))};function ti(z,j){y(z,j,pe=>pe instanceof Array?{x:pe[0],y:pe[1],z:pe[2]}:pe)}t.Manifold.hull=function(...z){z.length==1&&(z=z[0]);let j=[],pe=new t.Vector_vec3;for(let bt of z)bt instanceof In?j.push(bt):me(bt)?ti(pe,[bt]):ti(pe,bt);if(pe.size()==0){let bt=new t.Vector_manifold;y(bt,j),pe.delete();let Zt=t._manifoldHull(bt);return bt.delete(),te(Zt)}let Ie=1/0;for(let bt of j){let Zt=G(bt);if(Zt!=="NoError")throw pe.delete(),new t.ManifoldError(Zt);t._manifoldCollectVertices(pe,bt),bt._IsEmpty()||(Ie=Math.min(Ie,bt._GetPrecision()))}let ze=t._manifoldHullPoints(pe);if(pe.delete(),!isFinite(Ie)||Ie==ze._GetPrecision())return te(ze);let nt=ze._WithPrecision(Ie);ze.delete();let zt=nt._Hull();return nt.delete(),te(zt)},t.Manifold.prototype=Object.create(In.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>z=>z instanceof In}),t.triangulate=function(z,j=-1,pe=!0){let{points:Ie,offsets:ze}=Te(z),nt=t._Triangulate(Ie,ze,j,pe),zt=nt.length/3,bt=new Array(zt);for(let Zt=0,an=0;Zt<zt;Zt++,an+=3)bt[Zt]=[nt[an],nt[an+1],nt[an+2]];return bt},t.version=function(){let z=t._Version();return[z[0],z[1],z[2]]}};var l=[],c="./this.program",u=(y,x)=>{throw x},d=document.currentScript.src,f="";function p(y){return t.locateFile?t.locateFile(y,f):f+y}var g,v;if(s){var m=o("node:fs");d.startsWith("file:")&&(f=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),v=y=>{y=C(y)?new URL(y):y;var x=m.readFileSync(y);return x},g=async(y,x=!0)=>{y=C(y)?new URL(y):y;var L=m.readFileSync(y,x?void 0:"utf8");return L},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(y,x)=>{throw process.exitCode=y,x}}else if(i||r){try{f=new URL(".",d).href}catch{}r&&(v=y=>{var x=new XMLHttpRequest;return x.open("GET",y,!1),x.responseType="arraybuffer",x.send(null),new Uint8Array(x.response)}),g=async y=>{if(C(y))return new Promise((L,F)=>{var G=new XMLHttpRequest;G.open("GET",y,!0),G.responseType="arraybuffer",G.onload=()=>{if(G.status==200||G.status==0&&G.response){L(G.response);return}F(G.status)},G.onerror=F,G.send(null)});var x=await fetch(y,{credentials:"same-origin"});if(x.ok)return x.arrayBuffer();throw new Error(x.status+" : "+x.url)}}var h=console.log.bind(console),w=console.error.bind(console),M,A=!1,C=y=>y.startsWith("file://"),E,S,N,V,b,_,I,P,U,k,B,Y,q=!1;function xe(){var y=Qo.buffer;N=new Int8Array(y),b=new Int16Array(y),V=new Uint8Array(y),_=new Uint16Array(y),I=new Int32Array(y),P=new Uint32Array(y),U=new Float32Array(y),k=new Float64Array(y),B=new BigInt64Array(y),Y=new BigUint64Array(y)}function ve(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)we(t.preRun.shift());H(dt)}function ye(){q=!0,Wr.K()}function $(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ct(t.postRun.shift());H(lt)}function K(y){t.onAbort?.(y),y="Aborted("+y+")",w(y),A=!0,y+=". Build with -sASSERTIONS for more info.";var x=new WebAssembly.RuntimeError(y);throw S?.(x),x}var X;function ie(){return t.locateFile?p("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ue(y){if(y==X&&M)return new Uint8Array(M);if(v)return v(y);throw"both async and sync fetching of the wasm failed"}async function he(y){if(!M)try{var x=await g(y);return new Uint8Array(x)}catch{}return ue(y)}async function _e(y,x){try{var L=await he(y),F=await WebAssembly.instantiate(L,x);return F}catch(G){w(`failed to asynchronously prepare wasm: ${G}`),K(G)}}async function oe(y,x,L){if(!y&&!C(x)&&!s)try{var F=fetch(x,{credentials:"same-origin"}),G=await WebAssembly.instantiateStreaming(F,L);return G}catch(ee){w(`wasm streaming compile failed: ${ee}`),w("falling back to ArrayBuffer instantiation")}return _e(x,L)}function fe(){var y={a:ng};return y}async function Ee(){function y(ee,re){return Wr=ee.exports,Wr=ig(Wr),tg(Wr),xe(),Wr}function x(ee){return y(ee.instance)}var L=fe();if(t.instantiateWasm)return new Promise((ee,re)=>{t.instantiateWasm(L,(te,me)=>{ee(y(te,me))})});X??(X=ie());var F=await oe(M,X,L),G=x(F);return G}class Le{constructor(x){jd(this,"name","ExitStatus");this.message=`Program terminated with exit(${x})`,this.status=x}}var H=y=>{for(;y.length>0;)y.shift()(t)},lt=[],ct=y=>lt.push(y),dt=[],we=y=>dt.push(y);function Ge(y,x="i8"){switch(x.endsWith("*")&&(x="*"),x){case"i1":return N[y>>>0];case"i8":return N[y>>>0];case"i16":return b[y>>>1>>>0];case"i32":return I[y>>>2>>>0];case"i64":return B[y>>>3>>>0];case"float":return U[y>>>2>>>0];case"double":return k[y>>>3>>>0];case"*":return P[y>>>2>>>0];default:K(`invalid type for getValue: ${x}`)}}var Re=!0;function R(y,x,L="i8"){switch(L.endsWith("*")&&(L="*"),L){case"i1":N[y>>>0]=x;break;case"i8":N[y>>>0]=x;break;case"i16":b[y>>>1>>>0]=x;break;case"i32":I[y>>>2>>>0]=x;break;case"i64":B[y>>>3>>>0]=BigInt(x);break;case"float":U[y>>>2>>>0]=x;break;case"double":k[y>>>3>>>0]=x;break;case"*":P[y>>>2>>>0]=x;break;default:K(`invalid type for setValue: ${L}`)}}class T{constructor(x){this.excPtr=x,this.ptr=x-24}set_type(x){P[this.ptr+4>>>2>>>0]=x}get_type(){return P[this.ptr+4>>>2>>>0]}set_destructor(x){P[this.ptr+8>>>2>>>0]=x}get_destructor(){return P[this.ptr+8>>>2>>>0]}set_caught(x){x=x?1:0,N[this.ptr+12>>>0]=x}get_caught(){return N[this.ptr+12>>>0]!=0}set_rethrown(x){x=x?1:0,N[this.ptr+13>>>0]=x}get_rethrown(){return N[this.ptr+13>>>0]!=0}init(x,L){this.set_adjusted_ptr(0),this.set_type(x),this.set_destructor(L)}set_adjusted_ptr(x){P[this.ptr+16>>>2>>>0]=x}get_adjusted_ptr(){return P[this.ptr+16>>>2>>>0]}}var J=0,se=0;function be(y,x,L){y>>>=0,x>>>=0,L>>>=0;var F=new T(y);throw F.init(x,L),J=y,se++,J}var ge=()=>K(""),Ue={},Oe=y=>{for(;y.length;){var x=y.pop(),L=y.pop();L(x)}};function Be(y){return this.fromWireType(P[y>>>2>>>0])}var st={},Ae={},He={},ot=class extends Error{constructor(x){super(x),this.name="InternalError"}},$e=y=>{throw new ot(y)},Ne=(y,x,L)=>{y.forEach(te=>He[te]=x);function F(te){var me=L(te);me.length!==y.length&&$e("Mismatched type converter count");for(var Te=0;Te<y.length;++Te)ce(y[Te],me[Te])}var G=new Array(x.length),ee=[],re=0;for(let[te,me]of x.entries())Ae.hasOwnProperty(me)?G[te]=Ae[me]:(ee.push(me),st.hasOwnProperty(me)||(st[me]=[]),st[me].push(()=>{G[te]=Ae[me],++re,re===ee.length&&F(G)}));ee.length===0&&F(G)},pt=function(y){y>>>=0;var x=Ue[y];delete Ue[y];var L=x.rawConstructor,F=x.rawDestructor,G=x.fields,ee=G.map(re=>re.getterReturnType).concat(G.map(re=>re.setterArgumentType));Ne([y],ee,re=>{var te={};for(var[me,Te]of G.entries()){let Pe=re[me],De=Te.getter,je=Te.getterContext,Ze=re[me+G.length],et=Te.setter,at=Te.setterContext;te[Te.fieldName]={read:mt=>Pe.fromWireType(De(je,mt)),write:(mt,_t)=>{var Ht=[];et(at,mt,Ze.toWireType(Ht,_t)),Oe(Ht)},optional:Pe.optional}}return[{name:x.name,fromWireType:Pe=>{var De={};for(var je in te)De[je]=te[je].read(Pe);return F(Pe),De},toWireType:(Pe,De)=>{for(var je in te)if(!(je in De)&&!te[je].optional)throw new TypeError(`Missing field: "${je}"`);var Ze=L();for(je in te)te[je].write(Ze,De[je]);return Pe!==null&&Pe.push(F,Ze),Ze},readValueFromPointer:Be,destructorFunction:F}]})},We=y=>{y>>>=0;for(var x="";;){var L=V[y++>>>0];if(!L)return x;x+=String.fromCharCode(L)}},Ct=class extends Error{constructor(x){super(x),this.name="BindingError"}},W=y=>{throw new Ct(y)};function Xe(y,x,L={}){var F=x.name;if(y||W(`type "${F}" must have a positive integer typeid pointer`),Ae.hasOwnProperty(y)){if(L.ignoreDuplicateRegistrations)return;W(`Cannot register type '${F}' twice`)}if(Ae[y]=x,delete He[y],st.hasOwnProperty(y)){var G=st[y];delete st[y],G.forEach(ee=>ee())}}function ce(y,x,L={}){return Xe(y,x,L)}var Se=(y,x,L)=>{switch(x){case 1:return L?F=>N[F>>>0]:F=>V[F>>>0];case 2:return L?F=>b[F>>>1>>>0]:F=>_[F>>>1>>>0];case 4:return L?F=>I[F>>>2>>>0]:F=>P[F>>>2>>>0];case 8:return L?F=>B[F>>>3>>>0]:F=>Y[F>>>3>>>0];default:throw new TypeError(`invalid integer width (${x}): ${y}`)}},ae=function(y,x,L,F,G){y>>>=0,x>>>=0,L>>>=0,x=We(x);let ee=F===0n,re=te=>te;if(ee){let te=L*8;re=me=>BigInt.asUintN(te,me),G=re(G)}ce(y,{name:x,fromWireType:re,toWireType:(te,me)=>(typeof me=="number"&&(me=BigInt(me)),me),readValueFromPointer:Se(x,L,!ee),destructorFunction:null})};function Me(y,x,L,F){y>>>=0,x>>>=0,x=We(x),ce(y,{name:x,fromWireType:function(G){return!!G},toWireType:function(G,ee){return ee?L:F},readValueFromPointer:function(G){return this.fromWireType(V[G>>>0])},destructorFunction:null})}var Fe=y=>({count:y.count,deleteScheduled:y.deleteScheduled,preservePointerOnDelete:y.preservePointerOnDelete,ptr:y.ptr,ptrType:y.ptrType,smartPtr:y.smartPtr,smartPtrType:y.smartPtrType}),it=y=>{function x(L){return L.$$.ptrType.registeredClass.name}W(x(y)+" instance already deleted")},yt=!1,Ke=y=>{},Lt=y=>{y.smartPtr?y.smartPtrType.rawDestructor(y.smartPtr):y.ptrType.registeredClass.rawDestructor(y.ptr)},Bt=y=>{y.count.value-=1;var x=y.count.value===0;x&&Lt(y)},ln=y=>globalThis.FinalizationRegistry?(yt=new FinalizationRegistry(x=>{Bt(x.$$)}),ln=x=>{var L=x.$$,F=!!L.smartPtr;if(F){var G={$$:L};yt.register(x,G,x)}return x},Ke=x=>yt.unregister(x),ln(y)):(ln=x=>x,y),di=[],Cn=()=>{for(;di.length;){var y=di.pop();y.$$.deleteScheduled=!1,y.delete()}},bi,Mi=()=>{let y=wi.prototype;Object.assign(y,{isAliasOf(L){if(!(this instanceof wi)||!(L instanceof wi))return!1;var F=this.$$.ptrType.registeredClass,G=this.$$.ptr;L.$$=L.$$;for(var ee=L.$$.ptrType.registeredClass,re=L.$$.ptr;F.baseClass;)G=F.upcast(G),F=F.baseClass;for(;ee.baseClass;)re=ee.upcast(re),ee=ee.baseClass;return F===ee&&G===re},clone(){if(this.$$.ptr||it(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var L=ln(Object.create(Object.getPrototypeOf(this),{$$:{value:Fe(this.$$)}}));return L.$$.count.value+=1,L.$$.deleteScheduled=!1,L},delete(){this.$$.ptr||it(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),Ke(this),Bt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||it(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),di.push(this),di.length===1&&bi&&bi(Cn),this.$$.deleteScheduled=!0,this}});let x=Symbol.dispose;x&&(y[x]=y.delete)};function wi(){}var Si=(y,x)=>Object.defineProperty(x,"name",{value:y}),on={},Rn=(y,x,L)=>{if(y[x].overloadTable===void 0){var F=y[x];y[x]=function(...G){return y[x].overloadTable.hasOwnProperty(G.length)||W(`Function '${L}' called with an invalid number of arguments (${G.length}) - expects one of (${y[x].overloadTable})!`),y[x].overloadTable[G.length].apply(this,G)},y[x].overloadTable=[],y[x].overloadTable[F.argCount]=F}},$n=(y,x,L)=>{t.hasOwnProperty(y)?((L===void 0||t[y].overloadTable!==void 0&&t[y].overloadTable[L]!==void 0)&&W(`Cannot register public name '${y}' twice`),Rn(t,y,y),t[y].overloadTable.hasOwnProperty(L)&&W(`Cannot register multiple overloads of a function with the same number of arguments (${L})!`),t[y].overloadTable[L]=x):(t[y]=x,t[y].argCount=L)},zr=48,xs=57,kl=y=>{y=y.replace(/[^a-zA-Z0-9_]/g,"$");var x=y.charCodeAt(0);return x>=zr&&x<=xs?`_${y}`:y};function Ol(y,x,L,F,G,ee,re,te){this.name=y,this.constructor=x,this.instancePrototype=L,this.rawDestructor=F,this.baseClass=G,this.getActualType=ee,this.upcast=re,this.downcast=te,this.pureVirtualFunctions=[]}var D=(y,x,L)=>{for(;x!==L;)x.upcast||W(`Expected null or instance of ${L.name}, got an instance of ${x.name}`),y=x.upcast(y),x=x.baseClass;return y},Q=y=>{if(y===null)return"null";var x=typeof y;return x==="object"||x==="array"||x==="function"?y.toString():""+y};function le(y,x){if(x===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;x.$$||W(`Cannot pass "${Q(x)}" as a ${this.name}`),x.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`);var L=x.$$.ptrType.registeredClass,F=D(x.$$.ptr,L,this.registeredClass);return F}function de(y,x){var L;if(x===null)return this.isReference&&W(`null is not a valid ${this.name}`),this.isSmartPointer?(L=this.rawConstructor(),y!==null&&y.push(this.rawDestructor,L),L):0;(!x||!x.$$)&&W(`Cannot pass "${Q(x)}" as a ${this.name}`),x.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&x.$$.ptrType.isConst&&W(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);var F=x.$$.ptrType.registeredClass;if(L=D(x.$$.ptr,F,this.registeredClass),this.isSmartPointer)switch(x.$$.smartPtr===void 0&&W("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:x.$$.smartPtrType===this?L=x.$$.smartPtr:W(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:L=x.$$.smartPtr;break;case 2:if(x.$$.smartPtrType===this)L=x.$$.smartPtr;else{var G=x.clone();L=this.rawShare(L,hn.toHandle(()=>G.delete())),y!==null&&y.push(this.rawDestructor,L)}break;default:W("Unsupported sharing policy")}return L}function ne(y,x){if(x===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;x.$$||W(`Cannot pass "${Q(x)}" as a ${this.name}`),x.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),x.$$.ptrType.isConst&&W(`Cannot convert argument of type ${x.$$.ptrType.name} to parameter type ${this.name}`);var L=x.$$.ptrType.registeredClass,F=D(x.$$.ptr,L,this.registeredClass);return F}var ke=(y,x,L)=>{if(x===L)return y;if(L.baseClass===void 0)return null;var F=ke(y,x,L.baseClass);return F===null?null:L.downcast(F)},Ye={},Qe=(y,x)=>{for(x===void 0&&W("ptr should not be undefined");y.baseClass;)x=y.upcast(x),y=y.baseClass;return x},tt=(y,x)=>(x=Qe(y,x),Ye[x]),ft=(y,x)=>{(!x.ptrType||!x.ptr)&&$e("makeClassHandle requires ptr and ptrType");var L=!!x.smartPtrType,F=!!x.smartPtr;return L!==F&&$e("Both smartPtrType and smartPtr must be specified"),x.count={value:1},ln(Object.create(y,{$$:{value:x,writable:!0}}))};function gt(y){var x=this.getPointee(y);if(!x)return this.destructor(y),null;var L=tt(this.registeredClass,x);if(L!==void 0){if(L.$$.count.value===0)return L.$$.ptr=x,L.$$.smartPtr=y,L.clone();var F=L.clone();return this.destructor(y),F}function G(){return this.isSmartPointer?ft(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:x,smartPtrType:this,smartPtr:y}):ft(this.registeredClass.instancePrototype,{ptrType:this,ptr:y})}var ee=this.registeredClass.getActualType(x),re=on[ee];if(!re)return G.call(this);var te;this.isConst?te=re.constPointerType:te=re.pointerType;var me=ke(x,this.registeredClass,te.registeredClass);return me===null?G.call(this):this.isSmartPointer?ft(te.registeredClass.instancePrototype,{ptrType:te,ptr:me,smartPtrType:this,smartPtr:y}):ft(te.registeredClass.instancePrototype,{ptrType:te,ptr:me})}var rt=()=>{Object.assign(Nt.prototype,{getPointee(y){return this.rawGetPointee&&(y=this.rawGetPointee(y)),y},destructor(y){this.rawDestructor?.(y)},readValueFromPointer:Be,fromWireType:gt})};function Nt(y,x,L,F,G,ee,re,te,me,Te,Pe){this.name=y,this.registeredClass=x,this.isReference=L,this.isConst=F,this.isSmartPointer=G,this.pointeeType=ee,this.sharingPolicy=re,this.rawGetPointee=te,this.rawConstructor=me,this.rawShare=Te,this.rawDestructor=Pe,!G&&x.baseClass===void 0?F?(this.toWireType=le,this.destructorFunction=null):(this.toWireType=ne,this.destructorFunction=null):this.toWireType=de}var Xt=(y,x,L)=>{t.hasOwnProperty(y)||$e("Replacing nonexistent public symbol"),t[y].overloadTable!==void 0&&L!==void 0?t[y].overloadTable[L]=x:(t[y]=x,t[y].argCount=L)},$t=y=>mo.get(y),Wn=(y,x,L=[],F=!1)=>{var G=$t(x),ee=G(...L);function re(te){return y[0]=="p"?te>>>0:te}return re(ee)},kt=(y,x,L=!1)=>(...F)=>Wn(y,x,F,L),Je=(y,x,L=!1)=>{y=We(y);function F(){if(y.includes("p"))return kt(y,x,L);var ee=$t(x);return ee}var G=F();return typeof G!="function"&&W(`unknown function pointer with signature ${y}: ${x}`),G};class vn extends Error{}var Ft=y=>{var x=qd(y),L=We(x);return ji(x),L},On=(y,x)=>{var L=[],F={};function G(ee){if(!F[ee]&&!Ae[ee]){if(He[ee]){He[ee].forEach(G);return}L.push(ee),F[ee]=!0}}throw x.forEach(G),new vn(`${y}: `+L.map(Ft).join([", "]))};function dr(y,x,L,F,G,ee,re,te,me,Te,Pe,De,je){y>>>=0,x>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0,re>>>=0,te>>>=0,me>>>=0,Te>>>=0,Pe>>>=0,De>>>=0,je>>>=0,Pe=We(Pe),ee=Je(G,ee),te&&(te=Je(re,te)),Te&&(Te=Je(me,Te)),je=Je(De,je);var Ze=kl(Pe);$n(Ze,function(){On(`Cannot construct ${Pe} due to unbound types`,[F])}),Ne([y,x,L],F?[F]:[],et=>{var Ln;et=et[0];var at,mt;F?(at=et.registeredClass,mt=at.instancePrototype):mt=wi.prototype;var _t=Si(Pe,function(...Jn){if(Object.getPrototypeOf(this)!==Ht)throw new Ct(`Use 'new' to construct ${Pe}`);if(Gt.constructor_body===void 0)throw new Ct(`${Pe} has no accessible constructor`);var ti=Gt.constructor_body[Jn.length];if(ti===void 0)throw new Ct(`Tried to invoke ctor of ${Pe} with invalid number of parameters (${Jn.length}) - expected (${Object.keys(Gt.constructor_body).toString()}) parameters instead!`);return ti.apply(this,Jn)}),Ht=Object.create(mt,{constructor:{value:_t}});_t.prototype=Ht;var Gt=new Ol(Pe,_t,Ht,je,at,ee,te,Te);Gt.baseClass&&((Ln=Gt.baseClass).__derivedClasses??(Ln.__derivedClasses=[]),Gt.baseClass.__derivedClasses.push(Gt));var En=new Nt(Pe,Gt,!0,!1,!1),yn=new Nt(Pe+"*",Gt,!1,!1,!1),In=new Nt(Pe+" const*",Gt,!1,!0,!1);return on[y]={pointerType:yn,constPointerType:In},Xt(Ze,_t),[En,yn,In]})}var Pn=(y,x)=>{for(var L=[],F=0;F<y;F++)L.push(P[x+F*4>>>2>>>0]);return L};function po(y){for(var x=1;x<y.length;++x)if(y[x]!==null&&y[x].destructorFunction===void 0)return!0;return!1}var rn={ftfn:function(x,L,F,G,ee,re,te,me){return function(Te){var Pe=me(null,Te),De=F(G,Pe),je=re(De);return je}},ftf:function(x,L,F,G,ee,re,te){return function(){var me=F(G),Te=re(me);return Te}},tffn:function(x,L,F,G,ee,re,te){return function(){var me=te(null,this);F(G,me)}},ttfn:function(x,L,F,G,ee,re,te){return function(){var me=te(null,this),Te=F(G,me),Pe=re(Te);return Pe}},ttfnn:function(x,L,F,G,ee,re,te,me){return function(Te){var Pe=te(null,this),De=me(null,Te),je=F(G,Pe,De),Ze=re(je);return Ze}},ttfnntnnn:function(x,L,F,G,ee,re,te,me,Te,Pe,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=te(null,this),En=me(null,et),yn=Te(null,at),In=Pe(null,mt),Ln=De(null,_t),Jn=je(null,Ht),ti=F(G,Gt,En,yn,In,Ln,Jn);Ze(yn);var z=re(ti);return z}},tffnt:function(x,L,F,G,ee,re,te,me,Te){return function(Pe){var De=te(null,this),je=me(null,Pe);F(G,De,je),Te(je)}},tffnnt:function(x,L,F,G,ee,re,te,me,Te,Pe){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Te(null,je);F(G,Ze,et,at),Pe(at)}},ttfnnt:function(x,L,F,G,ee,re,te,me,Te,Pe){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Te(null,je),mt=F(G,Ze,et,at);Pe(at);var _t=re(mt);return _t}},tffnn:function(x,L,F,G,ee,re,te,me){return function(Te){var Pe=te(null,this),De=me(null,Te);F(G,Pe,De)}},tffnnn:function(x,L,F,G,ee,re,te,me,Te){return function(Pe,De){var je=te(null,this),Ze=me(null,Pe),et=Te(null,De);F(G,je,Ze,et)}},ttfnnn:function(x,L,F,G,ee,re,te,me,Te){return function(Pe,De){var je=te(null,this),Ze=me(null,Pe),et=Te(null,De),at=F(G,je,Ze,et),mt=re(at);return mt}},ttfnt:function(x,L,F,G,ee,re,te,me,Te){return function(Pe){var De=te(null,this),je=me(null,Pe),Ze=F(G,De,je);Te(je);var et=re(Ze);return et}},ttfnnnnt:function(x,L,F,G,ee,re,te,me,Te,Pe,De,je){return function(Ze,et,at,mt){var _t=te(null,this),Ht=me(null,Ze),Gt=Te(null,et),En=Pe(null,at),yn=De(null,mt),In=F(G,_t,Ht,Gt,En,yn);je(yn);var Ln=re(In);return Ln}},ftfnn:function(x,L,F,G,ee,re,te,me,Te){return function(Pe,De){var je=me(null,Pe),Ze=Te(null,De),et=F(G,je,Ze),at=re(et);return at}},ftftn:function(x,L,F,G,ee,re,te,me,Te,Pe){return function(De,je){var Ze=me(null,De),et=Te(null,je),at=F(G,Ze,et);Pe(Ze);var mt=re(at);return mt}},ftfnt:function(x,L,F,G,ee,re,te,me,Te,Pe){return function(De,je){var Ze=me(null,De),et=Te(null,je),at=F(G,Ze,et);Pe(et);var mt=re(at);return mt}},fffnn:function(x,L,F,G,ee,re,te,me,Te){return function(Pe,De){var je=me(null,Pe),Ze=Te(null,De);F(G,je,Ze)}},ttfntn:function(x,L,F,G,ee,re,te,me,Te,Pe){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Te(null,je),mt=F(G,Ze,et,at);Pe(et);var _t=re(mt);return _t}},ttfnnnn:function(x,L,F,G,ee,re,te,me,Te,Pe){return function(De,je,Ze){var et=te(null,this),at=me(null,De),mt=Te(null,je),_t=Pe(null,Ze),Ht=F(G,et,at,mt,_t),Gt=re(Ht);return Gt}},ttfntt:function(x,L,F,G,ee,re,te,me,Te,Pe,De){return function(je,Ze){var et=te(null,this),at=me(null,je),mt=Te(null,Ze),_t=F(G,et,at,mt);Pe(at),De(mt);var Ht=re(_t);return Ht}},ftfnnntn:function(x,L,F,G,ee,re,te,me,Te,Pe,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=me(null,et),En=Te(null,at),yn=Pe(null,mt),In=De(null,_t),Ln=je(null,Ht),Jn=F(G,Gt,En,yn,In,Ln);Ze(In);var ti=re(Jn);return ti}},ftfnnnnt:function(x,L,F,G,ee,re,te,me,Te,Pe,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=me(null,et),En=Te(null,at),yn=Pe(null,mt),In=De(null,_t),Ln=je(null,Ht),Jn=F(G,Gt,En,yn,In,Ln);Ze(Ln);var ti=re(Jn);return ti}},ftfnnnn:function(x,L,F,G,ee,re,te,me,Te,Pe,De){return function(je,Ze,et,at){var mt=me(null,je),_t=Te(null,Ze),Ht=Pe(null,et),Gt=De(null,at),En=F(G,mt,_t,Ht,Gt),yn=re(En);return yn}},ftfntn:function(x,L,F,G,ee,re,te,me,Te,Pe,De){return function(je,Ze,et){var at=me(null,je),mt=Te(null,Ze),_t=Pe(null,et),Ht=F(G,at,mt,_t);De(mt);var Gt=re(Ht);return Gt}},ftfntnnn:function(x,L,F,G,ee,re,te,me,Te,Pe,De,je,Ze){return function(et,at,mt,_t,Ht){var Gt=me(null,et),En=Te(null,at),yn=Pe(null,mt),In=De(null,_t),Ln=je(null,Ht),Jn=F(G,Gt,En,yn,In,Ln);Ze(En);var ti=re(Jn);return ti}},fff:function(x,L,F,G,ee,re,te){return function(){F(G)}}};function Fi(y,x,L,F){let G=[x?"t":"f",L?"t":"f",F?"t":"f"];for(let ee=x?1:2;ee<y.length;++ee){let re=y[ee],te="";re.destructorFunction===void 0?te="u":re.destructorFunction===null?te="n":te="t",G.push(te)}return G.join("")}function Vr(y,x,L,F,G,ee){var re=x.length;re<2&&W("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var te=x[1]!==null&&L!==null,me=po(x),Te=!x[0].isVoid,Pe=x[0],De=x[1],je=[y,W,F,G,Oe,Pe.fromWireType.bind(Pe),De?.toWireType.bind(De)],Ze=2;Ze<re;++Ze){var et=x[Ze];je.push(et.toWireType.bind(et))}if(!me)for(var Ze=te?1:2;Ze<x.length;++Ze)x[Ze].destructorFunction!==null&&je.push(x[Ze].destructorFunction);var at=Fi(x,te,Te,ee),mt=rn[at](...je);return Si(y,mt)}var Zn=function(y,x,L,F,G,ee){y>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0;var re=Pn(x,L);G=Je(F,G),Ne([],[y],te=>{te=te[0];var me=`constructor ${te.name}`;if(te.registeredClass.constructor_body===void 0&&(te.registeredClass.constructor_body=[]),te.registeredClass.constructor_body[x-1]!==void 0)throw new Ct(`Cannot register multiple constructors with identical number of parameters (${x-1}) for class '${te.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return te.registeredClass.constructor_body[x-1]=()=>{On(`Cannot construct ${te.name} due to unbound types`,re)},Ne([],re,Te=>(Te.splice(1,0,null),te.registeredClass.constructor_body[x-1]=Vr(me,Te,null,G,ee),[])),[]})},_s=y=>{y=y.trim();let x=y.indexOf("(");return x===-1?y:y.slice(0,x)},Bl=function(y,x,L,F,G,ee,re,te,me,Te){y>>>=0,x>>>=0,F>>>=0,G>>>=0,ee>>>=0,re>>>=0;var Pe=Pn(L,F);x=We(x),x=_s(x),ee=Je(G,ee,me),Ne([],[y],De=>{De=De[0];var je=`${De.name}.${x}`;x.startsWith("@@")&&(x=Symbol[x.substring(2)]),te&&De.registeredClass.pureVirtualFunctions.push(x);function Ze(){On(`Cannot call ${je} due to unbound types`,Pe)}var et=De.registeredClass.instancePrototype,at=et[x];return at===void 0||at.overloadTable===void 0&&at.className!==De.name&&at.argCount===L-2?(Ze.argCount=L-2,Ze.className=De.name,et[x]=Ze):(Rn(et,x,je),et[x].overloadTable[L-2]=Ze),Ne([],Pe,mt=>{var _t=Vr(je,mt,De,ee,re,me);return et[x].overloadTable===void 0?(_t.argCount=L-2,et[x]=_t):et[x].overloadTable[L-2]=_t,[]}),[]})},Ko=function(y,x,L){y>>>=0,x>>>=0,y=We(y),Ne([],[x],F=>(F=F[0],t[y]=F.fromWireType(L),[]))},Nd=[],Hr=[0,1,,1,null,1,!0,1,!1,1];function zl(y){y>>>=0,y>9&&--Hr[y+1]===0&&(Hr[y]=void 0,Nd.push(y))}var hn={toValue:y=>(y||W(`Cannot use deleted val. handle = ${y}`),Hr[y]),toHandle:y=>{switch(y){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let x=Nd.pop()||Hr.length;return Hr[x]=y,Hr[x+1]=1,x}}}},Ud={name:"emscripten::val",fromWireType:y=>{var x=hn.toValue(y);return zl(y),x},toWireType:(y,x)=>hn.toHandle(x),readValueFromPointer:Be,destructorFunction:null};function tm(y){return y>>>=0,ce(y,Ud)}var Vl=(y,x,L)=>{switch(x){case 1:return L?function(F){return this.fromWireType(N[F>>>0])}:function(F){return this.fromWireType(V[F>>>0])};case 2:return L?function(F){return this.fromWireType(b[F>>>1>>>0])}:function(F){return this.fromWireType(_[F>>>1>>>0])};case 4:return L?function(F){return this.fromWireType(I[F>>>2>>>0])}:function(F){return this.fromWireType(P[F>>>2>>>0])};default:throw new TypeError(`invalid integer width (${x}): ${y}`)}};function nm(y){return y===0?"object":y===1?"number":"string"}function im(y,x,L,F,G){y>>>=0,x>>>=0,L>>>=0,x=We(x);let ee=nm(G);switch(ee){case"object":{let Te=function(){};Te.values={},ce(y,{name:x,constructor:Te,valueType:ee,fromWireType:function(Pe){return this.constructor.values[Pe]},toWireType:(Pe,De)=>De.value,readValueFromPointer:Vl(x,L,F),destructorFunction:null}),$n(x,Te);break}case"number":{var re={};ce(y,{name:x,keysMap:re,valueType:ee,fromWireType:Te=>Te,toWireType:(Te,Pe)=>Pe,readValueFromPointer:Vl(x,L,F),destructorFunction:null}),$n(x,re),delete t[x].argCount;break}case"string":{var te={},me={},re={};ce(y,{name:x,valuesMap:te,reverseMap:me,keysMap:re,valueType:ee,fromWireType:function(Pe){return this.reverseMap[Pe]},toWireType:function(Pe,De){return this.valuesMap[De]},readValueFromPointer:Vl(x,L,F),destructorFunction:null}),$n(x,re),delete t[x].argCount;break}}}var Fd=(y,x)=>{var L=Ae[y];return L===void 0&&W(`${x} has unknown type ${Ft(y)}`),L};function rm(y,x,L){y>>>=0,x>>>=0;var F=Fd(y,"enum");switch(x=We(x),F.valueType){case"object":{var G=F.constructor,ee=Object.create(F.constructor.prototype,{value:{value:L},constructor:{value:Si(`${F.name}_${x}`,function(){})}});G.values[L]=ee,G[x]=ee;break}case"number":{F.keysMap[x]=L;break}case"string":{F.valuesMap[x]=L,F.reverseMap[L]=x,F.keysMap[x]=x;break}}}var sm=(y,x)=>{switch(x){case 4:return function(L){return this.fromWireType(U[L>>>2>>>0])};case 8:return function(L){return this.fromWireType(k[L>>>3>>>0])};default:throw new TypeError(`invalid float width (${x}): ${y}`)}},om=function(y,x,L){y>>>=0,x>>>=0,L>>>=0,x=We(x),ce(y,{name:x,fromWireType:F=>F,toWireType:(F,G)=>G,readValueFromPointer:sm(x,L),destructorFunction:null})};function am(y,x,L,F,G,ee,re,te){y>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0;var me=Pn(x,L);y=We(y),y=_s(y),G=Je(F,G,re),$n(y,function(){On(`Cannot call ${y} due to unbound types`,me)},x-1),Ne([],me,Te=>{var Pe=[Te[0],null].concat(Te.slice(1));return Xt(y,Vr(y,Pe,null,G,ee,re),x-1),[]})}var lm=function(y,x,L,F,G){y>>>=0,x>>>=0,L>>>=0,x=We(x);let ee=F===0,re=me=>me;if(ee){var te=32-8*L;re=me=>me<<te>>>te,G=re(G)}ce(y,{name:x,fromWireType:re,toWireType:(me,Te)=>Te,readValueFromPointer:Se(x,L,F!==0),destructorFunction:null})},cm=(y,x,L)=>{let F=(G,ee)=>{let re=0;return{next(){if(re>=G)return{done:!0};let te=re;return re++,{value:ee(te),done:!1}},[Symbol.iterator](){return this}}};y[Symbol.iterator]||(y[Symbol.iterator]=function(){let G=this[x]();return F(G,ee=>this[L](ee))})},um=function(y,x,L,F){y>>>=0,x>>>=0,L>>>=0,F>>>=0,L=We(L),F=We(F),Ne([],[y,x],G=>{let ee=G[0];return cm(ee.registeredClass.instancePrototype,L,F),[]})};function dm(y,x,L){y>>>=0,L>>>=0;var F=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],G=F[x];function ee(re){var te=P[re>>>2>>>0],me=P[re+4>>>2>>>0];return new G(N.buffer,me,te)}L=We(L),ce(y,{name:L,fromWireType:ee,readValueFromPointer:ee},{ignoreDuplicateRegistrations:!0})}var hm=Object.assign({optional:!0},Ud);function fm(y,x){y>>>=0,x>>>=0,ce(y,hm)}var pm=(y,x,L,F)=>{if(L>>>=0,!(F>0))return 0;for(var G=L,ee=L+F-1,re=0;re<y.length;++re){var te=y.codePointAt(re);if(te<=127){if(L>=ee)break;x[L++>>>0]=te}else if(te<=2047){if(L+1>=ee)break;x[L++>>>0]=192|te>>6,x[L++>>>0]=128|te&63}else if(te<=65535){if(L+2>=ee)break;x[L++>>>0]=224|te>>12,x[L++>>>0]=128|te>>6&63,x[L++>>>0]=128|te&63}else{if(L+3>=ee)break;x[L++>>>0]=240|te>>18,x[L++>>>0]=128|te>>12&63,x[L++>>>0]=128|te>>6&63,x[L++>>>0]=128|te&63,re++}}return x[L>>>0]=0,L-G},mm=(y,x,L)=>pm(y,V,x,L),gm=y=>{for(var x=0,L=0;L<y.length;++L){var F=y.charCodeAt(L);F<=127?x++:F<=2047?x+=2:F>=55296&&F<=57343?(x+=4,++L):x+=3}return x},kd=globalThis.TextDecoder&&new TextDecoder,Od=(y,x,L,F)=>{var G=x+L;if(F)return G;for(;y[x]&&!(x>=G);)++x;return x},vm=(y,x=0,L,F)=>{x>>>=0;var G=Od(y,x,L,F);if(G-x>16&&y.buffer&&kd)return kd.decode(y.subarray(x,G));for(var ee="";x<G;){var re=y[x++];if(!(re&128)){ee+=String.fromCharCode(re);continue}var te=y[x++]&63;if((re&224)==192){ee+=String.fromCharCode((re&31)<<6|te);continue}var me=y[x++]&63;if((re&240)==224?re=(re&15)<<12|te<<6|me:re=(re&7)<<18|te<<12|me<<6|y[x++]&63,re<65536)ee+=String.fromCharCode(re);else{var Te=re-65536;ee+=String.fromCharCode(55296|Te>>10,56320|Te&1023)}}return ee},ym=(y,x,L)=>(y>>>=0,y?vm(V,y,x,L):"");function xm(y,x){y>>>=0,x>>>=0,x=We(x);var L=!0;ce(y,{name:x,fromWireType(F){var G=P[F>>>2>>>0],ee=F+4,re;if(L)re=ym(ee,G,!0);else{re="";for(var te=0;te<G;++te)re+=String.fromCharCode(V[ee+te>>>0])}return ji(F),re},toWireType(F,G){G instanceof ArrayBuffer&&(G=new Uint8Array(G));var ee,re=typeof G=="string";re||ArrayBuffer.isView(G)&&G.BYTES_PER_ELEMENT==1||W("Cannot pass non-string to std::string"),L&&re?ee=gm(G):ee=G.length;var te=ql(4+ee+1),me=te+4;if(P[te>>>2>>>0]=ee,re)if(L)mm(G,me,ee+1);else for(var Te=0;Te<ee;++Te){var Pe=G.charCodeAt(Te);Pe>255&&(ji(te),W("String has UTF-16 code units that do not fit in 8 bits")),V[me+Te>>>0]=Pe}else V.set(G,me>>>0);return F!==null&&F.push(ji,te),te},readValueFromPointer:Be,destructorFunction(F){ji(F)}})}var Bd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,_m=(y,x,L)=>{var F=y>>>1,G=Od(_,F,x/2,L);if(G-F>16&&Bd)return Bd.decode(_.subarray(F>>>0,G>>>0));for(var ee="",re=F;re<G;++re){var te=_[re>>>0];ee+=String.fromCharCode(te)}return ee},bm=(y,x,L)=>{if(L??(L=2147483647),L<2)return 0;L-=2;for(var F=x,G=L<y.length*2?L/2:y.length,ee=0;ee<G;++ee){var re=y.charCodeAt(ee);b[x>>>1>>>0]=re,x+=2}return b[x>>>1>>>0]=0,x-F},Mm=y=>y.length*2,wm=(y,x,L)=>{for(var F="",G=y>>>2,ee=0;!(ee>=x/4);ee++){var re=P[G+ee>>>0];if(!re&&!L)break;F+=String.fromCodePoint(re)}return F},Sm=(y,x,L)=>{if(x>>>=0,L??(L=2147483647),L<4)return 0;for(var F=x,G=F+L-4,ee=0;ee<y.length;++ee){var re=y.codePointAt(ee);if(re>65535&&ee++,I[x>>>2>>>0]=re,x+=4,x+4>G)break}return I[x>>>2>>>0]=0,x-F},Em=y=>{for(var x=0,L=0;L<y.length;++L){var F=y.codePointAt(L);F>65535&&L++,x+=4}return x};function Am(y,x,L){y>>>=0,x>>>=0,L>>>=0,L=We(L);var F,G,ee;x===2?(F=_m,G=bm,ee=Mm):(F=wm,G=Sm,ee=Em),ce(y,{name:L,fromWireType:re=>{var te=P[re>>>2>>>0],me=F(re+4,te*x,!0);return ji(re),me},toWireType:(re,te)=>{typeof te!="string"&&W(`Cannot pass non-string to C++ string type ${L}`);var me=ee(te),Te=ql(4+me+x);return P[Te>>>2>>>0]=me/x,G(te,Te+4,me+x),re!==null&&re.push(ji,Te),Te},readValueFromPointer:Be,destructorFunction(re){ji(re)}})}function Tm(y,x,L,F,G,ee){y>>>=0,x>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0,Ue[y]={name:We(x),rawConstructor:Je(L,F),rawDestructor:Je(G,ee),fields:[]}}function Cm(y,x,L,F,G,ee,re,te,me,Te){y>>>=0,x>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0,re>>>=0,te>>>=0,me>>>=0,Te>>>=0,Ue[y].fields.push({fieldName:We(x),getterReturnType:L,getter:Je(F,G),getterContext:ee,setterArgumentType:re,setter:Je(te,me),setterContext:Te})}var Rm=function(y,x){y>>>=0,x>>>=0,x=We(x),ce(y,{isVoid:!0,name:x,fromWireType:()=>{},toWireType:(L,F)=>{}})};function Pm(y,x){y>>>=0,x>>>=0,y=hn.toValue(y),x=hn.toValue(x),y.set(x)}var Hl=[],Im=y=>{var x=Hl.length;return Hl.push(y),x},Lm=(y,x)=>{for(var L=new Array(y),F=0;F<y;++F)L[F]=Fd(P[x+F*4>>>2>>>0],`parameter ${F}`);return L},Dm=(y,x,L)=>{var F=[],G=y(F,L);return F.length&&(P[x>>>2>>>0]=hn.toHandle(F)),G},Nm={},zd=y=>{var x=Nm[y];return x===void 0?We(y):x},Um=function(y,x,L){x>>>=0;var F=8,[G,...ee]=Lm(y,x),re=G.toWireType.bind(G),te=ee.map(De=>De.readValueFromPointer.bind(De));y--;var me=new Array(y),Te=(De,je,Ze,et)=>{for(var at=0,mt=0;mt<y;++mt)me[mt]=te[mt](et+at),at+=F;var _t;switch(L){case 0:_t=hn.toValue(De).apply(null,me);break;case 2:_t=Reflect.construct(hn.toValue(De),me);break;case 3:_t=me[0];break;case 1:_t=hn.toValue(De)[zd(je)](...me);break}return Dm(re,Ze,_t)},Pe=`methodCaller<(${ee.map(De=>De.name)}) => ${G.name}>`;return Im(Si(Pe,Te))};function Fm(y,x){return y>>>=0,x>>>=0,y=hn.toValue(y),x=hn.toValue(x),y==x}function km(y,x){return y>>>=0,x>>>=0,y=hn.toValue(y),x=hn.toValue(x),hn.toHandle(y[x])}function Om(y){y>>>=0,y>9&&(Hr[y+1]+=1)}function Bm(y,x,L,F,G){return y>>>=0,x>>>=0,L>>>=0,F>>>=0,G>>>=0,Hl[y](x,L,F,G)}function zm(y){return y>>>=0,hn.toHandle(zd(y))}function Vm(){return hn.toHandle({})}function Hm(y){y>>>=0;var x=hn.toValue(y);Oe(x),zl(y)}function Gm(y,x,L){y>>>=0,x>>>=0,L>>>=0,y=hn.toValue(y),x=hn.toValue(x),L=hn.toValue(L),y[x]=L}var Wm=()=>4294901760,qm=(y,x)=>Math.ceil(y/x)*x,Xm=y=>{var x=Qo.buffer.byteLength,L=(y-x+65535)/65536|0;try{return Qo.grow(L),xe(),1}catch{}};function jm(y){y>>>=0;var x=V.length,L=Wm();if(y>L)return!1;for(var F=1;F<=4;F*=2){var G=x*(1+.2/F);G=Math.min(G,y+100663296);var ee=Math.min(L,qm(Math.max(y,G),65536)),re=Xm(ee);if(re)return!0}return!1}var Ym=(y,x)=>{if(Gr)for(var L=y;L<y+x;L++){var F=$t(L);F&&Gr.set(F,L)}},Gr,$m=y=>(Gr||(Gr=new WeakMap,Ym(0,mo.length)),Gr.get(y)||0),Gl=[],Zm=()=>Gl.length?Gl.pop():mo.grow(1),Wl=(y,x)=>mo.set(y,x),Vd=y=>{let x=y.length;return[x%128|128,x>>7,...y]},Jm={i:127,p:127,j:126,f:125,d:124,e:111},Hd=y=>Vd(Array.from(y,x=>{var L=Jm[x];return L})),Km=(y,x)=>{var L=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Vd([1,96,...Hd(x.slice(1)),...Hd(x[0]==="v"?"":x[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),F=new WebAssembly.Module(L),G=new WebAssembly.Instance(F,{e:{f:y}}),ee=G.exports.f;return ee},Gd=(y,x)=>{var L=$m(y);if(L)return L;var F=Zm();try{Wl(F,y)}catch(ee){if(!(ee instanceof TypeError))throw ee;var G=Km(y,x);Wl(F,G)}return Gr.set(y,F),F},Wd=y=>{Gr.delete($t(y)),Wl(y,null),Gl.push(y)};if(Mi(),rt(),t.noExitRuntime&&(Re=t.noExitRuntime),t.print&&(h=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Gd,t.removeFunction=Wd;var qd,ql,ji,Qm,eg,Qo,mo;function tg(y){qd=y.L,ql=y.N,ji=y.O,Qm=Qo=y.J,eg=mo=y.M}var ng={q:be,C:ge,l:pt,x:ae,F:Me,i:dr,k:Zn,a:Bl,I:Ko,D:tm,A:im,z:rm,w:om,c:am,j:lm,n:um,d:dm,o:fm,E:xm,s:Am,m:Tm,h:Cm,G:Rm,r:Pm,g:Um,b:zl,p:Fm,H:km,y:Om,f:Bm,t:zm,u:Vm,e:Hm,v:Gm,B:jm};function ig(y){y=Object.assign({},y);var x=F=>G=>F(G)>>>0,L=F=>()=>F()>>>0;return y.L=x(y.L),y.N=x(y.N),y._emscripten_stack_alloc=x(y._emscripten_stack_alloc),y.emscripten_stack_get_current=L(y.emscripten_stack_get_current),y}function rg(){ve();function y(){t.calledRun=!0,!A&&(ye(),E?.(t),t.onRuntimeInitialized?.(),$())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),y()},1)):y()}var Wr;return Wr=await Ee(),rg(),q?e=t:e=new Promise((y,x)=>{E=y,S=x}),e}var Up=vb;function Fp(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new Z,new Z,new Z],s=new Z,o=new Z,a=new Z,l=new Z;function c(v){let m=~~(v.x*i),h=~~(v.y*i),w=~~(v.z*i);return`${m},${h},${w}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,f={};for(let v=0,m=d.count/3;v<m;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),M=r[1].fromBufferAttribute(d,h+1),A=r[2].fromBufferAttribute(d,h+2);s.subVectors(A,M),o.subVectors(w,M);let C=new Z().crossVectors(s,o).normalize();for(let E=0;E<3;E++){let S=r[E],N=c(S);N in f||(f[N]=[]),f[N].push(C)}}let p=new Float32Array(d.count*3),g=new _n(p,3,!1);for(let v=0,m=d.count/3;v<m;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),M=r[1].fromBufferAttribute(d,h+1),A=r[2].fromBufferAttribute(d,h+2);s.subVectors(A,M),o.subVectors(w,M),a.crossVectors(s,o).normalize();for(let C=0;C<3;C++){let E=r[C],S=c(E),N=f[S];l.set(0,0,0);for(let V=0,b=N.length;V<b;V++){let _=N[V];a.dot(_)>t&&l.add(_)}l.normalize(),g.setXYZ(h+C,l.x,l.y,l.z)}}return u.setAttribute("normal",g),u}var wl=class extends eo{constructor(){super();let e=new us;e.deleteAttribute("uv");let t=new Lr({side:Vn}),i=new Lr,r=new ml(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new qt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new qt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new qt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new qt(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new qt(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new qt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new qt(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new qt(e,co(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new qt(e,co(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new qt(e,co(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new qt(e,co(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new qt(e,co(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let h=new qt(e,co(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function co(n){let e=new li;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,o("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,d=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&c.stopImmediatePropagation(),!!d){if(c.type==="pointermove"){if(!i&&Math.hypot(c.clientX-d.start.clientX,c.clientY-d.start.clientY)>7){if(!r&&Math.abs(c.clientX-d.start.clientX)>1.4*Math.abs(c.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&c.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",c)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let c of e.values())c.sent&&o("pointercancel",c.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:l,begin:c,drag:u,finish:d,interrupt:f,pan:p=!0,anchor:g,direction:v=1}={}){let m=(K,X,ie)=>Math.max(X,Math.min(K,ie)),h=e.active,w=!1,M,A,C,E=0,S=0,N,V=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function _(){E||(E=requestAnimationFrame(()=>{E=0,t()}))}function I(K,X){if(!p)return;let ie=n.clientWidth,ue=n.clientHeight;e.panX=m(e.panX+K,-ie*.95,ie*.95),e.panY=m(e.panY+X,-ue*.95,ue*.95)}function P(K,X,ie){let ue=n.getBoundingClientRect(),he=m(K,i,r),_e=he/e.magnify,[oe,fe]=g?.()||[ue.width/2,ue.height/2];I((X-ue.left-oe-e.panX)*(1-_e),(ie-ue.top-fe-e.panY)*(1-_e)),e.magnify=he}function U(){clearTimeout(N),cancelAnimationFrame(S),S=0,e.wheeling=!1}e.cancelCamera=U;function k(){let[K,X]=h.values();return{x:(K.x+X.x)/2,y:(K.y+X.y)/2,d:Math.hypot(K.x-X.x,K.y-X.y)}}function B(){C!=null&&d?.(C),C=null}function Y(){U(),B(),w=!1,h.clear(),A=M=null,n.style.cursor=V()?"move":"grab",_()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",K=>{if(!(K.button===2||h.size>=2)){if(U(),f?.(),K.pointerType!=="touch"&&n.setPointerCapture(K.pointerId),h.set(K.pointerId,{x:K.clientX,y:K.clientY}),n.style.cursor="grabbing",h.size===2){w=!0,M=A=null,B(),n.dispatchEvent(new Event("panning"));return}M={x:K.clientX,y:K.clientY,t:K.timeStamp,button:K.button},!V()&&K.button===0&&(C=c?.(K))}}),n.addEventListener("pointermove",K=>{let X=h.get(K.pointerId);if(!X)return;let ie=h.size===2?k():null,ue=K.clientX,he=K.clientY,_e=ue-X.x,oe=he-X.y;if(h.set(K.pointerId,{x:ue,y:he}),w){if(!ie)return;let fe=k();I(fe.x-ie.x,fe.y-ie.y),ie.d>=10&&fe.d>=10&&P(e.magnify*fe.d/ie.d,fe.x,fe.y)}else{if(!M)return;Math.hypot(ue-M.x,he-M.y)>5&&(M.moved=!0,A=null);let fe=V()||M.button===1,Ee=fe?null:a?.();if(C!=null&&!fe){u?.(C,_e,oe,K);return}if(Ee&&Ee!=="camera"){let Le=document.querySelector('[data-joint="'+Ee+'"]');Le&&(Le.value=String(+Le.value+(_e-oe)*.5),Le.dispatchEvent(new Event("input",{bubbles:!0})))}else if(p&&(fe||K.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),I(_e,oe);else{let Le=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*_e*Le,e.pitch=m(e.pitch+oe*Le,s,o)}}_()});function q(K){h.delete(K.pointerId)&&(!w&&M&&!M.moved&&M.button===0&&K.type==="pointerup"&&K.timeStamp-M.t<260&&Math.hypot(K.clientX-M.x,K.clientY-M.y)<7?A&&K.timeStamp-A.t<320&&Math.hypot(M.x-A.x,M.y-A.y)<24?(l?.(),A=null):A=M:A=null,M=null,B(),h.size||(w=!1,n.style.cursor=V()?"move":"grab"),_())}for(let K of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(K,q);window.addEventListener("blur",Y);let xe,ve,ye;function $(){let K=Math.log(xe/e.magnify),X=b()||Math.abs(K)<.002;P(X?xe:e.magnify*Math.exp(.46*K),ve,ye),S=X?0:requestAnimationFrame($),t()}return n.addEventListener("wheel",K=>{if(K.preventDefault(),h.size)return;f?.();let X=K.deltaY*(K.deltaMode===1?16:K.deltaMode===2?n.clientHeight:1);xe=m((S?xe:e.magnify)*Math.exp(-m(X,-300,300)*.0015),i,r),ve=K.clientX,ye=K.clientY,S||(S=requestAnimationFrame($)),e.wheeling=!0,clearTimeout(N),N=setTimeout(()=>{e.wheeling=!1,_()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(_),e.observer.observe(n)):window.addEventListener("resize",_),e};function kp(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var Un=n=>new Z(...n),Sw=new Z(0,1,0),Ew=2*Math.PI,Sl=(n,e,t)=>Math.max(e,Math.min(n,t));function Op(n,e,t,i,r,s,o){let a=Xr(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/i;for(let[d,f,p]of a){if(f<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:v}of n){let m=new Float32Array(g.length);for(let h=0;h<g.length;h+=3)m[h]=(g[h]-g[h+1]*d/f-r)*u+t/2,m[h+1]=(g[h+2]-g[h+1]*p/f-s)*u+t/2;for(let h=0;h<v.length;h+=3){let w=3*v[h],M=3*v[h+1],A=3*v[h+2];m[w+1]>m[M+1]&&([w,M]=[M,w]),m[M+1]>m[A+1]&&([M,A]=[A,M]),m[w+1]>m[M+1]&&([w,M]=[M,w]);let C=m[w+1],E=m[M+1],S=m[A+1];if(!(S<=0||C>=t||C===S))for(let N=Math.max(0,Math.ceil(C-.5));N<Math.min(t,S-.5);N++){let V=N+.5,b=V<E?w:M,_=V<E?M:A,I=m[w]+(V-C)*(m[A]-m[w])/(S-C),P=m[b]+(V-m[b+1])*(m[_]-m[b])/(m[_+1]-m[b+1]),U=Math.max(0,Math.ceil(Math.min(I,P)-.5)),k=Math.min(t,Math.ceil(Math.max(I,P)-.5));U<k&&c.fill(1,N*t+U,N*t+k)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function Al(n,e=.34,t=.76){return new Lr({color:n,roughness:e,metalness:t,side:Dn})}function Sd(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function El(n,e,t,i){let r=new qt(e,t);return r.position.copy(Un(i)),n.add(r),r}function yb(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var Bp=Al(13145420,.28,.85),zp=(n=8369062)=>new dl({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Dn});function Vp(n){let e=new eo,t=new Ks(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new al({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let we=new wl,Ge=new Qs(i);e.environment=Ge.fromScene(we,.04).texture,we.dispose(),Ge.dispose(),e.environmentIntensity=.75,i.toneMapping=sd,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new fl(16775404,9008482,.9),o=new Ho(16770747,3),a=new Ho(13891327,2.4);a.position.set(-1,1,-2);let l=new Vi,c=new Vi,u=new Vi;e.add(l,c,u,s,o,a);let d=document.createElement("canvas");d.width=d.height=1024;let f=new zo(d);f.colorSpace=oi;let p=new li({map:f,side:Dn,toneMapped:!1});f.anisotropy=8;let g=Al(8873025),v=new li({map:f,side:Dn,toneMapped:!1,color:13816530}),m,h,w,M=0,A=!1,C=document.createElement("canvas"),E=C.getContext("2d"),S=n.clientWidth<500?1152:1536,N=S;C.width=C.height=N;let V=new zo(C);V.colorSpace=oi,V.anisotropy=4;let b=El(e,new Js(1,1),new li({map:V,toneMapped:!1,side:Dn}),[0,0,0]);b.rotation.x=-Math.PI/2,e.background=new Mt(1449504);let _=kp(n,dt),I=new gl(l,14920258);I.visible=!1,e.add(I);let P=-1,U=-1;function k(we){if(we===U)return;U=we;let Ge=[l,h,c][we];I.visible=!!Ge,Ge&&I.setFromObject(Ge),dt()}n.addEventListener("part",we=>k(we.detail<0?P:we.detail)),n.addEventListener("pick",we=>{P=we.detail,k(P)}),n.addEventListener("pointerleave",()=>k(P)),n.addEventListener("pointermove",we=>{if(we.buttons||we.pointerType!=="mouse")return;let Ge=n.getBoundingClientRect(),Re=new fs;Re.setFromCamera(new Dt(2*(we.clientX-Ge.left)/Ge.width-1,1-2*(we.clientY-Ge.top)/Ge.height),t);let R=Re.intersectObjects([l,h,c].filter(T=>T?.visible),!0)[0]?.object;for(;R&&![l,h,c].includes(R);)R=R.parent;k(R?[l,h,c].indexOf(R):P)});let B;n.addEventListener("pointerdown",we=>B=_.active.size>1?null:[we.clientX,we.clientY]),n.addEventListener("pointerup",we=>{if(!B||Math.hypot(we.clientX-B[0],we.clientY-B[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Ge=n.getBoundingClientRect(),Re=new fs;Re.setFromCamera(new Dt(2*(we.clientX-Ge.left)/Ge.width-1,1-2*(we.clientY-Ge.top)/Ge.height),t);let R=Re.intersectObjects([l,h,c].filter(T=>T?.visible),!0)[0];R&&n.dispatchEvent(new CustomEvent("pick",{detail:R.object===h?1:R.object.parent===l?0:2}))});let Y,q,xe,ve,ye,$="scene",K=[],X=new Z,ie=150,ue,he,_e,oe,fe=!1,Ee,Le=12683846,H=1516327;function lt(we,Ge,Re){xe=we,ve=Ge,Ee=Re,Sd(l);let R=new Nn;R.setAttribute("position",new _n(Ge.points,3)),R.setIndex(new _n(Ge.indices,1));let T=R.toNonIndexed();T.computeVertexNormals(),R.dispose();let J=new Mt(Re),se=[],be=T.attributes.position;for(let Ue=0;Ue<be.count;Ue+=3){let Oe=we.planar||[Ue,Ue+1,Ue+2].every(st=>Math.hypot(be.getY(st),be.getZ(st))>we.radius*.998)||[Ue,Ue+1,Ue+2].every(st=>Math.abs(be.getX(st))>we.length/2-.001)||[Ue,Ue+1,Ue+2].every(st=>be.getY(st)<.001),Be=J.clone().multiplyScalar(Oe?1.38:.055);for(let st=0;st<3;st++)se.push(Be.r,Be.g,Be.b)}T.setAttribute("color",new un(se,3));let ge=Al(16777215,.34,.54);ge.vertexColors=!0,ge.envMapIntensity=.48,El(l,T,ge,[0,0,0]),we.planar&&(T.userData.assembled=be.array.slice())}function ct(we,Ge,Re,R){(Ge!==ve||Ee!==R.finish)&&lt(we,Ge,R.finish),ye=Re,ye.references=R.references,$=R.view,_.fixed=$==="shadow"||$==="sun",fe=R.explode,Sd(u);let T=we.radius,J=we.length,se=[[1,0,0],[0,1,0],[0,0,1]].map(ae=>Un(Re.forward(ae)));l.quaternion.setFromRotationMatrix(new Jt().makeBasis(...se));let be=se[0].y>=0?-1:1,ge=Math.min(...[0,1].map(ae=>ae*se[1].y))-Math.abs(se[2].y),Ue=JSON.stringify([R.receiver,se,J]);if(A=R.follow,w!==Ue&&(h&&e.remove(h),m?.dispose(),h=null,m=Ml(R.receiver,we,Re),w=Ue,m)){let ae=Fe=>Re.inverse(Fe);(m.vertices.some(Fe=>{let[it,yt,Ke]=ae(Fe);return Math.abs(it)<J/2&&yt>=0&&Math.hypot(yt,Ke)<T})||R.receiver.r<=T&&["coax","spiral"].includes(R.receiver.kind))&&(m.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),h=new qt(m.g,R.receiver.back?[p,v,R.receiver.material==="Cer\xE1mica"?Bp:v]:R.receiver.material===Ur?[p,v,v]:R.receiver.material==="Cer\xE1mica"?[p,zp(16183524),Bp]:[p,g,g]),e.add(h),g.color.set({Cer\u00E1mica:16183524,[ao]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[Ur]:1317146}[R.receiver.material]),g.transparent=p.transparent=R.receiver.finish==="Transl\xFAcido"&&!R.receiver.back,g.opacity=p.opacity=g.transparent?.65:1,g.roughness=R.receiver.finish==="Mate"?.84:.32,g.metalness=["Cer\xE1mica",ao].includes(R.receiver.material)?.05:.52}let Oe=JSON.stringify([we.planar,we.separation,we.curved,we.arc,we.bend,we.edge,se,J,T,R.post,R.gap,R.lift,R.lat,R.polar.forward([1,0,0]),R.polar.forward([0,1,0]),R.receiver,R.mounts,R.indexAngle,fe]);if(Oe!==q){Sd(c);let ae=Mp(R.polar),Me=(Fe,it)=>wp(bd(R.lib,we,R.gap,R.post+R.lift+Fe,0,ae.lat,!1,ae.index,it),we,Re,R.polar,ae.lat,ae.turn);Y=Sp(R.lib,we,Re,m,ve,Me,R.mounts),m&&R.mounts&&(Y.arms?Y.mountError:Y.mounts?.length!==2)&&(m.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let Fe of Y.parts){let it=new Nn;it.setAttribute("position",new un(Fe.mesh.vertices.flat(),3)),it.setIndex(Fe.mesh.faces.flat());let yt=Fe.smooth?Fp(it,.7):it.toNonIndexed();Fe.smooth||yt.computeVertexNormals(),yt!==it&&it.dispose();let Ke={Lat\u00F3n:Le,Aluminio:2372408,"Resina opaca":2372408,[ao]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[Fe.material]||H;El(c,yt,Fe.material==="Cer\xE1mica"?zp():Al(Ke),Fe.dir.map(Lt=>fe?Lt*(Fe.name==="16-soporte"?T*1.5+30:9):0))}q=Oe}let Be=Un([0,Y.H+8,0]);c.position.copy(Be),he=Be.clone().add(Un(Y.center));let st=he.y;if(l.position.copy(he),h){h.position.copy(he);let ae=Y.parts.find(Me=>Me.name==="16-soporte")?.dir;fe&&ae?h.position.addScaledVector(Un(ae),T*1.5):fe&&(h.position.z+=T*2)}if(we.planar){let ae=l.children[0].geometry,Me=ae.attributes.position;if(ae.userData.expanded!==fe){let Fe=ae.userData.assembled;for(let it=1;it<Fe.length;it+=3)Me.array[it]=Fe[it]+(fe&&it>=3*ve.split?T*.7:0);Me.needsUpdate=!0,ae.computeBoundingSphere(),ae.userData.expanded=fe}}else fe&&l.position.addScaledVector(se[0],10);if(o.position.copy(Un(Re.world)).multiplyScalar(200),o.intensity=Re.alt>0?3.5:0,e.updateMatrixWorld(!0),K=[...l.children,...c.children].map(yb),h){let ae=h.geometry.attributes.position.clone().applyMatrix4(h.matrixWorld).array;K.push({points:ae,indices:h.geometry.index.array,color:g.color,wall:!0}),Lp(m,K,Re,he,d,R.fast,Md(we,Re,he)),f.needsUpdate=!0}if(h&&A&&_.auto&&$==="scene"&&Re.alt>0&&!we.seasonal){let ae=Un(Re.world).addScaledVector(se[0],-Un(Re.world).dot(se[0])).normalize(),Me=Re.world[2]>0?-1:1;M=R.fast&&M?Sl(Me,M-.12,M+.12):Me;let Fe=ae.applyAxisAngle(se[0],48*M*Math.PI/180);R.receiver.back?Fe.copy(Un(Re.world)).addScaledVector(se[0],-Un(Re.world).dot(se[0])).normalize().negate():Fe.y+=.35,Fe.normalize(),_.yaw=Math.atan2(Fe.x,Fe.z),_.pitch=Sl(Math.asin(Fe.y),R.receiver.back?.2:.3,1.3)}let Ae=Un(Re.world),He=ae=>ae.clone().addScaledVector(Ae,-ae.y/Ae.y);ue=Re.alt>.5?He(he):new Z;let ot=new gi;for(let ae of[he,ue,new Z,Be])ot.expandByPoint(ae);let $e=new gi;for(let ae of[-J/2,J/2])for(let Me of[-T,T]){let Fe=he.clone().addScaledVector(se[0],ae).addScaledVector(se[2],Me);ot.expandByPoint(Fe),ot.expandByPoint(Fe.clone().addScaledVector(se[1],T)),Re.alt>2&&$e.expandByPoint(He(Fe))}Re.alt>2&&ot.union($e),X=ot.getCenter(new Z);let Ne=ot.getSize(new Z);if(ie=Math.max(Ne.x,Ne.z,Ne.y,J)*1.09,$==="detail"&&(X=he.clone().addScaledVector(se[1],T*.4),ie=J*1.1),$==="shadow"&&Re.alt>2){X=ue.clone();let ae=$e.getSize(new Z);ie=Math.max(ae.x,ae.z,T*2)*1.12}if(oe=X.clone(),oe.y=0,_e=ie*2.45,$==="scene"&&(X=he.clone().multiplyScalar(.5),ie=Math.max(J*2,st*2),oe=X.clone(),oe.y=0,_e=Math.max(ie*3.2,...Re.references.filter(ae=>ae.alt>=12).map(ae=>2.35*(st+J/2+T)/ae.world[1]))),$==="scene"&&A&&!h&&Re.alt>0&&(oe.copy(ue).multiplyScalar(.5),oe.y=0,_e=Math.max(_e,2.4*ue.length()+J*2),ie=Math.max(ie,ue.length())),$==="scene"&&h&&(_e=Math.max(_e,Math.max(...m.vertices.map(ae=>Un(ae).length()))*3)),R.rays&&Re.alt>0&&!fe){let ae=0,Me=0;for(let Fe of we.cells){let it=mr(we,Fe,Re.local);if(it.open?ae>=16:Me>=5)continue;it.open?ae++:Me++;let yt=he.clone().add(Un(Re.forward([Fe.x,Fe.y||0,Fe.z]))),Ke=it.open&&m?.trace(yt.clone().sub(he),Ae.clone().negate()),Lt=Ke?Ke.point.clone().add(he):it.open?He(yt):yt,Bt=yt.clone().addScaledVector(Ae,it.open?T*2.35:it.end/Math.max(.001,Re.local[1])),ln=new Bo(new Nn().setFromPoints([Bt,Lt]),new to({color:it.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ln.renderOrder=5,u.add(ln),it.open&&El(u,new ul(.31,8,6),new li({color:16757557}),Lt)}}let pt=R.fast;N=pt?Math.round(S*2/3):S,C.width!==N&&(V.dispose(),C.width=C.height=N);let We=pt?1:7,Ct=Re.alt>0?Op(K,Re.world,N,_e,oe.x,oe.z,We):null,W=Re.alt>0&&!h?Op([Md(we,Re,he)],Re.world,N,_e,oe.x,oe.z,1):null,Xe=E.createImageData(N,N),ce=Xe.data,Se=327;for(let ae=0;ae<N*N;ae++){let Me=ae%N/N-.5,Fe=Math.floor(ae/N)/N-.5;Se=Se*16807%2147483647;let it=(Se/2147483647*7-3.5)*Sl((.5-Math.max(Math.abs(Me),Math.abs(Fe)))*22,0,1),yt=Ct?1-Ct[ae]/We:0,Ke=(Ct?1:0)+Sl((.5-Math.max(Math.abs(Me),Math.abs(Fe)))*22,0,1)*(yt-(Ct?1:0)+.012*Math.sin(75*Me+12*Fe)),Lt=W?.[ae]?Nr.signal:Nr.table;for(let Bt=0;Bt<3;Bt++)ce[4*ae+Bt]=Nr.shadow[Bt]+(Lt[Bt]-Nr.shadow[Bt])*Ke+it*.35;ce[4*ae+3]=255}return E.putImageData(Xe,0,0),V.wrapS=V.wrapT=ir,b.position.copy(oe),b.scale.set(_e,_e,1),e.background.set(Re.alt>0?1777697:790545),V.needsUpdate=!0,dt(),{receptor:m,height:st,check:m&&!R.fast?lo(m,we,Re):null}}function dt(){if(I.visible&&[l,h,c][U]&&I.setFromObject([l,h,c][U]),!xe||!n.clientWidth||!n.clientHeight)return;if($==="flat"&&m){let $e=document.getElementById("unfold");$e.width=d.width,$e.height=d.height;let Ne=$e.getContext("2d");m.o.back&&Ne.setTransform(-1,0,0,1,d.width,0),Ne.drawImage(d,0,0),$e.style.aspectRatio=m.width+"/"+m.height;return}let we=n.clientWidth,Ge=n.clientHeight,Re=we/Ge,{yaw:R,pitch:T}=_,J=new Z(Math.sin(R)*Math.cos(T),Math.sin(T),Math.cos(R)*Math.cos(T));$==="shadow"&&J.set(0,1,1e-5),$==="sun"&&(J=Un(ye.world)),b.visible=$!=="sun",t.up.set(0,1,0),$==="shadow"&&t.up.set(...xe.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(X).addScaledVector(J,ie*3),t.lookAt(X),t.updateMatrixWorld();let se=new gi,be=new Z,ge=Un(ye.world),Ue=$e=>se.expandByPoint($e.clone().applyMatrix4(t.matrixWorldInverse));for(let $e of K.slice(0,$==="detail"||$==="shadow"?1:K.length)){let Ne=$e.points;for(let pt=0;pt<Ne.length;pt+=3)be.fromArray(Ne,pt),$!=="shadow"&&Ue(be),$==="scene"&&A&&!h&&ye.alt>2&&Ue(be.clone().addScaledVector(ge,-be.y/ge.y)),$==="shadow"&&ye.alt>2&&Ue(be.addScaledVector(ge,-be.y/ge.y))}if($==="scene"&&!h)for(let $e of A?[ye]:ye.references.slice(0,1)){if($e.alt<=(A?0:12))continue;let Ne=Un($e.world),pt=K[0].points;for(let We=0;We<pt.length;We+=3)be.fromArray(pt,We),Ue(be.addScaledVector(Ne,-be.y/Math.max(Ne.y,.045)))}se.isEmpty()&&Ue(X);let Oe=se.getSize(new Z),Be=se.getCenter(new Z),st=2*Math.min(48,we*.15),Ae=globalThis.solarFrame(we-st,Ge,Oe.x,Math.max(xe.radius*1.6,Oe.y),1.12)/_.magnify,He=Be.x-_.panX*Ae/Ge,ot=Be.y+_.panY*Ae/Ge;if(Object.assign(t,{left:He-Ae*Re/2,right:He+Ae*Re/2,top:ot+Ae/2,bottom:ot-Ae/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),h&&(h.visible=$!=="shadow"),l.visible=c.visible=$!=="shadow",u.visible=$==="scene",i)i.setPixelRatio(_.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(we,Ge,!1),i.render(e,t);else{n.width=we,n.height=Ge;let $e=ae=>{let Me=ae.project(t);return[(1+Me.x)*we/2,(1-Me.y)*Ge/2,Me.z]},Ne=(ae,Me)=>$e(oe.clone().add(new Z(ae,0,Me))),[pt,We]=Ne(-_e/2,-_e/2),[Ct,W]=Ne(_e/2,-_e/2),[Xe,ce]=Ne(-_e/2,_e/2);if(r.fillStyle=ye.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,we,Ge),r.save(),r.setTransform(Ct-pt,W-We,Xe-pt,ce-We,pt,We),b.visible&&r.drawImage(C,0,0,1,1),r.restore(),$==="shadow")return;let Se=[];for(let{points:ae,indices:Me,color:Fe,wall:it}of K){let yt=[];for(let Ke=0;Ke<ae.length;Ke+=3)yt.push($e(new Z().fromArray(ae,Ke)));for(let Ke=0;Ke<Me.length;Ke+=3){let[Lt,Bt,ln]=[yt[Me[Ke]],yt[Me[Ke+1]],yt[Me[Ke+2]]];if((Bt[0]-Lt[0])*(ln[1]-Lt[1])>(ln[0]-Lt[0])*(Bt[1]-Lt[1]))continue;let di=new nr(...[0,1,2].map(Cn=>new Z().fromArray(ae,Me[Ke+Cn]*3))).getNormal(new Z);if(it&&Ke<m.inner.length*3){let Cn=m.g.attributes.uv,bi=[Me[Ke],Me[Ke+1],Me[Ke+2]].map(Mi=>[Cn.getX(Mi)*d.width,(1-Cn.getY(Mi))*d.height]);Se.push([Lt,Bt,ln,Lt[2]+Bt[2]+ln[2],bi]);continue}Se.push([Lt,Bt,ln,Lt[2]+Bt[2]+ln[2],(ae===K[0].points?new Mt(Ee):Fe.clone()).multiplyScalar(.45+Math.max(0,di.dot(Un(ye.world)))).getStyle()])}}for(let[ae,Me,Fe,,it]of Se.sort((yt,Ke)=>Ke[3]-yt[3])){if(Array.isArray(it)){let bi=function(on){let Rn=((Me[on]-ae[on])*(di-Ke)-(Fe[on]-ae[on])*(Bt-Ke))/Cn,$n=((Fe[on]-ae[on])*(Lt-yt)-(Me[on]-ae[on])*(ln-yt))/Cn;return[Rn,$n,ae[on]-Rn*yt-$n*Ke]},[[yt,Ke],[Lt,Bt],[ln,di]]=it,Cn=(Lt-yt)*(di-Ke)-(ln-yt)*(Bt-Ke),Mi=bi(0),wi=bi(1);r.save(),r.beginPath();let Si=Math.sign((Me[0]-ae[0])*(Fe[1]-ae[1])-(Fe[0]-ae[0])*(Me[1]-ae[1]));for(let[on,Rn]of[[ae,Me],[Me,Fe],[Fe,ae]]){let $n=.8*Si/(Math.hypot(Rn[0]-on[0],Rn[1]-on[1])||1),zr=(Rn[1]-on[1])*$n,xs=(on[0]-Rn[0])*$n;r.lineTo(on[0]+zr,on[1]+xs),r.lineTo(Rn[0]+zr,Rn[1]+xs)}r.closePath(),r.clip(),r.setTransform(Mi[0],wi[0],Mi[1],wi[1],Mi[2],wi[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=it,r.lineWidth=.55,r.beginPath(),r.moveTo(...ae.slice(0,2)),r.lineTo(...Me.slice(0,2)),r.lineTo(...Fe.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let ae of u.children.filter(Me=>Me.isLine)){let Me=ae.geometry.attributes.position;r.strokeStyle=ae.material.color.getStyle(),r.beginPath();for(let Fe=0;Fe<2;Fe++)r.lineTo(...$e(new Z().fromBufferAttribute(Me,Fe)).slice(0,2));r.stroke()}}}return{update:ct,state:_,draw:dt,webgl:!!i,get kit(){return Y},get receiver(){return m},surface:d}}var Tl,Hp,O=n=>document.getElementById(n),qp=n=>document.querySelector(n),Fn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Gp=n=>Math.round(n*100)+" %",xb=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function _b(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=xb[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function bb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Cl(n,e,t,i){if(i?.startsWith("Micro"))return jl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var Rd=n=>n.map(e=>O("font").value==="Digital"?_b(Fn(e)):O("font").value==="Typewriter"?bb(Fn(e)):Cl(Fn(e),31,13,O("font").value)),Ui=SunIdentity,Rl=Ui.route(),St=Rl.family==="ring"?Ui.last("digital"):Rl.mode,Et=Rl.family==="planar",uo=!1,ht=n=>Number(O(n).value),Fl=new URL(".",document.currentScript.src);Ui.mount(St,Et);O("date").value=new Date().toISOString().slice(0,10);gh();cp();Tp();Ih(O);Qd(O);O("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...ra].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="6" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');O("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Pl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),ys=()=>Object.fromEntries(Pl.map(n=>[n.id,n.value])),Wp=ys(),Il,ur;function qi(n){for(let e of Pl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var Mb=["lat","lon","city","zone","date","locality","elev"],Xp=()=>O("reading").value==="back"&&O("receiver").value!=="off",Ed=()=>Et&&O("shape").value==="curved",jp=()=>(Et?"planar.":"")+St;function Yp(n){if(n){let{trim:i,offset:r,lift:s,tracking:o,...a}=n;n=a}if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),n&&!("reading"in n)&&(n={diam:"36",separation:"4",...n}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===Ur?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function wb(n){if(!n||"reading"in n||St==="poem"&&!Et)return n;let e=(i,r)=>!(i in n)||Math.abs(n[i]-r)<1e-6;return e("width",+(ur.width/1.5).toFixed(3))&&(Et?e("separation",4)&&e("foil",.1)&&n.shape!=="curved":e("diam",36))&&(!("screenSize"in n)||e("screenSize",4))&&(!n.receiver||["screen","off"].includes(n.receiver))?{...n,diam:ur.diam,width:ur.width,separation:ur.separation}:n}function $p(){Il=(Et?"sunmagic.planar.3.":"sunmagic.3.")+St;let n=St==="digital";qi(Wp),O("font").value=St==="poem"?"MicroPlus":Et||St==="custom"?"Micro":"Digital",O("count").value=n?19:St==="video"?7:3,O("center").value=n?"13:00":"12:00";let e=St==="poem"&&!Et;e&&(O("diam").value=36),O("width").value=Et?.36:n?.99:St==="calendar"?.96:e?.52:.78,O("webMin").value=n&&!Et?Wp.webMin:.4,O("program").value="custom",ur=ys();try{let r=JSON.parse(localStorage.getItem(Il));qi(Yp(wb(r))),qi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=Et?"planar":"digital";let t={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},i=O("defaults");Ui.refresh(document.body.dataset.family,St,t[St]),i.textContent="Restaurar modelo",O("variant").parentElement.after(i),document.title=(Et?"SunPlanar \xB7 ":"")+Ui.program(St)+" \xB7 Taller solar"}$p();function Zp(){try{let n=JSON.parse(localStorage.getItem(Il))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var gn=Vp(O("scene"));O("render").textContent=gn.webgl?"WebGL 2":"Canvas 3D";var Ot,jo=0,Pd=[],Yo,Ce,_i,Li,Ni,Ut,Wi,kn,Ll,Dl,dn=!1,nn=Zp(),Di="scene",sn=0,Ad="",wn,$o,gs=n=>O(n).getAttribute("aria-pressed")==="true",jn=(n,e)=>O(n).setAttribute("aria-pressed",String(e));function Gn(){clearTimeout(Ll),Ll=null,O("play").textContent="\u25B6 Simular"}function fo(){cancelAnimationFrame(Dl),Dl=null,jn("spin",!1)}function Zo(n){dn=!1,jo++,Gn(),O("status").hidden=!1,O("status").textContent=n,O("scene").hidden=!_i,_i&&(O("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),O("fit").disabled=!0,O("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])O(e).disabled=!0}var Xi=()=>O("program")?.value==="dual",Or=()=>({m:Ce,mesh:_i,frames:Li,times:Xi()&&Ut?[...Ut.slice(0,-1),...Ut.map(n=>n+360)]:Ut,position:Yn,target:ho,lib:Yo,sun:wn,viewer:gn,valid:dn,minute:kn,mode:St,center:Ni,step:Wi});up(Or,Sn,Fr,lo);var Sb=Cp(Or,Fr),Eb=vh(Or,Sn),It,cr,vs;function ms(){if(O("sequenceData").value)return JSON.parse(O("sequenceData").value);let n=O("date").value,e=n.slice(0,4),t=ht("count"),i=parseInt(O("interval").value),r=Array.from({length:t},(o,a)=>O("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=St==="digital"?Rd(r):St==="poem"?aa[0].split(`
`).map(o=>Cl(o,48,14,"MicroPlus")):St==="calendar"?["-23","0","+23"].map(o=>Cl(o,17,5,"Micro")):St==="custom"?[jl("SOL",!1)]:r.map((o,a)=>la(St,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:O("center").value,kind:St==="calendar"?"point":"series",type:St==="digital"?"clock":"custom",preset:O("program").value,font:O("font").value,base:s,art:{},points:St==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:O("center").value,duration:0}]}}function Td(n,e=0){let t=Yi(n),i=O("font").value;O("font").value=n.font;let r=n.type==="clock"?Rd(t.map(u=>u.t+e)):n.base;O("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=O("resolution").value==="native",l=a?Math.max(...s.map(u=>u[0].length)):ht("mx"),c=a?Math.max(...s.map(u=>u.length)):ht("my");if(!(l>=2&&l<=256&&c>=2&&c<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>c||u[0].length>l)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?Yd(u,l,c):Eh(u,l,c))}function Id(n){let e=ga(n,ht("lat"));O("sequenceData").value=JSON.stringify(n),O("program").value=e.point?"custom":n.preset,O("font").value=n.font,O("center").value=Fn(e.center),O("count").value=e.slots.length,O("interval").value=n.step+" min",O("designDelta").value=e.slots[0].delta.toFixed(3)}function Jp(n){dn&&(Gn(),n.date!==O("date").value?(O("date").value=n.date,kn=n.t,Sn(!1)):ei(n.t))}var kr=Ch(jp(),Td,async n=>{let e=ys(),t=nn;Id(n),O("date").value=Yi(n)[0].date,nn=-1;let i=sn+1;if(await Sn(),sn!==i)return!1;if(!dn){let r=O("status").textContent;throw qi(e),nn=t,await Sn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Jp,ms,(n,e)=>Cl(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Jo(n=!1){let e=ms();Id(e),kr.recover(e,n)}Jo(!0);function Ld(){cr?.terminate(),cr=null,vs?.(Error("C\xE1lculo cancelado")),vs=null}var ui=Ql(St,Fl,()=>{++sn,Ld(),Sn(!1,!0)},()=>{dn&&ei(kn)});function Ab(n){return new Promise((e,t)=>{cr??(cr=new Worker(new URL("worker.js?v=0230",Fl))),vs=t,cr.onmessage=({data:i})=>{vs=null,i.error?t(Error(i.error)):e(i.mesh)},cr.onerror=i=>{vs=null,cr.terminate(),cr=null,t(Error(i.message||"Motor no disponible"))},cr.postMessage(n)})}async function Sn(n=!0,e=!1){if(!Yo)return;O("fit").disabled=!1;let t=++sn;if(vs&&Ld(),ui.idle(),e){if(!Tl){Zo("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),O("generate").disabled=!1;return}qi(Tl),nn=Hp}Gn(),clearTimeout($o),O("report").textContent="";try{for(let u of Pl)u.removeAttribute("aria-invalid");let i=Pl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=ms();It=ga(r,ht("lat")),Ni=It.center,uo=It.calendar,Wi=+r.step,Ut=It.slots.map(u=>u.t);let s=Ut.length;if(!It.point&&(s-1)*Wi>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(It.point&&It.slots.some((u,d)=>It.slots.slice(0,d).some(f=>Math.hypot(u.delta-f.delta,(u.t-f.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(O("tracking").value==="auto"&&(O("trim").value=(It.point?It.tilt:Yr(Kt(O("date").value),(s-1)*Wi/2)).toFixed(2)),Mo(O("date").value,Ni,ht("lon"),O("zone").value),Li=Td(r),Xi()){let u=Td(r,360);Li=Li.map((d,f)=>d.map((p,g)=>[...p,0,0,...u[f][g]]))}Xp()&&(Li=Li.map(u=>u.map(d=>[...d].reverse()))),ui.dimensions(Li[0]);let o=ht("webMin"),a=O("lockD").value==="yes",l=Et?{d:ht("diam"),w:ht("width")}:Rh(Li[0].length,ht("diam"),ht("width"),ht("ratio"),o,a,O("lockW").value==="yes");if(a&&l.d>ht("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(l.d*100)/100+" mm o reduce filas.");a||(O("diam").value=Math.ceil(l.d*1e4)/1e4),O("width").value=Math.max(.05,l.w),ui.dimensions(Li[0]);let c=JSON.stringify([o,Li,It.slots,It.point,Et,O("shape").value,O("arc").value,ht("separation"),ht("foil"),ht("diam"),ht("width"),Wi,nn,ht("ratio"),ht("designDelta")]);if(c!==Ad){let u=$l(Li,ht("diam")/2,ht("width"),Wi,uo,nn);if(Et)ph(u,It,ht("separation"),ht("foil"),o,O("shape").value,O("arc").value);else{It.point?Th(u,It):ec(u,It.slots[0].delta,Wi),u.seasonal=uo;let f=ht("ratio")/100;u.axial*=f,u.slot=Math.min(u.slot*f,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let p of u.columns)p.x*=f;for(let p of u.cells)p.x*=f;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((f,p)=>f+p.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");dn=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])O(f).disabled=!0;ui.busy(Et?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((f,p)=>f+p.cuts.length,0)+" conductos");let d=await Ab(u);if(t!==sn)return;_i=d,d.columns&&(u.columns=d.columns,u.removed=d.removed),Ce=u,Ad=c}Tb();for(let[u,d]of[["col",Ce.cols],["row",Ce.rows]])O(u).max=d,O(u).value=Math.max(1,Math.min(d,Math.round(ht(u))||1));Ot=Kd(ht("lat"),Kt(O("date").value)),O("minute").min=Ot.start,O("minute").max=Ot.end,O("rise").textContent=Ot.kind==="normal"?"\u2191 "+Fn(Ot.start):Ot.kind==="day"?"D\xEDa polar":"Noche polar",O("set").textContent=(Ot.kind==="normal"?"\u2193 ":"")+Fn(Ot.end),O("minute").disabled=O("play").disabled=!1,O("strip").replaceChildren();for(let[u,d]of Or().times.entries()){let f=document.createElement("button");f.textContent=(It.point?It.slots[u].date.slice(5)+" \xB7 ":"")+Fn(d),f.disabled=!It.point&&(d<Ot.start||d>Ot.end||Ot.kind==="night"),f.onclick=()=>{Gn(),It.point?Jp(It.slots[u]):ei(d)},O("strip").append(f)}O("span").textContent=Ce.cols+" \xD7 "+Ce.rows+" celdas \xB7 "+Fn(Ut[0])+" \u2013 "+Fn(Ut[s-1]+(Xi()?360:0)),O("size").textContent=O("dimensions").textContent=Ce.length.toFixed(1)+" \xD7 "+(2*Ce.radius).toFixed(1)+" \xD7 "+(Ce.curved?Ce.separation+Ce.thickness+Ce.bend*(1-Math.cos(Ce.edge)):Et?Ce.separation+Ce.thickness:Ce.radius).toFixed(2)+" mm \xB7 Tabique "+(Et?Ce.web:Ce.axial-Ce.slot).toFixed(2)+(Ce.curved?" mm \xB7 Arco "+Ce.arc+"\xB0 \xB7 Radio interior "+Ce.bend.toFixed(1):"")+" mm \xB7 "+(_i.volume/1e3).toFixed(1)+" cm\xB3",O("status").textContent="",O("status").hidden=!0,O("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])O(u).disabled=!1;if(dn=!0,Eb(),kr.refresh(),ui.sync(Ce),Dd(),Et){let u=Ce.curved?50*Ce.thickness/Ce.bend:0,d=[Ce.missed?.length?Ce.missed.length===1?"1 hora incompleta":Ce.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",Ce.web<ht("wallLimit")?"tabique fino":"",Ce.width<ht("detailLimit")?"abertura peque\xF1a":"",Ce.merged?Ce.merged+" ventanas unidas":""].filter(Boolean);O("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",O("buildAdvice").textContent=O("exportAdvice").textContent="Dos l\xE1minas de "+Ce.thickness+" mm. Hueco libre "+(Ce.separation-Ce.thickness).toFixed(3)+" mm. Abertura "+Ce.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Ce.web.toFixed(3)+" mm. "+(Ce.curved?"Radio interior "+Ce.bend.toFixed(1)+" mm. Se cortan en plano, con "+Ce.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+Ce.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else eh(O,Ce);Sb(),Pd=[],Lb(++jo),ei(n?Ut[It.point?0:Math.floor(s/2)]:kn??Ni),Tl=ys(),Hp=nn;try{localStorage.setItem(Il,JSON.stringify({...ys(),blocked:nn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(Mb.map(u=>[u,O(u).value]))))}catch{}}catch(i){if(t!==sn)return;Zo(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===sn&&(ui.idle(),O("generate").disabled=!1,O("fit").disabled=!dn)}}var Yn=(n,e)=>qr(ht("lat"),e,n,Ni+(Xi()&&n>=720?360:0),ht("trim"),uo,ht("offset"));function Tb(){if(O("receiver").value!=="screen")return;let n=Kt(O("date").value),e=[];if(It.point)for(let i of It.slots)e.push({s:Yn(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Ut)e.push({s:Yn(i,n),label:Fn(i),major:i%60===0||Ut.length<8,program:!0});for(let i=Math.ceil(Ut[0]/60)*60;i<=Ut.at(-1);i+=60)Ut.includes(i)||e.push({s:Yn(i,n),label:Fn(i),major:!0})}let t=lp({m:Ce,marks:e,back:Xp(),scale:ht("screenSize"),color:O("surface").value===Ur?"#e9d9b4":void 0,titles:[It.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+ht("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){O("radius").value=t.r,O("aperture").value=t.arc,O("envelope").value=JSON.stringify(t.profile),O("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])O(i).value=0}}var ho=(n,e)=>It.point?Ah(It,n,e):uo?e<-11.72?0:e>11.72?2:1:Math.round((n-(Xi()&&n>=720?360:0)-Ut[0])/Wi);function Cb(n=!1){if(dn){Di==="shadow"&&O("receiver").value!=="off"&&(Di="flat",jn("shadow",!1),jn("flat",!0)),Di==="flat"&&O("receiver").value==="off"&&(Di="scene",jn("flat",!1),jn("sceneView",!0)),O("scene").hidden=!1;let e=gn.update(Ce,_i,wn,{receiver:wd(),indexAngle:-(Ni-720)/4+ht("offset"),mounts:O("mounts").value==="yes",lib:Yo,lat:ht("lat"),post:ht("post"),gap:ht("clearance"),polar:uo?wn:qr(ht("lat"),0,720,Ni+(Xi()&&kn>=720?360:0),0,!1,ht("offset")),follow:gs("follow"),view:Di,references:[720,Ni].map(t=>Yn(t,Kt(O("date").value))),fast:n,rays:gs("rays"),explode:gs("explode"),lift:ht("lift"),finish:O("finish").value});Dp(e,Di==="flat",Ce)}}function ei(n,e=!1){if(!dn)return;kn=n=Math.min(Ot.end,Math.max(Ot.start,Math.round(n))),O("minute").value=n;let t=O("date").value,i=Kt(t);wn=Yn(n,i);let r=Kp(n,i),s=ii(Ce,wn,r,!e);Ph(Ce,r,s,Cd),O("state").textContent=Ib[pr(wn,s,r>=0)],Ul(),qp("output").textContent=Fn(n),Xi()&&(O("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),O("civil").textContent=Mo(t,n,ht("lon"),O("zone").value),O("metrics").innerHTML=["Altura "+wn.alt.toFixed(1)+"\xB0","Se\xF1al "+Gp(s.signal),"Fuga "+Gp(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),O("notice").textContent=[Ce.missed?.length?"Con este arco faltan puntos a las "+Ce.missed.map(({k:a})=>(It.point?It.slots[a].date.slice(5)+" ":"")+Fn(It.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",gn.kit&&gn.receiver&&gn.kit.center[1]+gn.kit.H+8+gn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",wn.alt<=0?"Sol bajo el horizonte":wn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ce.axial-Ce.slot<.35?"Tabiques menores de 0,35 mm":"",gs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",nn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(O("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(Or().times[l]===n&&(!It.point||l===r))));let o=O("strip").querySelector('[aria-pressed="true"]');if(o){let a=O("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}Cb(e),Cd()}var Nl=()=>Ce.cells[(ht("row")-1)*Ce.cols+ht("col")-1];function Rb(n,e,t){let[i,r,s]=wn.local,o=Math.floor(e.id/Ce.cols),a=230/(Ce.separation+2*Ce.thickness),l=Ce.bend+Ce.separation,c=m=>300+a*(m-e.z),u=m=>285-a*(m-e.y),d=(m,h,w)=>{let M=(A,C)=>{n.beginPath();for(let E of[m,m+Ce.thickness]){let S=Array.from({length:121},(N,V)=>A+(C-A)*(E===m?V:120-V)/120);for(let N of S)n.lineTo(c(E*Math.sin(N)),u(E*Math.cos(N)-Ce.bend))}n.closePath(),n.fill()};n.fillStyle=w,M(-Ce.edge,Ce.edge),n.fillStyle="#efe5cd";for(let[A,C]of h)M(A,C)},f=Ce.rowsAt.flatMap((m,h)=>Ce.cells[h*Ce.cols+e.col].windows.length?[[m.lo,m.hi]]:[]);d(Ce.bend,f,"#223535"),d(l,Ce.rowsAt.flatMap((m,h)=>Ce.cells[h*Ce.cols+e.col].windows.map(w=>[w.lo,w.hi])),"#223535");let p=t.open?Ce.separation*1.35:t.end,g=s/Math.max(1e-4,r),v=t.open?-Ce.separation*.12:0;n.beginPath(),n.moveTo(c(e.z+g*v),u(e.y+v)),n.lineTo(c(e.z+g*p),u(e.y+p)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(wn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+Ce.separation+" mm entre l\xE1minas",O("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Cd(){if(!dn||!Nl())return;let n=O("cut").getContext("2d"),e=Nl(),t=Ce.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),Et){let o=mr(Ce,e,wn.local);if(Ce.curved)return Rb(n,e,o);n.fillStyle="#223535";let a=560/Ce.pitch;for(let[l,c]of[[265,Ce.front],[60,Ce.back]]){n.fillRect(20,l,560,12),n.save(),n.fillStyle="#efe5cd";for(let u of c)e.x+Ce.length/2>=u.x&&e.x+Ce.length/2<=u.x+u.w&&Math.abs(u.y+u.h/2-Ce.height/2-e.z)<Ce.pitch/2&&n.fillRect(300+a*(u.y-Ce.height/2-e.z),l,u.h*a,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+a*o.end*wn.local[2]/Math.max(1e-4,wn.local[1]),277-217*o.end/Ce.separation),n.lineWidth=4,n.strokeStyle=o.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(wn.alt<=0?"Noche":o.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Ce.separation+" mm",O("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";let r=Ce.columns[e.col];if(r.walls){n.fillRect(-t,0,2*t,t),n.beginPath();for(let o of r.walls)o.forEach(([a,l],c)=>c?n.lineTo(a,l):n.moveTo(a,l)),n.closePath();n.fillStyle="#263437",n.fill()}else for(let{z:o,slope:a}of r.cuts)n.beginPath(),n.moveTo(o-Ce.width/2,0),n.lineTo(o+Ce.width/2,0),n.lineTo(o+Ce.width/2+a*t,t),n.lineTo(o-Ce.width/2+a*t,t),n.fill();n.restore();let s=mr(Ce,e,wn.local);n.lineWidth=3/i,n.strokeStyle=s.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+s.end*wn.local[2]/Math.max(wn.local[1],1e-8),s.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),O("probe").textContent=wn.alt<=0?"Noche":(s.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+s.end.toFixed(2)+" mm",O("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}O("block").onclick=()=>{Nl()&&(nn=nn>=0?-1:Nl().id,Sn(!1))};O("date").onchange=()=>Sn(!1);qp("aside").onchange=n=>{if(n.target.id==="shape"){Dd();let[e,t]=Ed()?[["6","0.36"],["7.5","0.45"]]:[["7.5","0.45"],["6","0.36"]];St==="digital"&&+O("separation").value==+e[0]&&+O("width").value==+e[1]&&([O("separation").value,O("width").value]=t)}if(n.target.id==="reading"){let e=n.target.value==="back";if(O("sheen").value=e?"Transl\xFAcido":"Mate",+O("wall").value==(e?1.5:1)&&(O("wall").value=e?1:1.5),e&&!["Cer\xE1mica","Resina blanca",Ur].includes(O("surface").value)&&(O("surface").value="Cer\xE1mica"),O("art").value){O("art").value="",Sn(!1).then(()=>{dn&&O("applyArt").click()});return}}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&St==="digital"){let e=(ht("count")-1)*Wi/2;O("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(O("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(O("city").value="Personalizada"),["row","col"].includes(n.target.id))return Cd();["count","center","interval","font"].includes(n.target.id)&&(nn=-1),Sn(["count","center","interval","program"].includes(n.target.id))}};O("align").onclick=()=>{O("tracking").value="auto",Sn(!1)};O("auto").onclick=async()=>{if(Gn(),O("lockW").value==="yes"){O("notice").textContent="Libera la ranura para optimizar.";return}let n=++sn,e=Kt(O("date").value),t=Math.min(6,Ce.pitch*.89,Ce.pitch-ht("webMin"),Ce.radius*Math.tan(Wi*Math.PI/720)*1.32),i=-1/0,r=Ce.width;O("auto").disabled=!0,O("audit").disabled=!0,O("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ut[Ut.length-1]-Ut[0])*Ce.cells.length*Ut.length/18e4));for(let o=4;o<=13;o++){if(O("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==sn)return;let a={...Ce,width:Math.max(.05,o*t/13)},l=0,c=new Set(Or().times);for(let d=Ut[0];d<=Ut[Ut.length-1];d+=s)c.add(d);let u=It.point?It.slots:[...c].map(d=>({t:d,delta:e}));for(let{t:d,delta:f}of u){let p=ii(a,Yn(d,f),ho(d,f),!0);l+=(Ut.includes(d)?3:1)*((Ss(p)?1:0)+p.signal*.1-p.leak*.25)}l>i&&(i=l,r=a.width)}O("width").value=r.toFixed(3),await Sn(!1),!(!dn||sn!==n+1)&&(O("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};O("minute").oninput=n=>{Gn(),ei(+n.target.value,!0),clearTimeout($o),$o=setTimeout(()=>ei(kn),160)};O("play").onclick=()=>{if(jn("explode",!1),clearTimeout($o),Ll){Gn(),ei(kn);return}kn>=Ot.end&&ei(Ot.start,!0),O("play").textContent="\u2161 Pausa";let n=performance.now(),e=kn>=Ot.end?Ot.start:kn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ht("speed"),n=i,e>=Ot.end){Gn(),ei(Ot.end);return}Math.floor(e)!==kn&&ei(Math.floor(e),!0),Ll=setTimeout(t,32)}t()};O("scene").addEventListener("pointerdown",fo);document.addEventListener("visibilitychange",()=>{document.hidden&&(Gn(),fo())});function Br(n){Di=n;for(let e of["sceneView","shadow","sun","detail","flat"])jn(e,(e==="sceneView"?"scene":e)===Di);n!=="scene"&&(fo(),jn("explode",!1),jn("rays",!1)),gn.state.home(),ei(kn)}O("flat").onclick=()=>Br("flat");O("follow").onclick=()=>{jn("follow",!gs("follow")),gn.state.auto=!0,ei(kn)};O("sceneView").onclick=()=>Br("scene");O("detail").onclick=()=>Br("detail");O("shadow").onclick=()=>Br("shadow");O("sun").onclick=()=>Br("sun");for(let n of["rays","explode"])O(n).onclick=()=>{Gn();let e=gs(n);Di!=="scene"&&Br("scene"),jn(n,!e),jn(n==="rays"?"explode":"rays",!1),ei(kn)};O("spin").onclick=()=>{if(Dl)return fo();Di!=="scene"&&Br("scene"),jn("spin",!0);function n(){gn.state.auto=!1,gn.state.yaw+=.009,gn.draw(),Dl=requestAnimationFrame(n)}n()};O("reset").onclick=()=>{fo(),jn("explode",!1),jn("rays",!1),Br("scene")};for(let n of["minus","plus"])O(n).onclick=()=>{gn.state.cancelCamera(),gn.state.magnify=Math.max(.32,Math.min(8,gn.state.magnify*(n==="plus"?1.25:.8))),gn.draw()};O("audit").onclick=async()=>{if(It.point){let d=0,f=++sn;for(let[p,g]of It.slots.entries()){if(await new Promise(m=>setTimeout(m,0)),sn!==f)return;let v=Yn(g.t,g.delta);v.alt>0&&Ss(ii(Ce,v,p,!0))&&d++}O("report").textContent=d+" de "+It.slots.length+" fechas con lectura clara";return}let n=++sn,e=+O("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=Ss,r=Or().times,s=[],o=0,a=0,l=0;O("audit").disabled=!0,O("auto").disabled=!0,O("fit").disabled=!0;let c=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(O("report").textContent="D\xEDa "+(d+1)+" de "+t,await c(),n!==sn))return;let f=Kt(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(ii(Ce,Yn(Ni,f),ho(Ni,f),!1))&&o++}let u=Kt(O("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(O("report").textContent="Comprobando "+Fn(d),await c(),n!==sn))return;let f=i(ii(Ce,Yn(d,u),ho(d,u),!0));f||a++,r.includes(d)&&(f?l++:s.push(Fn(d)))}O("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",O("audit").disabled=!1,O("auto").disabled=!1,O("fit").disabled=!1};function Fr(n,e,t="gnomon"){if(!dn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:St,planar:Et,releases:ki})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(Et?"sunplanar-":"sun")+St+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}O("help").onclick=()=>{Gn(),location.href=new URL("guia.html?instrument="+St+(Et?"&family=planar":""),Fl)};O("export").onclick=()=>O("files").showModal();O("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!dn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return O("save").click();if(e==="png")return gn.draw(),(Di==="flat"?gn.surface:O("scene")).toBlob(r=>Fr(e,r));if(Et&&["stl","step","svg"].includes(e)){let r=O("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Fr(e,oa(Ce,r),s);let o=sa(Ce,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Fr(e,(e==="step"?$r:Ei)(o),s)}if(e==="step"&&_i.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<_i.points.length;r+=3)t.push(Array.from(_i.points.subarray(r,r+3)));for(let r=0;r<_i.indices.length;r+=3)i.push(Array.from(_i.indices.subarray(r,r+3)));if(e==="openscad")return Fr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Fr(e,(e==="step"?$r:Ei)({vertices:t,faces:i}))};var Pb=Ui.project({panel:O("project"),here:()=>({family:Et?"planar":"digital",mode:St}),save:()=>({mode:St,planar:Et,version:3,releases:ki,values:ys(),blocked:nn}),restore:()=>O("defaults").click(),async open(n){let e=ys(),t=nn;try{if(n.mode!==St||n.version!==2&&!!n.planar!==Et||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(qi(ur),n.version===2&&(Et?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):n.values.width=String(St==="poem"?ur.width:+(ur.width/1.5).toFixed(3))),n.values.designDelta||(O("designDelta").value=0),qi(Yp(n.values)),nn=Number.isInteger(n.blocked)?n.blocked:-1,Jo(),await Sn(),!dn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw qi(e),nn=t,Jo(),await Sn(),i}}});O("defaults").onclick=()=>{Gn(),kr.pause(),ui.profile(St,Et);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>O(e)).map(e=>[e,O(e).value]));qi(ur),qi(n),gs("pan")&&O("pan").click(),nn=-1,Jo(),Sn(),O("reset").click()};O("tone").addEventListener("click",()=>{dn&&Ul()});var Ib={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Kp=(n,e)=>It.point?ho(n,e):n<Ut[0]||n>Ut[Ut.length-1]+(Xi()?360:0)?-1:ho(n,e);function Ul(){let n=O("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=l=>i*(l-Ot.start)/Math.max(1,Ot.end-Ot.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Ut[0]),0,s(Ut[Ut.length-1]+(Xi()?360:0))-s(Ut[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,d,f]of Pd)t.fillStyle=a[d],t.fillRect(s(l),109,Math.ceil(s(l+f)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+f)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+f)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<i-29&&t.fillText(Fn(l),s(l),145);Number.isFinite(kn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(kn)),0,3,118))}async function Lb(n){let e=Kt(O("date").value),t=Math.max(1,Math.ceil((Ot.end-Ot.start)/350));O("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Or().times.filter(a=>a>=Ot.start&&a<=Ot.end),Ot.end])];for(let a=Ot.start;a<Ot.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(n!==jo)return;let c=Yn(l,e),u=Kp(l,e),d=ii(Ce,c,u,!1),f=pr(c,d,u>=0);Pd.push([l,d.signal,d.leak,f,(r[a+1]??l+1)-l]),f==="clear"&&s++,performance.now()-o>14&&(Ul(),await new Promise(p=>setTimeout(p,10)),o=performance.now())}n===jo&&(Ul(),O("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}O("curve").onclick=n=>{if(!dn)return;Gn();let e=n.target.getBoundingClientRect();ei(Ot.start+(Ot.end-Ot.start)*(n.clientX-e.left)/e.width)};O("six").hidden=St!=="digital";O("six").onclick=()=>{O("program").value="custom",O("center").value="13:00",O("count").value=1+360/parseInt(O("interval").value),nn=-1,O("lockW").value!=="yes"&&(O("width").value=(.66*ht("diam")/30).toFixed(3)),O("designDelta").value=Kt(O("date").value).toFixed(2),O("align").click()};O("fit").onclick=async()=>{if(!dn)return;if(It.point||ms().type!=="clock"||Object.keys(ms().art).length||O("lockW").value==="yes"){O("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Xi()||O("resolution").value!=="native"||ht("webMin")){O("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Gn();let n=++sn,e=Kt(O("date").value),t=(Ut[Ut.length-1]-Ut[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];O("fit").disabled=!0,O("auto").disabled=O("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(c,u)=>Ni-t+u*o),l=Rd(a);if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(O("lockD").value==="yes"?[ht("diam")]:[18,24,30,40,ht("diam")])]){let u=$l(l,c/2,.5,o,!1,nn);ec(u,ht("designDelta"),o);let d=ht("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let f of O("lockW").value==="yes"?[ht("width")]:[.32,.48,.66,.72,1.05]){if(f>=u.pitch*.9)continue;u.width=f;let p=0,g=0,v=Math.ceil(a.length/13),m=0;for(let h=0;h<a.length;h+=v){let w=ii(u,Yn(a[h],e),h,!1),M=Ss(w);if(M&&g++,p+=Number(M)+w.signal*.3-w.leak*.45,m++,h+1<a.length){let A=ii(u,Yn(a[h]+o*.35,e),h,!1);p+=.2*A.signal-.15*A.leak}}p=p/m-.003*c-.003*o,s.push({score:p,diameter:c,width:f,interval:o,count:a.length,clear:g,n:m,base:{...u},seq:a})}if(O("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(f=>setTimeout(f,0)),n!==sn)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let d=ii(o.base,Yn(u,e),c,!0);if(Ss(d)&&a++,c%3===0&&(O("notice").textContent="Validando finalistas \xB7 "+Fn(u),await new Promise(f=>setTimeout(f,0)),n!==sn))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){O("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}O("diam").value=r.diameter,O("width").value=r.width,O("count").value=r.count,O("interval").value=r.interval+" min",Id({...ms(),n:r.count,step:r.interval,preset:"custom"}),kr.recover(ms()),await Sn(!1),O("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{dn&&(O("fit").disabled=O("audit").disabled=O("auto").disabled=!1)}};Np({refresh:()=>Sn(!1),save:Fr,viewer:gn,get:()=>({m:Ce,times:Ut,position:n=>Yn(n,Kt(O("date").value)),token:sn}),stop:Gn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=O(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=sn;ui.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===sn&&await t(i)}finally{r===sn&&ui.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=O(n).onclick;e&&(O(n).onclick=async t=>{ui.busy(O(n).title||O(n).textContent);try{await e(t)}finally{vs||ui.idle()}})}O("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');O("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');O("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Dd(){O("arcLabel").hidden=!Ed(),O("sheetLabel").previousElementSibling.textContent=Et?Ed()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Qp(){ui.profile(St,Et),O("sheetLabel").hidden=O("laser").hidden=!Et,O("files").querySelector("h2").textContent=Et?"Exportar SunPlanar":"Exportar gnomon",Dd(),O("formats").nextElementSibling.hidden=Et,O("transfer").textContent="Copiar a "+(Et?"SunDigital":"SunPlanar"),O("generate").textContent=Et?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",O("width").closest("label").firstChild.textContent=Et?"Abertura \xB7 mm":"Ranura \xB7 mm",O("six").hidden=Et||St!=="digital"}var Xo,xi;O("transfer").onclick=()=>{try{let n=Et?"digital":"planar",e=(Et?"":"planar.")+St,t=kr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Xo={dest:n,mode:St,draft:t},location.hash=Ui.hash(n,St)}catch(n){O("pending").textContent=n.message}};function em(){let n=Ui.route();++sn,++jo,Gn(),fo(),kr.pause(),clearTimeout($o),Ld(),ui.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(xi)return;xi=document.createElement("iframe"),xi.title="SunRing",xi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",xi.src="/sunring-design/?v="+encodeURIComponent(ki.ring),document.body.append(xi);return}if(xi){xi.remove(),xi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(St=n.mode,Et=n.family==="planar",nn=-1,Tl=null,Ad="",_i=null,Ce=null,dn=!1,$p(),nn=Zp(),Qp(),kr.profile(jp()),Jo(!0),Xo?.dest===n.family&&Xo.mode===St)try{kr.loadDraft(Xo.draft),O("sequence").open=!0,O("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){O("pending").textContent=e.message}Xo=null,O("reset").click(),Zo("Preparando "+Ui.label(n.family)+"\u2026"),Sn()}addEventListener("message",n=>{if(n.origin!==location.origin||!xi||n.source!==xi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Ui.hash(e,Ui.last(e)))});addEventListener("hashchange",em);Qp();Rl.family==="ring"&&(history.replaceState(null,"","#ring"),em());Zo("Preparando geometr\xEDa\u2026");Up({locateFile:()=>new URL("geometry.wasm",Fl).href}).then(n=>{Yo=n,Yo.setup(),xi||Promise.resolve(Sn()).then(()=>Pb.resume())}).catch(n=>{Zo("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
