(()=>{var Cg=Object.create;var Jl=Object.defineProperty;var Rg=Object.getOwnPropertyDescriptor;var Pg=Object.getOwnPropertyNames;var Ig=Object.getPrototypeOf,Lg=Object.prototype.hasOwnProperty;var Dg=(n,e,t)=>e in n?Jl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ng=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Es=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ug=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Pg(e))!Lg.call(n,r)&&r!==t&&Jl(n,r,{get:()=>e[r],enumerable:!(i=Rg(e,r))||i.enumerable});return n};var lh=(n,e,t)=>(t=n!=null?Cg(Ig(n)):{},Ug(e||!n||!n.__esModule?Jl(t,"default",{value:n,enumerable:!0}):t,n));var ch=(n,e,t)=>Dg(n,typeof e!="symbol"?e+"":e,t);var xc=Es(Mr=>{"use strict";Object.defineProperty(Mr,"__esModule",{value:!0});Mr.loop=Mr.conditional=Mr.parse=void 0;var c0=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};Mr.parse=c0;var u0=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};Mr.conditional=u0;var d0=function(e,t){return function(i,r,s,o){for(var a=[],c=i.pos;t(i,r,s);){var l={};if(o(i,e,r,l),i.pos===c)break;c=i.pos,a.push(l)}return a}};Mr.loop=d0});var yc=Es(yn=>{"use strict";Object.defineProperty(yn,"__esModule",{value:!0});yn.readBits=yn.readArray=yn.readUnsigned=yn.readString=yn.peekBytes=yn.readBytes=yn.peekByte=yn.readByte=yn.buildStream=void 0;var h0=function(e){return{data:e,pos:0}};yn.buildStream=h0;var kh=function(){return function(e){return e.data[e.pos++]}};yn.readByte=kh;var f0=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};yn.peekByte=f0;var pa=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};yn.readBytes=pa;var p0=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};yn.peekBytes=p0;var m0=function(e){return function(t){return Array.from(pa(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};yn.readString=m0;var g0=function(e){return function(t){var i=pa(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};yn.readUnsigned=g0;var v0=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=pa(e),c=new Array(o),l=0;l<o;l++)c[l]=a(i);return c}};yn.readArray=v0;var x0=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},y0=function(e){return function(t){for(var i=kh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=x0(r,c.index,c.length):o[a]=r[c.index],o},{})}};yn.readBits=y0});var Oh=Es(ga=>{"use strict";Object.defineProperty(ga,"__esModule",{value:!0});ga.default=void 0;var wr=xc(),Ut=yc(),ma={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Ut.readByte)()(e);o!==t&&o;o=(0,Ut.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Ut.readBytes)(a)(e)),s+=a;break}i.push((0,Ut.readBytes)(o)(e)),s+=o}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},_0=(0,wr.conditional)({gce:[{codes:(0,Ut.readBytes)(2)},{byteSize:(0,Ut.readByte)()},{extras:(0,Ut.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Ut.readUnsigned)(!0)},{transparentColorIndex:(0,Ut.readByte)()},{terminator:(0,Ut.readByte)()}]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),b0=(0,wr.conditional)({image:[{code:(0,Ut.readByte)()},{descriptor:[{left:(0,Ut.readUnsigned)(!0)},{top:(0,Ut.readUnsigned)(!0)},{width:(0,Ut.readUnsigned)(!0)},{height:(0,Ut.readUnsigned)(!0)},{lct:(0,Ut.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,wr.conditional)({lct:(0,Ut.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Ut.readByte)()},ma]}]},function(n){return(0,Ut.peekByte)()(n)===44}),M0=(0,wr.conditional)({text:[{codes:(0,Ut.readBytes)(2)},{blockSize:(0,Ut.readByte)()},{preData:function(e,t,i){return(0,Ut.readBytes)(i.text.blockSize)(e)}},ma]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),w0=(0,wr.conditional)({application:[{codes:(0,Ut.readBytes)(2)},{blockSize:(0,Ut.readByte)()},{id:function(e,t,i){return(0,Ut.readString)(i.blockSize)(e)}},ma]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),S0=(0,wr.conditional)({comment:[{codes:(0,Ut.readBytes)(2)},ma]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),E0=[{header:[{signature:(0,Ut.readString)(3)},{version:(0,Ut.readString)(3)}]},{lsd:[{width:(0,Ut.readUnsigned)(!0)},{height:(0,Ut.readUnsigned)(!0)},{gct:(0,Ut.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Ut.readByte)()},{pixelAspectRatio:(0,Ut.readByte)()}]},(0,wr.conditional)({gct:(0,Ut.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,wr.loop)([_0,w0,S0,b0,M0],function(n){var e=(0,Ut.peekByte)()(n);return e===33||e===44})}],A0=E0;ga.default=A0});var Bh=Es(va=>{"use strict";Object.defineProperty(va,"__esModule",{value:!0});va.deinterlace=void 0;var T0=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(f,p){var g=e.slice(p*t,(p+1)*t);i.splice.apply(i,[f*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<r;u+=a[l])s(u,c),c++;return i};va.deinterlace=T0});var zh=Es(xa=>{"use strict";Object.defineProperty(xa,"__esModule",{value:!0});xa.lzw=void 0;var C0=function(e,t,i){var r=4096,s=-1,o=i,a,c,l,u,d,f,p,C,g,v,P,m,U,H,b,x,h=new Array(i),w=new Array(r),M=new Array(r),S=new Array(r+1);for(m=e,c=1<<m,d=c+1,a=c+2,p=s,u=m+1,l=(1<<u)-1,g=0;g<c;g++)w[g]=0,M[g]=g;var P,C,A,U,H,x,b;for(P=C=A=U=H=x=b=0,v=0;v<o;){if(H===0){if(C<u){P+=t[b]<<C,C+=8,b++;continue}if(g=P&l,P>>=u,C-=u,g>a||g==d)break;if(g==c){u=m+1,l=(1<<u)-1,a=c+2,p=s;continue}if(p==s){S[H++]=M[g],p=g,U=g;continue}for(f=g,g==a&&(S[H++]=U,g=p);g>c;)S[H++]=M[g],g=w[g];U=M[g]&255,S[H++]=U,a<r&&(w[a]=p,M[a]=U,a++,(a&l)===0&&a<r&&(u++,l+=a)),p=f}H--,h[x++]=S[H],v++}for(v=x;v<o;v++)h[v]=0;return h};xa.lzw=C0});var Hh=Es(Sr=>{"use strict";Object.defineProperty(Sr,"__esModule",{value:!0});Sr.decompressFrames=Sr.decompressFrame=Sr.parseGIF=void 0;var R0=N0(Oh()),P0=xc(),I0=yc(),L0=Bh(),D0=zh();function N0(n){return n&&n.__esModule?n:{default:n}}var U0=function(e){var t=new Uint8Array(e);return(0,P0.parse)((0,I0.buildStream)(t),R0.default)};Sr.parseGIF=U0;var F0=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Vh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,D0.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,L0.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=F0(a)),a};Sr.decompressFrame=Vh;var k0=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Vh(i,e.gct,t)})};Sr.decompressFrames=k0});var Fg={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},kg={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function Kl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&kg[r],o=s?5:3,a=s||Fg[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,c=>Array.from({length:o},(l,u)=>+c>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function uh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,c)=>n[o-r]?.[c-i]||0))}var Ql=(n,e,t)=>'<svg aria-hidden="true" viewBox="0 0 '+n+'" fill="none" stroke="currentColor" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+e+'"/></svg>',ec=n=>Ql("60 44",n.path,2.5);function dh({title:n,items:e,selected:t,list:i,current:r,nameOf:s,choose:o}){let a=SunIdentity.chooser(n,e,v=>o(v)),c=a.querySelector(".menuBar strong"),l=a.querySelector(".menuGrid"),u=a.fill,d=v=>e().find(m=>m.key===v),f=document.createElement("button");f.type="button",f.className="menuBack",f.hidden=!0,f.setAttribute("aria-label","Volver al principio"),f.innerHTML=Ql("24 24","M15 5l-7 7 7 7",2),c.before(f);function p(v){a.style.removeProperty("--cards"),c.textContent=n,f.hidden=!0,u(t());for(let m of l.children){let h=m.dataset.model,w=i(h),M=d(h);w.length&&(m.classList.add("family"),m.setAttribute("aria-label",M.name+". "+(M.text?M.text+". ":"")+w.length+" versiones"),m.querySelector("strong").insertAdjacentHTML("beforeend",Ql("24 24","M9 5l7 7-7 7",2.2)),m.onclick=()=>g(h))}a.scrollTop=0,(v?l.querySelector('[data-model="'+v+'"]'):l.querySelector("[aria-pressed=true]"))?.focus()}function g(v){let m=t()===v?r(v):null;a.style.setProperty("--cards",i(v).length),c.textContent=d(v).name,f.hidden=!1,f.onclick=()=>p(v),l.replaceChildren(...i(v).map(h=>{let w=document.createElement("button"),M=document.createElement("i"),S=document.createElement("span"),P=document.createElement("strong"),C=document.createElement("small"),A=s(h);return w.type="button",w.dataset.version=h.id,w.setAttribute("aria-pressed",String(h===m)),M.innerHTML=ec(h),P.textContent=A[0].toUpperCase()+A.slice(1),C.textContent=h.text,S.append(P,C),w.append(M,S),w.onclick=()=>{a.close(),h!==m&&o(v,h.id)},w})),a.scrollTop=0,(l.querySelector("[aria-pressed=true]")||l.firstElementChild).focus()}return a.show_=()=>{a.showModal(),p()},a}var ra=[{id:"planas",value:"flat",text:"Dos chapas rectas. Las m\xE1s f\xE1ciles de cortar y montar.",path:"M14 6L34 14V40L14 32ZM28 2L48 10V36L34 30.4"},{id:"curvas",value:"curved",text:"Dos arcos con el mismo eje, abombados hacia el Sol.",path:"M10 8Q30 0 38 12V40Q30 28 10 36ZM22 3.6Q42 -3 50 9V37Q46 31 38 29"}],tc=n=>ra.find(e=>e.value===n)||ra[0],hh=n=>ra.find(e=>e.id===n.split("/")[2])?.value;function fh({$:n,go:e}){let t=dh({title:"SunPlanar \xB7 Elige modalidad",items:()=>[...n("variant").options].map(i=>({key:i.value,name:i.text})),selected:()=>n("variant").value,list:()=>ra,current:()=>tc(n("shape").value),nameOf:i=>i.id,choose:e});return t.id="sheetList",t}var yr=Math.PI/180,{sin:wo,cos:So,tan:Og,sqrt:ph,abs:nc,min:As,max:_r}=Math;function sa(n,e,t){let i=t*yr,r=So(i),s=wo(i),o=(e+1)%3,a=(e+2)%3,c=[...n];return c[o]=r*n[o]-s*n[a],c[a]=s*n[o]+r*n[a],c}function Zr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,c=e*yr,l=sa(sa([wo(c),So(c),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=p=>u.reduce((g,[v,m])=>sa(g,v,m),p),f=p=>u.reduceRight((g,[v,m])=>sa(g,v,-m),p);return{world:l,forward:d,inverse:f,local:f(l),alt:Math.asin(As(1,_r(-1,l[1])))/yr}}function ic(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(v=>v.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/o,l=c*.96,u=l*.85,d=a*l+e*.44,f=Array.from({length:a},(g,v)=>({x:(v-(a-1)/2)*l,cuts:[]})),p=[];for(let g=0;g<o;g++)for(let v=0;v<a;v++){let m=f[v],h=(g-(o-1)/2)*c,w=g*a+v;p.push({id:w,x:m.x,z:h,col:v}),w!==s&&n.forEach((M,S)=>{M[g][v]&&m.cuts.push({z:h,slope:Og((S-(n.length-1)/2)*(r?23.44:-i/4)*yr),id:w,k:S})})}return{rows:o,cols:a,columns:f,cells:p,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function rc(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,c=(ph((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return Bg(n,e.x+i,a,s,o,c);let l=nc(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/nc(s),u=n.columns[e.col].walls;if(u){let[g]=sc(u,a,o),v=As(c,l,g?_r(0,g[0]):1/0);return{open:v>=c-1e-6,end:v}}let d=0,f=[];for(let g of n.columns[e.col].cuts){let v=o-g.slope,m=g.z-a-n.width/2,h=m+n.width;if(nc(v)<1e-10){m<=0&&h>=0&&f.push([0,c]);continue}let w=As(m/v,h/v),M=_r(m/v,h/v);M>=0&&w<=c&&f.push([w,M])}f.sort((g,v)=>g[0]-v[0]);for(let[g,v]of f)if(g>d+1e-8||(d=_r(d,v),d>=c))break;let p=As(c,l,d);return{open:p>=c-1e-8,end:p}}function Bg(n,e,t,i,r,s){let o=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,f=i-l.axialSlope,p=r-l.slope,g=c.x-e,v=l.z-t;if(Math.abs(f)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let m=g/f,h=n.slot/2/Math.abs(f);if(u=_r(u,m-h),d=As(d,m+h),u>d)continue}if(Math.abs(p)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let m=v/p,h=n.width/2/Math.abs(p);if(u=_r(u,m-h),d=As(d,m+h),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((c,l)=>c[0]-l[0]);let a=0;for(let[c,l]of o){if(c>a+1e-8)break;a=_r(a,l)}return{open:a>=s-1e-8,end:a}}function mh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Jr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*yr)*ph(l/e);return n.map((f,p)=>f+d*(o[p]*So(u)+a[p]*wo(u)))})}function gh(n,e,t,i=!0){let r=Jr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(p=>{let g=0;if(e.alt>0)for(let m of r)for(let[h,w]of s)rc(n,p,m,h*n.slot,w*n.width).open&&g++;let v=g/(r.length*s.length);return d[p.id]?(o++,a+=v,v<.25&&l++):(c=_r(c,v),v>=.25&&u++),v}),signal:a/(o||1),leak:c,ghosts:u,lost:l}}function sc(n,e,t){let i=[];for(let s of n)for(let o=0,a=s.length;o<a;o++){let[c,l]=s[o],[u,d]=s[o+1===a?0:o+1],f=c-e-t*l,p=u-e-t*d;f>0!=p>0&&i.push(l+(d-l)*f/(f-p))}i.sort((s,o)=>s-o);let r=[];for(let s=0;s+1<i.length;s+=2)i[s+1]-i[s]>1e-6&&r.push([i[s],i[s+1]]);return r}function vh(n,e){let t=n*yr,i=e*yr,r=wo(t)*wo(i),s=So(t)*So(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/yr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function Qi(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}var zg=n=>n.map(e=>e.map(([t,i])=>[i,t])),Vg=(n,e)=>sc(zg(n),e,0);function Hg(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let f=n.radius*d/17,p=Math.sqrt(n.radius**2-f**2);if(u.walls){for(let[v,m]of Vg(u.walls,f).slice(1,-1))l++,m-v<e-1e-8&&c++;continue}let g=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*f)<=n.slot/2).map(v=>v.z+f*v.slope).filter(v=>Math.abs(v)<p+n.width/2).sort((v,m)=>v-m);for(let v=1;v<g.length;v++){let m=g[v]-g[v-1]-n.width;m>1e-6&&(l++,m<e-1e-8&&c++)}}return c&&o.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:c,axial:i,transverse:r,detail:s}}function xh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function yh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=Hg(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=a+". "+c}var Wi={magic:"0.29.0",dial:"0.17.0",digital:"0.19.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.17.0",engine:"0.11.0",custom:"0.8.0",planar:"0.19.0",shadow:"0.9.0"};var Nt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',Rt=n=>'<path d="'+n+'"/>',Eo=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',Cn={place:Rt("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+Eo(146,34,5)+Nt("M214 14L156 31"),hours:Rt("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Nt("M74 50V33",!1)+Nt("M194 50L208 38"),file:Rt("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Nt("M148 50H196M184 38L196 50 184 62"),library:Rt("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Nt("M136 50H186M174 38L186 50 174 62")+Rt("M200 26V74"),matrix:Rt("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Nt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:Rt("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Nt("M66 10L122 50 178 90"),sequence:Rt("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Nt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:Rt("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Nt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:Rt("M38 80H230M38 80V16")+Nt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:Rt("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Nt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:Rt("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Nt("M84 66Q134 20 184 66")+Rt("M116 74H152"),mechanics:Rt("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Nt("M142 50H70M80 42L70 50 80 58"),channel:Rt("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Nt("M40 34L82 45 186 55 228 66"),warning:Rt("M88 14H122V86H88ZM132 14H166V86H132Z")+Nt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:Rt("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Nt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:Rt("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Nt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:Rt("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Nt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+Eo(134,50,8),axis:Rt("M50 84H218M134 84L190 18M134 84V22")+Nt("M134 40A44 44 0 0 1 162 51"),balance:Rt("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Nt("M134 18V82"),grating:Rt("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Nt("M40 30L77 40 177 66 232 80"),hanging:Rt("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Nt("M104 62Q134 78 164 54"),spindle:Rt("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Nt("M60 26L128 50"),prism:Rt("M102 16H166L196 84H72Z")+Nt("M96 2L134 16 126 84"),ticks:Rt("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Nt("M112 14L120 48"),band:Rt("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Nt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:Rt("M60 10L208 90")+Eo(134,50,12)+Nt("M92 34L112 44M156 56L176 66",!1),style:Rt("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Nt("M126 28L150 56"),dome:Rt("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Nt("M190 24L134 82 86 44"),height:Rt("M92 20H176V80H92Z")+Nt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:Rt("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Nt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:Rt("M56 12V88H216")+Nt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:Rt("M104 18H164V82H104Z")+Nt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:Rt("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Nt("M88 50H180"),silhouette:Rt("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Nt("M100 50H124M116 43L124 50 116 57"),lamp:Rt("M236 10V90M124 28Q88 56 132 72L146 36Z")+Eo(20,50,8)+Nt("M32 48L232 14M32 52L232 86"),pieces:Rt("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Nt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:Rt("M40 8H236M88 8V42M186 8V42")+Rt("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Nt("M128 66H148"),about:Rt("M42 84H226M134 84V36")+Eo(70,22,9)+Nt("M134 36L200 84")},Wg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),_h=(n,e)=>{let t=Wg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},bh={title:"Sol y ubicaci\xF3n",art:Cn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},qg=[[/^Secuenciador/,{art:Cn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:Cn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:Cn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:Cn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:Cn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:Cn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:Cn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:Cn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,bh],[/^Inspección/,{art:Cn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:Cn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],Xg={art:Cn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Paso entre horas","Qu\xE9 pasa entre una hora y la siguiente. Completo la apaga del todo y necesita m\xE1s paredes finas. Continuo deja encendidos los puntos comunes y vac\xEDa m\xE1s el interior."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},jg={art:Cn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando una ranura de la primera queda alineada con otra de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Alto de cada ranura. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Ancho de las l\xE1minas","Con m\xE1s ancho, las ranuras son m\xE1s largas y las cifras m\xE1s claras."],["L\xEDneas por fila","L\xEDneas de luz que dibujan cada fila de una cifra. Con m\xE1s, se lee mejor y la l\xE1mina es m\xE1s alta."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},Yg=[[/^Sol y aro/,{art:Cn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:Cn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:Cn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,bh]];function oc(n,e,t){return e==="ring"?Yg.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?axes:/^Instrumento/.test(n)?t?jg:Xg:qg.find(([i])=>i.test(n))?.[1]}var bM={title:"Simulaci\xF3n solar",art:Cn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},MM={title:"Equilibrio",art:Cn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},wM={title:"\xD3ptica y fabricaci\xF3n",art:Cn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var $g={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ht=n=>document.getElementById(n),Zg={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Mh=n=>Zg[n]||"Sun"+n[0].toUpperCase()+n.slice(1),Jg=`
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
`;function Kg(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector(":scope>aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector(":scope>aside").offsetWidth:t.offsetHeight;s.setAttribute("aria-valuemin",r?310:240),s.setAttribute("aria-valuenow",Math.round(c()));function l(d,f=!0){let p=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",p+"px"):t.style.setProperty("height",p+"px","important"),s.setAttribute("aria-valuenow",p),f&&localStorage.setItem(a,p)}let u=()=>{+localStorage.getItem(a)&&l(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let f=c(),p=r?d.clientX:d.clientY;s.onpointermove=g=>l(f+(r?p-g.clientX:g.clientY-p)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function ac(n,e,t,i){let r=n==="ring",s=ht(r?"stage":"viewport"),o=ht(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Jg})),Kg(document.querySelector(r?".workspace":"main"),s,r?s:o),ht("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){ht("follow")?.getAttribute("aria-pressed")==="true"&&ht("follow").click()}ht("pan").onclick=()=>{let T=ht("pan").getAttribute("aria-pressed")!=="true";ht("pan").setAttribute("aria-pressed",T),o.style.cursor=T?"move":"grab",ht("pan").title=T?"Volver a girar":"Desplazar vista",T&&(a(),r&&ht("turn")?.getAttribute("aria-pressed")==="true"&&ht("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=ht("infobox"),l=ht("working");l.querySelector("button").onclick=t;function u(T,E){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+E,c.querySelector("h2").textContent=T,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,f=T=>T.textContent.trim().replace(/^⚠\s*/,""),p=T=>T.parentNode.parentNode.closest("details");function g(){for(let T of document.querySelectorAll("aside summary,#orn summary")){if(T.querySelector(".infoBtn")||p(T))continue;let E=T.textContent.trim();T.append(SunIdentity.infoButton(E,()=>{let I=T.textContent.trim(),k=document.body.dataset.family==="planar",L=oc(I,n,k),Y=[...T.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(V=>V!==T&&!V.parentNode.parentNode.closest("[hidden]")).map(V=>({title:f(V),...oc(V.textContent.trim(),n,k)})).filter(V=>V.lead);L&&SunIdentity.help({title:f(T),...L,rows:_h(L.rows,T.parentNode),more:Y,link:["Manual de "+(k?"SunPlanar":Mh(n)),d]})}))}}g(),document.addEventListener("sections",g),new MutationObserver(g).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",T=>T.target.classList.add("modified"));let v=document.createElement("div");v.id="history",(r?document.querySelector(".left"):ht("render").parentElement).append(v);function m(T){v.replaceChildren();for(let E of["magic",...T?["planar"]:[],n,...r?[]:["engine"]]){let I=document.createElement("button"),k="read."+E,L=Mh(E)+" "+Wi[E];I.textContent=L+(localStorage.getItem(k)===Wi[E]?"":" \u2022"),I.onclick=()=>{localStorage.setItem(k,Wi[E]),I.textContent=L,u(L,"<p>"+(Wi[E]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+$g[E]+"</p><a href='"+new URL("changelog.html#"+E,e)+"'>Historial completo</a>")},v.append(I)}}m(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(T=>T.json()).then(T=>{if(T[n]!==Wi[n]){let E=document.createElement("button");E.textContent="Actualizar a "+T[n],E.onclick=()=>location.reload(),v.append(E)}}).catch(()=>{});let h=document.createElement("a");if(h.textContent="Cuaderno de uso \xB7 PDF",h.href=d+"#pdf",r?ht("outputs").before(h):ht("files").append(h),r)return;let w=T=>ht(T).closest("label");for(let T of["finish","lockD","lockW","tracking","trim","offset","lift"])w(T).hidden=!0;ht("dial").hidden=ht("align").hidden=!0;let M=document.createElement("div");M.className="pair",ht("matrix").querySelector("summary").after(M),M.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),M.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let S=!1,P=!1,C=1;function A(T,E){let I=document.createElement("button");I.className="lock",I.type="button";function k(){let L=E?ht(E).value==="yes":T==="lengthMm"?S:P;I.title=(L?"Desbloquear ":"Bloquear ")+(T==="mx"?"proporciones":w(T).firstChild.textContent),I.setAttribute("aria-label",I.title),I.setAttribute("aria-pressed",L);let Y=T==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(L?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):L?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";I.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+Y+'"/></svg>'}return I.onclick=L=>{L.preventDefault(),E?ht(E).value=ht(E).value==="yes"?"no":"yes":T==="lengthMm"?S=!S:(P=!P,C=+ht("mx").value/+ht("my").value),k(),E&&ht(E).dispatchEvent(new Event("change",{bubbles:!0}))},ht(T).before(I),k(),k}let U=[A("diam","lockD"),A("width","lockW"),A("lengthMm"),A("mx")];for(let T of["mx","my"])ht(T).addEventListener("change",()=>{P&&(T==="mx"?ht("my").value=Math.round(ht("mx").value/C):ht("mx").value=Math.round(ht("my").value*C))},!0);ht("lengthMm").onchange=()=>{S=!0,U[2]()},ht("ratio").step="any";let H=ht("align").parentElement;ht("matrix").append(H);for(let[T,E]of[["auto","\u2194"],["fit","\u2699"]]){let I=ht(T);I.hidden=!1,I.title=I.textContent,I.setAttribute("aria-label",I.title),I.textContent=E}document.querySelector("aside").prepend(ht("matrix"),ht("sequence"));let x=[ht("matrix"),ht("panel"),document.querySelector("#matrix")];x[2]=[...document.querySelectorAll("aside details")].find(T=>/Mecánica/.test(T.querySelector("summary")?.textContent))||x[0],x.forEach((T,E)=>{for(let I of["pointerenter","pointerleave"])T.addEventListener(I,()=>o.dispatchEvent(new CustomEvent("part",{detail:I==="pointerenter"?E:-1})))}),o.addEventListener("pick",T=>{let E=x[T.detail];E.open=!0,E.scrollIntoView({block:"nearest"}),E.classList.add("lit"),setTimeout(()=>E.classList.remove("lit"),1300)});let b;return{profile(T,E){n=T,d=new URL("guia.html?instrument="+n+(E?"&family=planar":""),e).href,h.href=d+"#pdf",m(E),P=S=!1;for(let I of["diam","ratio","lengthMm"])w(I).hidden=E;w("width").querySelector("button").hidden=E;for(let I of["coupon","fit","auto","reviewLimits"])ht(I).hidden=E;ht("plates").hidden=!E},dimensions(T){if(S){let E=+ht("diam").value,I=(ht("lengthMm").value-.22*E)*100*T.length/(T[0].length*E*.68*.96);if(I<45||I>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ht("ratio").value=I}},sync(T){U.forEach(E=>E()),ht("resolution").value==="native"&&(ht("mx").value=T.cols,ht("my").value=T.rows),ht("lengthMm").value=T.length.toFixed(5),ht("dimensions").textContent+=" \xB7 Paso "+T.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(T.pitch-T.width).toFixed(3)+" mm \xB7 Inclinaci\xF3n para la fecha "+(+ht("trim").value).toFixed(1).replace(".",",")+"\xB0"},busy(T,E=!0){l.querySelector("button").hidden=!E,clearInterval(b);let I=performance.now();l.hidden=!1;function k(){l.firstChild.textContent=T+" \xB7 "+((performance.now()-I)/1e3).toFixed(1)+" s"}k(),b=setInterval(k,200)},idle(){clearInterval(b),l.hidden=!0}}}if(ht("stage")&&ht("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0290",document.head.append(n);let e=ht("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}ac("ring",new URL("/sunmagic/",location.href))}var Ao=Math.PI/180,{sin:Kr,cos:oa,tan:CM,atan2:Qg,asin:e0,max:RM,min:PM,abs:IM}=Math;function t0(n){let e=n/864e5-10957.5,t=280.46+.9856474*e,i=(357.528+.9856003*e)*Ao,r=(t+1.915*Kr(i)+.02*Kr(2*i))*Ao,s=(23.439-4e-7*e)*Ao,o=Qg(oa(s)*Kr(r),oa(r))/Ao;return{dec:e0(Kr(s)*Kr(r))/Ao,equation:4*(((t-o+180)%360+360)%360-180)}}var n0=n=>t0(Date.parse(n+"T12:00Z")),sn=n=>n0(n).dec;function To(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*oa(a)-.032077*Kr(a)-.014615*oa(2*a)-.040849*Kr(2*a)),l=new Date(o+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}function Qr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function lc(n,e,t){let i=(n.frames.length-1)/2,r=Qr(e,i*t),s=n.frames.map((o,a)=>{let[c,l,u]=Zr(0,e,720+(a-i)*t,720,r).local;return u/l});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var i0={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function r0(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||i0[e]||""}var wh=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],Sh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Eh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,f=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",f),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function p([v,m,h,w]){if(h<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=v,e.value=(+h).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,l.replaceChildren();let M=r0(v,m,+w);M&&(s.value=M),u.textContent=M?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",f(),a()}if(!o.options.length)for(let v of[...wh.map(m=>m[0]),"Personalizada"])o.add(new Option(v,v));o.value="Personalizada",o.onchange=v=>{v.stopPropagation();let m=wh[o.selectedIndex];m&&p(m)};function g(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=c.firstChild;d=v.lastChild,f(),v.onclick=m=>{let h=new DOMPoint(m.clientX,m.clientY).matrixTransform(v.getScreenCTM().inverse());p(["","",Math.max(-90,Math.min(90,90-h.y)),Math.max(-180,Math.min(180,h.x-180))])},i.oninput=()=>{let m=Sh(i.value.trim());if(l.replaceChildren(),m.length<2)return;let h={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(M=>Sh(M[0]).startsWith(m)||h[M[0]]?.startsWith(m)).slice(0,6)){let M=document.createElement("button");M.type="button",M.textContent=w[0]+" \xB7 "+w[1],M.onclick=()=>p(w),l.append(M)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{g(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return f}function cc(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function c(p,g){let v=p+","+g;return o.has(v)||(o.set(v,r.length),r.push([p,g,0],[p,g,t])),o.get(v)}let l=n[e],u=(p,g)=>p-g,d=[...new Set([0,n.height,...l.flatMap(p=>[p.y,p.y+p.h]),...i])].sort(u),f=d.map(p=>[0,...l.filter(g=>g.y<=p&&g.y+g.h>=p).flatMap(g=>[g.x,g.x+g.w]),n.length].sort(u));for(let p=1;p<d.length;p++){let g=d[p-1],v=d[p],m=[0,...l.filter(h=>h.y<=g&&h.y+h.h>=v).flatMap(h=>[h.x,h.x+h.w]),n.length].sort(u);for(let h=0;h<m.length;h+=2){let w=m[h],M=m[h+1],S=A=>f[A].filter(U=>U>=w&&U<=M).map(U=>c(U,d[A])),P=[...S(p-1),...S(p).reverse()],C=c((w+M)/2,(g+v)/2);P.forEach((A,U)=>{let H=P[(U+1)%P.length];s.push([H,A,C],[A+1,H+1,C+1]),a.delete(H+","+A)||a.set(A+","+H,[A,H])})}}for(let[p,g]of a.values())s.push([p,g,g+1],[p,g+1,p+1]);return{vertices:r,faces:s}}function Di({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,c]=s.map(p=>n[p]),l=a.map((p,g)=>p-o[g]),u=c.map((p,g)=>p-o[g]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],f=Math.hypot(...d);if(!f)throw Error("Tri\xE1ngulo degenerado");for(let p of[...d.map(g=>g/f),...o,...a,...c])i.setFloat32(r,p,!0),r+=4;r+=2}return t}function es({vertices:n,faces:e}){let t=[];function i(S){let P="#"+(t.length+1);return t.push(P+"="+S+";"),P}let r=n.map(S=>i("CARTESIAN_POINT('',("+S.map(P=>P.toFixed(8)).join(",")+"))")),s=e.map(S=>{let P=i("POLY_LOOP('',("+S.map(L=>r[L]).join(",")+"))"),C=i("FACE_OUTER_BOUND('',"+P+",.T.)"),[A,U,H]=S.map(L=>n[L]),x=U.map((L,Y)=>L-A[Y]),b=H.map((L,Y)=>L-A[Y]),T=[x[1]*b[2]-x[2]*b[1],x[2]*b[0]-x[0]*b[2],x[0]*b[1]-x[1]*b[0]],E=L=>i("DIRECTION('',("+L.map(Y=>(Y/Math.hypot(...L)).toFixed(10)).join(",")+"))"),I=i("AXIS2_PLACEMENT_3D('',"+r[S[0]]+","+E(T)+","+E(x)+")"),k=i("PLANE('',"+I+")");return i("FACE_SURFACE('',("+C+"),"+k+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),f=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),p=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+p+")");let g=i("PRODUCT_CONTEXT('',"+p+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+g+"))"),m=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),h=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+p+",'design')"),w=i("PRODUCT_DEFINITION('','',"+m+","+h+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+f+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:ns,cos:is,asin:aa,atan2:s0,hypot:uc,sqrt:ts,abs:qi,min:Ei,max:Rn,PI:dc}=Math,hc=dc/180,Th=80*hc,Ts={wall:1.2,cover:.8,lip:1},Ch=([,n,e])=>s0(e,n),la=n=>aa(Rn(-1,Ei(1,n)));function Ah(n,e,t,i,r){let s=Ch(e),o=e[0]/uc(e[1],e[2]),a=[t,t+r].map(g=>[g*ns(n.lo-s),g*ns(n.hi-s)]),c=Rn(...a.map(g=>g[0])),l=Ei(...a.map(g=>g[1])),u=l-c;if(is(n.phi-s)<is(Th)||Rn(qi(c),qi(l))>=t)return{clear:0};let d=(g,v)=>.0047*(ts(v*v-g*g)-ts(t*t-g*g))/ts(v*v-g*g),f=[],p=[];for(let g of[c,l])for(let v of[t+i,t+i+r]){f.push(s+la(g/v)-d(g,v),s+la(g/v)+d(g,v));for(let m of[t,t+r])p.push(o*(ts(v*v-g*g)-ts(m*m-g*g)))}for(let g of[c,l])for(let v of[t-Ts.cover,t+i+r+Ts.cover])f.push(s+la(g/v));return{rail:Rn(...f.map(qi)),clear:Rn(0,u)/Ei(...a.map(g=>g[1]-g[0])),lo:Ei(...f.slice(0,8)),hi:Rn(...f.slice(0,8)),l:Ei(...p),r:Rn(...p)}}function o0(n,e,t,i,r,s,o){let a=n.width/2,c=n.rows*o/2,l=c/ns(s/2*hc),u=Array.from({length:n.rows},(g,v)=>{let m=(v-(n.rows-1)/2)*o,h={z:m,phi:aa(m/l)},w=a;for(let M=0;M<4;M++){h.lo=aa((m-w)/l),h.hi=aa((m+w)/l);let S=e.vectors.map(C=>Ah(h,C.local,l,t,i)).filter(C=>C.clear>0).sort((C,A)=>C.lo-A.lo),P=0;for(let C=1;C<S.length;C++){let[A,U]=[S[C-1],S[C]];(U.lo-A.lo)*(l+t)>n.width/2&&(P=Rn(P,n.width/3-(U.lo-A.hi)*(l+t)))}if(P<1e-4||w<=a*.6)break;w=Rn(a*.6,w-P/2*is(h.phi))}return h}),d=1/0,f=0,p=0;for(let[g,v]of u.entries()){v.beams=e.vectors.map((h,w)=>{let M=Ah(v,h.local,l,t,i);return M.lost=M.clear<.5,M.lit=n.frames[w][g].some(Boolean),M});let m=v.beams.filter(h=>h.clear>0);if(v.from=Ei(v.phi,...m.map(h=>h.lo)),v.to=Rn(v.phi,...m.map(h=>h.hi)),p=Rn(p,...m.map(h=>Rn(qi(h.l),qi(h.r)))),f=Rn(f,qi(v.lo),qi(v.hi),...m.map(h=>h.rail)),g){let h=u[g-1];d=Ei(d,(v.from-h.to)*(l+t),(v.lo-h.hi)*l)}}return{R:l,rows:u,room:d,side:p,edge:f+(Ts.lip+r)/l}}var ca=[90,80,70,60,50,40,30,20];function a0(n,e,t,i,r,s){let o;for(let a of ca)try{let c=fc({...n,columns:n.columns.map(l=>({...l})),cells:n.cells.map(l=>({...l}))},e,t,i,r,a,s);if(a===ca.at(-1)||!c.missed.length)return Object.assign(n,c)}catch(c){o=c}throw o}function fc(n,e,t,i,r,s,o=0){if(s==="auto")return a0(n,e,t,i,r,o);let a=+s,c=Rn(.4,r),l=n.width/2;if(!(a>=10&&a<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,I]}of e.vectors)if(I<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let I of e.slots)if(Math.tan((I.duration||0)*dc/1440)*t>l)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let u=I=>o0(n,e,t,i,c,a,I),d=n.width+c,f=d;for(;u(f).room<c;)if(d=f,f*=1.3,f*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(f>d)for(let I=0;I<24;I++){let k=(d+f)/2;u(k).room<c?d=k:f=k}let p=f,{R:g,rows:v,side:m,edge:h}=u(p);if(h>Th)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let w=2*m+c,M=pc(n,o,w,p),S=M+w,P=n.cols*S+4,C={front:g+i/2,back:g+t+i/2},A={front:2*h*C.front,back:2*h*C.back},U=2*(g+t+i)*ns(h);if(Rn(P,...Object.values(A))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let H=[],x=[],b=new Map;Object.assign(n,{planar:!0,curved:!0,arc:a,bend:g,edge:h,rowsAt:v,fold:C,spans:A,axial:S,pitch:p,length:P,height:U,radius:U/2,slot:M,separation:t,thickness:i,front:H,back:x,merged:0,web:c});let T=mc(n,gc(n)),E=(I,k,L,Y,V)=>({x:k+P/2,y:(L+h)*C[I],w:Y,h:(V-L)*C[I]});for(let I of n.cells){let k=Math.floor(I.id/n.cols),L=v[k],Y=I.x=(I.col-(n.cols-1)/2)*S;if(I.z=L.z,I.phi=L.phi,I.y=g*(is(L.phi)-1),n.columns[I.col].x=Y,I.windows=[],n.block!==I.id){for(let[V,ae]of L.beams.entries())if(n.frames[V][k][I.col]){if(ae.lost){b.set(V,(b.get(V)||0)+1);continue}for(let[ce,[he,$]]of T.entries()){let Z=Y+ae.l+he,q=Y+ae.r+$,{lo:K,hi:oe}=ae;for(let de=0;de<I.windows.length;){let ye=I.windows[de];if(ye.l>q+1e-6||Z>ye.r+1e-6||ye.lo>oe+1e-8||K>ye.hi+1e-8){de++;continue}Z=Ei(Z,ye.l),q=Rn(q,ye.r),K=Ei(K,ye.lo),oe=Rn(oe,ye.hi),I.windows.splice(de,1),ce||n.merged++,de=0}I.windows.push({l:Z,r:q,lo:K,hi:oe})}}if(I.windows.length){H.push(E("front",Y-M/2,L.lo,M,L.hi));for(let V of I.windows){x.push(E("back",V.l,V.lo,V.r-V.l,V.hi));for(let ae of I.windows)V!==ae&&(n.web=Ei(n.web,uc(Rn(0,V.l-ae.r,ae.l-V.r),Rn(0,V.lo-ae.hi,ae.lo-V.hi)*(g+t))))}}}}if(n.reach=Ei(...v.flatMap(I=>I.beams.filter(k=>k.lit).map(k=>k.clear))),n.missed=[...b].map(([I,k])=>({k:I,cells:k})).sort((I,k)=>I.k-k.k),!H.length)throw Error(b.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(x.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function Rh(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(qi(i)>n.slot/2||qi(r)>c)return{open:!1,end:0};let u=Ch(t),d=uc(t[1],t[2]),f=(l.lo+l.hi)/2,p=f+(l.hi-l.lo)/2*r/c;if(is(p-u)<=0)return{open:!1,end:0};let g=s*ns(p-u),v=ts(s*s-g*g),m=P=>{let C=ts(P*P-g*g)-v;return{phi:u+la(g/P),x:e.x+i+C*t[0]/d,end:C*t[1]/d}},h=m(s+a);if(h.phi<l.lo-1e-12||h.phi>l.hi+1e-12||qi(h.x-e.x)>n.slot/2)return{open:!1,end:0};let w=m(s+o),M=m(s+o+a),S=Math.round(w.x/n.axial+(n.cols-1)/2);if(S>=0&&S<n.cols){for(let P=0;P<n.rows;P++)if(!(w.phi<n.rowsAt[P].from-.2||w.phi>n.rowsAt[P].to+.2)){for(let C of n.cells[P*n.cols+S].windows)if([w,M].every(A=>A.x>=C.l-1e-9&&A.x<=C.r+1e-9&&A.phi>=C.lo-1e-12&&A.phi<=C.hi+1e-12))return{open:!0,end:M.end}}}return{open:!1,end:w.end}}var Ph=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*hc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function Ih(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*is(s)-n.bend,o*ns(s)]}function Lh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=Ei(dc/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*is(o)-n.bend,hi:s-n.bend,half:s*ns(o)}}var vc=.4,l0=2.4;function pc(n,e,t,i){return e?Math.max(n.width,Math.min(i,(e-4)/n.cols)-t):n.width}function mc(n,e){let t=2*Math.floor(n.slot/l0/2)+1;for(;t>1&&t*e>4500;)t-=2;let i=(n.slot-(t-1)*vc)/t;return n.sample=t>1?(t-1)/2*(i+vc):n.slot*.32,Array.from({length:t},(r,s)=>{let o=-n.slot/2+s*(i+vc);return[o,o+i]})}var gc=n=>n.frames.reduce((e,t)=>e+t.flat().filter(Boolean).length,0);function Dh(n,e,t,i,r,s="flat",o="auto",a=0){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return fc(n,e,t,i,r,o,a);let c=e.vectors.map(({local:[P,C,A]},U)=>{if(C<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[U].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[P/C,A/C]}),l=n.width/2,u=Math.max(.4,r),d=P=>2*(l+Math.max(...c.map(C=>Math.abs(C[P])))*(t+i))+u,f=d(1),p=pc(n,a,d(0)-n.width,f),g=d(0)-n.width+p,v=n.rows*f+4,m=n.cols*g+4;if(Math.max(m,v)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let h=[],w=[];Object.assign(n,{planar:!0,axial:g,pitch:f,length:m,height:v,radius:v/2,slot:p,separation:t,thickness:i,front:h,back:w,merged:0,web:u});let M=mc(n,gc(n)),S=(P,C,A,U)=>({x:P+m/2,y:C+v/2,w:A,h:U});for(let P of n.cells){let C=P.x=(P.col-(n.cols-1)/2)*g,A=P.z=(Math.floor(P.id/n.cols)-(n.rows-1)/2)*f;if(n.columns[P.col].x=C,P.windows=[],n.block===P.id)continue;let U=Math.floor(P.id/n.cols);for(let[H,[x,b]]of c.entries()){if(!n.frames[H][U][P.col])continue;let T=t+i/2;for(let[E,[I,k]]of M.entries()){let L=C+T*x+I-Math.abs(x)*i/2,Y=C+T*x+k+Math.abs(x)*i/2,V=A+T*b-l-Math.abs(b)*i/2,ae=A+T*b+l+Math.abs(b)*i/2;for(let ce=0;ce<P.windows.length;){let he=P.windows[ce];if(he.l>Y+1e-6||L>he.r+1e-6||he.lo>ae+1e-6||V>he.hi+1e-6){ce++;continue}L=Math.min(L,he.l),Y=Math.max(Y,he.r),V=Math.min(V,he.lo),ae=Math.max(ae,he.hi),P.windows.splice(ce,1),E||n.merged++,ce=0}P.windows.push({l:L,r:Y,lo:V,hi:ae})}}if(P.windows.length){h.push(S(C-p/2,A-l,p,n.width));for(let H of P.windows){w.push(S(H.l,H.lo,H.r-H.l,H.hi-H.lo));for(let x of P.windows)H!==x&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,H.l-x.r,x.l-H.r),Math.max(0,H.lo-x.hi,x.lo-H.hi))))}}}if(!h.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(w.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function br(n,e,t,i=0,r=0){if(!n.planar)return rc(n,e,t,i,r);if(n.curved)return Rh(n,e,t,i,r);let[s,o,a]=t,c=n.thickness,l=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(i+u*c))>n.slot/2||Math.max(Math.abs(r),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let f=e.x+i+u*l,p=e.z+r+d*l,g=Math.round(f/n.axial+(n.cols-1)/2),v=Math.round(p/n.pitch+(n.rows-1)/2),m=g<0||g>=n.cols?[]:n.cells[v*n.cols+g]?.windows||[];for(let h of m)if(f>=h.l&&f<=h.r&&p>=h.lo&&p<=h.hi&&f+c*u>=h.l&&f+c*u<=h.r&&p+c*d>=h.lo&&p+c*d<=h.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function vi(n,e,t,i=!0){if(!n.planar)return gh(n,e,t,i);let r=Jr(e.local,i?7:1),s=n.width*.32,o=n.sample,a=i?[[0,0],[o,s],[-o,s],[o,-s],[-o,-s]]:[[0,0]],c=n.frames[t]?.flat()||[],l=0,u=0,d=0,f=0,p=0;return{flux:n.cells.map(v=>{let m=0;if(e.alt>0)for(let w of r)for(let[M,S]of a)br(n,v,w,M,S).open&&m++;let h=m/(r.length*a.length);return c[v.id]?(l++,u+=h,h<.25&&p++):(d=Math.max(d,h),h>=.25&&f++),h}),signal:u/(l||1),leak:d,ghosts:f,lost:p}}var Nh=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function ua(n,e){if(!n.curved)return cc(n,e,n.thickness);let t=cc(Nh(n,e),e,n.thickness,Ph(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=Ih(n,e,i);return[o,s,r+n.length/2]})}}function da(n,e){let t=Nh(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g data-capa="corte" fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var Ye=n=>document.getElementById(n),Mt=n=>Ye(n).value,mn=n=>+Mt(n),Co=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",Ai=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',ha=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function fa(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let c=(a-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([f,p])=>Math.hypot(c-f,l-p)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function Uh(){let n=(e,t)=>Ye(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+Ai("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+Co("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+Ai("mx","Columnas",24,2,128,1)+Ai("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",Co("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ye("trim").closest("label").insertAdjacentHTML("afterend",Co("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details data-section="comparar"><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Fh(n,e){Ye("resolution").onchange=()=>{Mt("resolution").includes("\xD7")&&([Ye("mx").value,Ye("my").value]=Mt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||Mt("lockW")==="yes"||Mt("resolution")!=="native"&&(Ye("width").value=Math.max(.05,Math.min(mn("width"),mn("diam")*.42/mn("my"))).toFixed(3))}for(let i of["mx","my"])Ye(i).onchange=()=>{Ye("resolution").value="Personalizada",t()};return Ye("trim").onchange=()=>Ye("tracking").value="manual",Ye("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=Ye("yearMap").getContext("2d"),c=Mt("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=sn(c+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),l.forEach((f,p)=>{let g=s(f,d),v=o(f,d),m=Qi(g,vi(i,g,v,!1),!0);a.fillStyle=g.alt<=0?"#445255":m==="clear"?"#56be94":m==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*p/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},Ye("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let c=0,l=0,u=sn(Mt("date")),d=i.seasonal?[720]:o;for(let p of d){let g=s(p,u),v=vi(i,g,a(p,u),!1);l+=v.signal-v.leak,c+=Qi(g,v,!0)==="clear"}let f=document.createElement("p");f.textContent=Mt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",Ye("compareRows").prepend(f),Ye("compareRows").children.length>2&&Ye("compareRows").lastChild.remove()},Eh({root:Ye("city").closest("details"),lat:Ye("lat"),lon:Ye("lon"),name:Ye("locality"),elev:Ye("elev"),zone:Ye("zone"),select:Ye("city"),commit:()=>e(!1)}),()=>{Ye("lat").dispatchEvent(new Event("input")),Ye("programHint").textContent=Mt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var _a=lh(Hh(),1),yt=n=>document.getElementById(n),Xi=n=>JSON.parse(JSON.stringify(n)),Ro=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),ya=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Wh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function er(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:ya(r.hour),delta:sn(r.date)}})}let e=+n.n,t=ya(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:sn(n.date)}))}function ba(n,e){let t=er(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):ya(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),o=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:Qr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:c,delta:l})=>Zr(e,l,c,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function qh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Xh(n,e){mh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Gh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function jh(n,e,t,i,r,s){let o=yt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Gh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Gh([5,10,15,20,30,60].map($=>[$,$+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label class="stack">Tipograf\xEDa<select id="seqFont">${yt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map(($,Z)=>'<button data-pen="'+Z+'">'+$+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map(($,Z)=>'<option value="'+Z+'">'+$+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json" aria-label="Abrir secuencia JSON"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,f=[],p=new Set,g=60,v,m=[],h=[],w=1,M=!1,S="sunmagic.sequences",P=0,C="sunmagic.draft."+n;function A($){yt("pending").textContent=$}function U(){M=!0;try{sessionStorage.setItem(C,JSON.stringify(l))}catch{}A("Cambios pendientes de aplicar")}function H(){for(let[Z,q]of Object.entries(c))yt(Z).value=l[q];let $=l.kind==="point";yt("seriesFields").hidden=$,yt("points").hidden=yt("addPoint").hidden=!$,yt("contentKind").closest("label").hidden=$,yt("preset").closest("label").hidden=l.type!=="clock",yt("points").replaceChildren(),$&&l.points.forEach((Z,q)=>{let K=document.createElement("div");K.className="eventRow",K.innerHTML='<button title="Seleccionar">'+(q+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[oe,de,ye]=K.querySelectorAll("button");oe.onclick=()=>T(q),K.querySelectorAll("input").forEach((Re,Te)=>{let We=["date","hour","duration"][Te];Re.value=Z[We],Re.onchange=()=>{Z[We]=Te===2?+Re.value:Re.value,u=q,U(),E()}});function Fe(Re){if(!Re&&l.points.length===1||Re===2&&l.points.length>=97)return;let Te=l.points.map((G,Ie)=>l.texts?.[Ie]);Te.splice(q,1,...Array(Re).fill(Te[q])),l.texts=Object.fromEntries(Te.map((G,Ie)=>[Ie,G]).filter(G=>G[1]));let We=l.points.map((G,Ie)=>l.art[Ie]||f[Ie]);We.splice(q,1,...Array(Re).fill(We[q])),l.points.splice(q,1,...Array.from({length:Re},()=>Xi(Z))),l.art=Object.fromEntries(We.map((G,Ie)=>[Ie,G]).filter(G=>G[1])),U(),H(),E()}de.onclick=()=>Fe(2),ye.onclick=()=>Fe(0),yt("points").append(K)}),$&&yt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function x($,Z){let q=$.getContext("2d");q.fillStyle="#101b20",q.fillRect(0,0,$.width,$.height),q.fillStyle="#f1c783";let K=$.width/Z[0].length,oe=$.height/Z.length;Z.forEach((de,ye)=>de.forEach((Fe,Re)=>{q.fillStyle=Fe?"#f1c783":"#213537",q.fillRect(K*Re,oe*ye,K*.92,oe*.92)}))}function b(){if(!f.length)return;let $=f[u],Z=er(l)[u];x(yt("frame"),$),yt("frameLabel").textContent=u+1+" / "+f.length+" \xB7 "+Z.date+" \xB7 "+Ro(Z.t)+" \xB7 "+$[0].length+" \xD7 "+$.length+" \xB7 Declinaci\xF3n de dise\xF1o "+Z.delta.toFixed(2)+"\xB0",[...yt("timeline").children].forEach((q,K)=>{if(q.setAttribute("aria-pressed",K===u||p.has(K)),K===u){x(q.firstChild,$);let oe=yt("timeline");oe.scrollLeft+=q.getBoundingClientRect().left-oe.getBoundingClientRect().left-(oe.clientWidth-q.offsetWidth)/2}})}function T($,Z=!0){f.length&&(u=($+f.length)%f.length,b(),Z&&i(er(l)[u]))}function E(){try{let{slots:$,vectors:Z}=ba(l,+yt("lat").value);f=e(l),u=Math.min(u,f.length-1),yt("rangeInfo").textContent=Ro($[0].t)+" \u2013 "+Ro($[$.length-1].t)+" \xB7 "+$.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),Z.some(q=>q.alt<=0)&&(yt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&$.some((q,K)=>$.slice(0,K).some(oe=>Math.hypot(q.delta-oe.delta,(q.t-oe.t)/4)<.53))&&(yt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),yt("timeline").replaceChildren(),f.forEach((q,K)=>{let oe=document.createElement("button"),de=document.createElement("canvas");de.width=100,de.height=64,x(de,q),oe.append(de,Ro($[K].t)),oe.onclick=ye=>{ye.ctrlKey||ye.shiftKey||ye.metaKey?p.has(K)?p.delete(K):p.add(K):p.clear(),T(K)},yt("timeline").append(oe)}),b()}catch($){f=[],A($.message)}}function I($,Z=!1){if(k(),l=Xi($),M=!1,m=[],h=[],p.clear(),u=0,Z||sessionStorage.removeItem(C),Z)try{let q=sessionStorage.getItem(C);q&&(l=JSON.parse(q),M=!0)}catch{}H(),A(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),E()}a.addEventListener("change",$=>$.stopPropagation());for(let[$,Z]of Object.entries(c))yt($).onchange=()=>{if(l[Z]=["step","n"].includes(Z)?+yt($).value:yt($).value,Z==="font")try{let q={...l.art};for(let[K,oe]of Object.entries(l.texts||{}))q[K]=s(oe,l.font);l.art=q}catch(q){A(q.message);return}["step","center","n","kind","type"].includes(Z)&&(l.preset="custom"),Z==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),Z==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=Xi(f)),l.type="custom"),U(),H(),E()};yt("addPoint").onclick=()=>{if(l.points.length>=97)return;let $=l.points[l.points.length-1];l.points.push({...$,hour:Ro((ya($.hour)+20)%1440)}),u=l.points.length-1,U(),H(),E()},yt("prev").onclick=()=>T(u-1),yt("next").onclick=()=>T(u+1);function k(){clearInterval(d),d=null,yt("previewPlay").textContent="\u25B6 Vista previa"}yt("previewPlay").onclick=()=>{if(d)return k();d=setInterval(()=>T(u+1,!1),420),yt("previewPlay").textContent="\u2161 Pausa"};for(let $ of["grow","shrink"])yt($).onclick=()=>{yt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+($==="grow"?14:-14))))+"px")};function L(){m.push(Xi([l.art,l.texts||{}])),m.length>24&&m.shift(),h=[]}let Y=yt("frame"),V=yt("paintTools");Y.onkeydown=$=>{$.key==="Enter"&&(V.hidden=!1)},Y.onpointerdown=$=>{if(!f.length)return;if(k(),V.hidden){V.hidden=!1;return}Y.setPointerCapture($.pointerId),L(),l.texts&&delete l.texts[u];let Z=l.art[u]=Xi(f[u]);f[u]=Z;let q=K=>{let oe=Y.getBoundingClientRect(),de=Math.floor(Z[0].length*(K.clientX-oe.left)/oe.width),ye=Math.floor(Z.length*(K.clientY-oe.top)/oe.height);Z[ye]?.[de]!=null&&(Z[ye][de]=w,b(),U())};Y.onpointermove=q,Y.onlostpointercapture=()=>Y.onpointermove=null,q($)},V.onclick=$=>{if(!$.target.dataset.pen||!f.length)return;let Z=+$.target.dataset.pen;if(Z<2){w=1-Z;for(let q of V.children)q.setAttribute("aria-pressed",q===$.target);return}if(Z===8){V.hidden=!0;return}if(Z===4){v=Xi(f[u]);return}if(Z===6||Z===7){let q=Z===6?m:h,K=Z===6?h:m;if(!q.length)return;K.push(Xi([l.art,l.texts||{}])),[l.art,l.texts]=q.pop()}else{L();for(let q of new Set([u,...p]))f[q]&&(l.texts&&delete l.texts[q],l.art[q]=Z===5&&v?Xi(v):f[q].map(K=>K.map(oe=>Z===2?1-oe:Z===3?0:oe)))}U(),E()};function ae($,Z){!f.length||!$.length||(L(),$.slice(0,f.length-u).forEach((q,K)=>{l.art[u+K]=q,l.texts??(l.texts={}),Z?l.texts[u+K]=Z[K]:delete l.texts[u+K]}),U(),E(),$.length>f.length-u&&A("Se insertaron "+(f.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}yt("putText").onclick=()=>{try{let $=yt("caption").value.split(`
`);ae($.map(Z=>s(Z,l.font)),$)}catch($){A($.message)}},yt("examples").onchange=$=>{if(!$.target.value)return;let Z=+$.target.value;Z>=10?(yt("caption").value=ha[Z-10],yt("putText").click()):ae(Array.from({length:Z<5?f.length-u:1},(q,K)=>fa(Z<5?"video":"picture",Z%5,K/Math.max(1,f.length-u-1)))),$.target.value=""},yt("importMedia").onchange=async $=>{let Z=P,q=[...$.target.files];$.target.value="";let K=document.createElement("canvas"),oe=K.getContext("2d",{willReadFrequently:!0}),de=[];if(!f.length)return;K.width=f[0][0].length,K.height=f[0].length;function ye(Re){if(Z!==P)throw Error();oe.fillStyle="#000",oe.fillRect(0,0,K.width,K.height),oe.drawImage(Re,0,0,K.width,K.height);let Te=oe.getImageData(0,0,K.width,K.height).data;de.push(f[0].map((We,G)=>We.map((Ie,ke)=>{let Me=4*(ke+G*K.width);return+(Te[Me]*.3+Te[Me+1]*.59+Te[Me+2]*.11>127)})))}let Fe=f.length-u;try{A("Leyendo archivos\u2026");for(let Re of q){if(de.length>=Fe)break;if(Re.type==="image/gif"){let Te=(0,_a.parseGIF)(await Re.arrayBuffer()),We=document.createElement("canvas"),G=We.getContext("2d");if(We.width=Te.lsd.width,We.height=Te.lsd.height,We.width*We.height*Te.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let Ie of(0,_a.decompressFrames)(Te,!0)){let{left:ke,top:Me,width:Ee,height:Ne}=Ie.dims,Ve=document.createElement("canvas");Ve.width=Ee,Ve.height=Ne,Ve.getContext("2d").putImageData(new ImageData(Ie.patch,Ee,Ne),0,0);let B=Ie.disposalType===3?G.getImageData(0,0,We.width,We.height):null;if(G.drawImage(Ve,ke,Me),ye(We),de.length>=Fe)break;Ie.disposalType===2&&G.clearRect(ke,Me,Ee,Ne),B&&G.putImageData(B,0,0)}}else if(Re.type.startsWith("video")){let Te=document.createElement("video"),We=URL.createObjectURL(Re);try{await new Promise((Ie,ke)=>{Te.onloadeddata=Ie,Te.onerror=ke,Te.src=We});let G=Fe-de.length;for(let Ie=0;Ie<G;Ie++)await new Promise((ke,Me)=>{Te.onseeked=ke,Te.onerror=Me,Te.currentTime=Te.duration*(Ie+.5)/G}),ye(Te)}finally{URL.revokeObjectURL(We)}}else{let Te=await createImageBitmap(Re);ye(Te),Te.close()}}Z===P&&ae(de)}catch(Re){Z===P&&A(Re.message||"No se pudo leer el archivo.")}};function ce($){if(er($),!["series","point"].includes($.kind)||!["clock","custom"].includes($.type)||!Array.isArray($.points)||!$.points.length||$.points.length>97)throw Error();if(e($),!Array.isArray($.points)||!$.art||!Array.isArray($.base)||!$.base.length)throw Error("Formato incompatible");I($),U()}function he(){let $=JSON.parse(localStorage.getItem(S)||"[]");return yt("stored").replaceChildren(),$.forEach((Z,q)=>{let K=document.createElement("button");K.textContent=Z.name,K.onclick=()=>ce(Z.data),yt("stored").append(K)}),$}yt("storeSeq").onclick=()=>{let $=prompt("Nombre de la secuencia");if($)try{localStorage.setItem(S,JSON.stringify([{name:$,data:l},...he().filter(Z=>Z.name!==$)])),he()}catch{A("Sin espacio. Exporta el JSON.")}},yt("downloadSeq").onclick=()=>{let $=document.createElement("a");$.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),$.download="secuencia-solar.json",$.click(),setTimeout(()=>URL.revokeObjectURL($.href),3e3)},yt("loadSeq").onchange=async $=>{try{ce(JSON.parse(await $.target.files[0].text()))}catch{A("Secuencia incompatible.")}$.target.value=""};try{he()}catch{}return yt("discard").onclick=()=>{k(),sessionStorage.removeItem(C),I(r())},yt("generate").onclick=async()=>{k();let $=P;try{er(l);let Z=JSON.stringify(l);A("Calculando geometr\xEDa\u2026");let q=await t(Xi(l));if($!==P)return;q&&JSON.stringify(l)===Z?(M=!1,sessionStorage.removeItem(C),A("Modelo actualizado.")):A("Revisa los cambios pendientes.")}catch(Z){A(Z.message)}},{recover:I,refresh:E,pause:k,loadDraft:ce,snapshot(){return er(l),e(l),Xi(l)},profile($){P++,k(),C="sunmagic.draft."+$,v=null,V.hidden=!0}}}var Cs=n=>Qi({alt:1},n,!0)==="clear";function Yh(n,e,t,i,r,s,o){let a=.68/n,c=a*.96*i/100;if(r>0){let l=Math.max((r+.05)/a,(r+.05)/c);if(e=Math.max(e,o?(t+r)/a:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function $h(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*o,f=40+Math.floor(u/n.cols)*a;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,f,o*.92,a*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,f,o*.92,a*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/o),f=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/a);if(d<0||f<0||d>=n.cols||f>=n.rows)return;let p=document.getElementById("col");p.value=d+1,document.getElementById("row").value=f+1,p.closest("details").open=!0,i(),p.scrollIntoView({block:"center"})}}function Zh(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small><div id="handoverBox"><label>Paso entre horas<select id="handover"><option value="full">Apagado completo</option><option value="partial">Apagado parcial</option><option value="continuous">Continuo</option></select></label><small id="handoverNote"></small></div>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div></div>'),n("viewport").prepend(n("scene"),n("unfold"));for(let o of["plus","minus","reset"])n("lens").append(n(o));SunIdentity.dock(n("views"),n("viewport")),n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var O0=0,Jh=1,B0=2;var np=1,z0=2,or=3,Nr=0,Yn=1,Gn=2,Lr=0,Ws=1,Qa=2,Kh=3,Qh=4,V0=5,ds=100,H0=101,G0=102,W0=103,q0=104,X0=200,j0=201,Y0=202,$0=203,eu=204,tu=205,Z0=206,J0=207,K0=208,Q0=209,ev=210,tv=211,nv=212,iv=213,rv=214,nu=0,iu=1,ru=2,Ys=3,su=4,ou=5,au=6,lu=7,ip=0,sv=1,ov=2,Dr=0,av=1,lv=2,cv=3,vd=4,uv=5,dv=6,hv=7;var rp=300,$s=301,Zs=302,cu=303,uu=304,El=306,du=1e3,cr=1001,hu=1002,Ci=1003,fv=1004;var Ma=1005;var ki=1006,_c=1007;var fs=1008;var hr=1009,sp=1010,op=1011,zo=1012,xd=1013,ps=1014,ur=1015,jo=1016,yd=1017,_d=1018,Js=1020,ap=35902,lp=1021,cp=1022,Oi=1023,up=1024,dp=1025,qs=1026,Ks=1027,hp=1028,bd=1029,fp=1030,Md=1031;var wd=1033,ja=33776,Ya=33777,$a=33778,Za=33779,fu=35840,pu=35841,mu=35842,gu=35843,vu=36196,xu=37492,yu=37496,_u=37808,bu=37809,Mu=37810,wu=37811,Su=37812,Eu=37813,Au=37814,Tu=37815,Cu=37816,Ru=37817,Pu=37818,Iu=37819,Lu=37820,Du=37821,Ja=36492,Nu=36494,Uu=36495,pp=36283,Fu=36284,ku=36285,Ou=36286;var el=2300,Bu=2301,bc=2302,ef=2400,tf=2401,nf=2402;var pv=3200,mv=3201;var mp=0,gv=1,Ir="",ei="srgb",Br="srgb-linear",Sd="display-p3",Al="display-p3-linear",tl="linear",on="srgb",nl="rec709",il="p3";var Rs=7680;var rf=519,vv=512,xv=513,yv=514,gp=515,_v=516,bv=517,Mv=518,wv=519,sf=35044;var of="300 es",dr=2e3,rl=2001,Ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,zu=180/Math.PI;function Yo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function ti(n,e,t){return Math.max(e,Math.min(t,n))}function Sv(n,e){return(n%e+e)%e}function wc(n,e,t){return(1-t)*n+t*e}function Po(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ft=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ti(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],v=r[0],m=r[3],h=r[6],w=r[1],M=r[4],S=r[7],P=r[2],C=r[5],A=r[8];return s[0]=o*v+a*w+c*P,s[3]=o*m+a*M+c*C,s[6]=o*h+a*S+c*A,s[1]=l*v+u*w+d*P,s[4]=l*m+u*M+d*C,s[7]=l*h+u*S+d*A,s[2]=f*v+p*w+g*P,s[5]=f*m+p*M+g*C,s[8]=f*h+p*S+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*s,p=l*s-o*c,g=t*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*l-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new It;function vp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ev(){let n=sl("canvas");return n.style.display="block",n}var af={};function Ka(n){n in af||(af[n]=!0,console.warn(n))}function Av(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Tv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Cv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lf=new It().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cf=new It().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Io={[Br]:{transfer:tl,primaries:nl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ei]:{transfer:on,primaries:nl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Al]:{transfer:tl,primaries:il,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(cf),fromReference:n=>n.applyMatrix3(lf)},[Sd]:{transfer:on,primaries:il,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(cf),fromReference:n=>n.applyMatrix3(lf).convertLinearToSRGB()}},Rv=new Set([Br,Al]),Yt={enabled:!0,_workingColorSpace:Br,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Rv.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Io[e].toReference,r=Io[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Io[n].primaries},getTransfer:function(n){return n===Ir?tl:Io[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Io[e].luminanceCoefficients)}};function Xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ec(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,Vu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=sl("canvas")),Ps.width=e.width,Ps.height=e.height;let i=Ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Xs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pv=0,ol=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=Yo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ac(r[o].image)):s.push(Ac(r[o]))}else s=Ac(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Iv=0,_i=class n extends Ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cr,r=cr,s=ki,o=fs,a=Oi,c=hr,l=n.DEFAULT_ANISOTROPY,u=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Yo(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case du:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case hu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case du:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case hu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=rp;_i.DEFAULT_ANISOTROPY=1;var Jt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,S=(p+1)/2,P=(h+1)/2,C=(u+f)/4,A=(d+v)/4,U=(g+m)/4;return M>S&&M>P?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=C/i,s=A/i):S>P?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=C/r,s=U/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=A/s,r=U/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-v)/w,this.z=(f-u)/w,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hu=class extends Ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new _i(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=class extends Hu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},al=class extends _i{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gu=class extends _i{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==f||l!==p||u!==g){let m=1-a,h=c*f+l*p+u*g+d*v,w=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){let P=Math.sqrt(M),C=Math.atan2(P,h*w);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}let S=a*w;if(c=c*m+f*S,l=l*m+p*S,u=u*m+g*S,d=d*m+v*S,m===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=P,l*=P,u*=P,d*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-a*p,e[t+2]=l*g+u*p+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),f=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ti(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ti(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new J,uf=new Fr,Ri=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Sa.subVectors(this.max,Lo),Is.subVectors(e.a,Lo),Ls.subVectors(e.b,Lo),Ds.subVectors(e.c,Lo),Er.subVectors(Ls,Is),Ar.subVectors(Ds,Ls),rs.subVectors(Is,Ds);let t=[0,-Er.z,Er.y,0,-Ar.z,Ar.y,0,-rs.z,rs.y,Er.z,0,-Er.x,Ar.z,0,-Ar.x,rs.z,0,-rs.x,-Er.y,Er.x,0,-Ar.y,Ar.x,0,-rs.y,rs.x,0];return!Cc(t,Is,Ls,Ds,Sa)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Is,Ls,Ds,Sa))?!1:(Ea.crossVectors(Er,Ar),t=[Ea.x,Ea.y,Ea.z],Cc(t,Is,Ls,Ds,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},tr=[new J,new J,new J,new J,new J,new J,new J,new J],Ni=new J,wa=new Ri,Is=new J,Ls=new J,Ds=new J,Er=new J,Ar=new J,rs=new J,Lo=new J,Sa=new J,Ea=new J,ss=new J;function Cc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ss.fromArray(n,s);let a=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Lv=new Ri,Do=new J,Rc=new J,Qs=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Do,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Rc)),this.expandByPoint(Do.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},nr=new J,Pc=new J,Aa=new J,Tr=new J,Ic=new J,Ta=new J,Lc=new J,Vo=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pc.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(Pc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Tr.dot(this.direction),c=-Tr.dot(Aa),l=Tr.lengthSq(),u=Math.abs(1-o*o),d,f,p,g;if(u>0)if(d=o*c-a,f=o*a-c,g=s*u,d>=0)if(f>=-g)if(f<=g){let v=1/u;d*=v,f*=v,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Pc).addScaledVector(Aa,f),p}intersectSphere(e,t){nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){Ic.subVectors(t,e),Ta.subVectors(i,e),Lc.crossVectors(Ic,Ta);let o=this.direction.dot(Lc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tr.subVectors(this.origin,e);let c=a*this.direction.dot(Ta.crossVectors(Tr,Ta));if(c<0)return null;let l=a*this.direction.dot(Ic.cross(Tr));if(l<0||c+l>o)return null;let u=-a*Tr.dot(Lc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,f,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,f,p,g,v,m)}set(e,t,i,r,s,o,a,c,l,u,d,f,p,g,v,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,g=l*u,v=l*d;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,g=l*u,v=l*d;t[0]=f-v*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dv,e,Nv)}lookAt(e,t,i){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Cr.crossVectors(i,xi),Cr.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Cr.crossVectors(i,xi)),Cr.normalize(),Ca.crossVectors(xi,Cr),r[0]=Cr.x,r[4]=Ca.x,r[8]=xi.x,r[1]=Cr.y,r[5]=Ca.y,r[9]=xi.y,r[2]=Cr.z,r[6]=Ca.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],h=i[14],w=i[3],M=i[7],S=i[11],P=i[15],C=r[0],A=r[4],U=r[8],H=r[12],x=r[1],b=r[5],T=r[9],E=r[13],I=r[2],k=r[6],L=r[10],Y=r[14],V=r[3],ae=r[7],ce=r[11],he=r[15];return s[0]=o*C+a*x+c*I+l*V,s[4]=o*A+a*b+c*k+l*ae,s[8]=o*U+a*T+c*L+l*ce,s[12]=o*H+a*E+c*Y+l*he,s[1]=u*C+d*x+f*I+p*V,s[5]=u*A+d*b+f*k+p*ae,s[9]=u*U+d*T+f*L+p*ce,s[13]=u*H+d*E+f*Y+p*he,s[2]=g*C+v*x+m*I+h*V,s[6]=g*A+v*b+m*k+h*ae,s[10]=g*U+v*T+m*L+h*ce,s[14]=g*H+v*E+m*Y+h*he,s[3]=w*C+M*x+S*I+P*V,s[7]=w*A+M*b+S*k+P*ae,s[11]=w*U+M*T+S*L+P*ce,s[15]=w*H+M*E+S*Y+P*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],h=e[15];return g*(+s*c*d-r*l*d-s*a*f+i*l*f+r*a*p-i*c*p)+v*(+t*c*p-t*l*f+s*o*f-r*o*p+r*l*u-s*c*u)+m*(+t*l*d-t*a*p-s*o*d+i*o*p+s*a*u-i*l*u)+h*(-r*a*u-t*c*d+t*a*f+r*o*d-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],h=e[15],w=d*m*l-v*f*l+v*c*p-a*m*p-d*c*h+a*f*h,M=g*f*l-u*m*l-g*c*p+o*m*p+u*c*h-o*f*h,S=u*v*l-g*d*l+g*a*p-o*v*p-u*a*h+o*d*h,P=g*d*c-u*v*c-g*a*f+o*v*f+u*a*m-o*d*m,C=t*w+i*M+r*S+s*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/C;return e[0]=w*A,e[1]=(v*f*s-d*m*s-v*r*p+i*m*p+d*r*h-i*f*h)*A,e[2]=(a*m*s-v*c*s+v*r*l-i*m*l-a*r*h+i*c*h)*A,e[3]=(d*c*s-a*f*s-d*r*l+i*f*l+a*r*p-i*c*p)*A,e[4]=M*A,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*h+t*f*h)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*h-t*c*h)*A,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*p+t*c*p)*A,e[8]=S*A,e[9]=(g*d*s-u*v*s-g*i*p+t*v*p+u*i*h-t*d*h)*A,e[10]=(o*v*s-g*a*s+g*i*l-t*v*l-o*i*h+t*a*h)*A,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*p-t*a*p)*A,e[12]=P*A,e[13]=(u*v*r-g*d*r+g*i*f-t*v*f-u*i*m+t*d*m)*A,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*m-t*a*m)*A,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,f=s*l,p=s*u,g=s*d,v=o*u,m=o*d,h=a*d,w=c*l,M=c*u,S=c*d,P=i.x,C=i.y,A=i.z;return r[0]=(1-(v+h))*P,r[1]=(p+S)*P,r[2]=(g-M)*P,r[3]=0,r[4]=(p-S)*C,r[5]=(1-(f+h))*C,r[6]=(m+w)*C,r[7]=0,r[8]=(g+M)*A,r[9]=(m-w)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ns.set(r[0],r[1],r[2]).length(),o=Ns.set(r[4],r[5],r[6]).length(),a=Ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ui.copy(this);let l=1/s,u=1/o,d=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=dr){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,g;if(a===dr)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===rl)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=dr){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(o-s),f=(t+e)*l,p=(i+r)*u,g,v;if(a===dr)g=(o+s)*d,v=-2*d;else if(a===rl)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ns=new J,Ui=new en,Dv=new J(0,0,0),Nv=new J(1,1,1),Cr=new J,Ca=new J,xi=new J,df=new en,hf=new Fr,Yi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ti(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ti(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ti(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hf.setFromEuler(this),this.setFromQuaternion(hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uv=0,ff=new J,Us=new Fr,ir=new en,Ra=new J,No=new J,Fv=new J,kv=new Fr,pf=new J(1,0,0),mf=new J(0,1,0),gf=new J(0,0,1),vf={type:"added"},Ov={type:"removed"},Fs={type:"childadded",child:null},Dc={type:"childremoved",child:null},$n=class n extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new Yi,i=new Fr,r=new J(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new en},normalMatrix:{value:new It}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(No,Ra,this.up):ir.lookAt(Ra,No,this.up),this.quaternion.setFromRotationMatrix(ir),r&&(ir.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(ir),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ov),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,Fv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,kv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};$n.DEFAULT_UP=new J(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new J,rr=new J,Nc=new J,sr=new J,ks=new J,Os=new J,xf=new J,Uc=new J,Fc=new J,kc=new J,Oc=new Jt,Bc=new Jt,zc=new Jt,lr=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fi.subVectors(e,t),r.cross(Fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fi.subVectors(r,t),rr.subVectors(i,t),Nc.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(rr),c=Fi.dot(Nc),l=rr.dot(rr),u=rr.dot(Nc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,sr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,sr.x),c.addScaledVector(o,sr.y),c.addScaledVector(a,sr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Oc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Oc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,i),zc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oc,s.x),o.addScaledVector(Bc,s.y),o.addScaledVector(zc,s.z),o}static isFrontFacing(e,t,i,r){return Fi.subVectors(i,t),rr.subVectors(e,t),Fi.cross(rr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Fi.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ks.subVectors(r,i),Os.subVectors(s,i),Uc.subVectors(e,i);let c=ks.dot(Uc),l=Os.dot(Uc);if(c<=0&&l<=0)return t.copy(i);Fc.subVectors(e,r);let u=ks.dot(Fc),d=Os.dot(Fc);if(u>=0&&d<=u)return t.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ks,o);kc.subVectors(e,s);let p=ks.dot(kc),g=Os.dot(kc);if(g>=0&&p<=g)return t.copy(s);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Os,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return xf.subVectors(s,r),a=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(xf,a);let h=1/(m+v+f);return o=v*h,a=f*h,t.copy(i).addScaledVector(ks,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Yt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Yt.workingColorSpace){if(e=Sv(e,1),t=ti(t,0,1),i=ti(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Vc(o,s,e+1/3),this.g=Vc(o,s,e),this.b=Vc(o,s,e-1/3)}return Yt.toWorkingColorSpace(this,r),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let i=xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=Ec(e.r),this.g=Ec(e.g),this.b=Ec(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return Yt.fromWorkingColorSpace(jn.copy(this),e),Math.round(ti(jn.r*255,0,255))*65536+Math.round(ti(jn.g*255,0,255))*256+Math.round(ti(jn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.fromWorkingColorSpace(jn.copy(this),t);let i=jn.r,r=jn.g,s=jn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=ei){Yt.fromWorkingColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,r=jn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Pa);let i=wc(Rr.h,Pa.h,t),r=wc(Rr.s,Pa.s,t),s=wc(Rr.l,Pa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new wt;wt.NAMES=xp;var Bv=0,kr=class extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Yo(),this.name="",this.type="Material",this.blending=Ws,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=tu,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eu&&(i.blendSrc=this.blendSrc),this.blendDst!==tu&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},di=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _n=new J,Ia=new Ft,Pn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=ur,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Po(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ci(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Po(t,this.array)),t}setX(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Po(t,this.array)),t}setY(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Po(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Po(t,this.array)),t}setW(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array),r=ci(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array),r=ci(r,this.array),s=ci(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}};var ll=class extends Pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cl=class extends Pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tn=class extends Pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},zv=0,Ti=new en,Hc=new $n,Bs=new J,yi=new Ri,Uo=new Ri,kn=new J,In=class n extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?cl:ll)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new It().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new tn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(kn.addVectors(yi.min,Uo.min),yi.expandByPoint(kn),kn.addVectors(yi.max,Uo.max),yi.expandByPoint(kn)):(yi.expandByPoint(Uo.min),yi.expandByPoint(Uo.max))}yi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)kn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(kn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)kn.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),kn.add(Bs)),r=Math.max(r,i.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new J,c[U]=new J;let l=new J,u=new J,d=new J,f=new Ft,p=new Ft,g=new Ft,v=new J,m=new J;function h(U,H,x){l.fromBufferAttribute(i,U),u.fromBufferAttribute(i,H),d.fromBufferAttribute(i,x),f.fromBufferAttribute(s,U),p.fromBufferAttribute(s,H),g.fromBufferAttribute(s,x),u.sub(l),d.sub(l),p.sub(f),g.sub(f);let b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(b),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(b),a[U].add(v),a[H].add(v),a[x].add(v),c[U].add(m),c[H].add(m),c[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,H=w.length;U<H;++U){let x=w[U],b=x.start,T=x.count;for(let E=b,I=b+T;E<I;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let M=new J,S=new J,P=new J,C=new J;function A(U){P.fromBufferAttribute(r,U),C.copy(P);let H=a[U];M.copy(H),M.sub(P.multiplyScalar(P.dot(H))).normalize(),S.crossVectors(C,H);let b=S.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,b)}for(let U=0,H=w.length;U<H;++U){let x=w[U],b=x.start,T=x.count;for(let E=b,I=b+T;E<I;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new J,s=new J,o=new J,a=new J,c=new J,l=new J,u=new J,d=new J;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let h=0;h<u;h++)f[g++]=l[p++]}return new Pn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new en,os=new Vo,La=new Qs,_f=new J,Da=new J,Na=new J,Ua=new J,Gc=new J,Fa=new J,bf=new J,ka=new J,$t=class extends $n{constructor(e=new In,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Fa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Gc.fromBufferAttribute(d,e),o?Fa.addScaledVector(Gc,u):Fa.addScaledVector(Gc.sub(t),u))}t.add(Fa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),os.copy(e.ray).recast(e.near),!(La.containsPoint(os.origin)===!1&&(os.intersectSphere(La,_f)===null||os.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(yf.copy(s).invert(),os.copy(e.ray).applyMatrix4(yf),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],h=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,P=M;S<P;S+=3){let C=a.getX(S),A=a.getX(S+1),U=a.getX(S+2);r=Oa(this,h,e,i,l,u,d,C,A,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let w=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);r=Oa(this,o,e,i,l,u,d,w,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],h=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,P=M;S<P;S+=3){let C=S,A=S+1,U=S+2;r=Oa(this,h,e,i,l,u,d,C,A,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,h=v;m<h;m+=3){let w=m,M=m+1,S=m+2;r=Oa(this,o,e,i,l,u,d,w,M,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Vv(n,e,t,i,r,s,o,a){let c;if(e.side===Yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Nr,a),c===null)return null;ka.copy(a),ka.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ka);return l<t.near||l>t.far?null:{distance:l,point:ka.clone(),object:n}}function Oa(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Da),n.getVertexPosition(c,Na),n.getVertexPosition(l,Ua);let u=Vv(n,e,t,i,Da,Na,Ua,bf);if(u){let d=new J;lr.getBarycoord(bf,Da,Na,Ua,d),r&&(u.uv=lr.getInterpolatedAttribute(r,a,c,l,d,new Ft)),s&&(u.uv1=lr.getInterpolatedAttribute(s,a,c,l,d,new Ft)),o&&(u.normal=lr.getInterpolatedAttribute(o,a,c,l,d,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new J,materialIndex:0};lr.getNormal(Da,Na,Ua,f.normal),u.face=f,u.barycoord=d}return u}var ms=class n extends In{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function g(v,m,h,w,M,S,P,C,A,U,H){let x=S/A,b=P/U,T=S/2,E=P/2,I=C/2,k=A+1,L=U+1,Y=0,V=0,ae=new J;for(let ce=0;ce<L;ce++){let he=ce*b-E;for(let $=0;$<k;$++){let Z=$*x-T;ae[v]=Z*w,ae[m]=he*M,ae[h]=I,l.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[h]=C>0?1:-1,u.push(ae.x,ae.y,ae.z),d.push($/A),d.push(1-ce/U),Y+=1}}for(let ce=0;ce<U;ce++)for(let he=0;he<A;he++){let $=f+he+k*ce,Z=f+he+k*(ce+1),q=f+(he+1)+k*(ce+1),K=f+(he+1)+k*ce;c.push($,Z,K),c.push(Z,q,K),V+=6}a.addGroup(p,V,H),p+=V,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=eo(n[t]);for(let r in i)e[r]=i[r]}return e}function Hv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}var Gv={clone:eo,merge:Qn},Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$i=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=Hv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ul=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=dr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pr=new J,Mf=new Ft,wf=new Ft,ui=class extends ul{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zu*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,wf),t.subVectors(wf,Mf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=-90,Vs=1,Wu=class extends $n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ui(zs,Vs,e,t);r.layers=this.layers,this.add(r);let s=new ui(zs,Vs,e,t);s.layers=this.layers,this.add(s);let o=new ui(zs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new ui(zs,Vs,e,t);a.layers=this.layers,this.add(a);let c=new ui(zs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new ui(zs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===dr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dl=class extends _i{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qu=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ki}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ms(5,5,5),s=new $i({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Lr});s.uniforms.tEquirect.value=t;let o=new $t(r,s),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=ki),new Wu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Wc=new J,Xv=new J,jv=new It,ar=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Wc.subVectors(i,t).cross(Xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jv.getNormalMatrix(e),r=this.coplanarPoint(Wc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new Qs,Ba=new J,Go=class{constructor(e=new ar,t=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=dr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],v=r[10],m=r[11],h=r[12],w=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-s,f-l,m-p,S-h).normalize(),i[1].setComponents(c+s,f+l,m+p,S+h).normalize(),i[2].setComponents(c+o,f+u,m+g,S+w).normalize(),i[3].setComponents(c-o,f-u,m-g,S-w).normalize(),i[4].setComponents(c-a,f-d,m-v,S-M).normalize(),t===dr)i[5].setComponents(c+a,f+d,m+v,S+M).normalize();else if(t===rl)i[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _p(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Yv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var gs=class n extends In{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,f=t/c,p=[],g=[],v=[],m=[];for(let h=0;h<u;h++){let w=h*f-o;for(let M=0;M<l;M++){let S=M*d-s;g.push(S,-w,0),v.push(0,0,1),m.push(M/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<a;w++){let M=w+l*h,S=w+l*(h+1),P=w+1+l*(h+1),C=w+1+l*h;p.push(M,S,C),p.push(S,P,C)}this.setIndex(p),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zv=`#ifdef USE_ALPHAHASH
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
#endif`,Jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_x=`vec3 transformedNormal = objectNormal;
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
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`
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
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zx=`uniform bool receiveShadow;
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
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Yx=`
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`#ifdef USE_MORPHTARGETS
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
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,My=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$y=`uniform sampler2D t2D;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,d1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,_1=`#define TOON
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
}`,b1=`#define TOON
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
}`,M1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,E1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:$v,alphahash_pars_fragment:Zv,alphamap_fragment:Jv,alphamap_pars_fragment:Kv,alphatest_fragment:Qv,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:rx,begin_vertex:sx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:vx,common:xx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:_x,displacementmap_pars_vertex:bx,displacementmap_vertex:Mx,emissivemap_fragment:wx,emissivemap_pars_fragment:Sx,colorspace_fragment:Ex,colorspace_pars_fragment:Ax,envmap_fragment:Tx,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Rx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Vx,envmap_vertex:Ix,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Nx,fog_pars_fragment:Ux,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:kx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Bx,lights_pars_begin:zx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:qx,lights_physical_fragment:Xx,lights_physical_pars_fragment:jx,lights_fragment_begin:Yx,lights_fragment_maps:$x,lights_fragment_end:Zx,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:ey,map_fragment:ty,map_pars_fragment:ny,map_particle_fragment:iy,map_particle_pars_fragment:ry,metalnessmap_fragment:sy,metalnessmap_pars_fragment:oy,morphinstance_vertex:ay,morphcolor_vertex:ly,morphnormal_vertex:cy,morphtarget_pars_vertex:uy,morphtarget_vertex:dy,normal_fragment_begin:hy,normal_fragment_maps:fy,normal_pars_fragment:py,normal_pars_vertex:my,normal_vertex:gy,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:_y,iridescence_pars_fragment:by,opaque_fragment:My,packing:wy,premultiplied_alpha_fragment:Sy,project_vertex:Ey,dithering_fragment:Ay,dithering_pars_fragment:Ty,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Iy,shadowmap_vertex:Ly,shadowmask_pars_fragment:Dy,skinbase_vertex:Ny,skinning_pars_vertex:Uy,skinning_vertex:Fy,skinnormal_vertex:ky,specularmap_fragment:Oy,specularmap_pars_fragment:By,tonemapping_fragment:zy,tonemapping_pars_fragment:Vy,transmission_fragment:Hy,transmission_pars_fragment:Gy,uv_pars_fragment:Wy,uv_pars_vertex:qy,uv_vertex:Xy,worldpos_vertex:jy,background_vert:Yy,background_frag:$y,backgroundCube_vert:Zy,backgroundCube_frag:Jy,cube_vert:Ky,cube_frag:Qy,depth_vert:e1,depth_frag:t1,distanceRGBA_vert:n1,distanceRGBA_frag:i1,equirect_vert:r1,equirect_frag:s1,linedashed_vert:o1,linedashed_frag:a1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:u1,meshlambert_frag:d1,meshmatcap_vert:h1,meshmatcap_frag:f1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:v1,meshphysical_vert:x1,meshphysical_frag:y1,meshtoon_vert:_1,meshtoon_frag:b1,points_vert:M1,points_frag:w1,shadow_vert:S1,shadow_frag:E1,sprite_vert:A1,sprite_frag:T1},$e={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ji={basic:{uniforms:Qn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Qn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new wt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Qn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Qn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Qn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new wt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Qn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Qn([$e.points,$e.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Qn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Qn([$e.common,$e.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Qn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Qn([$e.sprite,$e.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Qn([$e.common,$e.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Qn([$e.lights,$e.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};ji.physical={uniforms:Qn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var za={r:0,b:0,g:0},ls=new Yi,C1=new en;function R1(n,e,t,i,r,s,o){let a=new wt(0),c=s===!0?0:1,l,u,d=null,f=0,p=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1,S=g(w);S===null?h(a,c):S&&S.isColor&&(h(S,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){let S=g(M);S&&(S.isCubeTexture||S.mapping===El)?(u===void 0&&(u=new $t(new ms(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:eo(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ls.copy(M.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(ls)),u.material.toneMapped=Yt.getTransfer(S.colorSpace)!==on,(d!==S||f!==S.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=S,f=S.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new $t(new gs(2,2),new $i({name:"BackgroundMaterial",uniforms:eo(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(S.colorSpace)!==on,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,f=S.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,M){w.getRGB(za,yp(n)),i.buffers.color.setClear(za.r,za.g,za.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(a,c)},render:v,addToRenderList:m}}function P1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(x,b,T,E,I){let k=!1,L=d(E,T,b);s!==L&&(s=L,l(s.object)),k=p(x,E,T,I),k&&g(x,E,T,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,S(x,b,T,E),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function d(x,b,T){let E=T.wireframe===!0,I=i[x.id];I===void 0&&(I={},i[x.id]=I);let k=I[b.id];k===void 0&&(k={},I[b.id]=k);let L=k[E];return L===void 0&&(L=f(c()),k[E]=L),L}function f(x){let b=[],T=[],E=[];for(let I=0;I<t;I++)b[I]=0,T[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:T,attributeDivisors:E,object:x,attributes:{},index:null}}function p(x,b,T,E){let I=s.attributes,k=b.attributes,L=0,Y=T.getAttributes();for(let V in Y)if(Y[V].location>=0){let ce=I[V],he=k[V];if(he===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(he=x.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;L++}return s.attributesNum!==L||s.index!==E}function g(x,b,T,E){let I={},k=b.attributes,L=0,Y=T.getAttributes();for(let V in Y)if(Y[V].location>=0){let ce=k[V];ce===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor));let he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),I[V]=he,L++}s.attributes=I,s.attributesNum=L,s.index=E}function v(){let x=s.newAttributes;for(let b=0,T=x.length;b<T;b++)x[b]=0}function m(x){h(x,0)}function h(x,b){let T=s.newAttributes,E=s.enabledAttributes,I=s.attributeDivisors;T[x]=1,E[x]===0&&(n.enableVertexAttribArray(x),E[x]=1),I[x]!==b&&(n.vertexAttribDivisor(x,b),I[x]=b)}function w(){let x=s.newAttributes,b=s.enabledAttributes;for(let T=0,E=b.length;T<E;T++)b[T]!==x[T]&&(n.disableVertexAttribArray(T),b[T]=0)}function M(x,b,T,E,I,k,L){L===!0?n.vertexAttribIPointer(x,b,T,I,k):n.vertexAttribPointer(x,b,T,E,I,k)}function S(x,b,T,E){v();let I=E.attributes,k=T.getAttributes(),L=b.defaultAttributeValues;for(let Y in k){let V=k[Y];if(V.location>=0){let ae=I[Y];if(ae===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor)),ae!==void 0){let ce=ae.normalized,he=ae.itemSize,$=e.get(ae);if($===void 0)continue;let Z=$.buffer,q=$.type,K=$.bytesPerElement,oe=q===n.INT||q===n.UNSIGNED_INT||ae.gpuType===xd;if(ae.isInterleavedBufferAttribute){let de=ae.data,ye=de.stride,Fe=ae.offset;if(de.isInstancedInterleavedBuffer){for(let Re=0;Re<V.locationSize;Re++)h(V.location+Re,de.meshPerAttribute);x.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Re=0;Re<V.locationSize;Re++)m(V.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Re=0;Re<V.locationSize;Re++)M(V.location+Re,he/V.locationSize,q,ce,ye*K,(Fe+he/V.locationSize*Re)*K,oe)}else{if(ae.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)h(V.location+de,ae.meshPerAttribute);x.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let de=0;de<V.locationSize;de++)m(V.location+de);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let de=0;de<V.locationSize;de++)M(V.location+de,he/V.locationSize,q,ce,he*K,he/V.locationSize*de*K,oe)}}else if(L!==void 0){let ce=L[Y];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(V.location,ce);break;case 3:n.vertexAttrib3fv(V.location,ce);break;case 4:n.vertexAttrib4fv(V.location,ce);break;default:n.vertexAttrib1fv(V.location,ce)}}}}w()}function P(){U();for(let x in i){let b=i[x];for(let T in b){let E=b[T];for(let I in E)u(E[I].object),delete E[I];delete b[T]}delete i[x]}}function C(x){if(i[x.id]===void 0)return;let b=i[x.id];for(let T in b){let E=b[T];for(let I in E)u(E[I].object),delete E[I];delete b[T]}delete i[x.id]}function A(x){for(let b in i){let T=i[b];if(T[x.id]===void 0)continue;let E=T[x.id];for(let I in E)u(E[I].object),delete E[I];delete T[x.id]}}function U(){H(),o=!0,s!==r&&(s=r,l(s.object))}function H(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:H,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function I1(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function c(l,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];for(let v=0;v<f.length;v++)t.update(g,i,f[v])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function L1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Oi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let U=A===jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==hr&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ur&&!U)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:P,maxSamples:C}}function D1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ar,a=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let w=s?0:i,M=w*4,S=h.clippingState||null;c.value=S,S=u(g,f,M,p);for(let P=0;P!==M;++P)S[P]=t[P];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let h=p+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,S=p;M!==v;++M,S+=4)o.copy(d[M]).applyMatrix4(w,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function N1(n){let e=new WeakMap;function t(o,a){return a===cu?o.mapping=$s:a===uu&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cu||a===uu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new qu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var to=class extends ul{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gs=4,Sf=[.125,.215,.35,.446,.526,.582],hs=20,qc=new to,Ef=new wt,Xc=null,jc=0,Yc=0,$c=!1,us=(1+Math.sqrt(5))/2,Hs=1/us,Af=[new J(-us,Hs,0),new J(us,Hs,0),new J(-Hs,0,us),new J(Hs,0,us),new J(0,us,-Hs),new J(0,us,Hs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],no=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,jc,Yc),this._renderer.xr.enabled=$c,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:jo,format:Oi,colorSpace:Br,depthBuffer:!1},r=Tf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U1(s)),this._blurMaterial=F1(s,e,t)}return r}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,r){let a=new ui(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ef),u.toneMapping=Dr,u.autoClear=!1;let p=new di({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),g=new $t(new ms,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Ef),v=!0);for(let h=0;h<6;h++){let w=h%3;w===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):w===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));let M=this._cubeSize;Va(r,w*M,h>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===$s||e.mapping===Zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Va(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Af[(r-s-1)%Af.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new $t(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*hs-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):hs;m>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let h=[],w=0;for(let A=0;A<hs;++A){let U=A/v,H=Math.exp(-U*U/2);h.push(H),A===0?w+=H:A<m&&(w+=2*H)}for(let A=0;A<h.length;A++)h[A]=h[A]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let S=this._sizeLods[r],P=3*S*(r>M-Gs?r-M+Gs:0),C=4*(this._cubeSize-S);Va(t,P,C,3*S,2*S),c.setRenderTarget(t),c.render(d,qc)}};function U1(n){let e=[],t=[],i=[],r=n,s=n-Gs+1+Sf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Gs?c=Sf[o-n+Gs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,m=2,h=1,w=new Float32Array(v*g*p),M=new Float32Array(m*g*p),S=new Float32Array(h*g*p);for(let C=0;C<p;C++){let A=C%3*2/3-1,U=C>2?0:-1,H=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];w.set(H,v*g*C),M.set(f,m*g*C);let x=[C,C,C,C,C,C];S.set(x,h*g*C)}let P=new In;P.setAttribute("position",new Pn(w,v)),P.setAttribute("uv",new Pn(M,m)),P.setAttribute("faceIndex",new Pn(S,h)),e.push(P),r>Gs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tf(n,e,t){let i=new fr(n,e,t);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Va(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function F1(n,e,t){let i=new Float32Array(hs),r=new J(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Cf(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Rf(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Ed(){return`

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
	`}function k1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===cu||c===uu,u=c===$s||c===Zs;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new no(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new no(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function O1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ka("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function B1(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,h=v.length;m<h;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let v=p[g];for(let m=0,h=v.length;m<h;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let M=0,S=w.length;M<S;M+=3){let P=w[M+0],C=w[M+1],A=w[M+2];f.push(P,C,C,A,A,P)}}else if(g!==void 0){let w=g.array;v=g.version;for(let M=0,S=w.length/3-1;M<S;M+=3){let P=M+0,C=M+1,A=M+2;f.push(P,C,C,A,A,P)}}else return;let m=new(vp(f)?cl:ll)(f,1);m.version=v;let h=s.get(d);h&&e.remove(h),s.set(d,m)}function u(d){let f=s.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function z1(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function d(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/o,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,v,0,g);let h=0;for(let w=0;w<g;w++)h+=p[w];for(let w=0;w<v.length;w++)t.update(h,i,v[w])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function V1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function H1(n,e,t){let i=new WeakMap,r=new Jt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let H=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let C=new Float32Array(S*P*4*d),A=new al(C,S,P,d);A.type=ur,A.needsUpdate=!0;let U=M*4;for(let x=0;x<d;x++){let b=m[x],T=h[x],E=w[x],I=S*P*4*x;for(let k=0;k<b.count;k++){let L=k*U;p===!0&&(r.fromBufferAttribute(b,k),C[I+L+0]=r.x,C[I+L+1]=r.y,C[I+L+2]=r.z,C[I+L+3]=0),g===!0&&(r.fromBufferAttribute(T,k),C[I+L+4]=r.x,C[I+L+5]=r.y,C[I+L+6]=r.z,C[I+L+7]=0),v===!0&&(r.fromBufferAttribute(E,k),C[I+L+8]=r.x,C[I+L+9]=r.y,C[I+L+10]=r.z,C[I+L+11]=E.itemSize===4?r.w:1)}}f={count:d,texture:A,size:new Ft(S,P)},i.set(a,f),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function G1(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var hl=class extends _i{constructor(e,t,i,r,s,o,a,c,l,u=qs){if(u!==qs&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===qs&&(i=ps),i===void 0&&u===Ks&&(i=Js),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ci,this.minFilter=c!==void 0?c:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bp=new _i,Pf=new hl(1,1),Mp=new al,wp=new Gu,Sp=new dl,If=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function ao(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=If[r];if(s===void 0&&(s=new Float32Array(r),If[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=Lf[e];t===void 0&&(t=new Int32Array(e),Lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function W1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function Y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),Dn(t,i)}}function $1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),Dn(t,i)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),Dn(t,i)}}function J1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function t_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function s_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Pf.compareFunction=gp,s=Pf):s=bp,t.setTexture2D(e||s,r)}function o_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wp,r)}function a_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Sp,r)}function l_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mp,r)}function c_(n){switch(n){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return j1;case 35674:return Y1;case 35675:return $1;case 35676:return Z1;case 5124:case 35670:return J1;case 35667:case 35671:return K1;case 35668:case 35672:return Q1;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}function u_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=ao(e,this.size,2);n.uniform2fv(this.addr,t)}function h_(n,e){let t=ao(e,this.size,3);n.uniform3fv(this.addr,t)}function f_(n,e){let t=ao(e,this.size,4);n.uniform4fv(this.addr,t)}function p_(n,e){let t=ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m_(n,e){let t=ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g_(n,e){let t=ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function v_(n,e){n.uniform1iv(this.addr,e)}function x_(n,e){n.uniform2iv(this.addr,e)}function y_(n,e){n.uniform3iv(this.addr,e)}function __(n,e){n.uniform4iv(this.addr,e)}function b_(n,e){n.uniform1uiv(this.addr,e)}function M_(n,e){n.uniform2uiv(this.addr,e)}function w_(n,e){n.uniform3uiv(this.addr,e)}function S_(n,e){n.uniform4uiv(this.addr,e)}function E_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||bp,s[o])}function A_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wp,s[o])}function T_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Sp,s[o])}function C_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Mp,s[o])}function R_(n){switch(n){case 5126:return u_;case 35664:return d_;case 35665:return h_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return v_;case 35667:case 35671:return x_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return b_;case 36294:return M_;case 36295:return w_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return C_}}var Xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Ff(n,e){n.seq.push(e),n.map[e.id]=e}function P_(n,e,t){let i=n.name,r=i.length;for(Zc.lastIndex=0;;){let s=Zc.exec(i),o=Zc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Ff(t,l===void 0?new Xu(a,n,e):new ju(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Yu(a),Ff(t,d)),t=d}}}var js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);P_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function kf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var I_=37297,L_=0;function D_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function N_(n){let e=Yt.getPrimaries(Yt.workingColorSpace),t=Yt.getPrimaries(n),i;switch(e===t?i="":e===il&&t===nl?i="LinearDisplayP3ToLinearSRGB":e===nl&&t===il&&(i="LinearSRGBToLinearDisplayP3"),n){case Br:case Al:return[i,"LinearTransferOETF"];case ei:case Sd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Of(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+D_(n.getShaderSource(e),o)}else return r}function U_(n,e){let t=N_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function F_(n,e){let t;switch(e){case av:t="Linear";break;case lv:t="Reinhard";break;case cv:t="Cineon";break;case vd:t="ACESFilmic";break;case dv:t="AgX";break;case hv:t="Neutral";break;case uv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new J;function k_(){Yt.getLuminanceCoefficients(Ha);let n=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function B_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Oo(n){return n!==""}function Bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(n){return n.replace(V_,G_)}var H_=new Map;function G_(n,e){let t=Pt[e];if(t===void 0){let i=H_.get(e);if(i!==void 0)t=Pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $u(t)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(n){return n.replace(W_,q_)}function q_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function X_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===np?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===z0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===or&&(e="SHADOWMAP_TYPE_VSM"),e}function j_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Zs:e="ENVMAP_TYPE_CUBE";break;case El:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function $_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ip:e="ENVMAP_BLENDING_MULTIPLY";break;case sv:e="ENVMAP_BLENDING_MIX";break;case ov:e="ENVMAP_BLENDING_ADD";break}return e}function Z_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function J_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=X_(t),l=j_(t),u=Y_(t),d=$_(t),f=Z_(t),p=O_(t),g=B_(s),v=r.createProgram(),m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oo).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oo).join(`
`),h.length>0&&(h+=`
`)):(m=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),h=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Dr?F_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),o=$u(o),o=Bf(o,t),o=zf(o,t),a=$u(a),a=Bf(a,t),a=zf(a,t),o=Vf(o),a=Vf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=w+m+o,S=w+h+a,P=kf(r,r.VERTEX_SHADER,M),C=kf(r,r.FRAGMENT_SHADER,S);r.attachShader(v,P),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(b){if(n.debug.checkShaderErrors){let T=r.getProgramInfoLog(v).trim(),E=r.getShaderInfoLog(P).trim(),I=r.getShaderInfoLog(C).trim(),k=!0,L=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,P,C);else{let Y=Of(r,P,"vertex"),V=Of(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+T+`
`+Y+`
`+V)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(E===""||I==="")&&(L=!1);L&&(b.diagnostics={runnable:k,programLog:T,vertexShader:{log:E,prefix:m},fragmentShader:{log:I,prefix:h}})}r.deleteShader(P),r.deleteShader(C),U=new js(r,v),H=z_(r,v)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let H;this.getAttributes=function(){return H===void 0&&A(this),H};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,I_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=C,this}var K_=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ju(e),t.set(e,i)),i}},Ju=class{constructor(e){this.id=K_++,this.code=e,this.usedTimes=0}};function Q_(n,e,t,i,r,s,o){let a=new Ho,c=new Zu,l=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,p=r.vertexTextures,g=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function h(x,b,T,E,I){let k=E.fog,L=I.geometry,Y=x.isMeshStandardMaterial?E.environment:null,V=(x.isMeshStandardMaterial?t:e).get(x.envMap||Y),ae=V&&V.mapping===El?V.image.height:null,ce=v[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let he=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=he!==void 0?he.length:0,Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let q,K,oe,de;if(ce){let pn=ji[ce];q=pn.vertexShader,K=pn.fragmentShader}else q=x.vertexShader,K=x.fragmentShader,c.update(x),oe=c.getVertexShaderID(x),de=c.getFragmentShaderID(x);let ye=n.getRenderTarget(),Fe=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,Te=!!x.map,We=!!x.matcap,G=!!V,Ie=!!x.aoMap,ke=!!x.lightMap,Me=!!x.bumpMap,Ee=!!x.normalMap,Ne=!!x.displacementMap,Ve=!!x.emissiveMap,B=!!x.metalnessMap,R=!!x.roughnessMap,se=x.anisotropy>0,we=x.clearcoat>0,Pe=x.dispersion>0,xe=x.iridescence>0,me=x.sheen>0,Se=x.transmission>0,ve=se&&!!x.anisotropyMap,Ce=we&&!!x.clearcoatMap,ge=we&&!!x.clearcoatNormalMap,He=we&&!!x.clearcoatRoughnessMap,Ke=xe&&!!x.iridescenceMap,et=xe&&!!x.iridescenceThicknessMap,qe=me&&!!x.sheenColorMap,lt=me&&!!x.sheenRoughnessMap,Qe=!!x.specularMap,St=!!x.specularColorMap,W=!!x.specularIntensityMap,je=Se&&!!x.transmissionMap,ue=Se&&!!x.thicknessMap,be=!!x.gradientMap,Ue=!!x.alphaMap,Oe=x.alphaTest>0,gt=!!x.alphaHash,Ot=!!x.extensions,un=Dr;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(un=n.toneMapping);let Lt={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:K,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Br,alphaToCoverage:!!x.alphaToCoverage,map:Te,matcap:We,envMap:G,envMapMode:G&&V.mapping,envMapCubeUVHeight:ae,aoMap:Ie,lightMap:ke,bumpMap:Me,normalMap:Ee,displacementMap:p&&Ne,emissiveMap:Ve,normalMapObjectSpace:Ee&&x.normalMapType===gv,normalMapTangentSpace:Ee&&x.normalMapType===mp,metalnessMap:B,roughnessMap:R,anisotropy:se,anisotropyMap:ve,clearcoat:we,clearcoatMap:Ce,clearcoatNormalMap:ge,clearcoatRoughnessMap:He,dispersion:Pe,iridescence:xe,iridescenceMap:Ke,iridescenceThicknessMap:et,sheen:me,sheenColorMap:qe,sheenRoughnessMap:lt,specularMap:Qe,specularColorMap:St,specularIntensityMap:W,transmission:Se,transmissionMap:je,thicknessMap:ue,gradientMap:be,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Oe,alphaHash:gt,combine:x.combine,mapUv:Te&&m(x.map.channel),aoMapUv:Ie&&m(x.aoMap.channel),lightMapUv:ke&&m(x.lightMap.channel),bumpMapUv:Me&&m(x.bumpMap.channel),normalMapUv:Ee&&m(x.normalMap.channel),displacementMapUv:Ne&&m(x.displacementMap.channel),emissiveMapUv:Ve&&m(x.emissiveMap.channel),metalnessMapUv:B&&m(x.metalnessMap.channel),roughnessMapUv:R&&m(x.roughnessMap.channel),anisotropyMapUv:ve&&m(x.anisotropyMap.channel),clearcoatMapUv:Ce&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:et&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&m(x.sheenRoughnessMap.channel),specularMapUv:Qe&&m(x.specularMap.channel),specularColorMapUv:St&&m(x.specularColorMap.channel),specularIntensityMapUv:W&&m(x.specularIntensityMap.channel),transmissionMapUv:je&&m(x.transmissionMap.channel),thicknessMapUv:ue&&m(x.thicknessMap.channel),alphaMapUv:Ue&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ee||se),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Te||Ue),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:I.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:un,decodeVideoTexture:Te&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===on,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gn,flipSided:x.side===Yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function w(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)b.push(T),b.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(M(b,x),S(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function M(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function S(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),x.push(a.mask)}function P(x){let b=v[x.type],T;if(b){let E=ji[b];T=Gv.clone(E.uniforms)}else T=x.uniforms;return T}function C(x,b){let T;for(let E=0,I=u.length;E<I;E++){let k=u[E];if(k.cacheKey===b){T=k,++T.usedTimes;break}}return T===void 0&&(T=new J_(n,b,x,s),u.push(T)),T}function A(x){if(--x.usedTimes===0){let b=u.indexOf(x);u[b]=u[u.length-1],u.pop(),x.destroy()}}function U(x){c.remove(x)}function H(){c.dispose()}return{getParameters:h,getProgramCacheKey:w,getUniforms:P,acquireProgram:C,releaseProgram:A,releaseShaderCache:U,programs:u,dispose:H}}function eb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function tb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,p,g,v,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=m),e++,h}function a(d,f,p,g,v,m){let h=o(d,f,p,g,v,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(d,f,p,g,v,m){let h=o(d,f,p,g,v,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||tb),i.length>1&&i.sort(f||Gf),r.length>1&&r.sort(f||Gf)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function nb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Wf,n.set(i,[o])):r>=s.length?(o=new Wf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ib(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new wt};break;case"SpotLight":t={position:new J,direction:new J,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function rb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var sb=0;function ob(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ab(n){let e=new ib,t=rb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new J);let r=new J,s=new en,o=new en;function a(l){let u=0,d=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,g=0,v=0,m=0,h=0,w=0,M=0,S=0,P=0,C=0,A=0;l.sort(ob);for(let H=0,x=l.length;H<x;H++){let b=l[H],T=b.color,E=b.intensity,I=b.distance,k=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=T.r*E,d+=T.g*E,f+=T.b*E;else if(b.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(b.sh.coefficients[L],E);A++}else if(b.isDirectionalLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Y=b.shadow,V=t.get(b);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=b.shadow.matrix,w++}i.directional[p]=L,p++}else if(b.isSpotLight){let L=e.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(T).multiplyScalar(E),L.distance=I,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,i.spot[v]=L;let Y=b.shadow;if(b.map&&(i.spotLightMap[P]=b.map,P++,Y.updateMatrices(b),b.castShadow&&C++),i.spotLightMatrix[v]=Y.matrix,b.castShadow){let V=t.get(b);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=k,S++}v++}else if(b.isRectAreaLight){let L=e.get(b);L.color.copy(T).multiplyScalar(E),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=L,m++}else if(b.isPointLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),L.distance=b.distance,L.decay=b.decay,b.castShadow){let Y=b.shadow,V=t.get(b);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=b.shadow.matrix,M++}i.point[g]=L,g++}else if(b.isHemisphereLight){let L=e.get(b);L.skyColor.copy(b.color).multiplyScalar(E),L.groundColor.copy(b.groundColor).multiplyScalar(E),i.hemi[h]=L,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==h||U.numDirectionalShadows!==w||U.numPointShadows!==M||U.numSpotShadows!==S||U.numSpotMaps!==P||U.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,U.directionalLength=p,U.pointLength=g,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=h,U.numDirectionalShadows=w,U.numPointShadows=M,U.numSpotShadows=S,U.numSpotMaps=P,U.numLightProbes=A,i.version=sb++)}function c(l,u){let d=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let M=l[h];if(M.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(M.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let S=i.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function qf(n){let e=new ab(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function lb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new qf(n),e.set(r,[a])):s>=o.length?(a=new qf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ku=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qu=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`;function db(n,e,t){let i=new Go,r=new Ft,s=new Ft,o=new Jt,a=new Ku({depthPacking:mv}),c=new Qu,l={},u=t.maxTextureSize,d={[Nr]:Yn,[Yn]:Nr,[Gn]:Gn},f=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:cb,fragmentShader:ub}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new In;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=np;let h=this.type;this.render=function(C,A,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let H=n.getRenderTarget(),x=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Lr),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let E=h!==or&&this.type===or,I=h===or&&this.type!==or;for(let k=0,L=C.length;k<L;k++){let Y=C[k],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let ae=V.getFrameExtents();if(r.multiply(ae),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,V.mapSize.y=s.y)),V.map===null||E===!0||I===!0){let he=this.type!==or?{minFilter:Ci,magFilter:Ci}:{};V.map!==null&&V.map.dispose(),V.map=new fr(r.x,r.y,he),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let ce=V.getViewportCount();for(let he=0;he<ce;he++){let $=V.getViewport(he);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),T.viewport(o),V.updateMatrices(Y,he),i=V.getFrustum(),S(A,U,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===or&&w(V,U),V.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(H,x,b)};function w(C,A){let U=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new fr(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,U,f,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,U,p,v,null)}function M(C,A,U,H){let x=null,b=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)x=b;else if(x=U.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let T=x.uuid,E=A.uuid,I=l[T];I===void 0&&(I={},l[T]=I);let k=I[E];k===void 0&&(k=x.clone(),I[E]=k,A.addEventListener("dispose",P)),x=k}if(x.visible=A.visible,x.wireframe=A.wireframe,H===or?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,U.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let T=n.properties.get(x);T.light=U}return x}function S(C,A,U,H,x){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===or)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let E=e.update(C),I=C.material;if(Array.isArray(I)){let k=E.groups;for(let L=0,Y=k.length;L<Y;L++){let V=k[L],ae=I[V.materialIndex];if(ae&&ae.visible){let ce=M(C,ae,H,x);C.onBeforeShadow(n,C,A,U,E,ce,V),n.renderBufferDirect(U,null,E,ce,C,V),C.onAfterShadow(n,C,A,U,E,ce,V)}}}else if(I.visible){let k=M(C,I,H,x);C.onBeforeShadow(n,C,A,U,E,k,null),n.renderBufferDirect(U,null,E,k,C,null),C.onAfterShadow(n,C,A,U,E,k,null)}}let T=C.children;for(let E=0,I=T.length;E<I;E++)S(T[E],A,U,H,x)}function P(C){C.target.removeEventListener("dispose",P);for(let U in l){let H=l[U],x=C.target.uuid;x in H&&(H[x].dispose(),delete H[x])}}}var hb={[nu]:iu,[ru]:au,[su]:lu,[Ys]:ou,[iu]:nu,[au]:ru,[lu]:su,[ou]:Ys};function fb(n){function e(){let W=!1,je=new Jt,ue=null,be=new Jt(0,0,0,0);return{setMask:function(Ue){ue!==Ue&&!W&&(n.colorMask(Ue,Ue,Ue,Ue),ue=Ue)},setLocked:function(Ue){W=Ue},setClear:function(Ue,Oe,gt,Ot,un){un===!0&&(Ue*=Ot,Oe*=Ot,gt*=Ot),je.set(Ue,Oe,gt,Ot),be.equals(je)===!1&&(n.clearColor(Ue,Oe,gt,Ot),be.copy(je))},reset:function(){W=!1,ue=null,be.set(-1,0,0,0)}}}function t(){let W=!1,je=!1,ue=null,be=null,Ue=null;return{setReversed:function(Oe){je=Oe},setTest:function(Oe){Oe?oe(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(Oe){ue!==Oe&&!W&&(n.depthMask(Oe),ue=Oe)},setFunc:function(Oe){if(je&&(Oe=hb[Oe]),be!==Oe){switch(Oe){case nu:n.depthFunc(n.NEVER);break;case iu:n.depthFunc(n.ALWAYS);break;case ru:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case au:n.depthFunc(n.GREATER);break;case lu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Oe}},setLocked:function(Oe){W=Oe},setClear:function(Oe){Ue!==Oe&&(n.clearDepth(Oe),Ue=Oe)},reset:function(){W=!1,ue=null,be=null,Ue=null}}}function i(){let W=!1,je=null,ue=null,be=null,Ue=null,Oe=null,gt=null,Ot=null,un=null;return{setTest:function(Lt){W||(Lt?oe(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(Lt){je!==Lt&&!W&&(n.stencilMask(Lt),je=Lt)},setFunc:function(Lt,pn,Sn){(ue!==Lt||be!==pn||Ue!==Sn)&&(n.stencilFunc(Lt,pn,Sn),ue=Lt,be=pn,Ue=Sn)},setOp:function(Lt,pn,Sn){(Oe!==Lt||gt!==pn||Ot!==Sn)&&(n.stencilOp(Lt,pn,Sn),Oe=Lt,gt=pn,Ot=Sn)},setLocked:function(Lt){W=Lt},setClear:function(Lt){un!==Lt&&(n.clearStencil(Lt),un=Lt)},reset:function(){W=!1,je=null,ue=null,be=null,Ue=null,Oe=null,gt=null,Ot=null,un=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,f=[],p=null,g=!1,v=null,m=null,h=null,w=null,M=null,S=null,P=null,C=new wt(0,0,0),A=0,U=!1,H=null,x=null,b=null,T=null,E=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,L=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=L>=1):Y.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=L>=2);let V=null,ae={},ce=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),$=new Jt().fromArray(ce),Z=new Jt().fromArray(he);function q(W,je,ue,be){let Ue=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(W,Oe),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<ue;gt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(je,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(je+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Oe}let K={};K[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),s.setFunc(Ys),ke(!1),Me(Jh),oe(n.CULL_FACE),G(Lr);function oe(W){l[W]!==!0&&(n.enable(W),l[W]=!0)}function de(W){l[W]!==!1&&(n.disable(W),l[W]=!1)}function ye(W,je){return u[W]!==je?(n.bindFramebuffer(W,je),u[W]=je,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=je),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=je),!0):!1}function Fe(W,je){let ue=f,be=!1;if(W){ue=d.get(je),ue===void 0&&(ue=[],d.set(je,ue));let Ue=W.textures;if(ue.length!==Ue.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,gt=Ue.length;Oe<gt;Oe++)ue[Oe]=n.COLOR_ATTACHMENT0+Oe;ue.length=Ue.length,be=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,be=!0);be&&n.drawBuffers(ue)}function Re(W){return p!==W?(n.useProgram(W),p=W,!0):!1}let Te={[ds]:n.FUNC_ADD,[H0]:n.FUNC_SUBTRACT,[G0]:n.FUNC_REVERSE_SUBTRACT};Te[W0]=n.MIN,Te[q0]=n.MAX;let We={[X0]:n.ZERO,[j0]:n.ONE,[Y0]:n.SRC_COLOR,[eu]:n.SRC_ALPHA,[ev]:n.SRC_ALPHA_SATURATE,[K0]:n.DST_COLOR,[Z0]:n.DST_ALPHA,[$0]:n.ONE_MINUS_SRC_COLOR,[tu]:n.ONE_MINUS_SRC_ALPHA,[Q0]:n.ONE_MINUS_DST_COLOR,[J0]:n.ONE_MINUS_DST_ALPHA,[tv]:n.CONSTANT_COLOR,[nv]:n.ONE_MINUS_CONSTANT_COLOR,[iv]:n.CONSTANT_ALPHA,[rv]:n.ONE_MINUS_CONSTANT_ALPHA};function G(W,je,ue,be,Ue,Oe,gt,Ot,un,Lt){if(W===Lr){g===!0&&(de(n.BLEND),g=!1);return}if(g===!1&&(oe(n.BLEND),g=!0),W!==V0){if(W!==v||Lt!==U){if((m!==ds||M!==ds)&&(n.blendEquation(n.FUNC_ADD),m=ds,M=ds),Lt)switch(W){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.ONE,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}h=null,w=null,S=null,P=null,C.set(0,0,0),A=0,v=W,U=Lt}return}Ue=Ue||je,Oe=Oe||ue,gt=gt||be,(je!==m||Ue!==M)&&(n.blendEquationSeparate(Te[je],Te[Ue]),m=je,M=Ue),(ue!==h||be!==w||Oe!==S||gt!==P)&&(n.blendFuncSeparate(We[ue],We[be],We[Oe],We[gt]),h=ue,w=be,S=Oe,P=gt),(Ot.equals(C)===!1||un!==A)&&(n.blendColor(Ot.r,Ot.g,Ot.b,un),C.copy(Ot),A=un),v=W,U=!1}function Ie(W,je){W.side===Gn?de(n.CULL_FACE):oe(n.CULL_FACE);let ue=W.side===Yn;je&&(ue=!ue),ke(ue),W.blending===Ws&&W.transparent===!1?G(Lr):G(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),s.setFunc(W.depthFunc),s.setTest(W.depthTest),s.setMask(W.depthWrite),r.setMask(W.colorWrite);let be=W.stencilWrite;o.setTest(be),be&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ne(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(W){H!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),H=W)}function Me(W){W!==O0?(oe(n.CULL_FACE),W!==x&&(W===Jh?n.cullFace(n.BACK):W===B0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),x=W}function Ee(W){W!==b&&(k&&n.lineWidth(W),b=W)}function Ne(W,je,ue){W?(oe(n.POLYGON_OFFSET_FILL),(T!==je||E!==ue)&&(n.polygonOffset(je,ue),T=je,E=ue)):de(n.POLYGON_OFFSET_FILL)}function Ve(W){W?oe(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function B(W){W===void 0&&(W=n.TEXTURE0+I-1),V!==W&&(n.activeTexture(W),V=W)}function R(W,je,ue){ue===void 0&&(V===null?ue=n.TEXTURE0+I-1:ue=V);let be=ae[ue];be===void 0&&(be={type:void 0,texture:void 0},ae[ue]=be),(be.type!==W||be.texture!==je)&&(V!==ue&&(n.activeTexture(ue),V=ue),n.bindTexture(W,je||K[W]),be.type=W,be.texture=je)}function se(){let W=ae[V];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function we(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ke(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(W){$.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),$.copy(W))}function qe(W){Z.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function lt(W,je){let ue=c.get(je);ue===void 0&&(ue=new WeakMap,c.set(je,ue));let be=ue.get(W);be===void 0&&(be=n.getUniformBlockIndex(je,W.name),ue.set(W,be))}function Qe(W,je){let be=c.get(je).get(W);a.get(je)!==be&&(n.uniformBlockBinding(je,be,W.__bindingPointIndex),a.set(je,be))}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},V=null,ae={},u={},d=new WeakMap,f=[],p=null,g=!1,v=null,m=null,h=null,w=null,M=null,S=null,P=null,C=new wt(0,0,0),A=0,U=!1,H=null,x=null,b=null,T=null,E=null,$.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:oe,disable:de,bindFramebuffer:ye,drawBuffers:Fe,useProgram:Re,setBlending:G,setMaterial:Ie,setFlipSided:ke,setCullFace:Me,setLineWidth:Ee,setPolygonOffset:Ne,setScissorTest:Ve,activeTexture:B,bindTexture:R,unbindTexture:se,compressedTexImage2D:we,compressedTexImage3D:Pe,texImage2D:He,texImage3D:Ke,updateUBOMapping:lt,uniformBlockBinding:Qe,texStorage2D:Ce,texStorage3D:ge,texSubImage2D:xe,texSubImage3D:me,compressedTexSubImage2D:Se,compressedTexSubImage3D:ve,scissor:et,viewport:qe,reset:St}}function Xf(n,e,t,i){let r=pb(i);switch(t){case lp:return n*e;case up:return n*e;case dp:return n*e*2;case hp:return n*e/r.components*r.byteLength;case bd:return n*e/r.components*r.byteLength;case fp:return n*e*2/r.components*r.byteLength;case Md:return n*e*2/r.components*r.byteLength;case cp:return n*e*3/r.components*r.byteLength;case Oi:return n*e*4/r.components*r.byteLength;case wd:return n*e*4/r.components*r.byteLength;case ja:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:case gu:return Math.max(n,16)*Math.max(e,8)/4;case fu:case mu:return Math.max(n,8)*Math.max(e,8)/2;case vu:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ja:case Nu:case Uu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pp:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ku:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pb(n){switch(n){case hr:case sp:return{byteLength:1,components:1};case zo:case op:case jo:return{byteLength:2,components:1};case yd:case _d:return{byteLength:2,components:4};case ps:case xd:case ur:return{byteLength:4,components:1};case ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function mb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,R){return p?new OffscreenCanvas(B,R):sl("canvas")}function v(B,R,se){let we=1,Pe=Ve(B);if((Pe.width>se||Pe.height>se)&&(we=se/Math.max(Pe.width,Pe.height)),we<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let xe=Math.floor(we*Pe.width),me=Math.floor(we*Pe.height);d===void 0&&(d=g(xe,me));let Se=R?g(xe,me):d;return Se.width=xe,Se.height=me,Se.getContext("2d").drawImage(B,0,0,xe,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Pe.width+"x"+Pe.height+") to ("+xe+"x"+me+")."),Se}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Pe.width+"x"+Pe.height+")."),B;return B}function m(B){return B.generateMipmaps&&B.minFilter!==Ci&&B.minFilter!==ki}function h(B){n.generateMipmap(B)}function w(B,R,se,we,Pe=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let xe=R;if(R===n.RED&&(se===n.FLOAT&&(xe=n.R32F),se===n.HALF_FLOAT&&(xe=n.R16F),se===n.UNSIGNED_BYTE&&(xe=n.R8)),R===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(xe=n.R8UI),se===n.UNSIGNED_SHORT&&(xe=n.R16UI),se===n.UNSIGNED_INT&&(xe=n.R32UI),se===n.BYTE&&(xe=n.R8I),se===n.SHORT&&(xe=n.R16I),se===n.INT&&(xe=n.R32I)),R===n.RG&&(se===n.FLOAT&&(xe=n.RG32F),se===n.HALF_FLOAT&&(xe=n.RG16F),se===n.UNSIGNED_BYTE&&(xe=n.RG8)),R===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(xe=n.RG8UI),se===n.UNSIGNED_SHORT&&(xe=n.RG16UI),se===n.UNSIGNED_INT&&(xe=n.RG32UI),se===n.BYTE&&(xe=n.RG8I),se===n.SHORT&&(xe=n.RG16I),se===n.INT&&(xe=n.RG32I)),R===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(xe=n.RGB8UI),se===n.UNSIGNED_SHORT&&(xe=n.RGB16UI),se===n.UNSIGNED_INT&&(xe=n.RGB32UI),se===n.BYTE&&(xe=n.RGB8I),se===n.SHORT&&(xe=n.RGB16I),se===n.INT&&(xe=n.RGB32I)),R===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(xe=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(xe=n.RGBA16UI),se===n.UNSIGNED_INT&&(xe=n.RGBA32UI),se===n.BYTE&&(xe=n.RGBA8I),se===n.SHORT&&(xe=n.RGBA16I),se===n.INT&&(xe=n.RGBA32I)),R===n.RGB&&se===n.UNSIGNED_INT_5_9_9_9_REV&&(xe=n.RGB9_E5),R===n.RGBA){let me=Pe?tl:Yt.getTransfer(we);se===n.FLOAT&&(xe=n.RGBA32F),se===n.HALF_FLOAT&&(xe=n.RGBA16F),se===n.UNSIGNED_BYTE&&(xe=me===on?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT_4_4_4_4&&(xe=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(xe=n.RGB5_A1)}return(xe===n.R16F||xe===n.R32F||xe===n.RG16F||xe===n.RG32F||xe===n.RGBA16F||xe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function M(B,R){let se;return B?R===null||R===ps||R===Js?se=n.DEPTH24_STENCIL8:R===ur?se=n.DEPTH32F_STENCIL8:R===zo&&(se=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ps||R===Js?se=n.DEPTH_COMPONENT24:R===ur?se=n.DEPTH_COMPONENT32F:R===zo&&(se=n.DEPTH_COMPONENT16),se}function S(B,R){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ci&&B.minFilter!==ki?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function P(B){let R=B.target;R.removeEventListener("dispose",P),A(R),R.isVideoTexture&&u.delete(R)}function C(B){let R=B.target;R.removeEventListener("dispose",C),H(R)}function A(B){let R=i.get(B);if(R.__webglInit===void 0)return;let se=B.source,we=f.get(se);if(we){let Pe=we[R.__cacheKey];Pe.usedTimes--,Pe.usedTimes===0&&U(B),Object.keys(we).length===0&&f.delete(se)}i.remove(B)}function U(B){let R=i.get(B);n.deleteTexture(R.__webglTexture);let se=B.source,we=f.get(se);delete we[R.__cacheKey],o.memory.textures--}function H(B){let R=i.get(B);if(B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(R.__webglFramebuffer[we]))for(let Pe=0;Pe<R.__webglFramebuffer[we].length;Pe++)n.deleteFramebuffer(R.__webglFramebuffer[we][Pe]);else n.deleteFramebuffer(R.__webglFramebuffer[we]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[we])}else{if(Array.isArray(R.__webglFramebuffer))for(let we=0;we<R.__webglFramebuffer.length;we++)n.deleteFramebuffer(R.__webglFramebuffer[we]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let we=0;we<R.__webglColorRenderbuffer.length;we++)R.__webglColorRenderbuffer[we]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[we]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let se=B.textures;for(let we=0,Pe=se.length;we<Pe;we++){let xe=i.get(se[we]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(se[we])}i.remove(B)}let x=0;function b(){x=0}function T(){let B=x;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),x+=1,B}function E(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function I(B,R){let se=i.get(B);if(B.isVideoTexture&&Ee(B),B.isRenderTargetTexture===!1&&B.version>0&&se.__version!==B.version){let we=B.image;if(we===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(se,B,R);return}}t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+R)}function k(B,R){let se=i.get(B);if(B.version>0&&se.__version!==B.version){Z(se,B,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+R)}function L(B,R){let se=i.get(B);if(B.version>0&&se.__version!==B.version){Z(se,B,R);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+R)}function Y(B,R){let se=i.get(B);if(B.version>0&&se.__version!==B.version){q(se,B,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+R)}let V={[du]:n.REPEAT,[cr]:n.CLAMP_TO_EDGE,[hu]:n.MIRRORED_REPEAT},ae={[Ci]:n.NEAREST,[fv]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[ki]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},ce={[vv]:n.NEVER,[wv]:n.ALWAYS,[xv]:n.LESS,[gp]:n.LEQUAL,[yv]:n.EQUAL,[Mv]:n.GEQUAL,[_v]:n.GREATER,[bv]:n.NOTEQUAL};function he(B,R){if(R.type===ur&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ki||R.magFilter===_c||R.magFilter===Ma||R.magFilter===fs||R.minFilter===ki||R.minFilter===_c||R.minFilter===Ma||R.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,V[R.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,V[R.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,V[R.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,ae[R.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,ae[R.minFilter]),R.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,ce[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ci||R.minFilter!==Ma&&R.minFilter!==fs||R.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function $(B,R){let se=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",P));let we=R.source,Pe=f.get(we);Pe===void 0&&(Pe={},f.set(we,Pe));let xe=E(R);if(xe!==B.__cacheKey){Pe[xe]===void 0&&(Pe[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,se=!0),Pe[xe].usedTimes++;let me=Pe[B.__cacheKey];me!==void 0&&(Pe[B.__cacheKey].usedTimes--,me.usedTimes===0&&U(R)),B.__cacheKey=xe,B.__webglTexture=Pe[xe].texture}return se}function Z(B,R,se){let we=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(we=n.TEXTURE_3D);let Pe=$(B,R),xe=R.source;t.bindTexture(we,B.__webglTexture,n.TEXTURE0+se);let me=i.get(xe);if(xe.version!==me.__version||Pe===!0){t.activeTexture(n.TEXTURE0+se);let Se=Yt.getPrimaries(Yt.workingColorSpace),ve=R.colorSpace===Ir?null:Yt.getPrimaries(R.colorSpace),Ce=R.colorSpace===Ir||Se===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ge=v(R.image,!1,r.maxTextureSize);ge=Ne(R,ge);let He=s.convert(R.format,R.colorSpace),Ke=s.convert(R.type),et=w(R.internalFormat,He,Ke,R.colorSpace,R.isVideoTexture);he(we,R);let qe,lt=R.mipmaps,Qe=R.isVideoTexture!==!0,St=me.__version===void 0||Pe===!0,W=xe.dataReady,je=S(R,ge);if(R.isDepthTexture)et=M(R.format===Ks,R.type),St&&(Qe?t.texStorage2D(n.TEXTURE_2D,1,et,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,et,ge.width,ge.height,0,He,Ke,null));else if(R.isDataTexture)if(lt.length>0){Qe&&St&&t.texStorage2D(n.TEXTURE_2D,je,et,lt[0].width,lt[0].height);for(let ue=0,be=lt.length;ue<be;ue++)qe=lt[ue],Qe?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,qe.width,qe.height,He,Ke,qe.data):t.texImage2D(n.TEXTURE_2D,ue,et,qe.width,qe.height,0,He,Ke,qe.data);R.generateMipmaps=!1}else Qe?(St&&t.texStorage2D(n.TEXTURE_2D,je,et,ge.width,ge.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,He,Ke,ge.data)):t.texImage2D(n.TEXTURE_2D,0,et,ge.width,ge.height,0,He,Ke,ge.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Qe&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,et,lt[0].width,lt[0].height,ge.depth);for(let ue=0,be=lt.length;ue<be;ue++)if(qe=lt[ue],R.format!==Oi)if(He!==null)if(Qe){if(W)if(R.layerUpdates.size>0){let Ue=Xf(qe.width,qe.height,R.format,R.type);for(let Oe of R.layerUpdates){let gt=qe.data.subarray(Oe*Ue/qe.data.BYTES_PER_ELEMENT,(Oe+1)*Ue/qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Oe,qe.width,qe.height,1,He,gt,0,0)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,qe.width,qe.height,ge.depth,He,qe.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,et,qe.width,qe.height,ge.depth,0,qe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,qe.width,qe.height,ge.depth,He,Ke,qe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,et,qe.width,qe.height,ge.depth,0,He,Ke,qe.data)}else{Qe&&St&&t.texStorage2D(n.TEXTURE_2D,je,et,lt[0].width,lt[0].height);for(let ue=0,be=lt.length;ue<be;ue++)qe=lt[ue],R.format!==Oi?He!==null?Qe?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,qe.width,qe.height,He,qe.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,et,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,qe.width,qe.height,He,Ke,qe.data):t.texImage2D(n.TEXTURE_2D,ue,et,qe.width,qe.height,0,He,Ke,qe.data)}else if(R.isDataArrayTexture)if(Qe){if(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,et,ge.width,ge.height,ge.depth),W)if(R.layerUpdates.size>0){let ue=Xf(ge.width,ge.height,R.format,R.type);for(let be of R.layerUpdates){let Ue=ge.data.subarray(be*ue/ge.data.BYTES_PER_ELEMENT,(be+1)*ue/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,ge.width,ge.height,1,He,Ke,Ue)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,He,Ke,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,et,ge.width,ge.height,ge.depth,0,He,Ke,ge.data);else if(R.isData3DTexture)Qe?(St&&t.texStorage3D(n.TEXTURE_3D,je,et,ge.width,ge.height,ge.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,He,Ke,ge.data)):t.texImage3D(n.TEXTURE_3D,0,et,ge.width,ge.height,ge.depth,0,He,Ke,ge.data);else if(R.isFramebufferTexture){if(St)if(Qe)t.texStorage2D(n.TEXTURE_2D,je,et,ge.width,ge.height);else{let ue=ge.width,be=ge.height;for(let Ue=0;Ue<je;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,et,ue,be,0,He,Ke,null),ue>>=1,be>>=1}}else if(lt.length>0){if(Qe&&St){let ue=Ve(lt[0]);t.texStorage2D(n.TEXTURE_2D,je,et,ue.width,ue.height)}for(let ue=0,be=lt.length;ue<be;ue++)qe=lt[ue],Qe?W&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,He,Ke,qe):t.texImage2D(n.TEXTURE_2D,ue,et,He,Ke,qe);R.generateMipmaps=!1}else if(Qe){if(St){let ue=Ve(ge);t.texStorage2D(n.TEXTURE_2D,je,et,ue.width,ue.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,Ke,ge)}else t.texImage2D(n.TEXTURE_2D,0,et,He,Ke,ge);m(R)&&h(we),me.__version=xe.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function q(B,R,se){if(R.image.length!==6)return;let we=$(B,R),Pe=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+se);let xe=i.get(Pe);if(Pe.version!==xe.__version||we===!0){t.activeTexture(n.TEXTURE0+se);let me=Yt.getPrimaries(Yt.workingColorSpace),Se=R.colorSpace===Ir?null:Yt.getPrimaries(R.colorSpace),ve=R.colorSpace===Ir||me===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,ge=R.image[0]&&R.image[0].isDataTexture,He=[];for(let be=0;be<6;be++)!Ce&&!ge?He[be]=v(R.image[be],!0,r.maxCubemapSize):He[be]=ge?R.image[be].image:R.image[be],He[be]=Ne(R,He[be]);let Ke=He[0],et=s.convert(R.format,R.colorSpace),qe=s.convert(R.type),lt=w(R.internalFormat,et,qe,R.colorSpace),Qe=R.isVideoTexture!==!0,St=xe.__version===void 0||we===!0,W=Pe.dataReady,je=S(R,Ke);he(n.TEXTURE_CUBE_MAP,R);let ue;if(Ce){Qe&&St&&t.texStorage2D(n.TEXTURE_CUBE_MAP,je,lt,Ke.width,Ke.height);for(let be=0;be<6;be++){ue=He[be].mipmaps;for(let Ue=0;Ue<ue.length;Ue++){let Oe=ue[Ue];R.format!==Oi?et!==null?Qe?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,0,0,Oe.width,Oe.height,et,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,lt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,0,0,Oe.width,Oe.height,et,qe,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue,lt,Oe.width,Oe.height,0,et,qe,Oe.data)}}}else{if(ue=R.mipmaps,Qe&&St){ue.length>0&&je++;let be=Ve(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,je,lt,be.width,be.height)}for(let be=0;be<6;be++)if(ge){Qe?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,He[be].width,He[be].height,et,qe,He[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,lt,He[be].width,He[be].height,0,et,qe,He[be].data);for(let Ue=0;Ue<ue.length;Ue++){let gt=ue[Ue].image[be].image;Qe?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,0,0,gt.width,gt.height,et,qe,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,lt,gt.width,gt.height,0,et,qe,gt.data)}}else{Qe?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,et,qe,He[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,lt,et,qe,He[be]);for(let Ue=0;Ue<ue.length;Ue++){let Oe=ue[Ue];Qe?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,0,0,et,qe,Oe.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue+1,lt,et,qe,Oe.image[be])}}}m(R)&&h(n.TEXTURE_CUBE_MAP),xe.__version=Pe.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function K(B,R,se,we,Pe,xe){let me=s.convert(se.format,se.colorSpace),Se=s.convert(se.type),ve=w(se.internalFormat,me,Se,se.colorSpace);if(!i.get(R).__hasExternalTextures){let ge=Math.max(1,R.width>>xe),He=Math.max(1,R.height>>xe);Pe===n.TEXTURE_3D||Pe===n.TEXTURE_2D_ARRAY?t.texImage3D(Pe,xe,ve,ge,He,R.depth,0,me,Se,null):t.texImage2D(Pe,xe,ve,ge,He,0,me,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),Me(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,Pe,i.get(se).__webglTexture,0,ke(R)):(Pe===n.TEXTURE_2D||Pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,Pe,i.get(se).__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(B,R,se){if(n.bindRenderbuffer(n.RENDERBUFFER,B),R.depthBuffer){let we=R.depthTexture,Pe=we&&we.isDepthTexture?we.type:null,xe=M(R.stencilBuffer,Pe),me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=ke(R);Me(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,xe,R.width,R.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,xe,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,xe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,B)}else{let we=R.textures;for(let Pe=0;Pe<we.length;Pe++){let xe=we[Pe],me=s.convert(xe.format,xe.colorSpace),Se=s.convert(xe.type),ve=w(xe.internalFormat,me,Se,xe.colorSpace),Ce=ke(R);se&&Me(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ve,R.width,R.height):Me(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,ve,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ve,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),I(R.depthTexture,0);let we=i.get(R.depthTexture).__webglTexture,Pe=ke(R);if(R.depthTexture.format===qs)Me(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,we,0);else if(R.depthTexture.format===Ks)Me(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function ye(B){let R=i.get(B),se=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let we=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),we){let Pe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,we.removeEventListener("dispose",Pe)};we.addEventListener("dispose",Pe),R.__depthDisposeCallback=Pe}R.__boundDepthTexture=we}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");de(R.__webglFramebuffer,B)}else if(se){R.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[we]),R.__webglDepthbuffer[we]===void 0)R.__webglDepthbuffer[we]=n.createRenderbuffer(),oe(R.__webglDepthbuffer[we],B,!1);else{let Pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=R.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,xe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),oe(R.__webglDepthbuffer,B,!1);else{let we=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(B,R,se){let we=i.get(B);R!==void 0&&K(we.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&ye(B)}function Re(B){let R=B.texture,se=i.get(B),we=i.get(R);B.addEventListener("dispose",C);let Pe=B.textures,xe=B.isWebGLCubeRenderTarget===!0,me=Pe.length>1;if(me||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=R.version,o.memory.textures++),xe){se.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0){se.__webglFramebuffer[Se]=[];for(let ve=0;ve<R.mipmaps.length;ve++)se.__webglFramebuffer[Se][ve]=n.createFramebuffer()}else se.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){se.__webglFramebuffer=[];for(let Se=0;Se<R.mipmaps.length;Se++)se.__webglFramebuffer[Se]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(me)for(let Se=0,ve=Pe.length;Se<ve;Se++){let Ce=i.get(Pe[Se]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&Me(B)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Se=0;Se<Pe.length;Se++){let ve=Pe[Se];se.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[Se]);let Ce=s.convert(ve.format,ve.colorSpace),ge=s.convert(ve.type),He=w(ve.internalFormat,Ce,ge,ve.colorSpace,B.isXRRenderTarget===!0),Ke=ke(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,He,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,se.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(se.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),he(n.TEXTURE_CUBE_MAP,R);for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0)for(let ve=0;ve<R.mipmaps.length;ve++)K(se.__webglFramebuffer[Se][ve],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ve);else K(se.__webglFramebuffer[Se],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(R)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let Se=0,ve=Pe.length;Se<ve;Se++){let Ce=Pe[Se],ge=i.get(Ce);t.bindTexture(n.TEXTURE_2D,ge.__webglTexture),he(n.TEXTURE_2D,Ce),K(se.__webglFramebuffer,B,Ce,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),m(Ce)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Se=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,we.__webglTexture),he(Se,R),R.mipmaps&&R.mipmaps.length>0)for(let ve=0;ve<R.mipmaps.length;ve++)K(se.__webglFramebuffer[ve],B,R,n.COLOR_ATTACHMENT0,Se,ve);else K(se.__webglFramebuffer,B,R,n.COLOR_ATTACHMENT0,Se,0);m(R)&&h(Se),t.unbindTexture()}B.depthBuffer&&ye(B)}function Te(B){let R=B.textures;for(let se=0,we=R.length;se<we;se++){let Pe=R[se];if(m(Pe)){let xe=B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,me=i.get(Pe).__webglTexture;t.bindTexture(xe,me),h(xe),t.unbindTexture()}}}let We=[],G=[];function Ie(B){if(B.samples>0){if(Me(B)===!1){let R=B.textures,se=B.width,we=B.height,Pe=n.COLOR_BUFFER_BIT,xe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(B),Se=R.length>1;if(Se)for(let ve=0;ve<R.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ve=0;ve<R.length;ve++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Pe|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Pe|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let Ce=i.get(R[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,se,we,0,0,se,we,Pe,n.NEAREST),c===!0&&(We.length=0,G.length=0,We.push(n.COLOR_ATTACHMENT0+ve),B.depthBuffer&&B.resolveDepthBuffer===!1&&(We.push(xe),G.push(xe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let ve=0;ve<R.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let Ce=i.get(R[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let R=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ke(B){return Math.min(r.maxSamples,B.samples)}function Me(B){let R=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ee(B){let R=o.render.frame;u.get(B)!==R&&(u.set(B,R),B.update())}function Ne(B,R){let se=B.colorSpace,we=B.format,Pe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||se!==Br&&se!==Ir&&(Yt.getTransfer(se)===on?(we!==Oi||Pe!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),R}function Ve(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=b,this.setTexture2D=I,this.setTexture2DArray=k,this.setTexture3D=L,this.setTextureCube=Y,this.rebindTextures=Fe,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Me}function gb(n,e){function t(i,r=Ir){let s,o=Yt.getTransfer(r);if(i===hr)return n.UNSIGNED_BYTE;if(i===yd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_d)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ap)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sp)return n.BYTE;if(i===op)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===xd)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===ur)return n.FLOAT;if(i===jo)return n.HALF_FLOAT;if(i===lp)return n.ALPHA;if(i===cp)return n.RGB;if(i===Oi)return n.RGBA;if(i===up)return n.LUMINANCE;if(i===dp)return n.LUMINANCE_ALPHA;if(i===qs)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===hp)return n.RED;if(i===bd)return n.RED_INTEGER;if(i===fp)return n.RG;if(i===Md)return n.RG_INTEGER;if(i===wd)return n.RGBA_INTEGER;if(i===ja||i===Ya||i===$a||i===Za)if(o===on)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fu||i===pu||i===mu||i===gu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vu||i===xu||i===yu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vu||i===xu)return o===on?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===yu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_u||i===bu||i===Mu||i===wu||i===Su||i===Eu||i===Au||i===Tu||i===Cu||i===Ru||i===Pu||i===Iu||i===Lu||i===Du)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_u)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Su)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ru)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Iu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ja||i===Nu||i===Uu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ja)return o===on?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pp||i===Fu||i===ku||i===Ou)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ku)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ou)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ed=class extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bi=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yb=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new _i,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $i({vertexShader:xb,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Ur{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null,v=new td,m=t.getContextAttributes(),h=null,w=null,M=[],S=[],P=new Ft,C=null,A=new ui;A.layers.enable(1),A.viewport=new Jt;let U=new ui;U.layers.enable(2),U.viewport=new Jt;let H=[A,U],x=new ed;x.layers.enable(1),x.layers.enable(2);let b=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=M[q];return K===void 0&&(K=new Bo,M[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=M[q];return K===void 0&&(K=new Bo,M[q]=K),K.getGripSpace()},this.getHand=function(q){let K=M[q];return K===void 0&&(K=new Bo,M[q]=K),K.getHandSpace()};function E(q){let K=S.indexOf(q.inputSource);if(K===-1)return;let oe=M[K];oe!==void 0&&(oe.update(q.inputSource,q.frame,l||o),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){r.removeEventListener("select",E),r.removeEventListener("selectstart",E),r.removeEventListener("selectend",E),r.removeEventListener("squeeze",E),r.removeEventListener("squeezestart",E),r.removeEventListener("squeezeend",E),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",k);for(let q=0;q<M.length;q++){let K=S[q];K!==null&&(S[q]=null,M[q].disconnect(K))}b=null,T=null,v.reset(),e.setRenderTarget(h),p=null,f=null,d=null,r=null,w=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",E),r.addEventListener("selectstart",E),r.addEventListener("selectend",E),r.addEventListener("squeeze",E),r.addEventListener("squeezestart",E),r.addEventListener("squeezeend",E),r.addEventListener("end",I),r.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new fr(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,oe=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=m.stencil?Ks:qs,oe=m.stencil?Js:ps);let ye={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new fr(f.textureWidth,f.textureHeight,{format:Oi,type:hr,depthTexture:new hl(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(q){for(let K=0;K<q.removed.length;K++){let oe=q.removed[K],de=S.indexOf(oe);de>=0&&(S[de]=null,M[de].disconnect(oe))}for(let K=0;K<q.added.length;K++){let oe=q.added[K],de=S.indexOf(oe);if(de===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=S.length){S.push(oe),de=Fe;break}else if(S[Fe]===null){S[Fe]=oe,de=Fe;break}if(de===-1)break}let ye=M[de];ye&&ye.connect(oe)}}let L=new J,Y=new J;function V(q,K,oe){L.setFromMatrixPosition(K.matrixWorld),Y.setFromMatrixPosition(oe.matrixWorld);let de=L.distanceTo(Y),ye=K.projectionMatrix.elements,Fe=oe.projectionMatrix.elements,Re=ye[14]/(ye[10]-1),Te=ye[14]/(ye[10]+1),We=(ye[9]+1)/ye[5],G=(ye[9]-1)/ye[5],Ie=(ye[8]-1)/ye[0],ke=(Fe[8]+1)/Fe[0],Me=Re*Ie,Ee=Re*ke,Ne=de/(-Ie+ke),Ve=Ne*-Ie;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ve),q.translateZ(Ne),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ye[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let B=Re+Ne,R=Te+Ne,se=Me-Ve,we=Ee+(de-Ve),Pe=We*Te/R*B,xe=G*Te/R*B;q.projectionMatrix.makePerspective(se,we,Pe,xe,B,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let K=q.near,oe=q.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),x.near=U.near=A.near=K,x.far=U.far=A.far=oe,(b!==x.near||T!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,T=x.far);let de=q.parent,ye=x.cameras;ae(x,de);for(let Fe=0;Fe<ye.length;Fe++)ae(ye[Fe],de);ye.length===2?V(x,A,U):x.projectionMatrix.copy(A.projectionMatrix),ce(q,x,de)};function ce(q,K,oe){oe===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=zu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let he=null;function $(q,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let de=!1;oe.length!==x.cameras.length&&(x.cameras.length=0,de=!0);for(let Fe=0;Fe<oe.length;Fe++){let Re=oe[Fe],Te=null;if(p!==null)Te=p.getViewport(Re);else{let G=d.getViewSubImage(f,Re);Te=G.viewport,Fe===0&&(e.setRenderTargetTextures(w,G.colorTexture,f.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(w))}let We=H[Fe];We===void 0&&(We=new ui,We.layers.enable(Fe),We.viewport=new Jt,H[Fe]=We),We.matrix.fromArray(Re.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Re.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Te.x,Te.y,Te.width,Te.height),Fe===0&&(x.matrix.copy(We.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),de===!0&&x.cameras.push(We)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let Fe=d.getDepthInformation(oe[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(e,Fe,r.renderState)}}for(let oe=0;oe<M.length;oe++){let de=S[oe],ye=M[oe];de!==null&&ye!==void 0&&ye.update(de,K,l||o)}he&&he(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Z=new _p;Z.setAnimationLoop($),this.setAnimationLoop=function(q){he=q},this.dispose=function(){}}},cs=new Yi,_b=new en;function bb(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,yp(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,M,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),d(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,w,M):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Yn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Yn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let w=e.get(h),M=w.envMap,S=w.envMapRotation;M&&(m.envMap.value=M,cs.copy(S),cs.x*=-1,cs.y*=-1,cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(cs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,w,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=M*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Yn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){let w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Mb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let S=M.program;i.uniformBlockBinding(w,S)}function l(w,M){let S=r[w.id];S===void 0&&(g(w),S=u(w),r[w.id]=S,w.addEventListener("dispose",m));let P=M.program;i.updateUBOMapping(w,P);let C=e.render.frame;s[w.id]!==C&&(f(w),s[w.id]=C)}function u(w){let M=d();w.__bindingPointIndex=M;let S=n.createBuffer(),P=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let M=r[w.id],S=w.uniforms,P=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,A=S.length;C<A;C++){let U=Array.isArray(S[C])?S[C]:[S[C]];for(let H=0,x=U.length;H<x;H++){let b=U[H];if(p(b,C,H,P)===!0){let T=b.__offset,E=Array.isArray(b.value)?b.value:[b.value],I=0;for(let k=0;k<E.length;k++){let L=E[k],Y=v(L);typeof L=="number"||typeof L=="boolean"?(b.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,T+I,b.__data)):L.isMatrix3?(b.__data[0]=L.elements[0],b.__data[1]=L.elements[1],b.__data[2]=L.elements[2],b.__data[3]=0,b.__data[4]=L.elements[3],b.__data[5]=L.elements[4],b.__data[6]=L.elements[5],b.__data[7]=0,b.__data[8]=L.elements[6],b.__data[9]=L.elements[7],b.__data[10]=L.elements[8],b.__data[11]=0):(L.toArray(b.__data,I),I+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,M,S,P){let C=w.value,A=M+"_"+S;if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:P[A]=C.clone(),!0;{let U=P[A];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return P[A]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function g(w){let M=w.uniforms,S=0,P=16;for(let A=0,U=M.length;A<U;A++){let H=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,b=H.length;x<b;x++){let T=H[x],E=Array.isArray(T.value)?T.value:[T.value];for(let I=0,k=E.length;I<k;I++){let L=E[I],Y=v(L),V=S%P,ae=V%Y.boundary,ce=V+ae;S+=ae,ce!==0&&P-ce<Y.storage&&(S+=P-ce),T.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=S,S+=Y.storage}}}let C=S%P;return C>0&&(S+=P-C),w.__size=S,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}var fl=class{constructor(e={}){let{canvas:t=Ev(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,h=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=Dr,this.toneMappingExposure=1;let M=this,S=!1,P=0,C=0,A=null,U=-1,H=null,x=new Jt,b=new Jt,T=null,E=new wt(0),I=0,k=t.width,L=t.height,Y=1,V=null,ae=null,ce=new Jt(0,0,k,L),he=new Jt(0,0,k,L),$=!1,Z=new Go,q=!1,K=!1,oe=new en,de=new en,ye=new J,Fe=new Jt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function We(){return A===null?Y:1}let G=i;function Ie(N,Q){return t.getContext(N,Q)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),G===null){let Q="webgl2";if(G=Ie(Q,N),G===null)throw Ie(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ke,Me,Ee,Ne,Ve,B,R,se,we,Pe,xe,me,Se,ve,Ce,ge,He,Ke,et,qe,lt,Qe,St,W;function je(){ke=new O1(G),ke.init(),Qe=new gb(G,ke),Me=new L1(G,ke,e,Qe),Ee=new fb(G),Me.reverseDepthBuffer&&Ee.buffers.depth.setReversed(!0),Ne=new V1(G),Ve=new eb,B=new mb(G,ke,Ee,Ve,Me,Qe,Ne),R=new N1(M),se=new k1(M),we=new Yv(G),St=new P1(G,we),Pe=new B1(G,we,Ne,St),xe=new G1(G,Pe,we,Ne),et=new H1(G,Me,B),ge=new D1(Ve),me=new Q_(M,R,se,ke,Me,St,ge),Se=new bb(M,Ve),ve=new nb,Ce=new lb(ke),Ke=new R1(M,R,se,Ee,xe,f,c),He=new db(M,xe,Me),W=new Mb(G,Ne,Me,Ee),qe=new I1(G,ke,Ne),lt=new z1(G,ke,Ne),Ne.programs=me.programs,M.capabilities=Me,M.extensions=ke,M.properties=Ve,M.renderLists=ve,M.shadowMap=He,M.state=Ee,M.info=Ne}je();let ue=new nd(M,G);this.xr=ue,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let N=ke.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ke.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(N){N!==void 0&&(Y=N,this.setSize(k,L,!1))},this.getSize=function(N){return N.set(k,L)},this.setSize=function(N,Q,re=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=N,L=Q,t.width=Math.floor(N*Y),t.height=Math.floor(Q*Y),re===!0&&(t.style.width=N+"px",t.style.height=Q+"px"),this.setViewport(0,0,N,Q)},this.getDrawingBufferSize=function(N){return N.set(k*Y,L*Y).floor()},this.setDrawingBufferSize=function(N,Q,re){k=N,L=Q,Y=re,t.width=Math.floor(N*re),t.height=Math.floor(Q*re),this.setViewport(0,0,N,Q)},this.getCurrentViewport=function(N){return N.copy(x)},this.getViewport=function(N){return N.copy(ce)},this.setViewport=function(N,Q,re,le){N.isVector4?ce.set(N.x,N.y,N.z,N.w):ce.set(N,Q,re,le),Ee.viewport(x.copy(ce).multiplyScalar(Y).round())},this.getScissor=function(N){return N.copy(he)},this.setScissor=function(N,Q,re,le){N.isVector4?he.set(N.x,N.y,N.z,N.w):he.set(N,Q,re,le),Ee.scissor(b.copy(he).multiplyScalar(Y).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(N){Ee.setScissorTest($=N)},this.setOpaqueSort=function(N){V=N},this.setTransparentSort=function(N){ae=N},this.getClearColor=function(N){return N.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(N=!0,Q=!0,re=!0){let le=0;if(N){let ee=!1;if(A!==null){let ze=A.texture.format;ee=ze===wd||ze===Md||ze===bd}if(ee){let ze=A.texture.type,Ze=ze===hr||ze===ps||ze===zo||ze===Js||ze===yd||ze===_d,it=Ke.getClearColor(),st=Ke.getClearAlpha(),mt=it.r,xt=it.g,ct=it.b;Ze?(p[0]=mt,p[1]=xt,p[2]=ct,p[3]=st,G.clearBufferuiv(G.COLOR,0,p)):(g[0]=mt,g[1]=xt,g[2]=ct,g[3]=st,G.clearBufferiv(G.COLOR,0,g))}else le|=G.COLOR_BUFFER_BIT}Q&&(le|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),re&&(le|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ve.dispose(),Ce.dispose(),Ve.dispose(),R.dispose(),se.dispose(),xe.dispose(),St.dispose(),W.dispose(),me.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",oi),ue.removeEventListener("sessionend",Dt),Et.stop()};function be(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let N=Ne.autoReset,Q=He.enabled,re=He.autoUpdate,le=He.needsUpdate,ee=He.type;je(),Ne.autoReset=N,He.enabled=Q,He.autoUpdate=re,He.needsUpdate=le,He.type=ee}function Oe(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function gt(N){let Q=N.target;Q.removeEventListener("dispose",gt),Ot(Q)}function Ot(N){un(N),Ve.remove(N)}function un(N){let Q=Ve.get(N).programs;Q!==void 0&&(Q.forEach(function(re){me.releaseProgram(re)}),N.isShaderMaterial&&me.releaseShaderCache(N))}this.renderBufferDirect=function(N,Q,re,le,ee,ze){Q===null&&(Q=Re);let Ze=ee.isMesh&&ee.matrixWorld.determinant()<0,it=Un(N,Q,re,le,ee);Ee.setMaterial(le,Ze);let st=re.index,mt=1;if(le.wireframe===!0){if(st=Pe.getWireframeAttribute(re),st===void 0)return;mt=2}let xt=re.drawRange,ct=re.attributes.position,Bt=xt.start*mt,Zt=(xt.start+xt.count)*mt;ze!==null&&(Bt=Math.max(Bt,ze.start*mt),Zt=Math.min(Zt,(ze.start+ze.count)*mt)),st!==null?(Bt=Math.max(Bt,0),Zt=Math.min(Zt,st.count)):ct!=null&&(Bt=Math.max(Bt,0),Zt=Math.min(Zt,ct.count));let Qt=Zt-Bt;if(Qt<0||Qt===1/0)return;St.setup(ee,le,it,re,st);let Kn,Ht=qe;if(st!==null&&(Kn=we.get(st),Ht=lt,Ht.setIndex(Kn)),ee.isMesh)le.wireframe===!0?(Ee.setLineWidth(le.wireframeLinewidth*We()),Ht.setMode(G.LINES)):Ht.setMode(G.TRIANGLES);else if(ee.isLine){let nt=le.linewidth;nt===void 0&&(nt=1),Ee.setLineWidth(nt*We()),ee.isLineSegments?Ht.setMode(G.LINES):ee.isLineLoop?Ht.setMode(G.LINE_LOOP):Ht.setMode(G.LINE_STRIP)}else ee.isPoints?Ht.setMode(G.POINTS):ee.isSprite&&Ht.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Ht.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let nt=ee._multiDrawStarts,An=ee._multiDrawCounts,zt=ee._multiDrawCount,qn=st?we.get(st).bytesPerElement:1,xr=Ve.get(le).currentProgram.getUniforms();for(let zn=0;zn<zt;zn++)xr.setValue(G,"_gl_DrawID",zn),Ht.render(nt[zn]/qn,An[zn])}else if(ee.isInstancedMesh)Ht.renderInstances(Bt,Qt,ee.count);else if(re.isInstancedBufferGeometry){let nt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,An=Math.min(re.instanceCount,nt);Ht.renderInstances(Bt,Qt,An)}else Ht.render(Bt,Qt)};function Lt(N,Q,re){N.transparent===!0&&N.side===Gn&&N.forceSinglePass===!1?(N.side=Yn,N.needsUpdate=!0,bt(N,Q,re),N.side=Nr,N.needsUpdate=!0,bt(N,Q,re),N.side=Gn):bt(N,Q,re)}this.compile=function(N,Q,re=null){re===null&&(re=N),m=Ce.get(re),m.init(Q),w.push(m),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))}),N!==re&&N.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))}),m.setupLights();let le=new Set;return N.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ze=ee.material;if(ze)if(Array.isArray(ze))for(let Ze=0;Ze<ze.length;Ze++){let it=ze[Ze];Lt(it,re,ee),le.add(it)}else Lt(ze,re,ee),le.add(ze)}),w.pop(),m=null,le},this.compileAsync=function(N,Q,re=null){let le=this.compile(N,Q,re);return new Promise(ee=>{function ze(){if(le.forEach(function(Ze){Ve.get(Ze).currentProgram.isReady()&&le.delete(Ze)}),le.size===0){ee(N);return}setTimeout(ze,10)}ke.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let pn=null;function Sn(N){pn&&pn(N)}function oi(){Et.stop()}function Dt(){Et.start()}let Et=new _p;Et.setAnimationLoop(Sn),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(N){pn=N,ue.setAnimationLoop(N),N===null?Et.stop():Et.start()},ue.addEventListener("sessionstart",oi),ue.addEventListener("sessionend",Dt),this.render=function(N,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Q),Q=ue.getCamera()),N.isScene===!0&&N.onBeforeRender(M,N,Q,A),m=Ce.get(N,w.length),m.init(Q),w.push(m),de.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z.setFromProjectionMatrix(de),K=this.localClippingEnabled,q=ge.init(this.clippingPlanes,K),v=ve.get(N,h.length),v.init(),h.push(v),ue.enabled===!0&&ue.isPresenting===!0){let ze=M.xr.getDepthSensingMesh();ze!==null&&nn(ze,Q,-1/0,M.sortObjects)}nn(N,Q,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(V,ae),Te=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Te&&Ke.addToRenderList(v,N),this.info.render.frame++,q===!0&&ge.beginShadows();let re=m.state.shadowsArray;He.render(re,N,Q),q===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=v.opaque,ee=v.transmissive;if(m.setupLights(),Q.isArrayCamera){let ze=Q.cameras;if(ee.length>0)for(let Ze=0,it=ze.length;Ze<it;Ze++){let st=ze[Ze];Ge(le,ee,N,st)}Te&&Ke.render(N);for(let Ze=0,it=ze.length;Ze<it;Ze++){let st=ze[Ze];Jn(v,N,st,st.viewport)}}else ee.length>0&&Ge(le,ee,N,Q),Te&&Ke.render(N),Jn(v,N,Q);A!==null&&(B.updateMultisampleRenderTarget(A),B.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(M,N,Q),St.resetDefaultState(),U=-1,H=null,w.pop(),w.length>0?(m=w[w.length-1],q===!0&&ge.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function nn(N,Q,re,le){if(N.visible===!1)return;if(N.layers.test(Q.layers)){if(N.isGroup)re=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Q);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Z.intersectsSprite(N)){le&&Fe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(de);let Ze=xe.update(N),it=N.material;it.visible&&v.push(N,Ze,it,re,Fe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Z.intersectsObject(N))){let Ze=xe.update(N),it=N.material;if(le&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Fe.copy(N.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Fe.copy(Ze.boundingSphere.center)),Fe.applyMatrix4(N.matrixWorld).applyMatrix4(de)),Array.isArray(it)){let st=Ze.groups;for(let mt=0,xt=st.length;mt<xt;mt++){let ct=st[mt],Bt=it[ct.materialIndex];Bt&&Bt.visible&&v.push(N,Ze,Bt,re,Fe.z,ct)}}else it.visible&&v.push(N,Ze,it,re,Fe.z,null)}}let ze=N.children;for(let Ze=0,it=ze.length;Ze<it;Ze++)nn(ze[Ze],Q,re,le)}function Jn(N,Q,re,le){let ee=N.opaque,ze=N.transmissive,Ze=N.transparent;m.setupLightsView(re),q===!0&&ge.setGlobalState(M.clippingPlanes,re),le&&Ee.viewport(x.copy(le)),ee.length>0&&ft(ee,Q,re),ze.length>0&&ft(ze,Q,re),Ze.length>0&&ft(Ze,Q,re),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ge(N,Q,re,le){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[le.id]===void 0&&(m.state.transmissionRenderTarget[le.id]=new fr(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?jo:hr,minFilter:fs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let ze=m.state.transmissionRenderTarget[le.id],Ze=le.viewport||x;ze.setSize(Ze.z,Ze.w);let it=M.getRenderTarget();M.setRenderTarget(ze),M.getClearColor(E),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),Te&&Ke.render(re);let st=M.toneMapping;M.toneMapping=Dr;let mt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),m.setupLightsView(le),q===!0&&ge.setGlobalState(M.clippingPlanes,le),ft(N,re,le),B.updateMultisampleRenderTarget(ze),B.updateRenderTargetMipmap(ze),ke.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let ct=0,Bt=Q.length;ct<Bt;ct++){let Zt=Q[ct],Qt=Zt.object,Kn=Zt.geometry,Ht=Zt.material,nt=Zt.group;if(Ht.side===Gn&&Qt.layers.test(le.layers)){let An=Ht.side;Ht.side=Yn,Ht.needsUpdate=!0,dt(Qt,re,le,Kn,Ht,nt),Ht.side=An,Ht.needsUpdate=!0,xt=!0}}xt===!0&&(B.updateMultisampleRenderTarget(ze),B.updateRenderTargetMipmap(ze))}M.setRenderTarget(it),M.setClearColor(E,I),mt!==void 0&&(le.viewport=mt),M.toneMapping=st}function ft(N,Q,re){let le=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,ze=N.length;ee<ze;ee++){let Ze=N[ee],it=Ze.object,st=Ze.geometry,mt=le===null?Ze.material:le,xt=Ze.group;it.layers.test(re.layers)&&dt(it,Q,re,st,mt,xt)}}function dt(N,Q,re,le,ee,ze){N.onBeforeRender(M,Q,re,le,ee,ze),N.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ee.onBeforeRender(M,Q,re,le,N,ze),ee.transparent===!0&&ee.side===Gn&&ee.forceSinglePass===!1?(ee.side=Yn,ee.needsUpdate=!0,M.renderBufferDirect(re,Q,le,ee,N,ze),ee.side=Nr,ee.needsUpdate=!0,M.renderBufferDirect(re,Q,le,ee,N,ze),ee.side=Gn):M.renderBufferDirect(re,Q,le,ee,N,ze),N.onAfterRender(M,Q,re,le,ee,ze)}function bt(N,Q,re){Q.isScene!==!0&&(Q=Re);let le=Ve.get(N),ee=m.state.lights,ze=m.state.shadowsArray,Ze=ee.state.version,it=me.getParameters(N,ee.state,ze,Q,re),st=me.getProgramCacheKey(it),mt=le.programs;le.environment=N.isMeshStandardMaterial?Q.environment:null,le.fog=Q.fog,le.envMap=(N.isMeshStandardMaterial?se:R).get(N.envMap||le.environment),le.envMapRotation=le.environment!==null&&N.envMap===null?Q.environmentRotation:N.envMapRotation,mt===void 0&&(N.addEventListener("dispose",gt),mt=new Map,le.programs=mt);let xt=mt.get(st);if(xt!==void 0){if(le.currentProgram===xt&&le.lightsStateVersion===Ze)return En(N,it),xt}else it.uniforms=me.getUniforms(N),N.onBeforeCompile(it,M),xt=me.acquireProgram(it,st),mt.set(st,xt),le.uniforms=it.uniforms;let ct=le.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ct.clippingPlanes=ge.uniform),En(N,it),le.needsLights=pi(N),le.lightsStateVersion=Ze,le.needsLights&&(ct.ambientLightColor.value=ee.state.ambient,ct.lightProbe.value=ee.state.probe,ct.directionalLights.value=ee.state.directional,ct.directionalLightShadows.value=ee.state.directionalShadow,ct.spotLights.value=ee.state.spot,ct.spotLightShadows.value=ee.state.spotShadow,ct.rectAreaLights.value=ee.state.rectArea,ct.ltc_1.value=ee.state.rectAreaLTC1,ct.ltc_2.value=ee.state.rectAreaLTC2,ct.pointLights.value=ee.state.point,ct.pointLightShadows.value=ee.state.pointShadow,ct.hemisphereLights.value=ee.state.hemi,ct.directionalShadowMap.value=ee.state.directionalShadowMap,ct.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ct.spotShadowMap.value=ee.state.spotShadowMap,ct.spotLightMatrix.value=ee.state.spotLightMatrix,ct.spotLightMap.value=ee.state.spotLightMap,ct.pointShadowMap.value=ee.state.pointShadowMap,ct.pointShadowMatrix.value=ee.state.pointShadowMatrix),le.currentProgram=xt,le.uniformsList=null,xt}function Vt(N){if(N.uniformsList===null){let Q=N.currentProgram.getUniforms();N.uniformsList=js.seqWithValue(Q.seq,N.uniforms)}return N.uniformsList}function En(N,Q){let re=Ve.get(N);re.outputColorSpace=Q.outputColorSpace,re.batching=Q.batching,re.batchingColor=Q.batchingColor,re.instancing=Q.instancing,re.instancingColor=Q.instancingColor,re.instancingMorph=Q.instancingMorph,re.skinning=Q.skinning,re.morphTargets=Q.morphTargets,re.morphNormals=Q.morphNormals,re.morphColors=Q.morphColors,re.morphTargetsCount=Q.morphTargetsCount,re.numClippingPlanes=Q.numClippingPlanes,re.numIntersection=Q.numClipIntersection,re.vertexAlphas=Q.vertexAlphas,re.vertexTangents=Q.vertexTangents,re.toneMapping=Q.toneMapping}function Un(N,Q,re,le,ee){Q.isScene!==!0&&(Q=Re),B.resetTextureUnits();let ze=Q.fog,Ze=le.isMeshStandardMaterial?Q.environment:null,it=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Br,st=(le.isMeshStandardMaterial?se:R).get(le.envMap||Ze),mt=le.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,xt=!!re.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),ct=!!re.morphAttributes.position,Bt=!!re.morphAttributes.normal,Zt=!!re.morphAttributes.color,Qt=Dr;le.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Qt=M.toneMapping);let Kn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ht=Kn!==void 0?Kn.length:0,nt=Ve.get(le),An=m.state.lights;if(q===!0&&(K===!0||N!==H)){let ai=N===H&&le.id===U;ge.setState(le,N,ai)}let zt=!1;le.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==An.state.version||nt.outputColorSpace!==it||ee.isBatchedMesh&&nt.batching===!1||!ee.isBatchedMesh&&nt.batching===!0||ee.isBatchedMesh&&nt.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&nt.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&nt.instancing===!1||!ee.isInstancedMesh&&nt.instancing===!0||ee.isSkinnedMesh&&nt.skinning===!1||!ee.isSkinnedMesh&&nt.skinning===!0||ee.isInstancedMesh&&nt.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&nt.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&nt.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&nt.instancingMorph===!1&&ee.morphTexture!==null||nt.envMap!==st||le.fog===!0&&nt.fog!==ze||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ge.numPlanes||nt.numIntersection!==ge.numIntersection)||nt.vertexAlphas!==mt||nt.vertexTangents!==xt||nt.morphTargets!==ct||nt.morphNormals!==Bt||nt.morphColors!==Zt||nt.toneMapping!==Qt||nt.morphTargetsCount!==Ht)&&(zt=!0):(zt=!0,nt.__version=le.version);let qn=nt.currentProgram;zt===!0&&(qn=bt(le,Q,ee));let xr=!1,zn=!1,yo=!1,dn=qn.getUniforms(),Gi=nt.uniforms;if(Ee.useProgram(qn.program)&&(xr=!0,zn=!0,yo=!0),le.id!==U&&(U=le.id,zn=!0),xr||H!==N){Me.reverseDepthBuffer?(oe.copy(N.projectionMatrix),Tv(oe),Cv(oe),dn.setValue(G,"projectionMatrix",oe)):dn.setValue(G,"projectionMatrix",N.projectionMatrix),dn.setValue(G,"viewMatrix",N.matrixWorldInverse);let ai=dn.map.cameraPosition;ai!==void 0&&ai.setValue(G,ye.setFromMatrixPosition(N.matrixWorld)),Me.logarithmicDepthBuffer&&dn.setValue(G,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&dn.setValue(G,"isOrthographic",N.isOrthographicCamera===!0),H!==N&&(H=N,zn=!0,yo=!0)}if(ee.isSkinnedMesh){dn.setOptional(G,ee,"bindMatrix"),dn.setOptional(G,ee,"bindMatrixInverse");let ai=ee.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),dn.setValue(G,"boneTexture",ai.boneTexture,B))}ee.isBatchedMesh&&(dn.setOptional(G,ee,"batchingTexture"),dn.setValue(G,"batchingTexture",ee._matricesTexture,B),dn.setOptional(G,ee,"batchingIdTexture"),dn.setValue(G,"batchingIdTexture",ee._indirectTexture,B),dn.setOptional(G,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dn.setValue(G,"batchingColorTexture",ee._colorsTexture,B));let Xr=re.morphAttributes;if((Xr.position!==void 0||Xr.normal!==void 0||Xr.color!==void 0)&&et.update(ee,re,qn),(zn||nt.receiveShadow!==ee.receiveShadow)&&(nt.receiveShadow=ee.receiveShadow,dn.setValue(G,"receiveShadow",ee.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Gi.envMap.value=st,Gi.flipEnvMap.value=st.isCubeTexture&&st.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Q.environment!==null&&(Gi.envMapIntensity.value=Q.environmentIntensity),zn&&(dn.setValue(G,"toneMappingExposure",M.toneMappingExposure),nt.needsLights&&Bn(Gi,yo),ze&&le.fog===!0&&Se.refreshFogUniforms(Gi,ze),Se.refreshMaterialUniforms(Gi,le,Y,L,m.state.transmissionRenderTarget[N.id]),js.upload(G,Vt(nt),Gi,B)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(js.upload(G,Vt(nt),Gi,B),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&dn.setValue(G,"center",ee.center),dn.setValue(G,"modelViewMatrix",ee.modelViewMatrix),dn.setValue(G,"normalMatrix",ee.normalMatrix),dn.setValue(G,"modelMatrix",ee.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let ai=le.uniformsGroups;for(let Ss=0,Wl=ai.length;Ss<Wl;Ss++){let na=ai[Ss];W.update(na,qn),W.bind(na,qn)}}return qn}function Bn(N,Q){N.ambientLightColor.needsUpdate=Q,N.lightProbe.needsUpdate=Q,N.directionalLights.needsUpdate=Q,N.directionalLightShadows.needsUpdate=Q,N.pointLights.needsUpdate=Q,N.pointLightShadows.needsUpdate=Q,N.spotLights.needsUpdate=Q,N.spotLightShadows.needsUpdate=Q,N.rectAreaLights.needsUpdate=Q,N.hemisphereLights.needsUpdate=Q}function pi(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,Q,re){Ve.get(N.texture).__webglTexture=Q,Ve.get(N.depthTexture).__webglTexture=re;let le=Ve.get(N);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=re===void 0,le.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Q){let re=Ve.get(N);re.__webglFramebuffer=Q,re.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(N,Q=0,re=0){A=N,P=Q,C=re;let le=!0,ee=null,ze=!1,Ze=!1;if(N){let st=Ve.get(N);if(st.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(G.FRAMEBUFFER,null),le=!1;else if(st.__webglFramebuffer===void 0)B.setupRenderTarget(N);else if(st.__hasExternalTextures)B.rebindTextures(N,Ve.get(N.texture).__webglTexture,Ve.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ct=N.depthTexture;if(st.__boundDepthTexture!==ct){if(ct!==null&&Ve.has(ct)&&(N.width!==ct.image.width||N.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(N)}}let mt=N.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Ze=!0);let xt=Ve.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(xt[Q])?ee=xt[Q][re]:ee=xt[Q],ze=!0):N.samples>0&&B.useMultisampledRTT(N)===!1?ee=Ve.get(N).__webglMultisampledFramebuffer:Array.isArray(xt)?ee=xt[re]:ee=xt,x.copy(N.viewport),b.copy(N.scissor),T=N.scissorTest}else x.copy(ce).multiplyScalar(Y).floor(),b.copy(he).multiplyScalar(Y).floor(),T=$;if(Ee.bindFramebuffer(G.FRAMEBUFFER,ee)&&le&&Ee.drawBuffers(N,ee),Ee.viewport(x),Ee.scissor(b),Ee.setScissorTest(T),ze){let st=Ve.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,st.__webglTexture,re)}else if(Ze){let st=Ve.get(N.texture),mt=Q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,st.__webglTexture,re||0,mt)}U=-1},this.readRenderTargetPixels=function(N,Q,re,le,ee,ze,Ze){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=Ve.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(it=it[Ze]),it){Ee.bindFramebuffer(G.FRAMEBUFFER,it);try{let st=N.texture,mt=st.format,xt=st.type;if(!Me.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=N.width-le&&re>=0&&re<=N.height-ee&&G.readPixels(Q,re,le,ee,Qe.convert(mt),Qe.convert(xt),ze)}finally{let st=A!==null?Ve.get(A).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(N,Q,re,le,ee,ze,Ze){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=Ve.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(it=it[Ze]),it){let st=N.texture,mt=st.format,xt=st.type;if(!Me.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=N.width-le&&re>=0&&re<=N.height-ee){Ee.bindFramebuffer(G.FRAMEBUFFER,it);let ct=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.bufferData(G.PIXEL_PACK_BUFFER,ze.byteLength,G.STREAM_READ),G.readPixels(Q,re,le,ee,Qe.convert(mt),Qe.convert(xt),0);let Bt=A!==null?Ve.get(A).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Bt);let Zt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Av(G,Zt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ze),G.deleteBuffer(ct),G.deleteSync(Zt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Q=null,re=0){N.isTexture!==!0&&(Ka("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,N=arguments[1]);let le=Math.pow(2,-re),ee=Math.floor(N.image.width*le),ze=Math.floor(N.image.height*le),Ze=Q!==null?Q.x:0,it=Q!==null?Q.y:0;B.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,Ze,it,ee,ze),Ee.unbindTexture()},this.copyTextureToTexture=function(N,Q,re=null,le=null,ee=0){N.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,N=arguments[1],Q=arguments[2],ee=arguments[3]||0,re=null);let ze,Ze,it,st,mt,xt;re!==null?(ze=re.max.x-re.min.x,Ze=re.max.y-re.min.y,it=re.min.x,st=re.min.y):(ze=N.image.width,Ze=N.image.height,it=0,st=0),le!==null?(mt=le.x,xt=le.y):(mt=0,xt=0);let ct=Qe.convert(Q.format),Bt=Qe.convert(Q.type);B.setTexture2D(Q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let Zt=G.getParameter(G.UNPACK_ROW_LENGTH),Qt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Kn=G.getParameter(G.UNPACK_SKIP_PIXELS),Ht=G.getParameter(G.UNPACK_SKIP_ROWS),nt=G.getParameter(G.UNPACK_SKIP_IMAGES),An=N.isCompressedTexture?N.mipmaps[ee]:N.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,An.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,An.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,it),G.pixelStorei(G.UNPACK_SKIP_ROWS,st),N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ee,mt,xt,ze,Ze,ct,Bt,An.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ee,mt,xt,An.width,An.height,ct,An.data):G.texSubImage2D(G.TEXTURE_2D,ee,mt,xt,ze,Ze,ct,Bt,An),G.pixelStorei(G.UNPACK_ROW_LENGTH,Zt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Qt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Kn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ht),G.pixelStorei(G.UNPACK_SKIP_IMAGES,nt),ee===0&&Q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Ee.unbindTexture()},this.copyTextureToTexture3D=function(N,Q,re=null,le=null,ee=0){N.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,le=arguments[1]||null,N=arguments[2],Q=arguments[3],ee=arguments[4]||0);let ze,Ze,it,st,mt,xt,ct,Bt,Zt,Qt=N.isCompressedTexture?N.mipmaps[ee]:N.image;re!==null?(ze=re.max.x-re.min.x,Ze=re.max.y-re.min.y,it=re.max.z-re.min.z,st=re.min.x,mt=re.min.y,xt=re.min.z):(ze=Qt.width,Ze=Qt.height,it=Qt.depth,st=0,mt=0,xt=0),le!==null?(ct=le.x,Bt=le.y,Zt=le.z):(ct=0,Bt=0,Zt=0);let Kn=Qe.convert(Q.format),Ht=Qe.convert(Q.type),nt;if(Q.isData3DTexture)B.setTexture3D(Q,0),nt=G.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)B.setTexture2DArray(Q,0),nt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let An=G.getParameter(G.UNPACK_ROW_LENGTH),zt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),qn=G.getParameter(G.UNPACK_SKIP_PIXELS),xr=G.getParameter(G.UNPACK_SKIP_ROWS),zn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Qt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Qt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,st),G.pixelStorei(G.UNPACK_SKIP_ROWS,mt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,xt),N.isDataTexture||N.isData3DTexture?G.texSubImage3D(nt,ee,ct,Bt,Zt,ze,Ze,it,Kn,Ht,Qt.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(nt,ee,ct,Bt,Zt,ze,Ze,it,Kn,Qt.data):G.texSubImage3D(nt,ee,ct,Bt,Zt,ze,Ze,it,Kn,Ht,Qt),G.pixelStorei(G.UNPACK_ROW_LENGTH,An),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,zt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,qn),G.pixelStorei(G.UNPACK_SKIP_ROWS,xr),G.pixelStorei(G.UNPACK_SKIP_IMAGES,zn),ee===0&&Q.generateMipmaps&&G.generateMipmap(nt),Ee.unbindTexture()},this.initRenderTarget=function(N){Ve.get(N).__webglFramebuffer===void 0&&B.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?B.setTextureCube(N,0):N.isData3DTexture?B.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?B.setTexture2DArray(N,0):B.setTexture2D(N,0),Ee.unbindTexture()},this.resetState=function(){P=0,C=0,A=null,Ee.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Sd?"display-p3":"srgb",t.unpackColorSpace=Yt.workingColorSpace===Al?"display-p3":"srgb"}};var io=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ro=class extends kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new J,ml=new J,jf=new en,Fo=new Vo,Ga=new Qs,Jc=new J,Yf=new J,Wo=class extends $n{constructor(e=new In,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)pl.fromBufferAttribute(t,r-1),ml.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=s,e.ray.intersectsSphere(Ga)===!1)return;jf.copy(r).invert(),Fo.copy(e.ray).applyMatrix4(jf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let h=u.getX(v),w=u.getX(v+1),M=Wa(this,e,Fo,c,h,w);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),h=Wa(this,e,Fo,c,v,m);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let h=Wa(this,e,Fo,c,v,v+1);h&&t.push(h)}if(this.isLineLoop){let v=Wa(this,e,Fo,c,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Wa(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(pl.fromBufferAttribute(o,r),ml.fromBufferAttribute(o,s),t.distanceSqToSegment(pl,ml,Jc,Yf)>i)return;Jc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jc);if(!(c<e.near||c>e.far))return{distance:c,point:Yf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var $f=new J,Zf=new J,id=class extends Wo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)$f.fromBufferAttribute(t,r),Zf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+$f.distanceTo(Zf);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var so=class extends _i{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gl=class n extends In{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new J,u=new Ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new tn(o,3)),this.setAttribute("normal",new tn(a,3)),this.setAttribute("uv",new tn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vl=class n extends In{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],p=[],g=0,v=[],m=i/2,h=0;w(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new tn(d,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(p,2));function w(){let S=new J,P=new J,C=0,A=(t-e)/i;for(let U=0;U<=s;U++){let H=[],x=U/s,b=x*(t-e)+e;for(let T=0;T<=r;T++){let E=T/r,I=E*c+a,k=Math.sin(I),L=Math.cos(I);P.x=b*k,P.y=-x*i+m,P.z=b*L,d.push(P.x,P.y,P.z),S.set(k,A,L).normalize(),f.push(S.x,S.y,S.z),p.push(E,1-x),H.push(g++)}v.push(H)}for(let U=0;U<r;U++)for(let H=0;H<s;H++){let x=v[H][U],b=v[H+1][U],T=v[H+1][U+1],E=v[H][U+1];e>0&&(u.push(x,b,E),C+=3),t>0&&(u.push(b,T,E),C+=3)}l.addGroup(h,C,0),h+=C}function M(S){let P=g,C=new Ft,A=new J,U=0,H=S===!0?e:t,x=S===!0?1:-1;for(let T=1;T<=r;T++)d.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;let b=g;for(let T=0;T<=r;T++){let I=T/r*c+a,k=Math.cos(I),L=Math.sin(I);A.x=H*L,A.y=m*x,A.z=H*k,d.push(A.x,A.y,A.z),f.push(0,x,0),C.x=k*.5+.5,C.y=L*.5*x+.5,p.push(C.x,C.y),g++}for(let T=0;T<r;T++){let E=P+T,I=b+T;S===!0?u.push(I,I+1,E):u.push(I+1,I,E),U+=3}l.addGroup(h,U,S===!0?1:2),h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xl=class n extends In{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new J,f=new J,p=[],g=[],v=[],m=[];for(let h=0;h<=i;h++){let w=[],M=h/i,S=0;h===0&&o===0?S=.5/t:h===i&&c===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let C=P/t;d.x=-e*Math.cos(r+C*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+C*s)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(C+S,1-M),w.push(l++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){let M=u[h][w+1],S=u[h][w],P=u[h+1][w],C=u[h+1][w+1];(h!==0||o>0)&&p.push(M,S,C),(h!==i-1||c<Math.PI)&&p.push(S,P,C)}this.setIndex(p),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class extends kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mp,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yl=class extends Or{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ti(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function qa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var oo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rd=class extends oo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:s=e,a=2*t-i;break;case nf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,c=2*i-t;break;case nf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,h=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*v+.5*g,S=p*m-p*v;for(let P=0;P!==a;++P)s[P]=h*o[u+P]+w*o[l+P]+M*o[c+P]+S*o[d+P];return s}},sd=class extends oo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*d+o[c+f]*u;return s}},od=class extends oo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case el:t=this.InterpolantFactoryMethodDiscrete;break;case Bu:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return el;case this.InterpolantFactoryMethodLinear:return Bu;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&wb(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Bu;var vs=class extends zi{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=el;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends zi{};ad.prototype.ValueTypeName="color";var ld=class extends zi{};ld.prototype.ValueTypeName="number";var cd=class extends oo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Fr.slerpFlat(s,0,o,l-a,o,l,c);return s}},_l=class extends zi{InterpolantFactoryMethodLinear(e){return new cd(this.times,this.values,this.getValueSize(),e)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends zi{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=el;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends zi{};ud.prototype.ValueTypeName="vector";var dd=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Sb=new dd,hd=class{constructor(e){this.manager=e!==void 0?e:Sb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hd.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends $n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bl=class extends qo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kc=new en,Jf=new J,Kf=new J,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qf=new en,ko=new J,Qc=new J,fd=class extends Ml{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ko.setFromMatrixPosition(e.matrixWorld),i.position.copy(ko),Qc.copy(i.position),Qc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Qc),i.updateMatrixWorld(),r.makeTranslation(-ko.x,-ko.y,-ko.z),Qf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qf)}},wl=class extends qo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pd=class extends Ml{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new pd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ad="\\[\\]\\.:\\/",Eb=new RegExp("["+Ad+"]","g"),Td="[^"+Ad+"]",Ab="[^"+Ad.replace("\\.","")+"]",Tb=/((?:WC+[\/:])*)/.source.replace("WC",Td),Cb=/(WCOD+)?/.source.replace("WCOD",Ab),Rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Td),Pb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Td),Ib=new RegExp("^"+Tb+Cb+Rb+Pb+"$"),Lb=["material","materials","bones","map"],md=class{constructor(e,t,i){let r=i||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ln=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(e){let t=Ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Lb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=md;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aw=new Float32Array(1);var ep=new en,ys=class{constructor(e,t,i=0,r=1/0){this.ray=new Vo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ep.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(e,t=!0,i=[]){return gd(e,this,i,t),i.sort(tp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)gd(e[r],this,i,t);return i.sort(tp),i}};function tp(n,e){return n.distance-e.distance}function gd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)gd(s[o],e,t,!0)}}var Xa=new Ri,Sl=class extends id{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new In;s.setIndex(new Pn(i,1)),s.setAttribute("position",new Pn(r,3)),super(s,new ro({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Xa.setFromObject(this.object),Xa.isEmpty())return;let t=Xa.min,i=Xa.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var lo=(n,e,t)=>Co(n,e,Object.entries(t)),pr=Math.PI/180,ni=n=>+n.toFixed(3),Db=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),mr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Cd(){let n=Mt("date"),e=Date.parse(Mt("fromDay")),t=Date.parse(Mt("toDay"));if(Mt("period")==="day")return[n];if(Mt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function Rd(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let c=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*c,Math.atan2(i-o*c,s*c)/pr]}function Nb({m:n,times:e,position:t,mode:i}){let r=Math.max(mn("radius"),Math.ceil(n.radius+3)),s=mn("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of Cd())for(let f of a){let p=t(f,sn(d));for(let g of[-1,1])for(let v=-6;v<=6;v++){let m=Rd(p,r,g*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);m&&o.push(m)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(o.reduce((d,f)=>Math.max(d,Math.abs(f[1])*2),15)+2*s/r/pr)),l=Array.from({length:41},(d,f)=>{let p=(f/40-.5)*c,g=o.filter(h=>Math.abs(p-h[1])<c/40+8+s/r/pr);g.length||(g=[o.reduce((h,w)=>Math.abs(h[1]-p)<Math.abs(w[1]-p)?h:w)]);let v=g.reduce((h,w)=>Math.min(h,w[0]),1/0)-s,m=g.reduce((h,w)=>Math.max(h,w[0]),-1/0)+s;return[ni((v+m)/2),ni(Math.max(n.length*.55,m-v))]}),u=Math.max(...l.map(([d,f])=>2*Math.abs(d)+f));if(u>mn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ye("radius").value=r,Ye("aperture").value=c;for(let d of["rx","ry","rz","tilt"])Ye(d).value=0;return["orbit","sella","petal","double"].includes(Mt("receiver"))||(Ye("receiver").value="orbit"),Ye("envelope").value=JSON.stringify({rows:l,width:u}),o.length+" puntos \xB7 "+Cd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Ap({m:n,marks:e,scale:t,titles:i,back:r=!1,color:s="#26363a"}){let o=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),a=14,c=r?Math.ceil(5*Math.sqrt(Math.max(30,Math.min(260,Math.max(n.radius*t,n.length*.14*t)))/60)):0,l=n.planar?n.height/2:n.radius,u=[];for(let{s:M}of e.filter(S=>S.program))for(let S of[-1,1])for(let P of[-1,1]){let C=Rd(M,o,S*n.length/2,P*l);C&&Math.abs(C[1])<150&&u.push(C)}if(!u.length)return null;let d=Math.min(300,Math.ceil(2*Math.max(...u.map(M=>Math.abs(M[1])))+22/o/pr)),f=Math.min(...u.map(M=>M[0]))-a-c,p=Math.max(...u.map(M=>M[0]))+a,g=ni(p-f),v=o*d*pr,m={hours:[],frame:[],signature:[]},h=3.6;m.frame.push([[1,1],[g-1,1],[g-1,v-1],[1,v-1],[1,1]]);let w=[];for(let{s:M,label:S,major:P}of e){let C=Rd(M,o,0,0);if(!C)continue;let A=ni((C[1]/d+.5)*v);if(A<9||A>v-9)continue;let U=P?3.4:1.7;m.hours.push([[1,A],[1+U,A]],[[g-1-c-U,A],[g-1-c,A]]),P&&S&&w.every(H=>Math.abs(H-A)>h*1.25)&&w.push(A)&&m.signature.push({x:5.4,y:A+h*.35,t:S,f:h},{x:g-c-5.4,y:A+h*.35,t:S,f:h,a:"end"})}return m.signature.push({x:g/2,y:6,t:i[0],f:h*.86,a:"middle"},{x:g/2,y:v-4,t:i[1],f:h*.86,a:"middle"}),{r:o,arc:d,profile:{rows:[[ni((f+p)/2),g],[ni((f+p)/2),g]],width:g},art:{layers:m,w:g,h:v,stroke:.3,font:h,exclusion:0,color:s}}}function Pd(n,{position:e}){let t=n.o.back,i=t&&n.o.r?1+n.o.thick/n.o.r:1,r=n.width,s=n.height,o=Mt("date").slice(0,4),a=Mt("date"),c={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},l=(h,w,M)=>c.signature.push({x:h,y:w,t:M}),u=(h,w)=>{w.length>1&&c[h].push(w)};function d(h,w){let M=e(h,sn(w));if(M.alt<=0)return null;let S=n.trace(new J,new J(...M.world).negate());return S?.face.materialIndex===0?[ni((t?1-S.uv.x:S.uv.x)*r),ni((1-S.uv.y)*s)]:null}function f(h,w){let M=[];for(let S of w)(!S||M.length&&Math.abs(M.at(-1)[1]-S[1])>s*.55)&&(u(h,M),M=[]),S&&M.push(S);u(h,M)}let p=Math.max(1,mn("spacing"));if(Mt("grid")==="polar"){for(let h=0;h<360;h+=30)u("grid",[[r/2,s/2],[r/2+Math.min(r,s)*.47*Math.cos(h*pr),s/2+Math.min(r,s)*.47*Math.sin(h*pr)]]);for(let h=p;h<Math.min(r,s)/2;h+=p)u("grid",Array.from({length:73},(w,M)=>[r/2+h*Math.cos(M*5*pr),s/2+h*Math.sin(M*5*pr)]))}else if(Mt("grid")!=="off"){for(let h=p;h<r;h+=p)u("grid",[[h,0],[h,s]]);for(let h=p;h<s;h+=p)u("grid",[[0,h],[r,h]])}let g=Array.from({length:12},(h,w)=>o+"-"+String(w+1).padStart(2,"0")+"-21"),v=[o+"-12-21",o+"-03-20",o+"-06-21"];if(Mt("lines")!=="off"){for(let h of Mt("lines")==="monthly"?g:[a,...v])f("tracks",Array.from({length:73},(w,M)=>d(360+M*10,h)));for(let h=360;h<=1080;h+=Math.max(1,mn("hourStep")))f("hours",Array.from({length:13},(w,M)=>d(h,new Date(Date.UTC(+o,5,21+M*15)).toISOString().slice(0,10)))),h%60===0&&Mt("lines")==="monthly"&&f("analemmas",[...g,g[0]].map(w=>{let M=To(w,h,mn("lon"),Mt("zone")).match(/(\d\d):(\d\d)/);if(!M)return null;let S=60*+M[1]+ +M[2]-h;return S-=1440*Math.round(S/1440),d(h-S,w)}))}if(Mt("border")!=="off")for(let h of Mt("border")==="two"?[.6,1.2]:[.6])u("frame",[[h,h],[r-h,h],[r-h,s-h],[h,s-h],[h,h]]);let m=n.o.kind==="screen"&&Mt("marks")?JSON.parse(Mt("marks")):null;if(m&&(c.hours.push(...m.layers.hours),c.signature.push(...m.layers.signature),Mt("border")==="off"&&c.frame.push(...m.layers.frame)),Mt("importArt")&&(c.external=JSON.parse(Mt("importArt")).map(h=>h.map(([w,M])=>[w*r,M*s]))),Mt("legendText")&&!m&&l(mn("tx"),mn("ty"),Mt("legendText")),Mt("coords")==="yes"&&l(2,s-2,Mt("lat")+"\xB0  "+Mt("lon")+"\xB0  "+Mt("elev")+" m"),i!==1)for(let h in c)c[h]=c[h].map(w=>Array.isArray(w)?w.map(([M,S])=>[M,ni(S*i)]):{...w,y:ni(w.y*i)});return{layers:c,w:r,h:ni(s*i),stroke:mn("stroke"),font:mn("letterSize"),exclusion:mn("reserve"),color:m&&Mt("inkColor")==="#885627"?m.color:Mt("inkColor")}}function co(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,c,a,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=c,e.font=a+"px Georgia");for(let[d,f]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+c+'" fill="none">';for(let p of f){if(p.t!=null){if(![p.x,p.y].every(Number.isFinite))continue;let v=Number.isFinite(p.f)?p.f:a,m=["middle","end"].includes(p.a)?p.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=m==="middle"?"center":m,e.fillText(p.t,p.x,p.y)),u+='<text x="'+p.x+'" y="'+p.y+'" font-size="'+v+'" text-anchor="'+m+'" font-family="Georgia" stroke="none" fill="'+o+'">'+Db(p.t)+"</text>";continue}let g="M"+p.map(v=>v.map(ni).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),mr(i,r,u)}function Tp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ye("receiver").add(new Option(e,n));Ye("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+lo("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+Ai("margin","Margen \xB7 mm",3,0,25)+Ai("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ye("panel").insertAdjacentHTML("afterend",'<details data-section="inscripciones"><summary>Inscripciones \xB7 receptor</summary>'+lo("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+lo("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+lo("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+lo("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+lo("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+Ai("spacing","Paso \xB7 mm",5,1,50)+Ai("stroke","Trazo \xB7 mm",.12,.02,1)+Ai("letterSize","Texto \xB7 mm",2,.5,8)+Ai("reserve","Franja libre \xB7 mm",0,0,100)+Ai("tx","X \xB7 mm",2,0,600)+Ai("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function Cp(n,e,t,i){Ye("emptyLines").onclick=()=>{Ye("importArt").value="",Ye("applyArt").click()},Ye("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),c=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(f=>u.getAttribute(f)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let f of d.split("M").filter(Boolean)){let p=f.trim().split(/[ ,L\s]+/).map(Number);if(p.length<4||p.length%2||!p.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:p.length/2},(g,v)=>[(p[2*v]-c[0])/c[2],(p[2*v+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");Ye("importArt").value=JSON.stringify(l),Ye("applyArt").click()}catch(o){Ye("artInfo").textContent=o.message}finally{s.target.value=""}},Ye("adapt").onclick=async()=>{let s=Ye("adaptInfo");try{let o=Nb(n());Ye("art").value="",e(!1);let{m:a,viewer:c,times:l,position:u,mode:d}=n(),f=c.receiver,p=d==="calendar"?[720]:l,g=Cd(),v=Ye("cover"),m=v.getContext("2d");v.hidden=!1,m.clearRect(0,0,480,180);let h=0,w=0;for(let[M,S]of g.entries()){if(c.receiver!==f)return;for(let[P,C]of p.entries()){let A=i(f,a,u(C,sn(S)));m.fillStyle=A.open?A.hits===A.open?"#479f83":A.hits?"#d19a41":"#c55043":"#566465",m.fillRect(480*P/p.length,180*M/g.length,480/p.length-1,180/g.length-1),h+=A.open,w+=A.hits}s.textContent=o+" "+w+"/"+h+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ye("artInfo").textContent="Activa primero un receptor.";return}return Pd(s,n())}Ye("applyArt").onclick=()=>{let s=r();s&&(Ye("art").value=JSON.stringify(s),e(!1),Ye("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ye("clearArt").onclick=()=>{Ye("art").value="",e(!1)},Ye("svgArt").onclick=()=>{let s=r();s&&t("svg",co(s),"inscripciones")}}function Rp(n,e){let t=ni,{o:i,width:r}=n,s=e.h,o=["screen","orbit","petal","double"].includes(i.kind),a=Array.from({length:121},(f,p)=>o?n.section(p/120):[0,r]),c=Math.min(...a.map(([f,p])=>f-p/2)),l=Math.max(...a.map(([f,p])=>f+p/2));function u([f,p]){let[g,v]=o?n.section(Math.max(0,Math.min(1,p/s))):[0,r];return[t(i.back?l-g+(f/r-.5)*v:g-c+(f/r-.5)*v),t(p)]}let d=[...a.map((f,p)=>u([0,s*p/120])),...a.map((f,p)=>u([r,s*p/120])).reverse()];return d.push(d[0]),{map:u,loop:d,sections:a,approx:["sphere","sella","spiral"].includes(i.kind),wide:t(l-c),h:s,w:r}}function Id(n,e){let{o:t,width:i}=n;return t.engrave==="Ninguno"?"":'<g data-capa="grabado" fill="none" stroke="black" stroke-width=".08">'+Array.from({length:21},(r,s)=>'<path d="M0 '+s*e/20+"h"+(s%5?7:15)*i/512+'"/>').join("")+"</g>"+(t.engrave==="Escala y nombre"?'<text x="'+20*i/512+'" y="'+18*e/512+'" font-size="'+14*e/512+'" font-family="Georgia">SunMagic</text>':"")}var Ub=n=>String(Math.round(n*10)/10).replace(".",",");function Pp(n,e){let t=ni,{map:i,loop:r,approx:s,wide:o,h:a}=Rp(n,e),{o:c}=n,l='<path data-capa="'+(s?"referencia":"corte")+'" fill="none" stroke="black" d="M'+r.slice(0,-1).map(f=>f.join(" ")).join("L")+'Z"/>',u=["flat","axial"].includes(c.kind),d=c.back?"exterior":"interior";return{name:"receptor",title:"Receptor \xB7 cara "+d,w:o,h:t(a),note:s?"AVISO: esta superficie no se puede aplanar sin deformarla. El dibujo es un mapa orientativo: no lo cortes ni lo pegues.":u?"Pieza plana.":"Cara "+d+" de un cilindro de \xD8 "+Ub(2*(c.r+(c.back?c.thick:0)))+" mm. "+(c.back?"Sirve con eje rotatorio, con el arco en vertical, o en plano sobre una l\xE1mina fina.":"El haz no entra bien: graba en plano una l\xE1mina fina y p\xE9gala."),sources:[{svg:mr(o,t(a),l)},{svg:co(e),map:i},{svg:mr(n.width,a,Id(n,a)),map:i}]}}function Ip(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,c=i.radius+25,l=ni,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(T,E,I,k)=>u+='<rect x="'+T+'" y="'+E+'" width="'+I+'" height="'+k+'"/>';d(a+t.B,c-i.radius*.58,i.length,i.radius),d(a-5,c+18,10,r),d(a-t.foot,c+t.H-2.5,2*t.foot,9.5),d(a-6,c-6,12,24),d(a+4,c-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let f=(T,E,I)=>'<text x="'+T+'" y="'+E+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+I+"</text>";u+=f(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+f(a+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+f(a+8,c+18,"Eje \xD84 \xB7 Z")+f(a+8,c+20+r/2,"\xD810 \xD7 "+r)+f(a-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 9,5 \xB7 altura del eje "+(t.H+8));let p={"planos/alzado.svg":mr(s,o,u)};if(!n)return p;p["receptor/completo.svg"]=co(e);for(let T of Object.keys(e.layers))p["receptor/"+T+".svg"]=co(e,null,T);let{map:g,loop:v,sections:m,approx:h,wide:w,h:M,w:S}=Rp(n,e),{o:P}=n,C=h?"receptor/mapa-uv":"receptor/desarrollo-"+(P.back?"exterior":"interior"),A=[[h?"UV":"CUT",v]];for(let[T,E]of Object.entries(e.layers))for(let I of E)if(Array.isArray(I)){let k=[];for(let L=1;L<I.length;L++){let[Y,V]=I[L-1],[ae,ce]=I[L],he=Math.min(240,Math.max(1,Math.ceil(Math.hypot(ae-Y,ce-V))));for(let $=0;$<=he;$++){let Z=[Y+(ae-Y)*$/he,V+(ce-V)*$/he];e.exclusion>0&&Math.abs(Z[0]-S/2)<e.exclusion/2?(k.length>1&&A.push([T,k]),k=[]):k.push(g(Z))}}k.length>1&&A.push([T,k])}let U=A.map(([T,E])=>'<polyline data-layer="'+T+'" stroke="'+(T==="CUT"?"#d02824":"#175791")+'" points="'+E.map(I=>I.join(",")).join(" ")+'"/>'),H=T=>mr(w,l(M),'<g fill="none" stroke-width="'+e.stroke+'">'+T+"</g>");p[C+".svg"]=H(U.join("")),p[C+"-contorno.svg"]=H(U[0]);let x=["0","SECTION","2","ENTITIES"];for(let[T,E]of A)for(let I=1;I<E.length;I++){let[k,L]=E[I-1],[Y,V]=E[I];(k!==Y||L!==V)&&x.push(0,"LINE",8,T,10,l(k),20,l(M-L),30,0,11,l(Y),21,l(M-V),31,0)}p[C+".dxf"]=x.concat(0,"ENDSEC",0,"EOF","").join(`
`);let b=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let T=0;T<=12;T++){let E=0;for(let k=0;k<80;k++)E+=n.point(k/80,T/12).distanceTo(n.point((k+1)/80,T/12));let I=m[T*10][1];b.push([l(T/12),l(I),l(E),l(E-I)].join(";"))}return p["receptor/deformacion.csv"]=b.join(`
`),p}var Lp={magic:"0.29.0",dial:"0.17.0",digital:"0.19.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.17.0",engine:"0.11.0",custom:"0.8.0",planar:"0.19.0",shadow:"0.9.0"};var uo=n=>!["off","flat","cylinder"].includes(n),Ld=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),Dp=(n,e,t)=>n+(e-n)*t,Up=(n,e,t)=>Math.max(e,Math.min(t,n)),Dd=n=>Math.sqrt(Up(n,30,260)/60),Fp=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2,e.o.back?e.width/2-e.section(.5)[0]-n.length/2:0),clear:3.4*Dd(e.o.r)+2.5});function kp(n,e){let{rim:t,clear:i}=Fp(n,e),r=Dd(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function Np(n,e){let t=r=>n[Up(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,c,l,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(c.map((d,f)=>.5*(2*c[f]+(l[f]-a[f])*o+(2*a[f]-5*c[f]+4*l[f]-u[f])*o*o+(3*c[f]-a[f]-3*l[f]+u[f])*o**3)))}return[...i,n.at(-1)]}function Op({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=P=>(o.push(P),P),c={mounts:[],error:"",parts:[]},{r:l,thick:u,arc:d}=r.o,f=r.width,p=r.height,g=Dd(l),{rim:v,clear:m}=Fp(e,r),h=(P,C,A)=>t.inverse(r.point(P/f,.5+C/p,A).toArray()),w=(P,C)=>{let A=H=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(P.flat()),triVerts:new Uint32Array(H.flat())}))),U=A(C);if(U.status()!=="NoError"||Math.abs(U.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return U.volume()<0?A(C.map(H=>[H[0],H[2],H[1]])):U},M=P=>{let C=a(s.sphere(1,28)),A=P.map(([U,H,x,b])=>a(a(C.scale(b)).translate([U,H,x])));return a(s.union(A.slice(1).map((U,H)=>a(s.hull([A[H],U])))))};function S(P){let C=Math.max(24,Math.ceil(d/3)),A=12,U=(C+1)*(A+1),H=[],x=[];for(let E of[-P,u])for(let I=0;I<=C;I++)for(let k=0;k<=A;k++)H.push(t.inverse(r.point(k/A,I/C,E).toArray()));let b=(E,I,k)=>E*U+I*(A+1)+k,T=(E,I,k,L)=>x.push([E,I,k],[E,k,L]);for(let E=0;E<C;E++){for(let I=0;I<A;I++)T(b(0,E,I),b(0,E+1,I),b(0,E+1,I+1),b(0,E,I+1)),T(b(1,E,I),b(1,E,I+1),b(1,E+1,I+1),b(1,E+1,I));T(b(0,E,0),b(1,E,0),b(1,E+1,0),b(0,E+1,0)),T(b(0,E,A),b(0,E+1,A),b(1,E+1,A),b(1,E,A))}for(let E=0;E<A;E++)T(b(0,0,E),b(0,0,E+1),b(1,0,E+1),b(1,0,E)),T(b(0,C,E),b(1,C,E),b(1,C,E+1),b(0,C,E+1));return w(H,x)}try{let P=w(r.mesh.vertices.map(V=>t.inverse(V)),r.mesh.faces),C=w(i.parts[0].mesh.vertices.map(V=>t.inverse(Ld(V,i.center,-1))),i.parts[0].mesh.faces),A=h(-m*.55,0,u+2.6*g),U=[-(e.length/2+v+m+1.5),-i.y-3.2],H=A[1]-U[1],x=Np([[U[0]+1,U[1]+1,0,3.7],[U[0],U[1]-4,0,4.2],[U[0]-2.2*g,U[1]+H*.42,Dp(0,A[2],.42),3.2*g],[U[0]-1.2*g,U[1]+H*.78,Dp(0,A[2],.78),3.5*g],[...A,4.4*g],[...h(r.o.back?0:f*.16,0,u+2*g),4.5*g]],9),b=Math.min(p*.43,l*1.35),T=V=>Np(r.o.back?[[0,0,3.9*g],[0,V*b*.3,3.4*g],[0,V*b*.65,2.8*g],[0,V*b,2*g]]:[[f*.05,0,3.9*g],[f*.3,V*b*.07,3.6*g],[f*.47,V*b*.3,3.2*g],[f*.52,V*b*.65,2.6*g],[f*.5,V*b,1.9*g]],7).map(([ae,ce,he])=>[...h(ae,ce,u+he*.35),he]),I=a(s.difference([a(s.union([M(x),M(T(-1)),M(T(1))])),S(Math.min(12,l*.3)),P,C])).decompose().map(a).sort((V,ae)=>ae.volume()-V.volume())[0];if(!I||I.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let k=I.getMesh(),L=[],Y=[];for(let V=0;V<k.vertProperties.length;V+=k.numProp)L.push(Ld(t.forward(Array.from(k.vertProperties.slice(V,V+3))),i.center));for(let V=0;V<k.triVerts.length;V+=3)Y.push(Array.from(k.triVerts.slice(V,V+3)));c.mounts=[-1,1].map(V=>Ld(t.forward(h(r.o.back?1:f*.5,V*b*.9,u)),i.center)),c.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+I.volume().toFixed(3),mesh:{vertices:L,faces:Y},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(P){c.error=P.message}finally{o.reverse().forEach(P=>P.delete())}return c}function Bp(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let c=new Uint8Array(a.reduce((d,f)=>d+(Array.isArray(f)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of a)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,o=0;for(let[a,c]of Object.entries(n)){let l=e.encode(a),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let v of u){d^=v;for(let m=0;m<8;m++)d=d>>>1^(d&1?3988292384:0)}let f=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],p=r([67324752],...f),g=r([33639248],20,...f,0,0,0,[0],[s]);t.push(p,l,u),i.push(g,l),s+=p.length+l.length+u.length,o+=g.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Nd,zp=(n=new URL(".",document.querySelector('script[src*="studio.js"]').src).href)=>Nd??(Nd=new Promise((e,t)=>{let i=document.createElement("script");i.src=n+"laser.js?v=0290",i.onload=()=>e(globalThis.sunLaser),i.onerror=()=>{Nd=null,t(Error("Archivos para l\xE1ser no disponibles"))},document.head.append(i)}));var Gt=n=>+n.toFixed(3),bi=Math.PI/180;function Pi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function Ud(n,e,t,i,r,s=0,o=!0,a=0,c=0){let l=n.Manifold,u=[],d=x=>(u.push(x),x),f=(x,b,T,E)=>d(x.translate([b,T,E])),p=(x,b,T,E,I,k)=>f(d(l.cube([E,I,k],!0)),x,b,T),g=(x,b,T=0,E=0,I=0,k=2,L=72)=>{let Y=d(l.cylinder(b,x,x,L,!0));return k!==2&&(Y=d(Y.rotate(k===0?[0,90,0]:[-90,0,0]))),f(Y,T,E,I)},v=(...x)=>d(l.difference(x)),m=(...x)=>d(l.union(x)),h=e.radius,w=e.length,M=19+h*.67+(e.reach||0),S=i+18,P=Math.max(32,h*1.54+6)+c,C=Math.min(3.2,h*.185),A=[],U=[];function H(x,b,T,E,I,k=!1){if(T.status()!=="NoError"||T.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+x);let L=k?d(T.rotate([0,0,r])):T,Y=L.getMesh(),V={vertices:Pi(Y.vertProperties),faces:Pi(Y.triVerts)};return A.push({name:x,material:b,mesh:V,note:E,dir:I,volume:Gt(L.volume())}),T}try{let Y=function(Me,Ee,Ne,Ve,B){let R=Math.max(8,Math.ceil(Ne/bi)),se=[];for(let[Pe,xe]of[[Me,1],[Ee,-1]])for(let me=0;me<=R;me++){let Se=xe*Ne*(2*me/R-1);se.push([Pe*Math.sin(Se),Pe*Math.cos(Se)-e.bend])}let we=d(new n.CrossSection([se]));return f(d(d(we.extrude(B-Ve)).rotate([0,90,0])),Ve,T,0)},V=function(Me,Ee){let{inner:Ne,outer:Ve,angle:B}=b,R=Math.min(t,.1);return v(Y(Ne,Ve,B,Me,Ee),Y(Math.max(.1,Ne-9),Ve+9,e.edge-k/e.bend,M+k,M+w-k),...[0,e.separation].map(se=>Y(e.bend+se-R,e.bend+se+e.thickness+R,e.edge+t/e.bend,M-t,M+w+t)))},ae=function(Me,Ee){if(b)return V(Me,Ee);let Ne=(Me+Ee)/2,Ve=Ee-Me;return v(p(Ne,T+x/2,0,Ve,x+2*I,2*(h+t+E)),p(M+w/2,T+x/2,0,w-2*k,x+20,2*(h-k)),...L())},ce=function(Me,Ee){let Ne=Me+Ee*(C-2)/2,Ve=v(g(h+t+1,C+2,Ne,T,0,0),p(Ne,T-h-2,0,C+4,2*h+2,2*h+8)),B=g(h+t,C+1,Me+Ee*(C+1)/2,T,0,0);return v(Ve,B,p(Me+Ee*(C+1)/2,T-h,0,C+1,2*h,2*h+6))},x=e.planar?e.separation+e.thickness:0,b=e.curved?Lh(e,t,Ts):null,T=b?-(b.lo+b.hi)/2:e.planar?-x/2:-h*.42,{wall:E,cover:I,lip:k}=Ts,L=()=>[0,e.separation].map(Me=>p(M+w/2,T+Me+e.thickness/2,0,w+2*t,e.thickness+2*Math.min(t,.1),2*(h+t))),he=e.planar?m(g(3,M-26,(M+2)/2,0,0,0),d(l.hull([g(3,1,M-12,0,0,0),b?Y(b.inner,b.outer,Math.min(b.angle,7/e.bend),M-1.2,M-.2):p(M-.7,0,0,1,x+2*I,14)]))):d(l.hull([p(14,0,0,1,6,9),p(M-1.6,0,0,1.3,Math.max(3,h*.65),h*1.35)])),$=v(m(g(5.8,11.8),p(8,0,0,13,6,9),he,e.planar?ae(M-1.2,M+w-1.4):ce(M,1)),g(3.025,14)),Z=e.planar?null:f(d(d(l.sphere(h,64)).scale([.68,1,1])),M+w+1,T,0),q=e.planar?null:d(l.intersection([Z,p(M+w+1+h/2,T+h/2,0,h,h,2*h+2)])),K=e.planar?ae(M+w-1.4,M+w+1.2):m(ce(M+w,-1),q);H("01-portacartucho","Aluminio",$,(e.planar?(b?"Marco curvo de radio interior "+Gt(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Gt(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Gt(h+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),H(e.planar?"02-cierre":"02-nariz","Resina opaca",K,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Gt(h+t)+" \xB7 fondo 2 \xB7 labio "+Gt(C),[2,0,0],!0);let oe=v(m(p(-9,-15.9,0,9,4.2,12),p(-13,-7,0,5,17,12),g(4,27,-24.5,0,0,0),...[-1,1].map(Me=>m(p(0,-7,Me*7.8,12,14,3.6),g(6,3.6,0,0,Me*7.8))),p(0,-15.9,0,12,4.2,19.2)),g(2.15,24),g(1.05,12,-27,0,0,2),g(1.05,12,-27,0,0,1));H("03-horquilla","Aluminio",oe,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let de=v(g(3,11.7),g(2.05,14));H("04-casquillo","Bronce",de,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let ye=(Me,Ee,Ne,Ve)=>f(d(d(l.cylinder(Ne,Me,Ee,96,!0)).rotate([-90,0,0])),0,Ve+Ne/2,0),Fe=v(m(ye(8,5,3,-S),g(5,i,0,-S+i/2,0,1)),g(1.65,14,0,-24,0,1),g(1.65,14,0,-S+6,0,1));H("05-pedestal","Lat\xF3n",Fe,"Columna \xD810 \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let Re=v(m(g(P,8.5,0,-S-2.75,0,1),ye(P,P-1,1,-S+1.5)),g(P-2.9,9,0,-S-4.5,0,1),g(8.15,8,0,-S+2,0,1));H("06-base","Nogal",Re,"\xD8"+Gt(2*P)+" \xD7 9,5 \xB7 nogal o PETG \xB7 cajeado inferior \xD8"+Gt(2*P-5.8)+" \xD7 7 \xB7 paso \xD816,3 \xB7 pegada al lastre",[0,-3,0]),H("06-lastre","Acero",v(g(P-3,7,0,-S-3.5,0,1),g(2.2,10,0,-S-3,0,1),g(4,5,0,-S-5.3,0,1)),"\xD8"+Gt(2*P-6)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-4,0]),H("07-apoyo","Elast\xF3mero",v(g(P-1,1,0,-S-7.5,0,1),g(5,3,0,-S-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-5,0]);let Te=v(g(13,.8,0,0,-10),g(2.25,2,0,0,-10));H("08-limbo","Lat\xF3n",Te,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),H("09-eje","Acero",m(g(2,25,0,0,2.1),g(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),H("10-tuerca","Acero",v(g(4.04,3.2,0,0,11.2,2,6),g(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let We=(Me,Ee,Ne)=>m(g(3.5,Ne,0,Me+Ee*Ne/2,0,1),g(1.63,12.1,0,Me-Ee*5.95,0,1));H("11-fijacion-superior","Acero",g(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),H("12-fijacion-inferior","Acero",We(-S-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-6,0]);let G=d(g(4.075,65,0,0,0,0).rotate([0,0,s])),Ie=(Me,Ee)=>d(d(g(Me,Ee).rotate([a,0,0])).rotate([0,0,s])),ke=v(m(d(g(9,18,0,0,0,0).rotate([0,0,s])),g(5,15,0,-10.5,0,1)),G,Ie(1.1,28),g(1.65,10,0,-14,0,1));H("14-cojinete-polar","Bronce",ke,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),H("15-pasador","Acero",Ie(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Gt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let Me of o?[...new Set([...Array.from({length:61},(Ee,Ne)=>Ne-30),r])]:[]){let Ee=d($.rotate([0,0,Me])),Ne=d(l.intersection([Ee,oe])).volume();U.push([Me,Gt(Ne)])}return{parts:A,tests:U,B:M,H:S,y:T,angle:r,foot:P,gap:t}}finally{u.reverse().forEach(x=>x.delete())}}function Gp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/bi,s=Math.atan2(-i,e)/bi,o=d=>{let f=Math.cos(s*bi),p=Math.sin(s*bi);return[d[0]*f-d[2]*p,d[1],d[0]*p+d[2]*f]},[a,c,l]=o(n.forward([0,1,0])),u=-a*Math.sin(r*bi)+c*Math.cos(r*bi);return{lat:Gt(r),turn:s,index:Gt(Math.atan2(l,u)/bi)}}function Wp(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(l=>-l),c=(l,u)=>l.map((d,f)=>d+u[f]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),a);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let f=Math.cos(s*bi),p=Math.sin(s*bi);l.mesh.vertices=l.mesh.vertices.map(([g,v,m])=>[g*f+m*p,v,-g*p+m*f])}d&&(l.mesh.vertices=l.mesh.vertices.map(f=>c(d(f),a)),l.dir=d(l.dir))}return n.lat=r,n}function Cl(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function qp(n,e,t,i,r,s,o){let a=i&&uo(i.o.kind);e.reach=a?Math.max(0,kp(e,i)-19-e.radius*.67):0;let c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(g=>g.map((v,m)=>v+u.center[m])),faces:i.mesh.faces}});if(a){let g=12-(u.center[1]+u.H+8+i.minY);g>0&&(u=s(c=Math.ceil(g),0));let v=()=>Xp(n,[...u.parts.filter(m=>/^(05|06|07|14)-/.test(m.name)),d()]).some(m=>m.includes("13-receptor"));for(let m=0;m<10&&v();m++)u=s(c+=15,l)}let f=()=>{if(i&&o)try{kb(n,e,t,u,i)}catch(g){u.mountError=g.message}};f();let p={name:"00",material:"Resina opaca",mesh:{vertices:Pi(r.points).map(g=>t.forward(g).map((v,m)=>v+u.center[m])),faces:Pi(r.indices)}};for(let g=0;g<16;g++){let{weight:v,X:m,Z:h}=jp([p,...u.parts,...a?[d()]:[]]),w=u.foot-1-Math.hypot(m,h)/v;if(w>=10)break;u=s(c,l+=Math.ceil((13-w)/2.4)),f()}return u}function kb(n,e,t,i,r){if(!uo(r.o.kind))return Ob(n,i,r);let s=Op({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function Ob(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(Cl(n,t.mesh)),c=s(a.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(f=>Array.from({length:15},(p,g)=>t.point(f,.15+.05*g,t.o.thick).toArray().map((v,m)=>v+e.center[m]))).sort((f,p)=>f[1]-p[1]),u=[],d=0;for(let[f,p,g]of l){if(p-o<12||Math.hypot(f,g)<e.foot+8||u.some(A=>Math.hypot(A[0]-f,A[1]-g)<18))continue;if(++d>24)break;let v=(A,U,H)=>s(s(i.cylinder(U,A,A,32)).rotate([-90,0,0])).translate([f,H,g]),m=s(v(2.5,p-o+10,o)),h=s(v(7,3,o)),w=s(v(1.25,10,o-1)),P=s(i.difference([s(i.union([m,h])),w,c])).decompose().map(s).find(A=>A.boundingBox().min[1]<o+.01);if(!P||P.boundingBox().max[1]>p+9.99)continue;let C=P.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:P.volume(),mesh:{vertices:Pi(C.vertProperties),faces:Pi(C.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Gt(f)+" Z "+Gt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([f,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Xp(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=Cl(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(o.some((f,p)=>f>=u.max[p]-1e-5||a[p]<=u.min[p]+1e-5))continue;let d=n.Manifold.intersection([s,l]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let f=d.volume();f>1e-4&&i.push([e[c].name,r.name,f.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function Vp(n,e,t,i,r=Mt("date")){let s=(u,d)=>[Gt(13+d*Math.sin(u*bi)),Gt(13-d*Math.cos(u*bi))],o='<g data-capa="referencia"><circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/></g>',a="";function c(u,d,f){let[p,g]=s(u,12-d),[v,m]=s(u,12);o+='<path d="M'+p+" "+g+"L"+v+" "+m+'"/>',f!=null&&l(u,9.3,f)}function l(u,d,f){let[p,g]=s(u,d);a+='<text x="'+p+'" y="'+g+'" text-anchor="middle" dominant-baseline="middle">'+f+"</text>"}if(n==="calendar"){let u=p=>{let g=sn(r.slice(0,4)+"-"+String(p).padStart(2,"0")+"-21");return t==="digital"?Qr(g,Math.min(330,i)):g},d=[[9.6,[12,1,2,3,4,5,6]],[8,[11,10,9,8,7]]],f=[];for(let[p,g]of d){let v=g.map(u),m=g.length>>1,h=[...v],w=Math.sign(v.at(-1)-v[0])||1,M=1/p/bi;for(let S=m+1;S<v.length;S++)h[S]=w*Math.max(w*v[S],w*h[S-1]+M);for(let S=m-1;S>=0;S--)h[S]=w*Math.min(w*v[S],w*h[S+1]-M);g.forEach((S,P)=>{f.some(C=>Math.abs(C-v[P])<1)||(f.push(v[P]),c(v[P],1.4)),l(h[P],p,S)})}}else if(n==="vernier")for(let u=0;u<=10;u++)c(u*.9,u%5?1:2),u%5===0&&l(u*.9+(u===10?1.8:0),9.3,u);else for(let u=-90;u<=90;u+=e)c(u,u%10===0?2:u%5===0?1.4:.75,u%10?null:u);return mr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+o+'</g><g font-family="sans-serif" font-size=".83">'+a+"</g>")}function Hp({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let f=e.columns.slice(d,d+i).reduce((p,g)=>p+g.cuts.length,0);f>s&&(s=f,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=Cl(n,{vertices:Pi(t.points),faces:Pi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([o,0,0]),u=n.Manifold.intersection([a,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:Pi(d.vertProperties).map(([f,p,g])=>[f-o,-g,p]),faces:Pi(d.triVerts)}}}finally{for(let d of[u,l,c,a])d.delete()}}var Bb={Cer\u00E1mica:2.35,Madera:.65,Nogal:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function jp(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:c}}of n){let l=0,u=0,d=0;for(let[m,h,w]of c){let[M,S,P]=a[m],[C,A,U]=a[h],[H,x,b]=a[w],T=M*(A*b-U*x)-S*(C*b-U*H)+P*(C*x-A*H);l+=T,u+=T*(M+C+H),d+=T*(P+U+b)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let f=Bb[o]||1,p=f*Math.abs(l)/6e3,g=u/(4*l),v=d/(4*l);r.push([s,f,Gt(p),Gt(g),Gt(v)].join(";")),e+=p,t+=p*g,i+=p*v}return{weight:e,X:t,Z:i,rows:r}}function Yp(){Ye("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ye("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function $p(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=Ud(a,s,u.gap,u.H-18,-mn("trim"),mn("lat")).tests;let d={vertices:Pi(o.points).map(([P,C,A])=>n().sun.forward([P,C,A]).map((U,H)=>U+u.center[H])),faces:Pi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:o.volume,material:Mt("process")==="filament"?"Filamento opaco":Mt("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(P=>P.map((C,A)=>C+u.center[A])),faces:l.receiver.mesh.faces},material:Mt("surface"),note:l.receiver.o.back?"Pantalla transl\xFAcida de "+String(l.receiver.o.thick).replace(".",",")+" mm, en porcelana fina o resina blanca. Prueba antes una muestra a contraluz. La escala va en la cara exterior":"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Xp(a,t);let f=u.tests.some(P=>P[1]>1e-4),p=s.axial-s.slot,g=d.vertices.reduce((P,C)=>Math.min(P,C[1]),1/0)+u.H+8;Ye("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Gt(p)+" mm"+(p<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Gt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:v,X:m,Z:h,rows:w}=jp(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...w];let M=u.foot-1-Math.hypot(m,h)/v;u.balance="Masa estimada "+Gt(v)+" g \xB7 margen est\xE1tico "+Gt(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ye("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let S=Ye("parts");S.replaceChildren();for(let P of t){let C=document.createElement("button");C.textContent=P.name+" \xB7 STL",C.onclick=()=>e("stl",Di(P.mesh),P.name);let A=document.createElement("p");A.textContent=P.note,S.append(C,A)}return u}function r(s){try{s()}catch(o){Ye("measures").textContent=o.message,console.error(o)}}return Ye("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=Hp(s);e("stl",Di(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ye("inspect").onclick=()=>r(i),Ye("collection").onchange=()=>{let[s,o,a,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ye("collection").selectedIndex];Ye("finish").value=s,Ye("surface").value=o,Ye("sheen").value=a,Ye("inkColor").value=c},Ye("scale").onclick=()=>e("svg",Vp("angular",mn("tick")),"limbo"),Ye("exportKit").onclick=()=>{Ye("files").close(),Ye("machine").open=!0,Ye("machine").scrollIntoView(),Ye("package").click()},Ye("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:Lp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[p,g]of t.entries()){let v=(p===0||g.name.startsWith("02-")||o.m.planar&&p===1?"aditiva/":parseInt(g.name)===7?"corte/":[9,10,11,12].includes(parseInt(g.name))?"comerciales/":g.name.startsWith("13-")?"receptor/":g.name.startsWith("15-")?"comerciales/":"cnc/")+g.name;c[v+".stl"]=Di(g.mesh),g.mesh.faces.length<=35e3&&(c[v+".step"]=es(g.mesh)),l.push([g.name,1,g.material,g.note].join(";")),u.push('color("'+(p===0?"DimGray":p%2?"Goldenrod":"Silver")+'") import("'+v+'.stl");')}if(a&&!s.arms?.length){let p=(s.mounts||[]).map(([g,v])=>'<circle cx="'+Gt(g+300)+'" cy="'+Gt(v+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=mr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+p+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[p,g]of[["front","salida"],["back","entrada"]])c["laminas/"+g+".svg"]=da(o.m,p),o.m.curved&&(c["laminas/"+g+"-curva.stl"]=Di(ua(o.m,p)));else try{let p=Hp(o);c["control/probeta.stl"]=Di(p.mesh),c["control/probeta.txt"]="Columnas "+p.first+" a "+(p.first+p.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(p){c["control/probeta.txt"]=p.message}c["solapes.csv"]=s.clashes.join(`
`),c["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,c["masas.csv"]=s.mass.join(`
`),c["equilibrio.txt"]=s.balance,c["limites-de-fabricacion.txt"]=Ye("buildAdvice").textContent+`
`+Ye("measures").textContent,c["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",c["bom.csv"]=l.join(`
`),c["montaje.scad"]=u.join(`
`),c["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(p=>p.join(";")).join(`
`),c["montaje.txt"]=[o.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",o.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":o.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla el lastre de acero desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pasa la tapa de nogal por la columna antes de montar el cojinete, p\xE9gala sobre el lastre y pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Presenta el soporte bajo el portacartucho y apoya la pantalla en sus dos ramas, con el borde inferior junto al codo. Comprueba que las cifras caen dentro. Pega las dos uniones con epoxi y sujeta el conjunto hasta que cure.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.",...a?.o.back?["","LECTURA POR DETR\xC1S. Las cifras de esta pieza van invertidas. La hora se lee por la cara exterior de la pantalla y por delante se ve en espejo. No sirve para una pantalla opaca."]:[],"","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF de la carpeta receptor no llevan texto. Los de la carpeta laser, s\xED.","laser contiene los grabados en SVG y DXF, con las letras como contornos. Empieza por laser/leeme.txt.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let p of["angular","calendar","vernier"])c["escalas/"+p+".svg"]=Vp(p,mn("tick"),o.mode,(mn("count")-1)*o.step/2);let d=a?Pd(a,o):null;Object.assign(c,Ip(a,d,s,o.m,s.H-18)),c["planos/alzado.svg"]=zb(o.lib,t);let f=[["angular","Limbo de inclinaci\xF3n"],["calendar","Calendario"],["vernier","Nonio"]].map(([p,g])=>({name:p,title:g,note:"Pieza plana. El contorno azul es el borde de la pieza ya hecha.",sources:c["escalas/"+p+".svg"]}));if(a&&f.push(Pp(a,d)),o.m.planar)for(let[p,g]of[["salida","L\xE1mina de salida"],["entrada","L\xE1mina de entrada"]])f.push({name:"lamina-"+p,title:g,note:o.m.curved?"Se corta en plano y se curva despu\xE9s.":"Pieza plana.",sources:c["laminas/"+p+".svg"]});zp().then(p=>Object.assign(c,p(f))).catch(p=>{console.warn(p),Ye("measures").textContent+=" Falta la carpeta laser: vuelve a intentarlo con conexi\xF3n."}).finally(()=>e("zip",Bp(c),"fabricacion"))}),()=>{Ye("parts").replaceChildren(),Ye("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function zb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let l of e){let u=Cl(n,l.mesh);try{let d=u.project();try{let f="";for(let p of d.toPolygons()){for(let[g,[v,m]]of p.entries())t=Math.min(t,v),i=Math.max(i,v),r=Math.min(r,m),s=Math.max(s,m),f+=(g?"L":"M")+Gt(v)+" "+Gt(-m);f+="Z"}o.push('<path id="p-'+l.name+'" d="'+f+'"/>')}finally{d.delete()}}finally{u.delete()}}let a=Gt(i-t),c=Gt(s-r);return mr(Math.max(110,a+16),c+26,'<g transform="translate('+Gt(8-t)+" "+Gt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+c+" mm \xB7 1:1</text>")}var Rl=Math.PI/180,On=(...n)=>new J(...n),zr="Negro de proyecci\xF3n",fo="Resina blanca",gr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Jp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),back:n("reading")==="back",engrave:n("marking")}}function Pl(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,f=s*Rl,p=d?.width||e.length+6,g=Math.min(2.6,p/r),[v,m,h]=i==="cylinder"||i==="flat"?[On(0,1,0),On(-1,0,0),On(0,0,1)]:[On(...t.forward([1,0,0])),On(...t.forward([0,1,0])),On(...t.forward([0,0,1]))];m.applyAxisAngle(v,n.tilt*Rl),h.applyAxisAngle(v,n.tilt*Rl);let w=On(n.x,n.y,n.z),M=s===360&&!a&&!l,S=c?32:i==="sella"?12:1,P=a?1:Math.max(8,Math.ceil(s/3)),C=c?r*g:p,A=a?p:r*f*(l?1.2:1);function U(oe){let de=d?.rows.length-1,ye=Math.floor(oe*de),Fe=oe*de-ye,[Re,Te]=d?d.rows[ye].map((G,Ie)=>G*(1-Fe)+d.rows[Math.min(ye+1,de)][Ie]*Fe):[0,p],We=i==="double"?1+.15*Math.sin(2*Math.PI*oe)**2:i==="petal"?1+.12*Math.sin(Math.PI*oe):1;return[Re,Te*We]}function H(oe,de,ye=0){let Fe=(de-.5)*f,Re=(oe-.5)*g,Te=r*(l?1+.4*de:i==="sella"?1+.12*((2*oe-1)**2-Math.sin(Math.PI*de)**2):1)+ye,We=Te*(c?Math.cos(Re):1),[G,Ie]=U(de);return w.clone().addScaledVector(v,c?Te*Math.sin(Re):G+(oe-.5)*Ie).addScaledVector(m,a?-Te:-We*Math.cos(Fe)).addScaledVector(h,a?(de-.5)*p:We*Math.sin(Fe))}let x=[],b=[],T=[],E=[],I=[],k=[];for(let oe=0;oe<2;oe++)for(let de=0;de<=P;de++)for(let ye=0;ye<=S;ye++)x.push(H(ye/S,de/P,oe*o).toArray()),T.push(ye/S,1-de/P);let L=(S+1)*(P+1);function Y(oe,de,ye,Fe,Re){oe.push([de,ye,Fe],[de,Fe,Re])}for(let oe=0;oe<P;oe++)for(let de=0;de<S;de++){let ye=oe*(S+1)+de,Fe=ye+1,Re=Fe+S+1,Te=Re-1;Y(E,ye,Te,Re,Fe),Y(I,ye+L,Fe+L,Re+L,Te+L),de===0&&Y(k,ye,ye+L,Te+L,Te),de===S-1&&Y(k,Fe,Re,Re+L,Fe+L),!M&&oe===0&&Y(k,ye,Fe,Fe+L,ye+L),!M&&oe===P-1&&Y(k,Te,Te+L,Re+L,Re)}let V=new Map,ae=[],ce=x.map((oe,de)=>{let ye=M&&de%L>=L-(S+1)?de-P*(S+1):de;return V.has(ye)||(V.set(ye,ae.length),ae.push(x[ye])),V.get(ye)});for(let oe of[...E,...I,...k])b.push(oe.map(de=>ce[de]));let he=new In;he.setAttribute("position",new tn(x.flat(),3)),he.setAttribute("uv",new tn(T,2)),he.setIndex([...E,...I,...k].flat()),he.addGroup(0,E.length*3,0),he.addGroup(E.length*3,I.length*3,1),he.addGroup(3*(E.length+I.length),k.length*3,2),he.computeVertexNormals();let $=new di({side:Gn}),Z=new $t(he,[$,$,$]),q=Math.min(...x.map(oe=>oe[1]));function K(oe,de){return new ys(oe,de,.001).intersectObject(Z,!1)[0]}return{point:H,section:U,width:C,height:A,minY:q,g:he,trace:K,inner:E,vertices:x,mesh:{vertices:ae,faces:b},o:n,dispose(){he.dispose(),$.dispose()}}}var Vb=.533*Rl;function Kp(n,e){let t=n*Vb,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function Zp(n,e,t,i,r){let s=On(...e).normalize(),o=On(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),c=r/2-t.dot(o),l=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:f}of n){let p=new Float32Array(d.length),g=On();for(let v=0;v<d.length;v+=3)g.fromArray(d,v),p[v]=g.dot(o)+c,p[v+1]=g.dot(a)+l,p[v+2]=g.dot(s);for(let v=0;v<f.length;v+=3){let m=3*f[v],h=3*f[v+1],w=3*f[v+2];p[m+1]>p[h+1]&&([m,h]=[h,m]),p[h+1]>p[w+1]&&([h,w]=[w,h]),p[m+1]>p[h+1]&&([m,h]=[h,m]);let M=p[m+1],S=p[h+1],P=p[w+1];for(let C=Math.max(0,Math.ceil(M-.5));C<Math.min(r,P-.5);C++){let A=C+.5,U=A<S?m:h,H=A<S?h:w,x=(A-M)/(P-M),b=(A-p[U+1])/(p[H+1]-p[U+1]),T=p[m]+(p[w]-p[m])*x,E=p[U]+(p[H]-p[U])*b,I=p[m+2]+(p[w+2]-p[m+2])*x,k=p[U+2]+(p[H+2]-p[U+2])*b;T>E&&([T,E]=[E,T],[I,k]=[k,I]);let L=(k-I)/(E-T);for(let Y=Math.max(0,Math.ceil(T-.5));Y<Math.min(r,E-.5);Y++){let V=C*r+Y;u[V]=Math.max(u[V],I+(Y+.5-T)*L)}}}}return(d,f)=>{let p=Math.floor(d.dot(o)+c),g=Math.floor(d.dot(a)+l);return p>=0&&p<r&&g>=0&&g<r&&u[g*r+p]>d.dot(s)+f}}function Fd(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],c=[];for(let l=0;l<=o;l++){let u=n.edge*(2*l/o-1);for(let d of[-i,i])a.push(...On(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(a),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>On(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var ho;function Qp(n,e,t,i,r,s,o){let a=r,c=a.getContext("2d");ho??(ho=document.createElement("canvas"));let l=ho.width=s?a.width/2:a.width,u=ho.height=s?a.height/2:a.height,d=ho.getContext("2d"),f=d.createImageData(l,u),p=f.data,g=2.1*Math.max(...n.vertices.map(b=>On(...b).length())),v=o?.fine&&!s?4096:1024,m=Jr(t.world,s?1:7),h=new Uint8Array(l*u),w=new Uint8Array(l*u),M=On();if(n.coords?.length!==l*u*3){let b=n.coords=new Float32Array(l*u*3);for(let T=0;T<u;T++)for(let E=0;E<l;E++)n.point((E+.5)/l,(T+.5)/u).toArray(b,3*(T*l+E))}if(n.facing?.length!==l*u*3){let b=n.facing=new Float32Array(l*u*3),T=On();for(let E=0;E<u;E++)for(let I=0;I<l;I++){let k=(I+.5)/l,L=(E+.5)/u;T.copy(n.point(k,L,0)).sub(n.point(k,L,1)).normalize().toArray(b,3*(E*l+I))}}let S=On(...t.world).normalize(),P=new Float32Array(l*u),C=g/v;for(let b=0;b<P.length;b++){let T=Math.max(.05,M.fromArray(n.facing,3*b).dot(S));P[b]=C*Math.min(8,1.6+Math.sqrt(1-Math.min(1,T*T))/T)}if(t.alt>0)for(let b of m){if(b[1]<=0)continue;let T=Zp(e,b,i,g,v),E=o&&Zp([o],b,i,g,v);for(let I=0;I<h.length;I++)T(M.fromArray(n.coords,3*I).add(i),P[I])||(h[I]++,E?.(M,C*1.6)&&w[I]++)}let A={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[fo]:[250,249,245]}[n.o.material],U=n.o.material===zr,H=m.length,x=b=>Math.max(0,Math.min(1,M.fromArray(n.facing,3*b).dot(S)*1.6));for(let b=0;b<h.length;b++){if(U){let E=x(b),I=E*(h[b]-w[b])/H,k=E*(w[b]/H)**(o?.fine?.5:.8);for(let L=0;L<3;L++)p[4*b+L]=gr.shadow[L]*Math.max(0,1-I-k)+gr.direct[L]*I+gr.signal[L]*k;p[4*b+3]=255;continue}let T=.17+.83*x(b)*((h[b]-w[b])/H+(w[b]/H)**(o?.fine?.5:.8));for(let E=0;E<3;E++)p[4*b+E]=A[E]*T;p[4*b+3]=255}if(d.putImageData(f,0,0),c.imageSmoothingEnabled=!0,c.drawImage(ho,0,0,a.width,a.height),c.save(),n.o.back&&(c.translate(a.width,0),c.scale(-1,1)),n.o.art&&co(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:b,height:T}=a;c.fillStyle=U?"#e9d9b4":[fo,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let E=0;E<=20;E++)c.fillRect(0,E*(T-2)/20,E%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}c.restore()}function po(n,e,t,i=!1){let r=0,s=0,o=0,a=0,c=On(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!br(e,u,t.local).open)continue;r++;let d=On(...t.forward([u.x,u.y||0,u.z])),f=n.trace(d,l);if(!(!f||f.face.materialIndex!==0)){if(n.trace(d,c)){o++;continue}s++,a+=1-Math.abs(f.face.normal.dot(c))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=g=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[g]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=g=>g==="custom"?n[g]:"Sun"+n[g],a=g=>g==="digital"?"SunClock":o(g);function c(g){try{return localStorage.getItem("solar.nav."+g)}catch{}}function l(g,v){try{localStorage.setItem("solar.nav."+g,v)}catch{}}function u(g){let v=c(g);return r.includes(v)?v:"digital"}function d(g,v){return"#"+(g==="ring"?"ring":(g==="planar"?"planar/":"")+v)}function f(){let g=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[v,m]=g.split("/"),h=v==="planar"||v==="lab"?"planar":v==="ring"?"ring":"digital",w=h==="planar"||m&&v==="digital"?m:v;return{family:h,mode:r.includes(w)?w:u(h)}}function p(g,v=!1,m=!1){let h=k=>document.querySelector(k),w=v?"lab":g,M=document.createElement("style");M.textContent=`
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
`,document.head.append(M);let S=document.createElement("button"),P=matchMedia("(prefers-color-scheme: light)");S.id="tone",h("#help").before(S);let C="auto";try{C=localStorage.getItem("solar.theme")||C}catch{}function A(){document.documentElement.dataset.theme=C==="auto"?P.matches?"light":"dark":C;let k=Y=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+Y+"</svg>";S.innerHTML=k({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[C]);let L=h("button#reset[aria-label*=Restablecer]");L&&(L.innerHTML=k('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),S.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[C]+" \xB7 Cambiar",S.setAttribute("aria-label",S.title)}S.onclick=()=>{C={auto:"light",light:"dark",dark:"auto"}[C];try{localStorage.setItem("solar.theme",C)}catch{}A()},P.addListener(A),A(),document.addEventListener("DOMContentLoaded",A),addEventListener("storage",k=>{k.key==="solar.theme"&&(C=k.newValue||"auto",A())}),h("header").id="bar",h("#brand").href="/sunmagic/",h("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",h("#help").textContent=m?"Taller":"Manual";let U=h("nav");U.id="tools",U.setAttribute("aria-label","Instrumentos");let H=h("h1");H.className=m?"guideTitle":"instrument",M.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let x=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,b={};for(let k of i){let L=b[k]=document.createElement("a");L.innerHTML=t(k)+"<span>"+o(k)+"</span>",L.onclick=Y=>{Y.ctrlKey||Y.metaKey||Y.shiftKey||Y.altKey||(k==="shadow"||k==="dial")&&g!==k||(x&&k!=="ring"?(Y.preventDefault(),parent.postMessage({sunFamily:k},location.origin)):!m&&L.hasAttribute("aria-current")&&Y.preventDefault())},U.append(L)}let T=h("link[rel=icon]")||document.createElement("link");T.rel="icon",document.head.append(T);function E(k,L,Y=""){let V=k==="ring";!m&&k!=="shadow"&&k!=="dial"&&(l("last",d(k,L).slice(1)),V||l(k,L));for(let ce of i){let he=b[ce];he.removeAttribute("aria-current"),ce===k&&he.setAttribute("aria-current","page"),he.href=ce==="dial"||ce==="shadow"?"/sunmagic/"+ce+"/":(m||V||g==="shadow"||g==="dial"?"/sunmagic/":"")+d(ce,u(ce)),x&&(he.target="_top")}H.innerHTML="";let ae=V?"ring":L;if(m)H.innerHTML=t(ae)+"Manual \xB7 "+(k==="planar"?"SunPlanar \xB7 ":"")+a(ae);else if(k==="dial"){H.innerHTML="";let ce=document.createElement("span");ce.className="caption",ce.textContent=Y,H.append(ce)}else{let ce=document.createElement("label"),he=document.createElement("select");ce.innerHTML=t(ae),he.id="variant",he.setAttribute("aria-label","Modo de "+o(k));for(let Z of V?Object.keys(s):r)he.add(new Option(V?s[Z]:a(Z),Z));he.value=L,he.onchange=()=>{V?h('#forms [data-mode="'+he.value+'"]')?.click():location.hash=d(k,he.value)},ce.append(he),H.append(ce);let $=document.createElement("span");$.className="caption",$.textContent=Y,H.append($)}T.href="data:image/svg+xml,"+encodeURIComponent(t(k).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=E,E(g==="dial"?"dial":g==="shadow"?"shadow":g==="ring"?"ring":v?"planar":"digital",g==="ring"?"movil1":g),h("#brand").href="/sunmagic/changelog.html#magic",h("#brand").title="Versiones e historial de SunMagic",m&&x&&(h("#help").href="./")}globalThis.SunIdentity={mount:p,icon:t,route:f,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
html[data-theme] body .dock{position:absolute;z-index:4;left:10px;top:calc(50% + 15px);transform:translateY(-50%);box-sizing:border-box;display:flex;flex-direction:column;flex-wrap:nowrap;gap:2px;width:auto;max-height:calc(100% - 42px);margin:0;padding:4px;overflow:hidden auto;scrollbar-width:none;border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--panel) 94%,transparent)}
html[data-theme] body .dock[hidden],html[data-theme] body .dock button[hidden]{display:none}
html[data-theme] body .dock button{box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:center;gap:0;width:36px;min-width:36px;height:36px;min-height:36px;margin:0;padding:0;border:0!important;border-radius:9px;background:transparent!important;color:var(--ink)!important;font-size:0;box-shadow:none!important}
html[data-theme] body .dock button:hover{background:var(--paper)!important}
html[data-theme] body .dock.dock button[aria-pressed=true]{background:#edc489!important;color:#221e15!important;border:0!important;box-shadow:none!important}
html[data-theme] body .dock button:not(:focus-visible){outline:0!important}
html body .dock button::before{content:"";flex:none;width:21px;height:21px;background:currentColor;-webkit-mask:var(--icon) center/contain no-repeat;mask:var(--icon) center/contain no-repeat}
.dockTip{position:absolute;z-index:5;left:62px;transform:translateY(-50%);padding:6px 10px;border-radius:8px;background:#0d1a1ef2;color:#fff4db;font:500 13px/1.2 system-ui;white-space:nowrap;pointer-events:none}
.dockTip[hidden]{display:none}
/* Datos del visor: arriba a la izquierda lo que cambia; el resto, en una ficha que abre la (i). */
.corner{position:absolute;z-index:3;top:10px;left:10px;box-sizing:border-box;max-width:calc(100% - 72px);margin:0;padding:4px 10px;border-radius:9px;background:#0d1a1e8c;color:#f2eadd;font:400 13px/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none}
.corner::before{content:"";display:inline-block;width:7px;height:7px;margin-right:7px;border-radius:50%;background:#ecbc62;box-shadow:0 0 12px #ecbc62}
.corner[hidden],.cornerPanel[hidden]{display:none}
html[data-theme] body .cornerInfo{position:absolute;z-index:6;top:10px;right:20px;box-sizing:border-box;display:block;width:28px;min-width:28px;height:27px;min-height:27px;margin:0;padding:0;border:0!important;border-radius:9px;background:#0d1a1e8c!important;color:#f2eadd!important;font:400 14px/27px system-ui,sans-serif;text-align:center;box-shadow:none!important}
/* La letra es peque\xF1a, pero se pulsa en 44 px. */
.cornerInfo::after{content:"";position:absolute;inset:-9px -8px}
html[data-theme] body .cornerInfo:is(:hover,[aria-expanded=true]){background:#0d1a1ed0!important}
.cornerPanel{position:absolute;z-index:5;top:10px;right:62px;box-sizing:border-box;width:222px;max-height:calc(100% - 20px);overflow:hidden auto;scrollbar-width:thin;padding:7px 12px 9px;border-radius:9px;background:#0d1a1eb8;backdrop-filter:blur(5px);color:#f2eadd;font:400 13px/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums;text-align:left}
.cornerPanel.cornerPanel b{display:block;margin:7px 0 1px;color:inherit;font-weight:400;opacity:.62}.cornerPanel.cornerPanel b:first-child{margin-top:0}
.cornerPanel p{display:flex;justify-content:space-between;gap:12px;margin:0;padding:1px 0;font:inherit;color:inherit}
.cornerPanel p span+span{text-align:right}
@media(max-width:480px){.corner{top:6px;left:6px;max-width:calc(100% - 58px);padding:3px 8px;font-size:11px}html[data-theme] body .cornerInfo{top:6px;right:10px;width:26px;min-width:26px;height:22px;min-height:22px;font-size:12px;line-height:22px}.cornerPanel{top:34px;right:48px;width:190px;max-height:calc(100% - 40px);padding:5px 9px 6px;font-size:11px}.cornerPanel.cornerPanel b{margin-top:4px}}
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
html.pageHeld{overflow:hidden!important;padding-right:var(--bar,0px)}
.wheelTip{position:absolute;z-index:20;display:flex;align-items:center;gap:7px;padding:6px 11px 6px 9px;border-radius:9px;background:rgba(13,26,30,.82);color:#f2eadd;font:500 13px/1.4 system-ui;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .2s}
.wheelTip.on{opacity:1}.wheelTip svg{width:17px;height:17px;flex:none;color:#ecbc62}
@media(prefers-reduced-motion:reduce){.wheelTip{transition:none}}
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
`,document.head.append(e);let t='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',i='<path d="M12 2.5l7 3-7 3-7-3zM5 12l7 3 7-3M5 18l7 3 7-3"/>',r='<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5"/>',s='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',o='<path d="M3 4l12 12M9 3l9 9M3 10l9 9M18 21h-6M21 18v-6"/>',c={sceneView:t,scene:t,detail:s,piece:s,shadow:'<circle cx="8" cy="7" r="4"/><path d="M11 11l9 9M4 20h16M7 11.5V20"/>',rays:o,beamView:o,explode:i,splitView:i,spin:r,turn:r,readView:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',mounted:'<circle cx="12" cy="8" r="5"/><path d="M12 13v5M5 21h14M8 18h8"/>',fold:'<path d="M12 5v15M12 5C9 3 5 3 3 4v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 1"/>',flat:'<path d="M3 6h18v12H3zM8 6v12M13 6v12M18 6v12"/>',follow:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',aim:'<circle cx="12" cy="17" r="4"/><circle cx="12" cy="17" r=".8"/><path d="M20 3l-6.5 10M13 9.5v4l4-1"/>',source:'<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v1.5h-7z"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="12" cy="12" r="2.5"/>',museum:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'},l=/Mac/.test(navigator.platform)?"\u2318":"Ctrl",u,d;document.addEventListener("solarwheel",x=>{u||(u=document.createElement("div"),u.className="wheelTip",u.setAttribute("aria-hidden","true"),u.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19zM12 10v4.5M12 17.2v.1"/></svg>',u.append("Usa "+l+" + ruleta para ampliar"));let b=x.target.offsetParent||document.body,T=x.target.getBoundingClientRect(),E=b.getBoundingClientRect();u.parentElement!==b&&b.append(u);let I=x.target.closest("article,dialog")?.getBoundingClientRect().bottom??innerHeight,k=u.offsetWidth,L=u.offsetHeight,Y=Math.min(T.bottom,I,innerHeight)-L-12,V=T.right-k-12;for(let ae of b.querySelectorAll("button")){let ce=ae.getBoundingClientRect();ce.width&&ce.left>T.left+T.width/2&&ce.bottom>Y-6&&ce.top<Y+L+6&&(V=Math.min(V,ce.left-k-12))}u.style.left=Math.max(V,T.left+6)-E.left+b.scrollLeft+"px",u.style.top=Y-E.top+b.scrollTop+"px",u.classList.add("on"),clearTimeout(d),d=setTimeout(()=>u.classList.remove("on"),1400)});function f(){let x=document.documentElement,b=!!document.querySelector("dialog:modal");b!==x.classList.contains("pageHeld")&&(b&&x.style.setProperty("--bar",Math.max(0,innerWidth-x.clientWidth)+"px"),x.classList.toggle("pageHeld",b))}new MutationObserver(f).observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:["open"]});let p="Arrastra para girar. Pellizca o usa "+l+" + ruleta para ampliar.";function g(x){let b=x.closest(".visorCard");if(b){let Y=b.querySelector(".visorHint");Y&&(Y.textContent=p);return}let T=x.parentElement,E=document.createElement("div"),I=document.createElement("div"),k=document.createElement("p");E.className="visorCard",I.className="underCard",k.className="visorHint",k.textContent=p;let L=x.nextElementSibling;for(x.before(E),E.append(x);L;){let Y=L;L=Y.nextElementSibling,(Y.matches(".sizer")?E:I).append(Y)}E.append(k),E.after(I),T.classList.add("splitCards")}SunIdentity.dock=function(x,b){let T=document.createElement("span"),E;T.className="dockTip",T.hidden=!0,T.setAttribute("aria-hidden","true"),x.className="dock";let I=()=>{clearTimeout(E),T.hidden=!0},k=(L,Y)=>{I(),T.textContent=L.textContent.trim(),T.hidden=!1;let V=L.getBoundingClientRect(),ae=b.getBoundingClientRect();T.style.top=V.top-ae.top+V.height/2+"px",Y&&(E=setTimeout(I,Y))};for(let L of x.querySelectorAll("button")){let Y=c[L.dataset.view||L.id];if(!Y)throw Error("Falta el icono de "+L.textContent);L.style.setProperty("--icon",'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+Y+"</svg>")+'")'),L.title&&(L.setAttribute("aria-description",L.title),L.removeAttribute("title")),L.addEventListener("pointerenter",V=>{V.pointerType==="mouse"&&k(L)}),L.addEventListener("pointerleave",V=>{V.pointerType==="mouse"&&I()}),L.addEventListener("focus",()=>{L.matches(":focus-visible")&&k(L)}),L.addEventListener("blur",I),L.addEventListener("click",()=>setTimeout(()=>k(L,1400)))}b.append(x,T),g(b)},SunIdentity.corners=function(x){let b=(ae,ce)=>{let he=document.createElement(ae);return he.className=ce,he},T="solar.viewer.info",E=b("p","corner cornerState"),I=b("button","cornerInfo"),k=b("div","cornerPanel");I.type="button",I.setAttribute("aria-label","Datos del instrumento"),I.title="Datos del instrumento",I.textContent="i",k.setAttribute("role","region"),k.setAttribute("aria-label","Datos del instrumento"),x.append(E,I,k);let L=(ae,ce=!0)=>{if(k.hidden=!ae,I.setAttribute("aria-expanded",ae),ce)try{localStorage.setItem(T,ae?"1":"")}catch{}},Y="";try{Y=localStorage.getItem(T)}catch{}L(!!Y&&innerWidth>700,!1),I.onclick=()=>L(k.hidden);for(let ae of["pointerdown","wheel","touchstart","dblclick"])for(let ce of[I,k])ce.addEventListener(ae,he=>he.stopPropagation(),{passive:!0});x.addEventListener("keydown",ae=>{ae.key==="Escape"&&!k.hidden&&(ae.stopPropagation(),L(!1),I.focus())});let V;return ae=>{let ce=ae.state.filter(Boolean).join(" \xB7 ");E.textContent!==ce&&(E.textContent=ce);let he=[["Lectura",ae.reading],["Dise\xF1o",ae.setup]].map(([Z,q])=>[Z,(q||[]).filter(Boolean)]).filter(Z=>Z[1].length),$=JSON.stringify(he);$!==V&&(V=$,k.replaceChildren(...he.flatMap(([Z,q])=>{let K=b("b","");return K.textContent=Z,[K,...q.map(oe=>{let de=b("p","");return de.append(...oe.map(ye=>{let Fe=b("span","");return Fe.textContent=ye,Fe})),de})]})))}},SunIdentity.figure=(x,b=1)=>String(+(+x).toFixed(b)).replace(".",",").replace("-","\u2212"),SunIdentity.margin=x=>x===null||!Number.isFinite(x)?"sin luz":x<.95?"\xB1"+Math.round(x*60)+" s":"\xB1"+SunIdentity.figure(x,x<10?1:0)+" min",SunIdentity.latitude=x=>SunIdentity.figure(Math.abs(x))+"\xB0 "+(x<0?"S":"N"),SunIdentity.day=(x,b)=>+x+" "+"ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC".split(" ")[b-1];let v=x=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[x][1]+'"/></svg>';SunIdentity.glyph=v,SunIdentity.about=x=>n[x]?.[0]||"",SunIdentity.help=function({title:x,art:b,lead:T,rows:E=[],more:I=[],link:k}){let L=document.getElementById("helpBox"),Y=($,Z)=>{let q=document.createElement($);return Z&&(q.textContent=Z),q};L||(L=Y("dialog"),L.id="helpBox",L.onclick=$=>{$.target===L&&L.close()},document.body.append(L));let V=Y("div"),ae=Y("button","\xD7"),ce=Y("div");if(V.className="helpBar",ae.type="button",ae.setAttribute("aria-label","Cerrar"),ae.onclick=()=>L.close(),V.append(Y("h2",x),ae),ce.className="helpText",b){let $=Y("figure");$.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+b+"</svg>",ce.append($)}for(let $ of[T].flat().filter(Boolean))ce.append(Y("p",$));let he=$=>{let Z=Y("dl");for(let[q,K]of $)Z.append(Y("dt",q),Y("dd",K));ce.append(Z)};E.length&&he(E);for(let $ of I)ce.append(Y("h3",$.title),Y("p",$.lead)),$.rows?.length&&he($.rows);if(k){let $=Y("a",k[0]);$.href=k[1],ce.append($)}L.setAttribute("aria-label",x),L.replaceChildren(V,ce),L.showModal(),L.scrollTop=0},SunIdentity.infoButton=function(x,b){let T=document.createElement("button");return T.type="button",T.className="infoBtn",T.setAttribute("aria-label","Informaci\xF3n \xB7 "+x),T.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',T.onclick=E=>{E.preventDefault(),E.stopPropagation(),b()},T};let m="solar.open",h="solar.before",w="/sunmagic/abrir/",M=16e3,S=3e7,P=x=>{let b="";for(let T=0;T<x.length;T+=8192)b+=String.fromCharCode(...x.subarray(T,T+8192));return btoa(b).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},C=x=>Uint8Array.from(atob(x.replaceAll("-","+").replaceAll("_","/")),b=>b.charCodeAt(0));async function A(x){let b=[],T=x.getReader(),E=0;for(;;){let{done:I,value:k}=await T.read();if(I)break;if(E+=k.length,E>S)throw T.cancel(),Error("tama\xF1o");b.push(k)}return new Uint8Array(await new Blob(b).arrayBuffer())}SunIdentity.pack=async function(x){let b=new TextEncoder().encode(JSON.stringify(x));return globalThis.CompressionStream?"z"+P(await A(new Blob([b]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+P(b)},SunIdentity.unpack=async function(x){let b=C(x.slice(1));if(x[0]==="z")b=await A(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(x[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(b))},SunIdentity.receive=async function(x){try{let b=await SunIdentity.unpack(location.hash.slice(1)),T=SunIdentity.owner(b);if(!T)throw Error("tipo");sessionStorage.setItem(m,JSON.stringify(b)),sessionStorage.setItem(m+".shared","1"),location.replace(T.url)}catch(b){console.warn(b),x()}},SunIdentity.owner=function(x){if(!x||typeof x!="object")return null;if(typeof x.type=="string"&&x.type.startsWith("sundial-")){let b=x.model||"libra";return/^[a-z]+$/.test(b)?{family:"dial",mode:b,url:"/sunmagic/dial/#"+b}:null}if(x.type==="sunshadow-1"||x.state?.parts&&Array.isArray(x.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(x.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof x.mode=="string"&&x.values&&typeof x.values=="object"){let b=x.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(x.mode)?{family:b,mode:x.mode,url:"/sunmagic/"+SunIdentity.hash(b,x.mode)}:null}return null},SunIdentity.project=function({panel:x,here:b,save:T,open:E,restore:I,inset:k=!1}){let L=(Ie,ke,Me)=>{let Ee=document.createElement(Ie);return ke&&!document.getElementById(ke)&&(Ee.id=ke),Me&&(Ee.textContent=Me),Ee},Y=L("summary","","Proyecto"),V=L("div"),ae=L("p","projectNote"),ce=L("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),he=L("button","save","Guardar archivo"),$=L("button","open","Abrir archivo"),Z=L("button","","Restaurar modelo"),q=L("button","share","Copiar enlace"),K=L("input","load");for(let Ie of[he,$,q,Z])Ie.type="button";V.className="projectActions",ae.setAttribute("role","status"),K.type="file",K.accept=".json,application/json",K.hidden=!0,K.setAttribute("aria-label","Archivo de proyecto");let oe=L("div");oe.className=k?"projectInset":"",V.append(he,$,q,Z),oe.append(V,K,ae,ce),x.append(Y,oe);let de=Ie=>ae.textContent=Ie;Y.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),he.onclick=()=>{try{let Ie=b(),ke=T(),Me=document.createElement("a"),Ee=new Date,Ne=Ve=>String(Ve).padStart(2,"0");Me.href=URL.createObjectURL(new Blob([JSON.stringify(ke,null,1)],{type:"application/json"})),Me.download="sun"+Ie.family+(Ie.mode===Ie.family?"":"-"+Ie.mode)+"-"+Ee.getFullYear()+Ne(Ee.getMonth()+1)+Ne(Ee.getDate())+".json",Me.click(),setTimeout(()=>URL.revokeObjectURL(Me.href),3e4),de("Proyecto guardado en "+Me.download+".")}catch(Ie){de("No se pudo guardar el proyecto."),console.error(Ie)}},$.onclick=()=>K.click(),Z.onclick=()=>{I(),de("Modelo restaurado.")};async function ye(Ie){try{return await E(Ie),de("Proyecto abierto."),!0}catch(ke){de("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(ke)}}K.onchange=async()=>{let Ie=K.files[0];if(Ie)try{if(Ie.size>3e7)throw Error("tama\xF1o");let ke=JSON.parse(await Ie.text()),Me=SunIdentity.owner(ke),Ee=b();if(!Me)throw Error("tipo");if(Me.family===Ee.family&&(Me.mode===Ee.mode||!["digital","planar"].includes(Me.family)))return await ye(ke);try{sessionStorage.setItem(m,JSON.stringify(ke))}catch{return de("Este proyecto es de Sun"+Me.family[0].toUpperCase()+Me.family.slice(1)+". \xC1brelo desde ese taller.")}let Ne=window.top,Ve=new URL(Me.url,location.origin).pathname===Ne.location.pathname;Ne.location.href=Me.url,Ve&&Ne.location.reload()}catch(ke){de("El archivo no es un proyecto de SunMagic."),console.warn(ke)}finally{K.value=""}};async function Fe(){let Ie=await SunIdentity.pack(T());if(Ie.length>M)throw RangeError("largo");return location.origin+w+"#"+Ie}q.onclick=async()=>{q.disabled=!0;try{let Ie=Fe(),ke=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":Ie.then(Me=>new Blob([Me],{type:"text/plain"}))})])}catch{let Me=await Ie;try{await navigator.clipboard.writeText(Me)}catch{ke=!1,Re(Me)}}await Ie,ke&&de("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(Ie){de(Ie instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),Ie instanceof RangeError||console.error(Ie)}finally{q.disabled=!1}};function Re(Ie){let ke=L("input");ke.readOnly=!0,ke.value=Ie,ke.setAttribute("aria-label","Enlace del dise\xF1o"),ae.replaceChildren("Copia este enlace:",ke),ke.focus(),ke.select()}let Te=()=>{let{family:Ie,mode:ke}=b();return h+"."+(["ring","shadow"].includes(Ie)?Ie:Ie+"."+ke)};function We(){let Ie=Te(),ke;try{ke=JSON.parse(localStorage.getItem(Ie))}catch{}SunIdentity.owner(ke)&&G("Est\xE1s viendo un dise\xF1o compartido.",ke,Ie)}function G(Ie,ke,Me){document.querySelector(".shareNote")?.remove();let Ee=L("div"),Ne=L("span","",Ie),Ve=L("button","","Volver al m\xEDo"),B=L("button","","\xD7");Ee.className="shareNote",Ee.setAttribute("role","status"),B.setAttribute("aria-label",ke?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let se of[Ve,B])se.type="button";let R=()=>{Ee.remove(),Me&&localStorage.removeItem(Me)};Ve.onclick=async()=>{Ve.disabled=!0,await ye(ke),R()},B.onclick=R,Ee.append(...ke?[Ne,Ve,B]:[Ne,B]),document.body.append(Ee)}return{say:de,resume(){let Ie;try{Ie=JSON.parse(sessionStorage.getItem(m))}catch{}let ke=SunIdentity.owner(Ie),Me=b();if(!ke||ke.family!==Me.family||["digital","planar"].includes(ke.family)&&ke.mode!==Me.mode)return We(),!1;let Ee=sessionStorage.getItem(m+".shared");if(sessionStorage.removeItem(m),sessionStorage.removeItem(m+".shared"),x.open=!0,Ee){let Ne=Te();try{localStorage.getItem(Ne)||localStorage.setItem(Ne,JSON.stringify(T()))}catch{}ye(Ie).then(Ve=>{Ve?We():(localStorage.removeItem(Ne),G("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else ye(Ie);return!0}}},SunIdentity.chooser=function(x,b,T){let E=document.createElement("dialog");E.className="modeMenu",E.setAttribute("aria-label",x);let I=document.createElement("div"),k=document.createElement("strong"),L=document.createElement("button"),Y=document.createElement("div");return I.className="menuBar",k.textContent=x,L.type="button",L.textContent="\xD7",L.setAttribute("aria-label","Cerrar"),L.onclick=()=>E.close(),I.append(k,L),Y.className="menuGrid",E.append(I,Y),document.body.append(E),E.onclick=V=>{V.target===E&&E.close()},E.fill=V=>{Y.replaceChildren();for(let ae of b()){let ce=document.createElement("button"),he=document.createElement("span"),$=document.createElement("strong"),Z=document.createElement("small"),q=document.createElement("i");ce.type="button",ce.dataset.model=ae.key,q.innerHTML=v(ae.key),$.textContent=ae.name,Z.textContent=ae.text||n[ae.key][0],he.append($,Z),ce.append(q,he),ce.setAttribute("aria-pressed",String(ae.key===V)),ce.onclick=()=>{E.close(),ae.key!==V&&T(ae.key)},Y.append(ce)}},E.show_=V=>{E.fill(V),E.showModal(),E.querySelector("[aria-pressed=true]")?.focus()},E},SunIdentity.face=(x,b,T)=>{x.innerHTML=v(b)+'<span></span><em aria-hidden="true">\u25BE</em>',x.children[1].textContent=T};function U(x){let b=document.createElement("button");b.type="button",b.className="modeOpen",b.setAttribute("aria-haspopup","dialog");let T=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",E=SunIdentity.chooser(T+" \xB7 Elige modalidad",()=>[...x.options].map(L=>({key:L.value,name:L.text})),L=>{x.value=L,x.dispatchEvent(new Event("change",{bubbles:!0}))});x.after(b),x.classList.add("enhanced"),x.tabIndex=-1,x.setAttribute("aria-hidden","true");function I(){let L=x.selectedOptions[0];!L||!n[L.value]||(SunIdentity.face(b,L.value,L.text),b.setAttribute("aria-label","Modo \xB7 "+L.text))}x.addEventListener("change",()=>queueMicrotask(I)),x.syncMenu=I,I(),b.onclick=L=>{L.preventDefault(),E.show_(x.value)};let k=new MutationObserver(()=>{x.isConnected||(E.remove(),k.disconnect())});k.observe(x.closest("h1")||x.parentNode,{childList:!0,subtree:!0})}function H(){for(let x of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))x.options.length&&[...x.options].every(b=>n[b.value])&&U(x)}addEventListener("DOMContentLoaded",()=>{H(),new MutationObserver(H).observe(document.body,{childList:!0,subtree:!0})})})();var Kt=n=>document.getElementById(n),kd=()=>Jp(n=>Kt(n).value);function em({receptor:n,height:e,check:t},i,r){Kt("scene").hidden=i,Kt("unfold").hidden=!i,Kt("surfaceInfo").hidden=!n,Kt("controls").hidden=Kt("flat").hidden=Kt("wallFormats").hidden=!n,Kt("shadow").hidden=!!n,Kt("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])Kt(o).closest("label").hidden=s;if(Kt("screenSize").closest("label").hidden=!s,Kt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?"":" Elige la geometr\xEDa del receptor."),!!n){if(r&&uo(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=Kp(n.o.r,r);Kt("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),Kt("wallInfo").classList.toggle("warn",a<.6)}else Kt("wallInfo").classList.remove("warn");n.o.back&&(Kt("wallInfo").textContent+=" La hora se lee por detr\xE1s. Las cifras del "+(document.body.dataset.family==="planar"?"par de l\xE1minas":"gnomon")+" van invertidas y por delante se ven en espejo."),Kt("mounts").options[0].text=uo(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",Kt("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",Kt("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.back?"Vista desde atr\xE1s":n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function tm({refresh:n,save:e,viewer:t,get:i,stop:r}){Kt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),c=o.width,l=o.height*(o.o.back?1+o.o.thick/o.o.r:1),u='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><rect id="contorno" fill="none" stroke="black" stroke-width=".08" width="'+c+'" height="'+l+'"/>'+Id(o,l)+"</svg>";e(a,a==="svg"?u:a==="step"?es(o.mesh):Di(o.mesh),"receptor")},Kt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:c}=i();if(!s)return;r();let l,u=Kt("searchResult");Kt("searchWall").disabled=!0;try{let d=o.filter((f,p)=>p%Math.ceil(o.length/7)===0);for(let f of["coax","cylinder","sphere","spiral","flat"])for(let p of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...kd(),kind:f,r:p,arc:f==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(p<10||p>180)continue;let v=Pl(g,s,a(o[0])),m=0,h=0,w=0;for(let M of d){let S=po(v,s,a(M));h+=S.hits,w+=S.open,m+=(S.hits*(1-.35*S.stretch)-S.blocked)/(S.open||1)}if(m=m/d.length-8e-4*(2*p+Math.max(0,-v.minY)),v.dispose(),w&&h&&(!l||l.score<m)&&(l={o:g,score:m,hits:h,total:w}),u.textContent="Comparando "+f+" \xB7 "+p+" mm\u2026",await new Promise(M=>setTimeout(M,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Kt("receiver").value=l.o.kind,Kt("radius").value=l.o.r,Kt("aperture").value=l.o.arc;for(let f of["rx","ry","rz","tilt"])Kt(f).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Kt("searchWall").disabled=!1}}}async function Hb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:y}=await import("node:module");var o=y(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function y(z,j,fe=(De=>De)){if(j)for(let De of j)z.push_back(fe(De));return z}function _(z=0){return typeof z!="object"&&(z={segments:z}),{...t._DefaultCircularQuality(),...z}}t.segmentsFor=function(z,j){return t._SegmentsFor(_(j),z)},t.forDivisions=function(z,j){return t._ForDivisions(z,j)};function D(z,j=(fe=>fe)){let fe=[],De=z.size();for(let Xe=0;Xe<De;Xe++)fe.push(j(z.get(Xe)));return fe}function F(z,j,fe){let De={failed:!1,failure:void 0},Xe=sh(z(De),j),at;try{at=fe(Xe)}finally{oh(Xe)}if(De.failed)throw at.delete(),De.failure;return at}function X(z){return z._IsEmpty()?z.status():"NoError"}function te(z){let j=X(z);if(j!=="NoError")throw new t.ManifoldError(j)}function ie(z){for(let j of z){let fe=X(j);if(fe!=="NoError"){for(let De of z)De.delete();throw new t.ManifoldError(fe)}}return z}function ne(z){return ie([z])[0]}function pe(z){return typeof z?.[0]=="number"||typeof z?.x=="number"}function Ae(z){let j=Array.isArray(z)?z:[...z];if(j.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};pe(j[0])&&(j=[j]);let fe=j.length,De=0,Xe=j!==z;for(let fn=0;fn<fe;fn++){let gi=j[fn];Array.isArray(gi)||(Xe||(j=j.slice(),Xe=!0),gi=[...gi],j[fn]=gi),De+=gi.length}let at=new Float64Array(De*2),qt=new Uint32Array(fe+1),Tt=0,rn=0;for(let fn=0;fn<fe;fn++){let gi=j[fn],an=gi.length;for(let bo=0;bo<an;bo++){let Mo=gi[bo];Array.isArray(Mo)?(at[Tt++]=Mo[0],at[Tt++]=Mo[1]):(at[Tt++]=Mo.x,at[Tt++]=Mo.y)}rn+=an,qt[fn+1]=rn}return{points:at,offsets:qt}}function Le(z){return z[0]instanceof Array?{x:z[0][0],y:z[0][1]}:typeof z[0]=="number"?{x:z[0],y:z[1]??0}:z[0]}function Be(z){return z[0]instanceof Array?{x:z[0][0],y:z[0][1],z:z[0][2]}:typeof z[0]=="number"?{x:z[0],y:z[1]??0,z:z[2]??0}:z[0]}function Je(z){if(z==="Square")return 0;if(z==="Round")return 1;if(z==="Miter")return 2;if(z==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function tt(z,j){if(z.length!==j)throw new TypeError(`Expected matrix with ${j} elements`)}let rt=t.CrossSection;function ut(z,j){if(z instanceof rt)return j(z);let fe=new t.CrossSection(z);try{return j(fe)}finally{fe.delete()}}t.CrossSection.prototype.translate=function(...z){return this._Translate(Le(z))},t.CrossSection.prototype.scale=function(z){return typeof z=="number"?this._Scale({x:z,y:z}):this._Scale(Le([z]))},t.CrossSection.prototype.transform=function(z){return tt(z,9),this._Transform(z)},t.CrossSection.prototype.mirror=function(z){return this._Mirror(Le([z]))},t.CrossSection.prototype.warp=function(z){return F(j=>function(fe){if(!j.failed)try{let De=Ne(fe,"double"),Xe=Ne(fe+8,"double"),at=[De,Xe];z(at),B(fe,at[0],"double"),B(fe+8,at[1],"double")}catch(De){j.failed=!0,j.failure=De}},"vi",j=>this._Warp(j))},t.CrossSection.prototype.warpBatch=function(z){return F(j=>function(fe,De){if(!j.failed)try{let Xe=t.HEAPF64??k;if(!Xe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let at=new Float64Array(Xe.buffer,fe,De*2).slice();z(at,De);let qt=t.HEAPF64??k;new Float64Array(qt.buffer,fe,De*2).set(at)}catch(Xe){j.failed=!0,j.failure=Xe}},"vii",j=>this._WarpBatch(j))},t.CrossSection.prototype.decompose=function(){let z=this._Decompose(),j=D(z);return z.delete(),j},t.CrossSection.prototype.bounds=function(){let z=this._Bounds();return{min:["x","y"].map(j=>z.min[j]),max:["x","y"].map(j=>z.max[j])}},t.CrossSection.prototype.windingNumber=function(z){let j=new t.Vector_vec2;for(let Xe of z)j.push_back(Le([Xe]));let fe=this._WindingNumber(j);j.delete();let De=D(fe);return fe.delete(),De},t.CrossSection.prototype.offset=function(z,j="Round",fe=2,De=0){return this._Offset(z,Je(j),fe,_(De))},t.CrossSection.prototype.simplify=function(z=0){return this._Simplify(z)},t.CrossSection.prototype.extrude=function(z,j=0,fe=0,De=[1,1],Xe=!1){typeof De=="number"&&(De=[De,De]),De=Le([De]);let at=this._ToPolygons(),qt=t._Extrude(at,z,j,fe,De);at.delete();let Tt=ne(qt);if(!Xe)return Tt;let rn=Tt._Translate({x:0,y:0,z:-z/2});return Tt.delete(),rn},t.CrossSection.prototype.revolve=function(z=0,j=360){let fe=this._ToPolygons(),De=t._Revolve(fe,_(z),j);return fe.delete(),ne(De)},t.CrossSection.prototype.add=function(z){return ut(z,j=>this._add(j))},t.CrossSection.prototype.subtract=function(z){return ut(z,j=>this._subtract(j))},t.CrossSection.prototype.intersect=function(z){return ut(z,j=>this._intersect(j))},t.CrossSection.prototype.toPolygons=function(){let{points:z,offsets:j}=this._ToPolygonsPacked(),fe=j.length-1,De=new Array(fe);for(let Xe=0;Xe<fe;Xe++){let at=j[Xe],qt=j[Xe+1],Tt=new Array(qt-at);for(let rn=at,fn=0;rn<qt;rn++,fn++)Tt[fn]=[z[rn*2],z[rn*2+1]];De[Xe]=Tt}return De},t.Manifold.prototype.warp=function(z){let j=F(fe=>function(De){if(!fe.failed)try{let Xe=Ne(De,"double"),at=Ne(De+8,"double"),qt=Ne(De+16,"double"),Tt=[Xe,at,qt];z(Tt),B(De,Tt[0],"double"),B(De+8,Tt[1],"double"),B(De+16,Tt[2],"double")}catch(Xe){fe.failed=!0,fe.failure=Xe}},"vi",fe=>this._Warp(fe));return ne(j)},t.Manifold.prototype.warpBatch=function(z){let j=F(fe=>function(De,Xe){if(!fe.failed)try{let at=t.HEAPF64??k;if(!at)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let qt=new Float64Array(at.buffer,De,Xe*3).slice();z(qt,Xe);let Tt=t.HEAPF64??k;new Float64Array(Tt.buffer,De,Xe*3).set(qt)}catch(at){fe.failed=!0,fe.failure=at}},"vii",fe=>this._WarpBatch(fe));return ne(j)};for(let z of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let j=t.Manifold.prototype["_"+z[0].toUpperCase()+z.slice(1)];t.Manifold.prototype[z]=function(...fe){return ne(j.apply(this,fe))}}t.Manifold.prototype.asOriginal=function(z=-1){return ne(this._AsOriginal(z))};for(let z of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let j=t.Manifold.prototype["_"+z[0].toUpperCase()+z.slice(1)];t.Manifold.prototype[z]=function(...fe){return te(this),j.apply(this,fe)}}t.Manifold.prototype.getPrecision=function(){let z=this._GetPrecision();return te(this),z},t.Manifold.prototype.minGap=function(z,j){return te(this),te(z),this._MinGap(z,j)},t.Manifold.prototype.calculateNormals=function(z=52.5){return ne(this._CalculateNormals(z))},t.Manifold.prototype.smoothByNormals=function(){return ne(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(z,j){let fe=this._NumProp(),De=F(Xe=>function(at,qt,Tt){if(!Xe.failed)try{let rn=[];for(let an=0;an<z;++an)rn[an]=Ne(at+8*an,"double");let fn=[];for(let an=0;an<3;++an)fn[an]=Ne(qt+8*an,"double");let gi=[];for(let an=0;an<fe;++an)gi[an]=Ne(Tt+8*an,"double");j(rn,fn,gi);for(let an=0;an<z;++an)B(at+8*an,rn[an],"double")}catch(rn){Xe.failed=!0,Xe.failure=rn}},"viii",Xe=>this._SetProperties(z,Xe));return ne(De)},t.Manifold.prototype.translate=function(...z){return this._Translate(Be(z))},t.Manifold.prototype.rotate=function(z,j,fe){return Array.isArray(z)?this._Rotate(...z):this._Rotate(z,j??0,fe??0)},t.Manifold.prototype.scale=function(z){return typeof z=="number"?this._Scale({x:z,y:z,z}):this._Scale(Be([z]))},t.Manifold.prototype.transform=function(z){return tt(z,16),this._Transform(z)},t.Manifold.prototype.mirror=function(z){return this._Mirror(Be([z]))},t.Manifold.prototype.trimByPlane=function(z,j=0){return this._TrimByPlane(Be([z]),j)},t.Manifold.prototype.slice=function(z=0){te(this);let j=this._Slice(z),fe=new rt(j);return j.delete(),fe},t.Manifold.prototype.project=function(){te(this);let z=this._Project(),j=new rt(z);return z.delete(),j},t.Manifold.prototype.windingNumber=function(z){te(this);let j=new t.Vector_vec3;for(let Xe of z)j.push_back(Be([Xe]));let fe=this._WindingNumber(j);j.delete();let De=D(fe);return fe.delete(),De},t.Manifold.prototype.rayCast=function(z,j){te(this);let fe=this._RayCast(Be([z]),Be([j])),De=D(fe,Xe=>({originalID:Xe.originalID,faceID:Xe.faceID,distance:Xe.distance,position:["x","y","z"].map(at=>Xe.position[at]),normal:["x","y","z"].map(at=>Xe.normal[at]),crossing:Xe.crossing}));return fe.delete(),De},t.Manifold.prototype.split=function(z){let j=this._Split(z),fe=D(j);return j.delete(),ie(fe)},t.Manifold.prototype.splitByPlane=function(z,j=0){let fe=this._SplitByPlane(Be([z]),j),De=D(fe);return fe.delete(),ie(De)},t.Manifold.prototype.decompose=function(){let z=this._Decompose(),j=D(z);return z.delete(),ie(j)},t.Manifold.prototype.boundingBox=function(){te(this);let z=this._boundingBox();return{min:["x","y","z"].map(j=>z.min[j]),max:["x","y","z"].map(j=>z.max[j])}},t.Manifold.prototype.simplify=function(z=0){return ne(this._Simplify(z))};class vt{constructor(j,{numProp:fe=3,triVerts:De=new Uint32Array,vertProperties:Xe=new j,mergeFromVert:at=new Uint32Array,mergeToVert:qt=new Uint32Array,runIndex:Tt=new Uint32Array,runOriginalID:rn=new Uint32Array,faceID:fn=new Uint32Array,halfedgeTangent:gi=new j,runTransform:an=new j,runFlags:bo=new Uint8Array}={}){this.numProp=fe,this.triVerts=De,this.vertProperties=Xe,this.mergeFromVert=at,this.mergeToVert=qt,this.runIndex=Tt,this.runOriginalID=rn,this.faceID=fn,this.halfedgeTangent=gi,this.runTransform=an,this.runFlags=bo}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(j){return this.triVerts.subarray(3*j,3*(j+1))}position(j){return this.vertProperties.subarray(this.numProp*j,this.numProp*j+3)}extras(j){return this.vertProperties.subarray(this.numProp*j+3,this.numProp*(j+1))}tangent(j){return this.halfedgeTangent.subarray(4*j,4*(j+1))}transform(j){let fe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(j>=0&&12*(j+1)<=(this.runTransform?.length??0)))return fe;for(let De of[0,1,2,3])for(let Xe of[0,1,2])fe[4*De+Xe]=this.runTransform[12*j+3*De+Xe];return fe}backside(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&1)!==0}hasNormals(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&2)!==0}}class At extends vt{constructor(j){super(Float32Array,j)}merge(j=0){return new At(t._Merge(this,j))}}class Xt extends vt{constructor(j){super(Float64Array,j)}merge(j=0){return new Xt(t._Merge64(this,j))}}let jt=Symbol.for("manifold-3d.Mesh64");Xt.prototype[jt]=!0,t.Mesh=At,t.Mesh64=Xt,t.Manifold.prototype.getMesh=function(){return te(this),new At(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return te(this),new Xt(this._GetMesh64JS())},t.ManifoldError=function(j,...fe){let De=t._ErrorMessage(t.status[j]?.value??-1),Xe=Error.apply(this,[De,...fe]);Xe.name=this.name="ManifoldError",this.message=Xe.message,this.stack=Xe.stack,this.code=j},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(z){let{points:j,offsets:fe}=Ae(z);return t._OfPolygonsPacked(j,fe)},t.CrossSection.evenOdd=function(z){let{points:j,offsets:fe}=Ae(z);return t._EvenOdd(j,fe)},t.CrossSection.nonZero=function(z){let{points:j,offsets:fe}=Ae(z);return t._NonZero(j,fe)},t.CrossSection.square=function(...z){let j;z.length==0?j={x:1,y:1}:typeof z[0]=="number"?j={x:z[0],y:z[0]}:j=Le(z);let fe=z[1]||!1;return t._Square(j,fe)},t.CrossSection.circle=function(z,j=0){return t._Circle(z,_(j))};function Fn(z){return function(...j){j.length==1&&(j=j[0]);let fe=new t.Vector_crossSection;for(let Xe of j)ut(Xe,at=>fe.push_back(at));let De=t["_crossSection"+z](fe);return fe.delete(),De}}t.CrossSection.union=Fn("UnionN"),t.CrossSection.difference=Fn("DifferenceN"),t.CrossSection.intersection=Fn("IntersectionN");function Tn(z,j){y(z,j,fe=>fe instanceof Array?{x:fe[0],y:fe[1]}:fe)}t.CrossSection.hull=function(...z){z.length==1&&(z=z[0]);let j=new t.Vector_vec2;for(let De of z)if(De instanceof rt)t._crossSectionCollectVertices(j,De);else if(pe(De))Tn(j,[De]);else{let Xe=pe(De[0])?[De]:De;for(let at of Xe)Tn(j,at)}let fe=t._crossSectionHullPoints(j);return j.delete(),fe},t.CrossSection.prototype=Object.create(rt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>z=>z instanceof rt});let Vn=t.Manifold;t.Manifold=function(z){return ne(z?.[jt]?t._FromMesh64(z):t._FromMesh(z))},t.Manifold.tetrahedron=function(){return ne(t._Tetrahedron())},t.Manifold.cube=function(...z){let j;z.length==0?j={x:1,y:1,z:1}:typeof z[0]=="number"?j={x:z[0],y:z[0],z:z[0]}:j=Be(z);let fe=z[1]||!1;return ne(t._Cube(j,fe))},t.Manifold.cylinder=function(z,j,fe=-1,De=0,Xe=!1){return ne(t._Cylinder(z,j,fe,_(De),Xe))},t.Manifold.sphere=function(z,j=0){return ne(t._Sphere(z,_(j)))},t.Manifold.extrude=function(z,j,fe=0,De=0,Xe=[1,1],at=!1){return ut(z,qt=>qt.extrude(j,fe,De,Xe,at))},t.Manifold.revolve=function(z,j=0,fe=360){return ut(z,De=>De.revolve(j,fe))},t.Manifold.reserveIDs=function(z){return t._ReserveIDs(z)};function Hn(z){return function(...j){j.length==1&&(j=j[0]);let fe=new t.Vector_manifold;for(let Xe of j)fe.push_back(Xe);let De=t["_manifold"+z+"N"](fe);return fe.delete(),De}}t.Manifold.union=Hn("Union"),t.Manifold.difference=Hn("Difference"),t.Manifold.intersection=Hn("Intersection");function li(z,j,fe){return F(De=>function(Xe){if(De.failed)return j-1;try{let at=Ne(Xe,"double"),qt=Ne(Xe+8,"double"),Tt=Ne(Xe+16,"double");return z([at,qt,Tt])}catch(at){return De.failed=!0,De.failure=at,j-1}},"di",fe)}t.Manifold.levelSet=function(z,j,fe,De=0,Xe=-1){let at={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return ne(li(z,De,qt=>t._LevelSet(qt,at,fe,De,Xe)))},t.ExecutionContext.prototype.fromMesh=function(z){return ne(z?.[jt]?this._FromMesh64(z):this._FromMesh(z))},t.ExecutionContext.prototype.levelSet=function(z,j,fe,De=0,Xe=-1){let at={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return ne(li(z,De,qt=>this._LevelSet(qt,at,fe,De,Xe)))};function mi(z,j){y(z,j,fe=>fe instanceof Array?{x:fe[0],y:fe[1],z:fe[2]}:fe)}t.Manifold.hull=function(...z){z.length==1&&(z=z[0]);let j=[],fe=new t.Vector_vec3;for(let Tt of z)Tt instanceof Vn?j.push(Tt):pe(Tt)?mi(fe,[Tt]):mi(fe,Tt);if(fe.size()==0){let Tt=new t.Vector_manifold;y(Tt,j),fe.delete();let rn=t._manifoldHull(Tt);return Tt.delete(),ne(rn)}let De=1/0;for(let Tt of j){let rn=X(Tt);if(rn!=="NoError")throw fe.delete(),new t.ManifoldError(rn);t._manifoldCollectVertices(fe,Tt),Tt._IsEmpty()||(De=Math.min(De,Tt._GetPrecision()))}let Xe=t._manifoldHullPoints(fe);if(fe.delete(),!isFinite(De)||De==Xe._GetPrecision())return ne(Xe);let at=Xe._WithPrecision(De);Xe.delete();let qt=at._Hull();return at.delete(),ne(qt)},t.Manifold.prototype=Object.create(Vn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>z=>z instanceof Vn}),t.triangulate=function(z,j=-1,fe=!0){let{points:De,offsets:Xe}=Ae(z),at=t._Triangulate(De,Xe,j,fe),qt=at.length/3,Tt=new Array(qt);for(let rn=0,fn=0;rn<qt;rn++,fn+=3)Tt[rn]=[at[fn],at[fn+1],at[fn+2]];return Tt},t.version=function(){let z=t._Version();return[z[0],z[1],z[2]]}};var c=[],l="./this.program",u=(y,_)=>{throw _},d=document.currentScript.src,f="";function p(y){return t.locateFile?t.locateFile(y,f):f+y}var g,v;if(s){var m=o("node:fs");d.startsWith("file:")&&(f=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),v=y=>{y=P(y)?new URL(y):y;var _=m.readFileSync(y);return _},g=async(y,_=!0)=>{y=P(y)?new URL(y):y;var D=m.readFileSync(y,_?void 0:"utf8");return D},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(y,_)=>{throw process.exitCode=y,_}}else if(i||r){try{f=new URL(".",d).href}catch{}r&&(v=y=>{var _=new XMLHttpRequest;return _.open("GET",y,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),g=async y=>{if(P(y))return new Promise((D,F)=>{var X=new XMLHttpRequest;X.open("GET",y,!0),X.responseType="arraybuffer",X.onload=()=>{if(X.status==200||X.status==0&&X.response){D(X.response);return}F(X.status)},X.onerror=F,X.send(null)});var _=await fetch(y,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var h=console.log.bind(console),w=console.error.bind(console),M,S=!1,P=y=>y.startsWith("file://"),C,A,U,H,x,b,T,E,I,k,L,Y,V=!1;function ae(){var y=ia.buffer;U=new Int8Array(y),x=new Int16Array(y),H=new Uint8Array(y),b=new Uint16Array(y),T=new Int32Array(y),E=new Uint32Array(y),I=new Float32Array(y),k=new Float64Array(y),L=new BigInt64Array(y),Y=new BigUint64Array(y)}function ce(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Ee(t.preRun.shift());G(Me)}function he(){V=!0,$r.K()}function $(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ke(t.postRun.shift());G(Ie)}function Z(y){t.onAbort?.(y),y="Aborted("+y+")",w(y),S=!0,y+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(y);throw A?.(_),_}var q;function K(){return t.locateFile?p("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function oe(y){if(y==q&&M)return new Uint8Array(M);if(v)return v(y);throw"both async and sync fetching of the wasm failed"}async function de(y){if(!M)try{var _=await g(y);return new Uint8Array(_)}catch{}return oe(y)}async function ye(y,_){try{var D=await de(y),F=await WebAssembly.instantiate(D,_);return F}catch(X){w(`failed to asynchronously prepare wasm: ${X}`),Z(X)}}async function Fe(y,_,D){if(!y&&!P(_)&&!s)try{var F=fetch(_,{credentials:"same-origin"}),X=await WebAssembly.instantiateStreaming(F,D);return X}catch(te){w(`wasm streaming compile failed: ${te}`),w("falling back to ArrayBuffer instantiation")}return ye(_,D)}function Re(){var y={a:Eg};return y}async function Te(){function y(te,ie){return $r=te.exports,$r=Ag($r),Sg($r),ae(),$r}function _(te){return y(te.instance)}var D=Re();if(t.instantiateWasm)return new Promise((te,ie)=>{t.instantiateWasm(D,(ne,pe)=>{te(y(ne,pe))})});q??(q=K());var F=await Fe(M,q,D),X=_(F);return X}class We{constructor(_){ch(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var G=y=>{for(;y.length>0;)y.shift()(t)},Ie=[],ke=y=>Ie.push(y),Me=[],Ee=y=>Me.push(y);function Ne(y,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return U[y>>>0];case"i8":return U[y>>>0];case"i16":return x[y>>>1>>>0];case"i32":return T[y>>>2>>>0];case"i64":return L[y>>>3>>>0];case"float":return I[y>>>2>>>0];case"double":return k[y>>>3>>>0];case"*":return E[y>>>2>>>0];default:Z(`invalid type for getValue: ${_}`)}}var Ve=!0;function B(y,_,D="i8"){switch(D.endsWith("*")&&(D="*"),D){case"i1":U[y>>>0]=_;break;case"i8":U[y>>>0]=_;break;case"i16":x[y>>>1>>>0]=_;break;case"i32":T[y>>>2>>>0]=_;break;case"i64":L[y>>>3>>>0]=BigInt(_);break;case"float":I[y>>>2>>>0]=_;break;case"double":k[y>>>3>>>0]=_;break;case"*":E[y>>>2>>>0]=_;break;default:Z(`invalid type for setValue: ${D}`)}}class R{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){E[this.ptr+4>>>2>>>0]=_}get_type(){return E[this.ptr+4>>>2>>>0]}set_destructor(_){E[this.ptr+8>>>2>>>0]=_}get_destructor(){return E[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,U[this.ptr+12>>>0]=_}get_caught(){return U[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,U[this.ptr+13>>>0]=_}get_rethrown(){return U[this.ptr+13>>>0]!=0}init(_,D){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(D)}set_adjusted_ptr(_){E[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return E[this.ptr+16>>>2>>>0]}}var se=0,we=0;function Pe(y,_,D){y>>>=0,_>>>=0,D>>>=0;var F=new R(y);throw F.init(_,D),se=y,we++,se}var xe=()=>Z(""),me={},Se=y=>{for(;y.length;){var _=y.pop(),D=y.pop();D(_)}};function ve(y){return this.fromWireType(E[y>>>2>>>0])}var Ce={},ge={},He={},Ke=class extends Error{constructor(_){super(_),this.name="InternalError"}},et=y=>{throw new Ke(y)},qe=(y,_,D)=>{y.forEach(ne=>He[ne]=_);function F(ne){var pe=D(ne);pe.length!==y.length&&et("Mismatched type converter count");for(var Ae=0;Ae<y.length;++Ae)ue(y[Ae],pe[Ae])}var X=new Array(_.length),te=[],ie=0;for(let[ne,pe]of _.entries())ge.hasOwnProperty(pe)?X[ne]=ge[pe]:(te.push(pe),Ce.hasOwnProperty(pe)||(Ce[pe]=[]),Ce[pe].push(()=>{X[ne]=ge[pe],++ie,ie===te.length&&F(X)}));te.length===0&&F(X)},lt=function(y){y>>>=0;var _=me[y];delete me[y];var D=_.rawConstructor,F=_.rawDestructor,X=_.fields,te=X.map(ie=>ie.getterReturnType).concat(X.map(ie=>ie.setterArgumentType));qe([y],te,ie=>{var ne={};for(var[pe,Ae]of X.entries()){let Le=ie[pe],Be=Ae.getter,Je=Ae.getterContext,tt=ie[pe+X.length],rt=Ae.setter,ut=Ae.setterContext;ne[Ae.fieldName]={read:vt=>Le.fromWireType(Be(Je,vt)),write:(vt,At)=>{var Xt=[];rt(ut,vt,tt.toWireType(Xt,At)),Se(Xt)},optional:Le.optional}}return[{name:_.name,fromWireType:Le=>{var Be={};for(var Je in ne)Be[Je]=ne[Je].read(Le);return F(Le),Be},toWireType:(Le,Be)=>{for(var Je in ne)if(!(Je in Be)&&!ne[Je].optional)throw new TypeError(`Missing field: "${Je}"`);var tt=D();for(Je in ne)ne[Je].write(tt,Be[Je]);return Le!==null&&Le.push(F,tt),tt},readValueFromPointer:ve,destructorFunction:F}]})},Qe=y=>{y>>>=0;for(var _="";;){var D=H[y++>>>0];if(!D)return _;_+=String.fromCharCode(D)}},St=class extends Error{constructor(_){super(_),this.name="BindingError"}},W=y=>{throw new St(y)};function je(y,_,D={}){var F=_.name;if(y||W(`type "${F}" must have a positive integer typeid pointer`),ge.hasOwnProperty(y)){if(D.ignoreDuplicateRegistrations)return;W(`Cannot register type '${F}' twice`)}if(ge[y]=_,delete He[y],Ce.hasOwnProperty(y)){var X=Ce[y];delete Ce[y],X.forEach(te=>te())}}function ue(y,_,D={}){return je(y,_,D)}var be=(y,_,D)=>{switch(_){case 1:return D?F=>U[F>>>0]:F=>H[F>>>0];case 2:return D?F=>x[F>>>1>>>0]:F=>b[F>>>1>>>0];case 4:return D?F=>T[F>>>2>>>0]:F=>E[F>>>2>>>0];case 8:return D?F=>L[F>>>3>>>0]:F=>Y[F>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${y}`)}},Ue=function(y,_,D,F,X){y>>>=0,_>>>=0,D>>>=0,_=Qe(_);let te=F===0n,ie=ne=>ne;if(te){let ne=D*8;ie=pe=>BigInt.asUintN(ne,pe),X=ie(X)}ue(y,{name:_,fromWireType:ie,toWireType:(ne,pe)=>(typeof pe=="number"&&(pe=BigInt(pe)),pe),readValueFromPointer:be(_,D,!te),destructorFunction:null})};function Oe(y,_,D,F){y>>>=0,_>>>=0,_=Qe(_),ue(y,{name:_,fromWireType:function(X){return!!X},toWireType:function(X,te){return te?D:F},readValueFromPointer:function(X){return this.fromWireType(H[X>>>0])},destructorFunction:null})}var gt=y=>({count:y.count,deleteScheduled:y.deleteScheduled,preservePointerOnDelete:y.preservePointerOnDelete,ptr:y.ptr,ptrType:y.ptrType,smartPtr:y.smartPtr,smartPtrType:y.smartPtrType}),Ot=y=>{function _(D){return D.$$.ptrType.registeredClass.name}W(_(y)+" instance already deleted")},un=!1,Lt=y=>{},pn=y=>{y.smartPtr?y.smartPtrType.rawDestructor(y.smartPtr):y.ptrType.registeredClass.rawDestructor(y.ptr)},Sn=y=>{y.count.value-=1;var _=y.count.value===0;_&&pn(y)},oi=y=>globalThis.FinalizationRegistry?(un=new FinalizationRegistry(_=>{Sn(_.$$)}),oi=_=>{var D=_.$$,F=!!D.smartPtr;if(F){var X={$$:D};un.register(_,X,_)}return _},Lt=_=>un.unregister(_),oi(y)):(oi=_=>_,y),Dt=[],Et=()=>{for(;Dt.length;){var y=Dt.pop();y.$$.deleteScheduled=!1,y.delete()}},nn,Jn=()=>{let y=Ge.prototype;Object.assign(y,{isAliasOf(D){if(!(this instanceof Ge)||!(D instanceof Ge))return!1;var F=this.$$.ptrType.registeredClass,X=this.$$.ptr;D.$$=D.$$;for(var te=D.$$.ptrType.registeredClass,ie=D.$$.ptr;F.baseClass;)X=F.upcast(X),F=F.baseClass;for(;te.baseClass;)ie=te.upcast(ie),te=te.baseClass;return F===te&&X===ie},clone(){if(this.$$.ptr||Ot(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var D=oi(Object.create(Object.getPrototypeOf(this),{$$:{value:gt(this.$$)}}));return D.$$.count.value+=1,D.$$.deleteScheduled=!1,D},delete(){this.$$.ptr||Ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),Lt(this),Sn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),Dt.push(this),Dt.length===1&&nn&&nn(Et),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(y[_]=y.delete)};function Ge(){}var ft=(y,_)=>Object.defineProperty(_,"name",{value:y}),dt={},bt=(y,_,D)=>{if(y[_].overloadTable===void 0){var F=y[_];y[_]=function(...X){return y[_].overloadTable.hasOwnProperty(X.length)||W(`Function '${D}' called with an invalid number of arguments (${X.length}) - expects one of (${y[_].overloadTable})!`),y[_].overloadTable[X.length].apply(this,X)},y[_].overloadTable=[],y[_].overloadTable[F.argCount]=F}},Vt=(y,_,D)=>{t.hasOwnProperty(y)?((D===void 0||t[y].overloadTable!==void 0&&t[y].overloadTable[D]!==void 0)&&W(`Cannot register public name '${y}' twice`),bt(t,y,y),t[y].overloadTable.hasOwnProperty(D)&&W(`Cannot register multiple overloads of a function with the same number of arguments (${D})!`),t[y].overloadTable[D]=_):(t[y]=_,t[y].argCount=D)},En=48,Un=57,Bn=y=>{y=y.replace(/[^a-zA-Z0-9_]/g,"$");var _=y.charCodeAt(0);return _>=En&&_<=Un?`_${y}`:y};function pi(y,_,D,F,X,te,ie,ne){this.name=y,this.constructor=_,this.instancePrototype=D,this.rawDestructor=F,this.baseClass=X,this.getActualType=te,this.upcast=ie,this.downcast=ne,this.pureVirtualFunctions=[]}var N=(y,_,D)=>{for(;_!==D;)_.upcast||W(`Expected null or instance of ${D.name}, got an instance of ${_.name}`),y=_.upcast(y),_=_.baseClass;return y},Q=y=>{if(y===null)return"null";var _=typeof y;return _==="object"||_==="array"||_==="function"?y.toString():""+y};function re(y,_){if(_===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;_.$$||W(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`);var D=_.$$.ptrType.registeredClass,F=N(_.$$.ptr,D,this.registeredClass);return F}function le(y,_){var D;if(_===null)return this.isReference&&W(`null is not a valid ${this.name}`),this.isSmartPointer?(D=this.rawConstructor(),y!==null&&y.push(this.rawDestructor,D),D):0;(!_||!_.$$)&&W(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&W(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var F=_.$$.ptrType.registeredClass;if(D=N(_.$$.ptr,F,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&W("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?D=_.$$.smartPtr:W(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:D=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)D=_.$$.smartPtr;else{var X=_.clone();D=this.rawShare(D,xn.toHandle(()=>X.delete())),y!==null&&y.push(this.rawDestructor,D)}break;default:W("Unsupported sharing policy")}return D}function ee(y,_){if(_===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;_.$$||W(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&W(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var D=_.$$.ptrType.registeredClass,F=N(_.$$.ptr,D,this.registeredClass);return F}var ze=(y,_,D)=>{if(_===D)return y;if(D.baseClass===void 0)return null;var F=ze(y,_,D.baseClass);return F===null?null:D.downcast(F)},Ze={},it=(y,_)=>{for(_===void 0&&W("ptr should not be undefined");y.baseClass;)_=y.upcast(_),y=y.baseClass;return _},st=(y,_)=>(_=it(y,_),Ze[_]),mt=(y,_)=>{(!_.ptrType||!_.ptr)&&et("makeClassHandle requires ptr and ptrType");var D=!!_.smartPtrType,F=!!_.smartPtr;return D!==F&&et("Both smartPtrType and smartPtr must be specified"),_.count={value:1},oi(Object.create(y,{$$:{value:_,writable:!0}}))};function xt(y){var _=this.getPointee(y);if(!_)return this.destructor(y),null;var D=st(this.registeredClass,_);if(D!==void 0){if(D.$$.count.value===0)return D.$$.ptr=_,D.$$.smartPtr=y,D.clone();var F=D.clone();return this.destructor(y),F}function X(){return this.isSmartPointer?mt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:y}):mt(this.registeredClass.instancePrototype,{ptrType:this,ptr:y})}var te=this.registeredClass.getActualType(_),ie=dt[te];if(!ie)return X.call(this);var ne;this.isConst?ne=ie.constPointerType:ne=ie.pointerType;var pe=ze(_,this.registeredClass,ne.registeredClass);return pe===null?X.call(this):this.isSmartPointer?mt(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:pe,smartPtrType:this,smartPtr:y}):mt(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:pe})}var ct=()=>{Object.assign(Bt.prototype,{getPointee(y){return this.rawGetPointee&&(y=this.rawGetPointee(y)),y},destructor(y){this.rawDestructor?.(y)},readValueFromPointer:ve,fromWireType:xt})};function Bt(y,_,D,F,X,te,ie,ne,pe,Ae,Le){this.name=y,this.registeredClass=_,this.isReference=D,this.isConst=F,this.isSmartPointer=X,this.pointeeType=te,this.sharingPolicy=ie,this.rawGetPointee=ne,this.rawConstructor=pe,this.rawShare=Ae,this.rawDestructor=Le,!X&&_.baseClass===void 0?F?(this.toWireType=re,this.destructorFunction=null):(this.toWireType=ee,this.destructorFunction=null):this.toWireType=le}var Zt=(y,_,D)=>{t.hasOwnProperty(y)||et("Replacing nonexistent public symbol"),t[y].overloadTable!==void 0&&D!==void 0?t[y].overloadTable[D]=_:(t[y]=_,t[y].argCount=D)},Qt=y=>_o.get(y),Kn=(y,_,D=[],F=!1)=>{var X=Qt(_),te=X(...D);function ie(ne){return y[0]=="p"?ne>>>0:ne}return ie(te)},Ht=(y,_,D=!1)=>(...F)=>Kn(y,_,F,D),nt=(y,_,D=!1)=>{y=Qe(y);function F(){if(y.includes("p"))return Ht(y,_,D);var te=Qt(_);return te}var X=F();return typeof X!="function"&&W(`unknown function pointer with signature ${y}: ${_}`),X};class An extends Error{}var zt=y=>{var _=ah(y),D=Qe(_);return Ki(_),D},qn=(y,_)=>{var D=[],F={};function X(te){if(!F[te]&&!ge[te]){if(He[te]){He[te].forEach(X);return}D.push(te),F[te]=!0}}throw _.forEach(X),new An(`${y}: `+D.map(zt).join([", "]))};function xr(y,_,D,F,X,te,ie,ne,pe,Ae,Le,Be,Je){y>>>=0,_>>>=0,D>>>=0,F>>>=0,X>>>=0,te>>>=0,ie>>>=0,ne>>>=0,pe>>>=0,Ae>>>=0,Le>>>=0,Be>>>=0,Je>>>=0,Le=Qe(Le),te=nt(X,te),ne&&(ne=nt(ie,ne)),Ae&&(Ae=nt(pe,Ae)),Je=nt(Be,Je);var tt=Bn(Le);Vt(tt,function(){qn(`Cannot construct ${Le} due to unbound types`,[F])}),qe([y,_,D],F?[F]:[],rt=>{var Hn;rt=rt[0];var ut,vt;F?(ut=rt.registeredClass,vt=ut.instancePrototype):vt=Ge.prototype;var At=ft(Le,function(...li){if(Object.getPrototypeOf(this)!==Xt)throw new St(`Use 'new' to construct ${Le}`);if(jt.constructor_body===void 0)throw new St(`${Le} has no accessible constructor`);var mi=jt.constructor_body[li.length];if(mi===void 0)throw new St(`Tried to invoke ctor of ${Le} with invalid number of parameters (${li.length}) - expected (${Object.keys(jt.constructor_body).toString()}) parameters instead!`);return mi.apply(this,li)}),Xt=Object.create(vt,{constructor:{value:At}});At.prototype=Xt;var jt=new pi(Le,At,Xt,Je,ut,te,ne,Ae);jt.baseClass&&((Hn=jt.baseClass).__derivedClasses??(Hn.__derivedClasses=[]),jt.baseClass.__derivedClasses.push(jt));var Fn=new Bt(Le,jt,!0,!1,!1),Tn=new Bt(Le+"*",jt,!1,!1,!1),Vn=new Bt(Le+" const*",jt,!1,!0,!1);return dt[y]={pointerType:Tn,constPointerType:Vn},Zt(tt,At),[Fn,Tn,Vn]})}var zn=(y,_)=>{for(var D=[],F=0;F<y;F++)D.push(E[_+F*4>>>2>>>0]);return D};function yo(y){for(var _=1;_<y.length;++_)if(y[_]!==null&&y[_].destructorFunction===void 0)return!0;return!1}var dn={ftfn:function(_,D,F,X,te,ie,ne,pe){return function(Ae){var Le=pe(null,Ae),Be=F(X,Le),Je=ie(Be);return Je}},ftf:function(_,D,F,X,te,ie,ne){return function(){var pe=F(X),Ae=ie(pe);return Ae}},tffn:function(_,D,F,X,te,ie,ne){return function(){var pe=ne(null,this);F(X,pe)}},ttfn:function(_,D,F,X,te,ie,ne){return function(){var pe=ne(null,this),Ae=F(X,pe),Le=ie(Ae);return Le}},ttfnn:function(_,D,F,X,te,ie,ne,pe){return function(Ae){var Le=ne(null,this),Be=pe(null,Ae),Je=F(X,Le,Be),tt=ie(Je);return tt}},ttfnntnnn:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be,Je,tt){return function(rt,ut,vt,At,Xt){var jt=ne(null,this),Fn=pe(null,rt),Tn=Ae(null,ut),Vn=Le(null,vt),Hn=Be(null,At),li=Je(null,Xt),mi=F(X,jt,Fn,Tn,Vn,Hn,li);tt(Tn);var z=ie(mi);return z}},tffnt:function(_,D,F,X,te,ie,ne,pe,Ae){return function(Le){var Be=ne(null,this),Je=pe(null,Le);F(X,Be,Je),Ae(Je)}},tffnnt:function(_,D,F,X,te,ie,ne,pe,Ae,Le){return function(Be,Je){var tt=ne(null,this),rt=pe(null,Be),ut=Ae(null,Je);F(X,tt,rt,ut),Le(ut)}},ttfnnt:function(_,D,F,X,te,ie,ne,pe,Ae,Le){return function(Be,Je){var tt=ne(null,this),rt=pe(null,Be),ut=Ae(null,Je),vt=F(X,tt,rt,ut);Le(ut);var At=ie(vt);return At}},tffnn:function(_,D,F,X,te,ie,ne,pe){return function(Ae){var Le=ne(null,this),Be=pe(null,Ae);F(X,Le,Be)}},tffnnn:function(_,D,F,X,te,ie,ne,pe,Ae){return function(Le,Be){var Je=ne(null,this),tt=pe(null,Le),rt=Ae(null,Be);F(X,Je,tt,rt)}},ttfnnn:function(_,D,F,X,te,ie,ne,pe,Ae){return function(Le,Be){var Je=ne(null,this),tt=pe(null,Le),rt=Ae(null,Be),ut=F(X,Je,tt,rt),vt=ie(ut);return vt}},ttfnt:function(_,D,F,X,te,ie,ne,pe,Ae){return function(Le){var Be=ne(null,this),Je=pe(null,Le),tt=F(X,Be,Je);Ae(Je);var rt=ie(tt);return rt}},ttfnnnnt:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be,Je){return function(tt,rt,ut,vt){var At=ne(null,this),Xt=pe(null,tt),jt=Ae(null,rt),Fn=Le(null,ut),Tn=Be(null,vt),Vn=F(X,At,Xt,jt,Fn,Tn);Je(Tn);var Hn=ie(Vn);return Hn}},ftfnn:function(_,D,F,X,te,ie,ne,pe,Ae){return function(Le,Be){var Je=pe(null,Le),tt=Ae(null,Be),rt=F(X,Je,tt),ut=ie(rt);return ut}},ftftn:function(_,D,F,X,te,ie,ne,pe,Ae,Le){return function(Be,Je){var tt=pe(null,Be),rt=Ae(null,Je),ut=F(X,tt,rt);Le(tt);var vt=ie(ut);return vt}},ftfnt:function(_,D,F,X,te,ie,ne,pe,Ae,Le){return function(Be,Je){var tt=pe(null,Be),rt=Ae(null,Je),ut=F(X,tt,rt);Le(rt);var vt=ie(ut);return vt}},fffnn:function(_,D,F,X,te,ie,ne,pe,Ae){return function(Le,Be){var Je=pe(null,Le),tt=Ae(null,Be);F(X,Je,tt)}},ttfntn:function(_,D,F,X,te,ie,ne,pe,Ae,Le){return function(Be,Je){var tt=ne(null,this),rt=pe(null,Be),ut=Ae(null,Je),vt=F(X,tt,rt,ut);Le(rt);var At=ie(vt);return At}},ttfnnnn:function(_,D,F,X,te,ie,ne,pe,Ae,Le){return function(Be,Je,tt){var rt=ne(null,this),ut=pe(null,Be),vt=Ae(null,Je),At=Le(null,tt),Xt=F(X,rt,ut,vt,At),jt=ie(Xt);return jt}},ttfntt:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be){return function(Je,tt){var rt=ne(null,this),ut=pe(null,Je),vt=Ae(null,tt),At=F(X,rt,ut,vt);Le(ut),Be(vt);var Xt=ie(At);return Xt}},ftfnnntn:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be,Je,tt){return function(rt,ut,vt,At,Xt){var jt=pe(null,rt),Fn=Ae(null,ut),Tn=Le(null,vt),Vn=Be(null,At),Hn=Je(null,Xt),li=F(X,jt,Fn,Tn,Vn,Hn);tt(Vn);var mi=ie(li);return mi}},ftfnnnnt:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be,Je,tt){return function(rt,ut,vt,At,Xt){var jt=pe(null,rt),Fn=Ae(null,ut),Tn=Le(null,vt),Vn=Be(null,At),Hn=Je(null,Xt),li=F(X,jt,Fn,Tn,Vn,Hn);tt(Hn);var mi=ie(li);return mi}},ftfnnnn:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be){return function(Je,tt,rt,ut){var vt=pe(null,Je),At=Ae(null,tt),Xt=Le(null,rt),jt=Be(null,ut),Fn=F(X,vt,At,Xt,jt),Tn=ie(Fn);return Tn}},ftfntn:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be){return function(Je,tt,rt){var ut=pe(null,Je),vt=Ae(null,tt),At=Le(null,rt),Xt=F(X,ut,vt,At);Be(vt);var jt=ie(Xt);return jt}},ftfntnnn:function(_,D,F,X,te,ie,ne,pe,Ae,Le,Be,Je,tt){return function(rt,ut,vt,At,Xt){var jt=pe(null,rt),Fn=Ae(null,ut),Tn=Le(null,vt),Vn=Be(null,At),Hn=Je(null,Xt),li=F(X,jt,Fn,Tn,Vn,Hn);tt(Fn);var mi=ie(li);return mi}},fff:function(_,D,F,X,te,ie,ne){return function(){F(X)}}};function Gi(y,_,D,F){let X=[_?"t":"f",D?"t":"f",F?"t":"f"];for(let te=_?1:2;te<y.length;++te){let ie=y[te],ne="";ie.destructorFunction===void 0?ne="u":ie.destructorFunction===null?ne="n":ne="t",X.push(ne)}return X.join("")}function Xr(y,_,D,F,X,te){var ie=_.length;ie<2&&W("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var ne=_[1]!==null&&D!==null,pe=yo(_),Ae=!_[0].isVoid,Le=_[0],Be=_[1],Je=[y,W,F,X,Se,Le.fromWireType.bind(Le),Be?.toWireType.bind(Be)],tt=2;tt<ie;++tt){var rt=_[tt];Je.push(rt.toWireType.bind(rt))}if(!pe)for(var tt=ne?1:2;tt<_.length;++tt)_[tt].destructorFunction!==null&&Je.push(_[tt].destructorFunction);var ut=Gi(_,ne,Ae,te),vt=dn[ut](...Je);return ft(y,vt)}var ai=function(y,_,D,F,X,te){y>>>=0,D>>>=0,F>>>=0,X>>>=0,te>>>=0;var ie=zn(_,D);X=nt(F,X),qe([],[y],ne=>{ne=ne[0];var pe=`constructor ${ne.name}`;if(ne.registeredClass.constructor_body===void 0&&(ne.registeredClass.constructor_body=[]),ne.registeredClass.constructor_body[_-1]!==void 0)throw new St(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${ne.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return ne.registeredClass.constructor_body[_-1]=()=>{qn(`Cannot construct ${ne.name} due to unbound types`,ie)},qe([],ie,Ae=>(Ae.splice(1,0,null),ne.registeredClass.constructor_body[_-1]=Xr(pe,Ae,null,X,te),[])),[]})},Ss=y=>{y=y.trim();let _=y.indexOf("(");return _===-1?y:y.slice(0,_)},Wl=function(y,_,D,F,X,te,ie,ne,pe,Ae){y>>>=0,_>>>=0,F>>>=0,X>>>=0,te>>>=0,ie>>>=0;var Le=zn(D,F);_=Qe(_),_=Ss(_),te=nt(X,te,pe),qe([],[y],Be=>{Be=Be[0];var Je=`${Be.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),ne&&Be.registeredClass.pureVirtualFunctions.push(_);function tt(){qn(`Cannot call ${Je} due to unbound types`,Le)}var rt=Be.registeredClass.instancePrototype,ut=rt[_];return ut===void 0||ut.overloadTable===void 0&&ut.className!==Be.name&&ut.argCount===D-2?(tt.argCount=D-2,tt.className=Be.name,rt[_]=tt):(bt(rt,_,Je),rt[_].overloadTable[D-2]=tt),qe([],Le,vt=>{var At=Xr(Je,vt,Be,te,ie,pe);return rt[_].overloadTable===void 0?(At.argCount=D-2,rt[_]=At):rt[_].overloadTable[D-2]=At,[]}),[]})},na=function(y,_,D){y>>>=0,_>>>=0,y=Qe(y),qe([],[_],F=>(F=F[0],t[y]=F.fromWireType(D),[]))},Zd=[],jr=[0,1,,1,null,1,!0,1,!1,1];function ql(y){y>>>=0,y>9&&--jr[y+1]===0&&(jr[y]=void 0,Zd.push(y))}var xn={toValue:y=>(y||W(`Cannot use deleted val. handle = ${y}`),jr[y]),toHandle:y=>{switch(y){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=Zd.pop()||jr.length;return jr[_]=y,jr[_+1]=1,_}}}},Jd={name:"emscripten::val",fromWireType:y=>{var _=xn.toValue(y);return ql(y),_},toWireType:(y,_)=>xn.toHandle(_),readValueFromPointer:ve,destructorFunction:null};function Sm(y){return y>>>=0,ue(y,Jd)}var Xl=(y,_,D)=>{switch(_){case 1:return D?function(F){return this.fromWireType(U[F>>>0])}:function(F){return this.fromWireType(H[F>>>0])};case 2:return D?function(F){return this.fromWireType(x[F>>>1>>>0])}:function(F){return this.fromWireType(b[F>>>1>>>0])};case 4:return D?function(F){return this.fromWireType(T[F>>>2>>>0])}:function(F){return this.fromWireType(E[F>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${y}`)}};function Em(y){return y===0?"object":y===1?"number":"string"}function Am(y,_,D,F,X){y>>>=0,_>>>=0,D>>>=0,_=Qe(_);let te=Em(X);switch(te){case"object":{let Ae=function(){};Ae.values={},ue(y,{name:_,constructor:Ae,valueType:te,fromWireType:function(Le){return this.constructor.values[Le]},toWireType:(Le,Be)=>Be.value,readValueFromPointer:Xl(_,D,F),destructorFunction:null}),Vt(_,Ae);break}case"number":{var ie={};ue(y,{name:_,keysMap:ie,valueType:te,fromWireType:Ae=>Ae,toWireType:(Ae,Le)=>Le,readValueFromPointer:Xl(_,D,F),destructorFunction:null}),Vt(_,ie),delete t[_].argCount;break}case"string":{var ne={},pe={},ie={};ue(y,{name:_,valuesMap:ne,reverseMap:pe,keysMap:ie,valueType:te,fromWireType:function(Le){return this.reverseMap[Le]},toWireType:function(Le,Be){return this.valuesMap[Be]},readValueFromPointer:Xl(_,D,F),destructorFunction:null}),Vt(_,ie),delete t[_].argCount;break}}}var Kd=(y,_)=>{var D=ge[y];return D===void 0&&W(`${_} has unknown type ${zt(y)}`),D};function Tm(y,_,D){y>>>=0,_>>>=0;var F=Kd(y,"enum");switch(_=Qe(_),F.valueType){case"object":{var X=F.constructor,te=Object.create(F.constructor.prototype,{value:{value:D},constructor:{value:ft(`${F.name}_${_}`,function(){})}});X.values[D]=te,X[_]=te;break}case"number":{F.keysMap[_]=D;break}case"string":{F.valuesMap[_]=D,F.reverseMap[D]=_,F.keysMap[_]=_;break}}}var Cm=(y,_)=>{switch(_){case 4:return function(D){return this.fromWireType(I[D>>>2>>>0])};case 8:return function(D){return this.fromWireType(k[D>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${y}`)}},Rm=function(y,_,D){y>>>=0,_>>>=0,D>>>=0,_=Qe(_),ue(y,{name:_,fromWireType:F=>F,toWireType:(F,X)=>X,readValueFromPointer:Cm(_,D),destructorFunction:null})};function Pm(y,_,D,F,X,te,ie,ne){y>>>=0,D>>>=0,F>>>=0,X>>>=0,te>>>=0;var pe=zn(_,D);y=Qe(y),y=Ss(y),X=nt(F,X,ie),Vt(y,function(){qn(`Cannot call ${y} due to unbound types`,pe)},_-1),qe([],pe,Ae=>{var Le=[Ae[0],null].concat(Ae.slice(1));return Zt(y,Xr(y,Le,null,X,te,ie),_-1),[]})}var Im=function(y,_,D,F,X){y>>>=0,_>>>=0,D>>>=0,_=Qe(_);let te=F===0,ie=pe=>pe;if(te){var ne=32-8*D;ie=pe=>pe<<ne>>>ne,X=ie(X)}ue(y,{name:_,fromWireType:ie,toWireType:(pe,Ae)=>Ae,readValueFromPointer:be(_,D,F!==0),destructorFunction:null})},Lm=(y,_,D)=>{let F=(X,te)=>{let ie=0;return{next(){if(ie>=X)return{done:!0};let ne=ie;return ie++,{value:te(ne),done:!1}},[Symbol.iterator](){return this}}};y[Symbol.iterator]||(y[Symbol.iterator]=function(){let X=this[_]();return F(X,te=>this[D](te))})},Dm=function(y,_,D,F){y>>>=0,_>>>=0,D>>>=0,F>>>=0,D=Qe(D),F=Qe(F),qe([],[y,_],X=>{let te=X[0];return Lm(te.registeredClass.instancePrototype,D,F),[]})};function Nm(y,_,D){y>>>=0,D>>>=0;var F=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],X=F[_];function te(ie){var ne=E[ie>>>2>>>0],pe=E[ie+4>>>2>>>0];return new X(U.buffer,pe,ne)}D=Qe(D),ue(y,{name:D,fromWireType:te,readValueFromPointer:te},{ignoreDuplicateRegistrations:!0})}var Um=Object.assign({optional:!0},Jd);function Fm(y,_){y>>>=0,_>>>=0,ue(y,Um)}var km=(y,_,D,F)=>{if(D>>>=0,!(F>0))return 0;for(var X=D,te=D+F-1,ie=0;ie<y.length;++ie){var ne=y.codePointAt(ie);if(ne<=127){if(D>=te)break;_[D++>>>0]=ne}else if(ne<=2047){if(D+1>=te)break;_[D++>>>0]=192|ne>>6,_[D++>>>0]=128|ne&63}else if(ne<=65535){if(D+2>=te)break;_[D++>>>0]=224|ne>>12,_[D++>>>0]=128|ne>>6&63,_[D++>>>0]=128|ne&63}else{if(D+3>=te)break;_[D++>>>0]=240|ne>>18,_[D++>>>0]=128|ne>>12&63,_[D++>>>0]=128|ne>>6&63,_[D++>>>0]=128|ne&63,ie++}}return _[D>>>0]=0,D-X},Om=(y,_,D)=>km(y,H,_,D),Bm=y=>{for(var _=0,D=0;D<y.length;++D){var F=y.charCodeAt(D);F<=127?_++:F<=2047?_+=2:F>=55296&&F<=57343?(_+=4,++D):_+=3}return _},Qd=globalThis.TextDecoder&&new TextDecoder,eh=(y,_,D,F)=>{var X=_+D;if(F)return X;for(;y[_]&&!(_>=X);)++_;return _},zm=(y,_=0,D,F)=>{_>>>=0;var X=eh(y,_,D,F);if(X-_>16&&y.buffer&&Qd)return Qd.decode(y.subarray(_,X));for(var te="";_<X;){var ie=y[_++];if(!(ie&128)){te+=String.fromCharCode(ie);continue}var ne=y[_++]&63;if((ie&224)==192){te+=String.fromCharCode((ie&31)<<6|ne);continue}var pe=y[_++]&63;if((ie&240)==224?ie=(ie&15)<<12|ne<<6|pe:ie=(ie&7)<<18|ne<<12|pe<<6|y[_++]&63,ie<65536)te+=String.fromCharCode(ie);else{var Ae=ie-65536;te+=String.fromCharCode(55296|Ae>>10,56320|Ae&1023)}}return te},Vm=(y,_,D)=>(y>>>=0,y?zm(H,y,_,D):"");function Hm(y,_){y>>>=0,_>>>=0,_=Qe(_);var D=!0;ue(y,{name:_,fromWireType(F){var X=E[F>>>2>>>0],te=F+4,ie;if(D)ie=Vm(te,X,!0);else{ie="";for(var ne=0;ne<X;++ne)ie+=String.fromCharCode(H[te+ne>>>0])}return Ki(F),ie},toWireType(F,X){X instanceof ArrayBuffer&&(X=new Uint8Array(X));var te,ie=typeof X=="string";ie||ArrayBuffer.isView(X)&&X.BYTES_PER_ELEMENT==1||W("Cannot pass non-string to std::string"),D&&ie?te=Bm(X):te=X.length;var ne=Zl(4+te+1),pe=ne+4;if(E[ne>>>2>>>0]=te,ie)if(D)Om(X,pe,te+1);else for(var Ae=0;Ae<te;++Ae){var Le=X.charCodeAt(Ae);Le>255&&(Ki(ne),W("String has UTF-16 code units that do not fit in 8 bits")),H[pe+Ae>>>0]=Le}else H.set(X,pe>>>0);return F!==null&&F.push(Ki,ne),ne},readValueFromPointer:ve,destructorFunction(F){Ki(F)}})}var th=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Gm=(y,_,D)=>{var F=y>>>1,X=eh(b,F,_/2,D);if(X-F>16&&th)return th.decode(b.subarray(F>>>0,X>>>0));for(var te="",ie=F;ie<X;++ie){var ne=b[ie>>>0];te+=String.fromCharCode(ne)}return te},Wm=(y,_,D)=>{if(D??(D=2147483647),D<2)return 0;D-=2;for(var F=_,X=D<y.length*2?D/2:y.length,te=0;te<X;++te){var ie=y.charCodeAt(te);x[_>>>1>>>0]=ie,_+=2}return x[_>>>1>>>0]=0,_-F},qm=y=>y.length*2,Xm=(y,_,D)=>{for(var F="",X=y>>>2,te=0;!(te>=_/4);te++){var ie=E[X+te>>>0];if(!ie&&!D)break;F+=String.fromCodePoint(ie)}return F},jm=(y,_,D)=>{if(_>>>=0,D??(D=2147483647),D<4)return 0;for(var F=_,X=F+D-4,te=0;te<y.length;++te){var ie=y.codePointAt(te);if(ie>65535&&te++,T[_>>>2>>>0]=ie,_+=4,_+4>X)break}return T[_>>>2>>>0]=0,_-F},Ym=y=>{for(var _=0,D=0;D<y.length;++D){var F=y.codePointAt(D);F>65535&&D++,_+=4}return _};function $m(y,_,D){y>>>=0,_>>>=0,D>>>=0,D=Qe(D);var F,X,te;_===2?(F=Gm,X=Wm,te=qm):(F=Xm,X=jm,te=Ym),ue(y,{name:D,fromWireType:ie=>{var ne=E[ie>>>2>>>0],pe=F(ie+4,ne*_,!0);return Ki(ie),pe},toWireType:(ie,ne)=>{typeof ne!="string"&&W(`Cannot pass non-string to C++ string type ${D}`);var pe=te(ne),Ae=Zl(4+pe+_);return E[Ae>>>2>>>0]=pe/_,X(ne,Ae+4,pe+_),ie!==null&&ie.push(Ki,Ae),Ae},readValueFromPointer:ve,destructorFunction(ie){Ki(ie)}})}function Zm(y,_,D,F,X,te){y>>>=0,_>>>=0,D>>>=0,F>>>=0,X>>>=0,te>>>=0,me[y]={name:Qe(_),rawConstructor:nt(D,F),rawDestructor:nt(X,te),fields:[]}}function Jm(y,_,D,F,X,te,ie,ne,pe,Ae){y>>>=0,_>>>=0,D>>>=0,F>>>=0,X>>>=0,te>>>=0,ie>>>=0,ne>>>=0,pe>>>=0,Ae>>>=0,me[y].fields.push({fieldName:Qe(_),getterReturnType:D,getter:nt(F,X),getterContext:te,setterArgumentType:ie,setter:nt(ne,pe),setterContext:Ae})}var Km=function(y,_){y>>>=0,_>>>=0,_=Qe(_),ue(y,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(D,F)=>{}})};function Qm(y,_){y>>>=0,_>>>=0,y=xn.toValue(y),_=xn.toValue(_),y.set(_)}var jl=[],eg=y=>{var _=jl.length;return jl.push(y),_},tg=(y,_)=>{for(var D=new Array(y),F=0;F<y;++F)D[F]=Kd(E[_+F*4>>>2>>>0],`parameter ${F}`);return D},ng=(y,_,D)=>{var F=[],X=y(F,D);return F.length&&(E[_>>>2>>>0]=xn.toHandle(F)),X},ig={},nh=y=>{var _=ig[y];return _===void 0?Qe(y):_},rg=function(y,_,D){_>>>=0;var F=8,[X,...te]=tg(y,_),ie=X.toWireType.bind(X),ne=te.map(Be=>Be.readValueFromPointer.bind(Be));y--;var pe=new Array(y),Ae=(Be,Je,tt,rt)=>{for(var ut=0,vt=0;vt<y;++vt)pe[vt]=ne[vt](rt+ut),ut+=F;var At;switch(D){case 0:At=xn.toValue(Be).apply(null,pe);break;case 2:At=Reflect.construct(xn.toValue(Be),pe);break;case 3:At=pe[0];break;case 1:At=xn.toValue(Be)[nh(Je)](...pe);break}return ng(ie,tt,At)},Le=`methodCaller<(${te.map(Be=>Be.name)}) => ${X.name}>`;return eg(ft(Le,Ae))};function sg(y,_){return y>>>=0,_>>>=0,y=xn.toValue(y),_=xn.toValue(_),y==_}function og(y,_){return y>>>=0,_>>>=0,y=xn.toValue(y),_=xn.toValue(_),xn.toHandle(y[_])}function ag(y){y>>>=0,y>9&&(jr[y+1]+=1)}function lg(y,_,D,F,X){return y>>>=0,_>>>=0,D>>>=0,F>>>=0,X>>>=0,jl[y](_,D,F,X)}function cg(y){return y>>>=0,xn.toHandle(nh(y))}function ug(){return xn.toHandle({})}function dg(y){y>>>=0;var _=xn.toValue(y);Se(_),ql(y)}function hg(y,_,D){y>>>=0,_>>>=0,D>>>=0,y=xn.toValue(y),_=xn.toValue(_),D=xn.toValue(D),y[_]=D}var fg=()=>4294901760,pg=(y,_)=>Math.ceil(y/_)*_,mg=y=>{var _=ia.buffer.byteLength,D=(y-_+65535)/65536|0;try{return ia.grow(D),ae(),1}catch{}};function gg(y){y>>>=0;var _=H.length,D=fg();if(y>D)return!1;for(var F=1;F<=4;F*=2){var X=_*(1+.2/F);X=Math.min(X,y+100663296);var te=Math.min(D,pg(Math.max(y,X),65536)),ie=mg(te);if(ie)return!0}return!1}var vg=(y,_)=>{if(Yr)for(var D=y;D<y+_;D++){var F=Qt(D);F&&Yr.set(F,D)}},Yr,xg=y=>(Yr||(Yr=new WeakMap,vg(0,_o.length)),Yr.get(y)||0),Yl=[],yg=()=>Yl.length?Yl.pop():_o.grow(1),$l=(y,_)=>_o.set(y,_),ih=y=>{let _=y.length;return[_%128|128,_>>7,...y]},_g={i:127,p:127,j:126,f:125,d:124,e:111},rh=y=>ih(Array.from(y,_=>{var D=_g[_];return D})),bg=(y,_)=>{var D=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ih([1,96,...rh(_.slice(1)),...rh(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),F=new WebAssembly.Module(D),X=new WebAssembly.Instance(F,{e:{f:y}}),te=X.exports.f;return te},sh=(y,_)=>{var D=xg(y);if(D)return D;var F=yg();try{$l(F,y)}catch(te){if(!(te instanceof TypeError))throw te;var X=bg(y,_);$l(F,X)}return Yr.set(y,F),F},oh=y=>{Yr.delete(Qt(y)),$l(y,null),Yl.push(y)};if(Jn(),ct(),t.noExitRuntime&&(Ve=t.noExitRuntime),t.print&&(h=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=sh,t.removeFunction=oh;var ah,Zl,Ki,Mg,wg,ia,_o;function Sg(y){ah=y.L,Zl=y.N,Ki=y.O,Mg=ia=y.J,wg=_o=y.M}var Eg={q:Pe,C:xe,l:lt,x:Ue,F:Oe,i:xr,k:ai,a:Wl,I:na,D:Sm,A:Am,z:Tm,w:Rm,c:Pm,j:Im,n:Dm,d:Nm,o:Fm,E:Hm,s:$m,m:Zm,h:Jm,G:Km,r:Qm,g:rg,b:ql,p:sg,H:og,y:ag,f:lg,t:cg,u:ug,e:dg,v:hg,B:gg};function Ag(y){y=Object.assign({},y);var _=F=>X=>F(X)>>>0,D=F=>()=>F()>>>0;return y.L=_(y.L),y.N=_(y.N),y._emscripten_stack_alloc=_(y._emscripten_stack_alloc),y.emscripten_stack_get_current=D(y.emscripten_stack_get_current),y}function Tg(){ce();function y(){t.calledRun=!0,!S&&(he(),C?.(t),t.onRuntimeInitialized?.(),$())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),y()},1)):y()}var $r;return $r=await Te(),Tg(),V?e=t:e=new Promise((y,_)=>{C=y,A=_}),e}var nm=Hb;function im(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new J,new J,new J],s=new J,o=new J,a=new J,c=new J;function l(v){let m=~~(v.x*i),h=~~(v.y*i),w=~~(v.z*i);return`${m},${h},${w}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,f={};for(let v=0,m=d.count/3;v<m;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),M=r[1].fromBufferAttribute(d,h+1),S=r[2].fromBufferAttribute(d,h+2);s.subVectors(S,M),o.subVectors(w,M);let P=new J().crossVectors(s,o).normalize();for(let C=0;C<3;C++){let A=r[C],U=l(A);U in f||(f[U]=[]),f[U].push(P)}}let p=new Float32Array(d.count*3),g=new Pn(p,3,!1);for(let v=0,m=d.count/3;v<m;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),M=r[1].fromBufferAttribute(d,h+1),S=r[2].fromBufferAttribute(d,h+2);s.subVectors(S,M),o.subVectors(w,M),a.crossVectors(s,o).normalize();for(let P=0;P<3;P++){let C=r[P],A=l(C),U=f[A];c.set(0,0,0);for(let H=0,x=U.length;H<x;H++){let b=U[H];a.dot(b)>t&&c.add(b)}c.normalize(),g.setXYZ(h+P,c.x,c.y,c.z)}}return u.setAttribute("normal",g),u}var Il=class extends io{constructor(){super();let e=new ms;e.deleteAttribute("uv");let t=new Or({side:Yn}),i=new Or,r=new wl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new $t(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new $t(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new $t(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new $t(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new $t(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new $t(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new $t(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new $t(e,mo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new $t(e,mo(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new $t(e,mo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new $t(e,mo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new $t(e,mo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let h=new $t(e,mo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function mo(n){let e=new di;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarWheel=function(n){return n.ctrlKey||n.metaKey||document.documentElement?.dataset.wheel==="zoom"?!0:(n.deltaY&&n.currentTarget.dispatchEvent(new CustomEvent("solarwheel",{bubbles:!0})),!1)};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:c,begin:l,drag:u,finish:d,interrupt:f,pan:p=!0,anchor:g,direction:v=1}={}){let m=(Z,q,K)=>Math.max(q,Math.min(Z,K)),h=e.active,w=!1,M,S,P,C=0,A=0,U,H=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",x=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function b(){C||(C=requestAnimationFrame(()=>{C=0,t()}))}function T(Z,q){if(!p)return;let K=n.clientWidth,oe=n.clientHeight;e.panX=m(e.panX+Z,-K*.95,K*.95),e.panY=m(e.panY+q,-oe*.95,oe*.95)}function E(Z,q,K){let oe=n.getBoundingClientRect(),de=m(Z,i,r),ye=de/e.magnify,[Fe,Re]=g?.()||[oe.width/2,oe.height/2];T((q-oe.left-Fe-e.panX)*(1-ye),(K-oe.top-Re-e.panY)*(1-ye)),e.magnify=de}function I(){clearTimeout(U),cancelAnimationFrame(A),A=0,e.wheeling=!1}e.cancelCamera=I;function k(){let[Z,q]=h.values();return{x:(Z.x+q.x)/2,y:(Z.y+q.y)/2,d:Math.hypot(Z.x-q.x,Z.y-q.y)}}function L(){P!=null&&d?.(P),P=null}function Y(){I(),L(),w=!1,h.clear(),S=M=null,n.style.cursor=H()?"move":"grab",b()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",Z=>{if(!(Z.button===2||h.size>=2)){if(I(),f?.(),Z.pointerType!=="touch"&&n.setPointerCapture(Z.pointerId),h.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}),n.style.cursor="grabbing",h.size===2){w=!0,M=S=null,L(),n.dispatchEvent(new Event("panning"));return}M={x:Z.clientX,y:Z.clientY,t:Z.timeStamp,button:Z.button},!H()&&Z.button===0&&(P=l?.(Z))}}),n.addEventListener("pointermove",Z=>{let q=h.get(Z.pointerId);if(!q)return;let K=h.size===2?k():null,oe=Z.clientX,de=Z.clientY,ye=oe-q.x,Fe=de-q.y;if(h.set(Z.pointerId,{x:oe,y:de}),w){if(!K)return;let Re=k();T(Re.x-K.x,Re.y-K.y),K.d>=10&&Re.d>=10&&E(e.magnify*Re.d/K.d,Re.x,Re.y)}else{if(!M)return;Math.hypot(oe-M.x,de-M.y)>5&&(M.moved=!0,S=null);let Re=H()||M.button===1,Te=Re?null:a?.();if(P!=null&&!Re){u?.(P,ye,Fe,Z);return}if(Te&&Te!=="camera"){let We=document.querySelector('[data-joint="'+Te+'"]');We&&(We.value=String(+We.value+(ye-Fe)*.5),We.dispatchEvent(new Event("input",{bubbles:!0})))}else if(p&&(Re||Z.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),T(ye,Fe);else{let We=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*ye*We,e.pitch=m(e.pitch+Fe*We,s,o)}}b()});function V(Z){h.delete(Z.pointerId)&&(!w&&M&&!M.moved&&M.button===0&&Z.type==="pointerup"&&Z.timeStamp-M.t<260&&Math.hypot(Z.clientX-M.x,Z.clientY-M.y)<7?S&&Z.timeStamp-S.t<320&&Math.hypot(M.x-S.x,M.y-S.y)<24?(c?.(),S=null):S=M:S=null,M=null,L(),h.size||(w=!1,n.style.cursor=H()?"move":"grab"),b())}for(let Z of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(Z,V);window.addEventListener("blur",Y);let ae,ce,he;function $(){let Z=Math.log(ae/e.magnify),q=x()||Math.abs(Z)<.002;E(q?ae:e.magnify*Math.exp(.46*Z),ce,he),A=q?0:requestAnimationFrame($),t()}return n.addEventListener("wheel",Z=>{if(!solarWheel(Z)||(Z.preventDefault(),h.size))return;f?.();let q=Z.deltaY*(Z.deltaMode===1?16:Z.deltaMode===2?n.clientHeight:1);ae=m((A?ae:e.magnify)*Math.exp(-m(q,-300,300)*.0015),i,r),ce=Z.clientX,he=Z.clientY,A||(A=requestAnimationFrame($)),e.wheeling=!0,clearTimeout(U),U=setTimeout(()=>{e.wheeling=!1,b()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(b),e.observer.observe(n)):window.addEventListener("resize",b),e};function rm(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}function sm(n=1536,e,{at:t=92.7,letter:i=8.5}={}){let r=document.createElement("canvas");r.width=r.height=n;let s=r.getContext("2d");s.translate(n/2,n/2),s.scale(n/2,n/2);let o="#d5dccb",a="#f0c674";return s.strokeStyle="#b9c7b8",e&&e(s),s.lineWidth=.004,s.beginPath(),s.arc(0,0,.975,0,7),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.scale(1/100,1/100),s.font="600 "+i+'px Georgia,"DejaVu Serif",serif',["N","E","S","O"].forEach((c,l)=>{let u=l*Math.PI/2;s.fillStyle=l?o:a,s.fillText(c,t*Math.sin(u),-t*Math.cos(u)+.4)}),r}var bn=n=>new J(...n),dS=new J(0,1,0),om=2*Math.PI,Dl=(n,e,t)=>Math.max(e,Math.min(n,t));function am(n,e,t,i,r,s,o){let a=Jr(e,o),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,f,p]of a){if(f<=0){for(let g=0;g<c.length;g++)c[g]++;continue}l.fill(0);for(let{points:g,indices:v}of n){let m=new Float32Array(g.length);for(let h=0;h<g.length;h+=3)m[h]=(g[h]-g[h+1]*d/f-r)*u+t/2,m[h+1]=(g[h+2]-g[h+1]*p/f-s)*u+t/2;for(let h=0;h<v.length;h+=3){let w=3*v[h],M=3*v[h+1],S=3*v[h+2];m[w+1]>m[M+1]&&([w,M]=[M,w]),m[M+1]>m[S+1]&&([M,S]=[S,M]),m[w+1]>m[M+1]&&([w,M]=[M,w]);let P=m[w+1],C=m[M+1],A=m[S+1];if(!(A<=0||P>=t||P===A))for(let U=Math.max(0,Math.ceil(P-.5));U<Math.min(t,A-.5);U++){let H=U+.5,x=H<C?w:M,b=H<C?M:S,T=m[w]+(H-P)*(m[S]-m[w])/(A-P),E=m[x]+(H-m[x+1])*(m[b]-m[x])/(m[b+1]-m[x+1]),I=Math.max(0,Math.ceil(Math.min(T,E)-.5)),k=Math.min(t,Math.ceil(Math.max(T,E)-.5));I<k&&l.fill(1,U*t+I,U*t+k)}}}for(let g=0;g<c.length;g++)c[g]+=l[g]}return c}function $o(n,e=.34,t=.76){return new Or({color:n,roughness:e,metalness:t,side:Gn})}function Od(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function Vr(n,e,t,i){let r=new $t(e,t);return r.position.copy(bn(i)),n.add(r),r}function Wb(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var lm=$o(13145420,.28,.85),cm=(n=8369062)=>new yl({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Gn}),qb=n=>$o(new wt(n).multiplyScalar(.74),.82,0);function um(n){let e=new io,t=new to(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new fl({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let me=new Il,Se=new no(i);e.environment=Se.fromScene(me,.04).texture,me.dispose(),Se.dispose(),e.environmentIntensity=.75,i.toneMapping=vd,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new bl(16775404,9008482,.9),o=new Xo(16770747,3),a=new Xo(13891327,2.4);a.position.set(-1,1,-2);let c=new Bi,l=new Bi,u=new Bi;e.add(c,l,u,s,o,a);let d=document.createElement("canvas");d.width=d.height=1024;let f=new so(d);f.colorSpace=ei;let p=new di({map:f,side:Gn,toneMapped:!1});f.anisotropy=8;let g=$o(8873025),v=new di({map:f,side:Gn,toneMapped:!1,color:13816530}),m,h,w,M=0,S=!1,P=document.createElement("canvas"),C=P.getContext("2d"),A=n.clientWidth<500?1152:1536,U=A;P.width=P.height=U;let H=new so(P);H.colorSpace=ei,H.anisotropy=4;let x=Vr(e,new gs(1,1),new di({map:H,toneMapped:!1,side:Gn}),[0,0,0]);x.rotation.x=-Math.PI/2;let b=1.28,T=sm(1536,null,{at:87.5,letter:12}),E=new Bi,I=new gl(1,144),k=new so(T);k.colorSpace=ei,k.anisotropy=8;let L=me=>new di({toneMapped:!1,...me}),Y=Vr(E,new vl(1,1.012,.05,144,1,!0).rotateX(Math.PI/2),L({color:2835015}),[0,0,-.05/2]);Vr(E,I,L({map:H}),[0,0,0]);let V=new wt().setRGB(...[16,8,0].map((me,Se)=>Math.max(0,(1912883>>me&255)-gr.table[Se])/255),ei);Vr(E,I,L({color:V,transparent:!0,depthWrite:!1,blending:Qa}),[0,0,4e-4]).renderOrder=1,Vr(E,new gs(2,2),L({map:k,transparent:!0,depthWrite:!1}),[0,0,8e-4]).renderOrder=2,E.quaternion.setFromRotationMatrix(new en().makeBasis(bn([0,0,1]),bn([1,0,0]),bn([0,1,0]))),e.add(E);let ae=1;e.background=new wt(1449504);let ce=rm(n,xe),he=new Sl(c,14920258);he.visible=!1,e.add(he);let $=-1,Z=-1;function q(me){if(me===Z)return;Z=me;let Se=[c,h,l][me];he.visible=!!Se,Se&&he.setFromObject(Se),xe()}n.addEventListener("part",me=>q(me.detail<0?$:me.detail)),n.addEventListener("pick",me=>{$=me.detail,q($)}),n.addEventListener("pointerleave",()=>q($)),n.addEventListener("pointermove",me=>{if(me.buttons||me.pointerType!=="mouse")return;let Se=n.getBoundingClientRect(),ve=new ys;ve.setFromCamera(new Ft(2*(me.clientX-Se.left)/Se.width-1,1-2*(me.clientY-Se.top)/Se.height),t);let Ce=ve.intersectObjects([c,h,l].filter(ge=>ge?.visible),!0)[0]?.object;for(;Ce&&![c,h,l].includes(Ce);)Ce=Ce.parent;q(Ce?[c,h,l].indexOf(Ce):$)});let K;n.addEventListener("pointerdown",me=>K=ce.active.size>1?null:[me.clientX,me.clientY]),n.addEventListener("pointerup",me=>{if(!K||Math.hypot(me.clientX-K[0],me.clientY-K[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Se=n.getBoundingClientRect(),ve=new ys;ve.setFromCamera(new Ft(2*(me.clientX-Se.left)/Se.width-1,1-2*(me.clientY-Se.top)/Se.height),t);let Ce=ve.intersectObjects([c,h,l].filter(ge=>ge?.visible),!0)[0];Ce&&n.dispatchEvent(new CustomEvent("pick",{detail:Ce.object===h?1:Ce.object.parent===c?0:2}))});let oe,de,ye,Fe,Re,Te="scene",We=[],G=new J,Ie=150,ke,Me,Ee,Ne,Ve=!1,B,R=12683846,se=1516327;function we(me,Se,ve){ye=me,Fe=Se,B=ve,Od(c);let Ce=new In;Ce.setAttribute("position",new Pn(Se.points,3)),Ce.setIndex(new Pn(Se.indices,1));let ge=Ce.toNonIndexed();ge.computeVertexNormals(),Ce.dispose();let He=new wt(ve),Ke=[],et=ge.attributes.position;for(let lt=0;lt<et.count;lt+=3){let Qe=me.planar||[lt,lt+1,lt+2].every(W=>Math.hypot(et.getY(W),et.getZ(W))>me.radius*.998)||[lt,lt+1,lt+2].every(W=>Math.abs(et.getX(W))>me.length/2-.001)||[lt,lt+1,lt+2].every(W=>et.getY(W)<.001),St=He.clone().multiplyScalar(Qe?1.38:.055);for(let W=0;W<3;W++)Ke.push(St.r,St.g,St.b)}ge.setAttribute("color",new tn(Ke,3));let qe=$o(16777215,.34,.54);qe.vertexColors=!0,qe.envMapIntensity=.48,Vr(c,ge,qe,[0,0,0]),me.planar&&(ge.userData.assembled=et.array.slice())}function Pe(me,Se,ve,Ce){(Se!==Fe||B!==Ce.finish)&&we(me,Se,Ce.finish),Re=ve,Re.references=Ce.references,Te=Ce.view,ce.fixed=Te==="shadow"||Te==="sun",Ve=Ce.explode,Od(u);let ge=me.radius,He=me.length,Ke=[[1,0,0],[0,1,0],[0,0,1]].map(Ge=>bn(ve.forward(Ge)));c.quaternion.setFromRotationMatrix(new en().makeBasis(...Ke));let et=Ke[0].y>=0?-1:1,qe=Math.min(...[0,1].map(Ge=>Ge*Ke[1].y))-Math.abs(Ke[2].y),lt=JSON.stringify([Ce.receiver,Ke,He]);if(S=Ce.follow,w!==lt&&(h&&e.remove(h),m?.dispose(),h=null,m=Pl(Ce.receiver,me,ve),w=lt,m)){let Ge=dt=>ve.inverse(dt);(m.vertices.some(dt=>{let[bt,Vt,En]=Ge(dt);return Math.abs(bt)<He/2&&Vt>=0&&Math.hypot(Vt,En)<ge})||Ce.receiver.r<=ge&&["coax","spiral"].includes(Ce.receiver.kind))&&(m.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),h=new $t(m.g,Ce.receiver.back?[p,v,Ce.receiver.material==="Cer\xE1mica"?lm:v]:Ce.receiver.material===zr?[p,v,v]:Ce.receiver.material==="Cer\xE1mica"?[p,cm(16183524),lm]:[p,g,g]),e.add(h),g.color.set({Cer\u00E1mica:16183524,[fo]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[zr]:1317146}[Ce.receiver.material]),g.transparent=p.transparent=Ce.receiver.finish==="Transl\xFAcido"&&!Ce.receiver.back,g.opacity=p.opacity=g.transparent?.65:1,g.roughness=Ce.receiver.finish==="Mate"?.84:.32,g.metalness=["Cer\xE1mica",fo].includes(Ce.receiver.material)?.05:.52}let Qe=JSON.stringify([me.planar,me.separation,me.curved,me.arc,me.bend,me.edge,Ke,He,ge,Ce.post,Ce.gap,Ce.lift,Ce.lat,Ce.polar.forward([1,0,0]),Ce.polar.forward([0,1,0]),Ce.receiver,Ce.mounts,Ce.indexAngle,Ve]);if(Qe!==de){Od(l);let Ge=Gp(Ce.polar),ft=(dt,bt)=>Wp(Ud(Ce.lib,me,Ce.gap,Ce.post+Ce.lift+dt,0,Ge.lat,!1,Ge.index,bt),me,ve,Ce.polar,Ge.lat,Ge.turn);oe=qp(Ce.lib,me,ve,m,Fe,ft,Ce.mounts),m&&Ce.mounts&&(oe.arms?oe.mountError:oe.mounts?.length!==2)&&(m.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let dt of oe.parts){let bt=new In;bt.setAttribute("position",new tn(dt.mesh.vertices.flat(),3)),bt.setIndex(dt.mesh.faces.flat());let Vt=dt.smooth?im(bt,.7):bt.toNonIndexed();dt.smooth||Vt.computeVertexNormals(),Vt!==bt&&bt.dispose();let En={Lat\u00F3n:R,Aluminio:2372408,Nogal:6041621,"Resina opaca":2372408,[fo]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[dt.material]||se;Vr(l,Vt,dt.material==="Cer\xE1mica"?cm():dt.material==="Nogal"?qb(En):$o(En),dt.dir.map(Un=>Ve?Un*(dt.name==="16-soporte"?ge*1.5+30:9):0))}de=Qe}let St=bn([0,oe.H+8+(Ve?9*Math.max(...oe.parts.map(Ge=>-Ge.dir[1])):0),0]);l.position.copy(St),Me=St.clone().add(bn(oe.center));let W=Me.y;if(c.position.copy(Me),h){h.position.copy(Me);let Ge=oe.parts.find(ft=>ft.name==="16-soporte")?.dir;Ve&&Ge?h.position.addScaledVector(bn(Ge),ge*1.5):Ve&&(h.position.z+=ge*2)}if(me.planar){let Ge=c.children[0].geometry,ft=Ge.attributes.position;if(Ge.userData.expanded!==Ve){let dt=Ge.userData.assembled;for(let bt=1;bt<dt.length;bt+=3)ft.array[bt]=dt[bt]+(Ve&&bt>=3*Fe.split?ge*.7:0);ft.needsUpdate=!0,Ge.computeBoundingSphere(),Ge.userData.expanded=Ve}}else Ve&&c.position.addScaledVector(Ke[0],10);if(o.position.copy(bn(ve.world)).multiplyScalar(200),o.intensity=ve.alt>0?3.5:0,e.updateMatrixWorld(!0),We=[...c.children,...l.children].map(Wb),h){let Ge=h.geometry.attributes.position.clone().applyMatrix4(h.matrixWorld).array;We.push({points:Ge,indices:h.geometry.index.array,color:g.color,wall:!0}),Qp(m,We,ve,Me,d,Ce.fast,Fd(me,ve,Me)),f.needsUpdate=!0}if(h&&S&&ce.auto&&Te==="scene"&&ve.alt>0&&!me.seasonal){let Ge=bn(ve.world).addScaledVector(Ke[0],-bn(ve.world).dot(Ke[0])).normalize(),ft=ve.world[2]>0?-1:1;M=Ce.fast&&M?Dl(ft,M-.12,M+.12):ft;let dt=Ge.applyAxisAngle(Ke[0],48*M*Math.PI/180);Ce.receiver.back?dt.copy(bn(ve.world)).addScaledVector(Ke[0],-bn(ve.world).dot(Ke[0])).normalize().negate():dt.y+=.35,dt.normalize(),ce.yaw=Math.atan2(dt.x,dt.z),ce.pitch=Dl(Math.asin(dt.y),Ce.receiver.back?.2:.3,1.3)}let je=bn(ve.world),ue=Ge=>Ge.clone().addScaledVector(je,-Ge.y/je.y);ke=ve.alt>.5?ue(Me):new J;let be=new Ri;for(let Ge of[Me,ke,new J,St])be.expandByPoint(Ge);let Ue=new Ri;for(let Ge of[-He/2,He/2])for(let ft of[-ge,ge]){let dt=Me.clone().addScaledVector(Ke[0],Ge).addScaledVector(Ke[2],ft);be.expandByPoint(dt),be.expandByPoint(dt.clone().addScaledVector(Ke[1],ge)),ve.alt>2&&Ue.expandByPoint(ue(dt))}ve.alt>2&&be.union(Ue),G=be.getCenter(new J);let Oe=be.getSize(new J);if(Ie=Math.max(Oe.x,Oe.z,Oe.y,He)*1.09,Te==="detail"&&(G=Me.clone().addScaledVector(Ke[1],ge*.4),Ie=He*1.1),Te==="shadow"&&ve.alt>2){G=ke.clone();let Ge=Ue.getSize(new J);Ie=Math.max(Ge.x,Ge.z,ge*2)*1.12}if(Ne=G.clone(),Ne.y=0,Ee=Ie*2.45,Te==="scene"&&(G=Me.clone().multiplyScalar(.5),Ie=Math.max(He*2,W*2),Ne=G.clone(),Ne.y=0,Ee=Math.max(Ie*3.2,...ve.references.filter(Ge=>Ge.alt>=12).map(Ge=>2.35*(W+He/2+ge)/Ge.world[1]))),Te==="scene"&&S&&!h&&ve.alt>0&&(Ne.copy(ke).multiplyScalar(.5),Ne.y=0,Ee=Math.max(Ee,2.4*ke.length()+He*2),Ie=Math.max(Ie,ke.length())),Te==="scene"&&h&&(Ee=Math.max(Ee,Math.max(...m.vertices.map(Ge=>bn(Ge).length()))*3)),Ce.rays&&ve.alt>0&&!Ve){let Ge=0,ft=0;for(let dt of me.cells){let bt=br(me,dt,ve.local);if(bt.open?Ge>=16:ft>=5)continue;bt.open?Ge++:ft++;let Vt=Me.clone().add(bn(ve.forward([dt.x,dt.y||0,dt.z]))),En=bt.open&&m?.trace(Vt.clone().sub(Me),je.clone().negate()),Un=En?En.point.clone().add(Me):bt.open?ue(Vt):Vt,Bn=Vt.clone().addScaledVector(je,bt.open?ge*2.35:bt.end/Math.max(.001,ve.local[1])),pi=new Wo(new In().setFromPoints([Bn,Un]),new ro({color:bt.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));pi.renderOrder=5,u.add(pi),bt.open&&Vr(u,new xl(.31,8,6),new di({color:16757557}),Un)}}ae=oe.foot*b;let gt=h&&!oe.arms?.004:.05;Y.scale.z=gt/.05,Y.position.z=-gt/2,Ee=Math.max(Ee,Te==="scene"?ae*2.6:0),E.scale.setScalar(ae);let Ot=I.attributes.uv,un=I.attributes.position;for(let Ge=0;Ge<Ot.count;Ge++)Ot.setXY(Ge,(un.getY(Ge)*ae-Ne.x)/Ee+.5,.5-(un.getX(Ge)*ae-Ne.z)/Ee);Ot.needsUpdate=!0;let Lt=Ce.fast;U=Lt?Math.round(A*2/3):A,P.width!==U&&(H.dispose(),P.width=P.height=U);let pn=Lt?1:7,Sn=ve.alt>0?am(We,ve.world,U,Ee,Ne.x,Ne.z,pn):null,oi=ve.alt>0&&!h?am([Fd(me,ve,Me)],ve.world,U,Ee,Ne.x,Ne.z,1):null,Dt=C.createImageData(U,U),Et=Dt.data,nn=327;for(let Ge=0;Ge<U*U;Ge++){let ft=Ge%U/U-.5,dt=Math.floor(Ge/U)/U-.5;nn=nn*16807%2147483647;let bt=(nn/2147483647*7-3.5)*Dl((.5-Math.max(Math.abs(ft),Math.abs(dt)))*22,0,1),Vt=Sn?1-Sn[Ge]/pn:0,En=(Sn?1:0)+Dl((.5-Math.max(Math.abs(ft),Math.abs(dt)))*22,0,1)*(Vt-(Sn?1:0)+.012*Math.sin(75*ft+12*dt)),Un=oi?.[Ge]?gr.signal:gr.table;for(let Bn=0;Bn<3;Bn++)Et[4*Ge+Bn]=gr.shadow[Bn]+(Un[Bn]-gr.shadow[Bn])*En+bt*.35;Et[4*Ge+3]=255}C.putImageData(Dt,0,0),H.wrapS=H.wrapT=cr;let Jn=ae*gt;if(x.position.copy(Ne),x.position.y=-Jn,ve.alt>0){let Ge=Jn/Math.max(ve.world[1],.09);x.position.x-=ve.world[0]*Ge,x.position.z-=ve.world[2]*Ge}return x.scale.set(Ee,Ee,1),e.background.set(ve.alt>0?1777697:790545),H.needsUpdate=!0,xe(),{receptor:m,height:W,check:m&&!Ce.fast?po(m,me,ve):null}}function xe(){if(he.visible&&[c,h,l][Z]&&he.setFromObject([c,h,l][Z]),!ye||!n.clientWidth||!n.clientHeight)return;if(Te==="flat"&&m){let Ue=document.getElementById("unfold");Ue.width=d.width,Ue.height=d.height;let Oe=Ue.getContext("2d");m.o.back&&Oe.setTransform(-1,0,0,1,d.width,0),Oe.drawImage(d,0,0),Ue.style.aspectRatio=m.width+"/"+m.height;return}let me=n.clientWidth,Se=n.clientHeight,ve=me/Se,{yaw:Ce,pitch:ge}=ce,He=new J(Math.sin(Ce)*Math.cos(ge),Math.sin(ge),Math.cos(Ce)*Math.cos(ge));Te==="shadow"&&He.set(0,1,1e-5),Te==="sun"&&(He=bn(Re.world)),x.visible=E.visible=Te!=="sun",t.up.set(0,1,0),Te==="shadow"&&t.up.set(...ye.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(G).addScaledVector(He,Ie*3),t.lookAt(G),t.updateMatrixWorld();let Ke=new Ri,et=new J,qe=bn(Re.world),lt=Ue=>Ke.expandByPoint(Ue.clone().applyMatrix4(t.matrixWorldInverse));for(let Ue of We.slice(0,Te==="detail"||Te==="shadow"?1:We.length)){let Oe=Ue.points;for(let gt=0;gt<Oe.length;gt+=3)et.fromArray(Oe,gt),Te!=="shadow"&&lt(et),Te==="scene"&&S&&!h&&Re.alt>2&&lt(et.clone().addScaledVector(qe,-et.y/qe.y)),Te==="shadow"&&Re.alt>2&&lt(et.addScaledVector(qe,-et.y/qe.y))}if(Te==="scene"&&!h)for(let Ue of S?[Re]:Re.references.slice(0,1)){if(Ue.alt<=(S?0:12))continue;let Oe=bn(Ue.world),gt=We[0].points;for(let Ot=0;Ot<gt.length;Ot+=3)et.fromArray(gt,Ot),lt(et.addScaledVector(Oe,-et.y/Math.max(Oe.y,.045)))}if(Te==="scene")for(let Ue=0;Ue<24;Ue++){let Oe=Ue*om/24;lt(et.set(ae*Math.cos(Oe),0,ae*Math.sin(Oe)))}Ke.isEmpty()&&lt(G);let Qe=Ke.getSize(new J),St=Ke.getCenter(new J),W=2*Math.min(48,me*.15),je=globalThis.solarFrame(me-W,Se,Qe.x,Math.max(ye.radius*1.6,Qe.y),1.12)/ce.magnify,ue=St.x-ce.panX*je/Se,be=St.y+ce.panY*je/Se;if(Object.assign(t,{left:ue-je*ve/2,right:ue+je*ve/2,top:be+je/2,bottom:be-je/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),h&&(h.visible=Te!=="shadow"),c.visible=l.visible=Te!=="shadow",u.visible=Te==="scene",i)i.setPixelRatio(ce.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(me,Se,!1),i.render(e,t);else{n.width=me,n.height=Se;let Ue=Dt=>{let Et=Dt.project(t);return[(1+Et.x)*me/2,(1-Et.y)*Se/2,Et.z]},Oe=(Dt,Et)=>Ue(Ne.clone().add(new J(Dt,0,Et))),[gt,Ot]=Oe(-Ee/2,-Ee/2),[un,Lt]=Oe(Ee/2,-Ee/2),[pn,Sn]=Oe(-Ee/2,Ee/2);if(r.fillStyle=Re.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,me,Se),r.save(),r.setTransform(un-gt,Lt-Ot,pn-gt,Sn-Ot,gt,Ot),x.visible&&r.drawImage(P,0,0,1,1),E.visible){let[Dt,Et]=Oe(-Ne.x,-Ne.z),[nn,Jn]=Oe(-Ne.x,ae-Ne.z),[Ge,ft]=Oe(ae-Ne.x,-Ne.z);r.setTransform(nn-Dt,Jn-Et,Ge-Dt,ft-Et,Dt,Et),r.fillStyle=V.getStyle(),r.globalCompositeOperation="lighter",r.beginPath(),r.arc(0,0,1,0,om),r.fill(),r.globalCompositeOperation="source-over",r.scale(1,-1),r.drawImage(T,-1,-1,2,2)}if(r.restore(),Te==="shadow")return;let oi=[];for(let{points:Dt,indices:Et,color:nn,wall:Jn}of We){let Ge=[];for(let ft=0;ft<Dt.length;ft+=3)Ge.push(Ue(new J().fromArray(Dt,ft)));for(let ft=0;ft<Et.length;ft+=3){let[dt,bt,Vt]=[Ge[Et[ft]],Ge[Et[ft+1]],Ge[Et[ft+2]]];if((bt[0]-dt[0])*(Vt[1]-dt[1])>(Vt[0]-dt[0])*(bt[1]-dt[1]))continue;let En=new lr(...[0,1,2].map(Un=>new J().fromArray(Dt,Et[ft+Un]*3))).getNormal(new J);if(Jn&&ft<m.inner.length*3){let Un=m.g.attributes.uv,Bn=[Et[ft],Et[ft+1],Et[ft+2]].map(pi=>[Un.getX(pi)*d.width,(1-Un.getY(pi))*d.height]);oi.push([dt,bt,Vt,dt[2]+bt[2]+Vt[2],Bn]);continue}oi.push([dt,bt,Vt,dt[2]+bt[2]+Vt[2],(Dt===We[0].points?new wt(B):nn.clone()).multiplyScalar(.45+Math.max(0,En.dot(bn(Re.world)))).getStyle()])}}for(let[Dt,Et,nn,,Jn]of oi.sort((Ge,ft)=>ft[3]-Ge[3])){if(Array.isArray(Jn)){let Bn=function(re){let le=((Et[re]-Dt[re])*(En-ft)-(nn[re]-Dt[re])*(bt-ft))/Un,ee=((nn[re]-Dt[re])*(dt-Ge)-(Et[re]-Dt[re])*(Vt-Ge))/Un;return[le,ee,Dt[re]-le*Ge-ee*ft]},[[Ge,ft],[dt,bt],[Vt,En]]=Jn,Un=(dt-Ge)*(En-ft)-(Vt-Ge)*(bt-ft),pi=Bn(0),N=Bn(1);r.save(),r.beginPath();let Q=Math.sign((Et[0]-Dt[0])*(nn[1]-Dt[1])-(nn[0]-Dt[0])*(Et[1]-Dt[1]));for(let[re,le]of[[Dt,Et],[Et,nn],[nn,Dt]]){let ee=.8*Q/(Math.hypot(le[0]-re[0],le[1]-re[1])||1),ze=(le[1]-re[1])*ee,Ze=(re[0]-le[0])*ee;r.lineTo(re[0]+ze,re[1]+Ze),r.lineTo(le[0]+ze,le[1]+Ze)}r.closePath(),r.clip(),r.setTransform(pi[0],N[0],pi[1],N[1],pi[2],N[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Jn,r.lineWidth=.55,r.beginPath(),r.moveTo(...Dt.slice(0,2)),r.lineTo(...Et.slice(0,2)),r.lineTo(...nn.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let Dt of u.children.filter(Et=>Et.isLine)){let Et=Dt.geometry.attributes.position;r.strokeStyle=Dt.material.color.getStyle(),r.beginPath();for(let nn=0;nn<2;nn++)r.lineTo(...Ue(new J().fromBufferAttribute(Et,nn)).slice(0,2));r.stroke()}}}return{update:Pe,state:ce,draw:xe,webgl:!!i,get kit(){return oe},get receiver(){return m},surface:d}}var Nl,dm,O=n=>document.getElementById(n),pm=n=>document.querySelector(n),Mn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),hm=n=>Math.round(n*100)+" %",Xb=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function jb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=Xb[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function Yb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Ul(n,e,t,i){if(i?.startsWith("Micro"))return Kl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,c)=>Array.from({length:e},(l,u)=>+(o[4*(c*e+u)+3]>85)))}var Wd=n=>n.map(e=>O("font").value==="Digital"?jb(Mn(e)):O("font").value==="Typewriter"?Yb(Mn(e)):Ul(Mn(e),31,13,O("font").value)),ri=SunIdentity,Fl=ri.route(),_t=Fl.family==="ring"?ri.last("digital"):Fl.mode,pt=Fl.family==="planar",go=!1,ot=n=>Number(O(n).value),Gl=new URL(".",document.currentScript.src);ri.mount(_t,pt);O("date").value=new Date().toISOString().slice(0,10);Uh();Tp();Yp();Zh(O);xh(O);O("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...ca].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="6" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><label>Ancho de las l\xE1minas \xB7 mm<input id="wide" type="number" step="any" min="0" max="900" value="140" required></label><label>L\xEDneas por fila<select id="scanlines"><option value="1">Una</option><option value="2" selected>Dos</option><option value="3">Tres</option></select></label><small>Con m\xE1s ancho, las ranuras son m\xE1s largas y las cifras m\xE1s claras. Las celdas se ensanchan hasta ser cuadradas. Con 0, la abertura es un cuadrado m\xEDnimo.</small><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');O("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var kl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),ws=()=>Object.fromEntries(kl.map(n=>[n.id,n.value])),fm=ws(),Ol,hi;function Zi(n){for(let e of kl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var $b=["lat","lon","city","zone","date","locality","elev"],mm=()=>O("reading").value==="back"&&O("receiver").value!=="off",zd=()=>pt&&O("shape").value==="curved",gm=()=>(pt?"planar.":"")+_t;function vm(n){if(n){let{trim:i,offset:r,lift:s,tracking:o,...a}=n;n=a}if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),n&&!("reading"in n)&&(n={diam:"36",separation:"4",...n}),n&&!("wide"in n)&&(n={...n,wide:"0",scanlines:"1"}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===zr?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function Zb(n){if(!n||"reading"in n||_t==="poem"&&!pt)return n;let e=(i,r)=>!(i in n)||Math.abs(n[i]-r)<1e-6;return e("width",+(hi.width/1.5).toFixed(3))&&(pt?e("separation",4)&&e("foil",.1)&&n.shape!=="curved":e("diam",36))&&(!("screenSize"in n)||e("screenSize",4))&&(!n.receiver||["screen","off"].includes(n.receiver))?{...n,diam:hi.diam,width:hi.width,separation:hi.separation}:n}function Jb(n){if(!pt||!n||"wide"in n)return n;let[e,t]=n.shape==="curved"&&_t==="digital"?[7.5,.45]:[6,.36];return+n.separation===e&&+n.width===t?{...n,...n.shape==="curved"?{}:{separation:hi.separation,width:hi.width},wide:hi.wide,scanlines:hi.scanlines,...+n.screenSize==4?{screenSize:hi.screenSize}:{}}:n}function xm(){Ol=(pt?"sunmagic.planar.3.":"sunmagic.3.")+_t;let n=_t==="digital";Zi(fm),O("font").value=_t==="poem"?"MicroPlus":pt||_t==="custom"?"Micro":"Digital",O("count").value=n?19:_t==="video"?7:3,O("center").value=n?"13:00":"12:00";let e=_t==="poem"&&!pt;e&&(O("diam").value=36),O("width").value=pt?n?.36:.72:n?.99:_t==="calendar"?.96:e?.52:.78,O("webMin").value=n&&!pt?fm.webMin:.4,O("program").value="custom",O("scanlines").value=n&&pt?2:1,n&&pt&&(O("screenSize").value=3),pt&&!n&&(O("separation").value=12),hi=ws();try{let s=JSON.parse(localStorage.getItem(Ol));Zi(vm(Jb(Zb(s)))),Zi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}let t=pt&&hh(location.hash);t&&t!==O("shape").value&&(O("shape").value=t,Yd()),document.body.dataset.family=pt?"planar":"digital";let i={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},r=O("defaults");ri.refresh(document.body.dataset.family,_t,i[_t]),r.textContent="Restaurar modelo",O("variant").parentElement.after(r),document.title=(pt?"SunPlanar \xB7 ":"")+ri.program(_t)+" \xB7 Taller solar"}xm();function ym(){try{let n=JSON.parse(localStorage.getItem(Ol))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var wn=um(O("scene"));O("render").textContent=wn.webgl?"WebGL 2":"Canvas 3D";var Wt,Jo=0,qd=[],Ko,_e,Li,Mi,Hi,kt,Ii,Wn,Bl,zl,vn=!1,cn=ym(),Vi="scene",hn=0,Vd="",gn,Qo,bs=n=>O(n).getAttribute("aria-pressed")==="true",ii=(n,e)=>O(n).setAttribute("aria-pressed",String(e));function Zn(){clearTimeout(Bl),Bl=null,O("play").textContent="\u25B6 Simular"}function xo(){cancelAnimationFrame(zl),zl=null,ii("spin",!1)}function ea(n){vn=!1,Jo++,Zn(),O("status").hidden=!1,O("status").textContent=n,O("scene").hidden=!Li,Li&&(O("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),O("fit").disabled=!0,O("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])O(e).disabled=!0}var Ji=()=>O("program")?.value==="dual",Wr=()=>({m:_e,mesh:Li,frames:Mi,times:Ji()&&kt?[...kt.slice(0,-1),...kt.map(n=>n+360)]:kt,position:si,target:vo,lib:Ko,sun:gn,viewer:wn,valid:vn,minute:Wn,mode:_t,center:Hi,step:Ii});Cp(Wr,Nn,Hr,po);var Kb=$p(Wr,Hr),Qb=Fh(Wr,Nn),Ct,vr,Ms;function _s(){if(O("sequenceData").value)return JSON.parse(O("sequenceData").value);let n=O("date").value,e=n.slice(0,4),t=ot("count"),i=parseInt(O("interval").value),r=Array.from({length:t},(o,a)=>O("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=_t==="digital"?Wd(r):_t==="poem"?ha[0].split(`
`).map(o=>Ul(o,48,14,"MicroPlus")):_t==="calendar"?["-23","0","+23"].map(o=>Ul(o,17,5,"Micro")):_t==="custom"?[Kl("SOL",!1)]:r.map((o,a)=>fa(_t,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:O("center").value,kind:_t==="calendar"?"point":"series",type:_t==="digital"?"clock":"custom",preset:O("program").value,font:O("font").value,base:s,art:{},points:_t==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:O("center").value,duration:0}]}}function Hd(n,e=0){let t=er(n),i=O("font").value;O("font").value=n.font;let r=n.type==="clock"?Wd(t.map(u=>u.t+e)):n.base;O("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=O("resolution").value==="native",c=a?Math.max(...s.map(u=>u[0].length)):ot("mx"),l=a?Math.max(...s.map(u=>u.length)):ot("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?uh(u,c,l):Wh(u,c,l))}function Xd(n){let e=ba(n,ot("lat"));O("sequenceData").value=JSON.stringify(n),O("program").value=e.point?"custom":n.preset,O("font").value=n.font,O("center").value=Mn(e.center),O("count").value=e.slots.length,O("interval").value=n.step+" min",O("designDelta").value=e.slots[0].delta.toFixed(3)}function _m(n){vn&&(Zn(),n.date!==O("date").value?(O("date").value=n.date,Wn=n.t,Nn(!1)):fi(n.t))}var Gr=jh(gm(),Hd,async n=>{let e=ws(),t=cn;Xd(n),O("date").value=er(n)[0].date,cn=-1;let i=hn+1;if(await Nn(),hn!==i)return!1;if(!vn){let r=O("status").textContent;throw Zi(e),cn=t,await Nn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},_m,_s,(n,e)=>Ul(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function ta(n=!1){let e=_s();Xd(e),Gr.recover(e,n)}ta(!0);function jd(){vr?.terminate(),vr=null,Ms?.(Error("C\xE1lculo cancelado")),Ms=null}var Si=ac(_t,Gl,()=>{++hn,jd(),Nn(!1,!0)},()=>{vn&&fi(Wn)});function eM(n){return new Promise((e,t)=>{vr??(vr=new Worker(new URL("worker.js?v=0290",Gl))),Ms=t,vr.onmessage=({data:i})=>{Ms=null,i.error?t(Error(i.error)):e(i.mesh)},vr.onerror=i=>{Ms=null,vr.terminate(),vr=null,t(Error(i.message||"Motor no disponible"))},vr.postMessage(n)})}async function Nn(n=!0,e=!1){if(!Ko)return;O("fit").disabled=!1;let t=++hn;if(Ms&&jd(),Si.idle(),e){if(!Nl){ea("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),O("generate").disabled=!1;return}Zi(Nl),cn=dm}Zn(),clearTimeout(Qo),O("report").textContent="";try{for(let u of kl)u.removeAttribute("aria-invalid");let i=kl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=_s();Ct=ba(r,ot("lat")),Hi=Ct.center,go=Ct.calendar,Ii=+r.step,kt=Ct.slots.map(u=>u.t);let s=kt.length;if(!Ct.point&&(s-1)*Ii>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Ct.point&&Ct.slots.some((u,d)=>Ct.slots.slice(0,d).some(f=>Math.hypot(u.delta-f.delta,(u.t-f.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(O("tracking").value==="auto"&&(O("trim").value=(Ct.point?Ct.tilt:Qr(sn(O("date").value),(s-1)*Ii/2)).toFixed(2)),To(O("date").value,Hi,ot("lon"),O("zone").value),Mi=Hd(r),Ji()){let u=Hd(r,360);Mi=Mi.map((d,f)=>d.map((p,g)=>[...p,0,0,...u[f][g]]))}mm()&&(Mi=Mi.map(u=>u.map(d=>[...d].reverse()))),pt&&ot("scanlines")>1&&(Mi=Mi.map(u=>u.flatMap(d=>Array.from({length:ot("scanlines")},()=>[...d])))),Si.dimensions(Mi[0]);let o=ot("webMin"),a=O("lockD").value==="yes",c=pt?{d:ot("diam"),w:ot("width")}:Yh(Mi[0].length,ot("diam"),ot("width"),ot("ratio"),o,a,O("lockW").value==="yes");if(a&&c.d>ot("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");a||(O("diam").value=Math.ceil(c.d*1e4)/1e4),O("width").value=Math.max(.05,c.w),Si.dimensions(Mi[0]);let l=JSON.stringify([o,Mi,Ct.slots,Ct.point,pt,O("shape").value,O("arc").value,ot("separation"),ot("foil"),ot("wide"),ot("diam"),ot("width"),Ii,cn,ot("ratio"),ot("designDelta"),O("handover").value]);if(l!==Vd){let u=ic(Mi,ot("diam")/2,ot("width"),Ii,go,cn);if(pt)Dh(u,Ct,ot("separation"),ot("foil"),o,O("shape").value,O("arc").value,ot("wide"));else{Ct.point?Xh(u,Ct):lc(u,Ct.slots[0].delta,Ii),u.seasonal=go,u.handover=O("handover").value;let f=ot("ratio")/100;u.axial*=f,u.slot=Math.min(u.slot*f,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let p of u.columns)p.x*=f;for(let p of u.cells)p.x*=f;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((f,p)=>f+p.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");vn=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])O(f).disabled=!0;Si.busy(pt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((f,p)=>f+p.cuts.length,0)+" conductos");let d=await eM(u);if(t!==hn)return;Li=d,d.columns&&(u.columns=d.columns,u.removed=d.removed,u.partitions=d.partitions,u.slivers=d.slivers),_e=u,Vd=l}tM();for(let[u,d]of[["col",_e.cols],["row",_e.rows]])O(u).max=d,O(u).value=Math.max(1,Math.min(d,Math.round(ot(u))||1));Wt=vh(ot("lat"),sn(O("date").value)),O("minute").min=Wt.start,O("minute").max=Wt.end,O("rise").textContent=Wt.kind==="normal"?"\u2191 "+Mn(Wt.start):Wt.kind==="day"?"D\xEDa polar":"Noche polar",O("set").textContent=(Wt.kind==="normal"?"\u2193 ":"")+Mn(Wt.end),O("minute").disabled=O("play").disabled=!1,O("strip").replaceChildren();for(let[u,d]of Wr().times.entries()){let f=document.createElement("button");f.textContent=(Ct.point?Ct.slots[u].date.slice(5)+" \xB7 ":"")+Mn(d),f.disabled=!Ct.point&&(d<Wt.start||d>Wt.end||Wt.kind==="night"),f.onclick=()=>{Zn(),Ct.point?_m(Ct.slots[u]):fi(d)},O("strip").append(f)}O("span").textContent=_e.cols+" \xD7 "+_e.rows+" celdas \xB7 "+Mn(kt[0])+" \u2013 "+Mn(kt[s-1]+(Ji()?360:0)),O("size").textContent=O("dimensions").textContent=_e.length.toFixed(1)+" \xD7 "+(2*_e.radius).toFixed(1)+" \xD7 "+(_e.curved?_e.separation+_e.thickness+_e.bend*(1-Math.cos(_e.edge)):pt?_e.separation+_e.thickness:_e.radius).toFixed(2)+" mm \xB7 Tabique "+(pt?_e.web:_e.axial-_e.slot).toFixed(2)+(_e.curved?" mm \xB7 Arco "+_e.arc+"\xB0 \xB7 Radio interior "+_e.bend.toFixed(1):"")+" mm \xB7 "+(Li.volume/1e3).toFixed(1)+" cm\xB3",O("status").textContent="",O("status").hidden=!0,O("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])O(u).disabled=!1;if(vn=!0,Qb(),Gr.refresh(),Si.sync(_e),$d(),dM(),pt){let u=_e.curved?50*_e.thickness/_e.bend:0,d=[_e.missed?.length?_e.missed.length===1?"1 hora incompleta":_e.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",_e.web<ot("wallLimit")?"tabique fino":"",_e.width<ot("detailLimit")?"abertura peque\xF1a":"",_e.merged?_e.merged+" ventanas unidas":""].filter(Boolean);O("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",O("buildAdvice").textContent=O("exportAdvice").textContent="Dos l\xE1minas de "+_e.thickness+" mm. Hueco libre "+(_e.separation-_e.thickness).toFixed(3)+" mm. Abertura "+(_e.slot>_e.width?_e.slot.toFixed(2)+" \xD7 ":"")+_e.width+" mm. Tabique m\xEDnimo de dise\xF1o "+_e.web.toFixed(3)+" mm. "+(_e.curved?"Radio interior "+_e.bend.toFixed(1)+" mm. Se cortan en plano, con "+_e.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+_e.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else yh(O,_e);Kb(),qd=[],aM(++Jo),fi(n?kt[Ct.point?0:Math.floor(s/2)]:Wn??Hi),Nl=ws(),dm=cn;try{localStorage.setItem(Ol,JSON.stringify({...ws(),blocked:cn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries($b.map(u=>[u,O(u).value]))))}catch{}}catch(i){if(t!==hn)return;ea(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===hn&&(Si.idle(),O("generate").disabled=!1,O("fit").disabled=!vn)}}var si=(n,e)=>Zr(ot("lat"),e,n,Hi+(Ji()&&n>=720?360:0),ot("trim"),go,ot("offset"));function tM(){if(O("receiver").value!=="screen")return;let n=sn(O("date").value),e=[];if(Ct.point)for(let i of Ct.slots)e.push({s:si(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of kt)e.push({s:si(i,n),label:Mn(i),major:i%60===0||kt.length<8,program:!0});for(let i=Math.ceil(kt[0]/60)*60;i<=kt.at(-1);i+=60)kt.includes(i)||e.push({s:si(i,n),label:Mn(i),major:!0})}let t=Ap({m:_e,marks:e,back:mm(),scale:ot("screenSize"),color:O("surface").value===zr?"#e9d9b4":void 0,titles:[Ct.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+ot("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){O("radius").value=t.r,O("aperture").value=t.arc,O("envelope").value=JSON.stringify(t.profile),O("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])O(i).value=0}}var vo=(n,e)=>Ct.point?qh(Ct,n,e):go?e<-11.72?0:e>11.72?2:1:Math.round((n-(Ji()&&n>=720?360:0)-kt[0])/Ii);function nM(n=!1){if(vn){Vi==="shadow"&&O("receiver").value!=="off"&&(Vi="flat",ii("shadow",!1),ii("flat",!0)),Vi==="flat"&&O("receiver").value==="off"&&(Vi="scene",ii("flat",!1),ii("sceneView",!0)),O("scene").hidden=!1;let e=wn.update(_e,Li,gn,{receiver:kd(),indexAngle:-(Hi-720)/4+ot("offset"),mounts:O("mounts").value==="yes",lib:Ko,lat:ot("lat"),post:ot("post"),gap:ot("clearance"),polar:go?gn:Zr(ot("lat"),0,720,Hi+(Ji()&&Wn>=720?360:0),0,!1,ot("offset")),follow:bs("follow"),view:Vi,references:[720,Hi].map(t=>si(t,sn(O("date").value))),fast:n,rays:bs("rays"),explode:bs("explode"),lift:ot("lift"),finish:O("finish").value});em(e,Vi==="flat",_e)}}var Bd;function iM(n,e,t,i){let r=SunIdentity,[,s,o]=O("date").value.split("-"),a=kt.length,c=JSON.parse(O("sequenceData").value||"{}").type==="clock"&&!Ct.point,l=c&&a>1?Ii/2:null;Bd||(Bd=r.corners(O("viewport"))),Bd({state:[r.day(o,s),Mn(n)+" solar","Sol "+r.figure(gn.alt)+"\xB0"],reading:l===null?[]:[["Precisi\xF3n ahora",r.margin(["clear","weak"].includes(i)?l:null)],["Precisi\xF3n t\xEDpica",r.margin(l)]],setup:[pt?["L\xE1mina",r.figure(_e.length)+" \xD7 "+r.figure(_e.height)+" mm"]:["Cilindro","\xD8 "+r.figure(ot("diam"))+" \xD7 "+r.figure(_e.length)+" mm"],["Latitud",r.latitude(ot("lat"))],Ct.point?["Instantes",a]:["Horario",Mn(kt[0])+" a "+Mn(kt[a-1])],!Ct.point&&a>1&&["Cambia cada",r.figure(Ii)+" min"],["Ranura",(pt&&_e.slot>_e.width*1.01?r.figure(_e.slot,1)+" \xD7 ":"")+r.figure(ot("width"),2)+" mm"],pt&&["Entre l\xE1minas",r.figure(ot("separation"))+" mm"]]})}function fi(n,e=!1){if(!vn)return;Wn=n=Math.min(Wt.end,Math.max(Wt.start,Math.round(n))),O("minute").value=n;let t=O("date").value,i=sn(t);gn=si(n,i);let r=bm(n,i),s=vi(_e,gn,r,!e);$h(_e,r,s,Gd),O("state").textContent=oM[Qi(gn,s,r>=0)],Hl(),pm("output").textContent=Mn(n),Ji()&&(O("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),O("civil").textContent=To(t,n,ot("lon"),O("zone").value),O("metrics").innerHTML=["Altura "+gn.alt.toFixed(1)+"\xB0","Se\xF1al "+hm(s.signal),"Fuga "+hm(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),iM(n,i,r,Qi(gn,s,r>=0)),O("notice").textContent=[_e.missed?.length?"Con este arco faltan puntos a las "+_e.missed.map(({k:a})=>(Ct.point?Ct.slots[a].date.slice(5)+" ":"")+Mn(Ct.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",wn.kit&&wn.receiver&&wn.kit.center[1]+wn.kit.H+8+wn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",gn.alt<=0?"Sol bajo el horizonte":gn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",_e.axial-_e.slot<.35?"Tabiques menores de 0,35 mm":"",bs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",cn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(O("strip").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(Wr().times[c]===n&&(!Ct.point||c===r))));let o=O("strip").querySelector('[aria-pressed="true"]');if(o){let a=O("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}nM(e),Gd()}var Vl=()=>_e.cells[(ot("row")-1)*_e.cols+ot("col")-1];function rM(n,e,t){let[i,r,s]=gn.local,o=Math.floor(e.id/_e.cols),a=230/(_e.separation+2*_e.thickness),c=_e.bend+_e.separation,l=m=>300+a*(m-e.z),u=m=>285-a*(m-e.y),d=(m,h,w)=>{let M=(S,P)=>{n.beginPath();for(let C of[m,m+_e.thickness]){let A=Array.from({length:121},(U,H)=>S+(P-S)*(C===m?H:120-H)/120);for(let U of A)n.lineTo(l(C*Math.sin(U)),u(C*Math.cos(U)-_e.bend))}n.closePath(),n.fill()};n.fillStyle=w,M(-_e.edge,_e.edge),n.fillStyle="#efe5cd";for(let[S,P]of h)M(S,P)},f=_e.rowsAt.flatMap((m,h)=>_e.cells[h*_e.cols+e.col].windows.length?[[m.lo,m.hi]]:[]);d(_e.bend,f,"#223535"),d(c,_e.rowsAt.flatMap((m,h)=>_e.cells[h*_e.cols+e.col].windows.map(w=>[w.lo,w.hi])),"#223535");let p=t.open?_e.separation*1.35:t.end,g=s/Math.max(1e-4,r),v=t.open?-_e.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+g*v),u(e.y+v)),n.lineTo(l(e.z+g*p),u(e.y+p)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(gn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+_e.separation+" mm entre l\xE1minas",O("block").textContent=cn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Gd(){if(!vn||!Vl())return;let n=O("cut").getContext("2d"),e=Vl(),t=_e.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),pt){let o=br(_e,e,gn.local);if(_e.curved)return rM(n,e,o);n.fillStyle="#223535";let a=560/_e.pitch;for(let[c,l]of[[265,_e.front],[60,_e.back]]){n.fillRect(20,c,560,12),n.save(),n.fillStyle="#efe5cd";for(let u of l)e.x+_e.length/2>=u.x&&e.x+_e.length/2<=u.x+u.w&&Math.abs(u.y+u.h/2-_e.height/2-e.z)<_e.pitch/2&&n.fillRect(300+a*(u.y-_e.height/2-e.z),c,u.h*a,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+a*o.end*gn.local[2]/Math.max(1e-4,gn.local[1]),277-217*o.end/_e.separation),n.lineWidth=4,n.strokeStyle=o.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(gn.alt<=0?"Noche":o.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+_e.separation+" mm",O("block").textContent=cn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";let r=_e.columns[e.col];if(r.walls){n.fillRect(-t,0,2*t,t),n.beginPath();for(let o of r.walls)o.forEach(([a,c],l)=>l?n.lineTo(a,c):n.moveTo(a,c)),n.closePath();n.fillStyle="#263437",n.fill()}else for(let{z:o,slope:a}of r.cuts)n.beginPath(),n.moveTo(o-_e.width/2,0),n.lineTo(o+_e.width/2,0),n.lineTo(o+_e.width/2+a*t,t),n.lineTo(o-_e.width/2+a*t,t),n.fill();n.restore();let s=br(_e,e,gn.local);n.lineWidth=3/i,n.strokeStyle=s.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+s.end*gn.local[2]/Math.max(gn.local[1],1e-8),s.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),O("probe").textContent=gn.alt<=0?"Noche":(s.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+s.end.toFixed(2)+" mm",O("block").textContent=cn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}O("block").onclick=()=>{Vl()&&(cn=cn>=0?-1:Vl().id,Nn(!1))};O("date").onchange=()=>Nn(!1);pm("main").onchange=n=>{if(n.target.closest("aside")){if(n.target.id==="shape"&&(Yd(),$d()),n.target.id==="reading"){let e=n.target.value==="back";if(O("sheen").value=e?"Transl\xFAcido":"Mate",+O("wall").value==(e?1.5:1)&&(O("wall").value=e?1:1.5),e&&!["Cer\xE1mica","Resina blanca",zr].includes(O("surface").value)&&(O("surface").value="Cer\xE1mica"),O("art").value){O("art").value="",Nn(!1).then(()=>{vn&&O("applyArt").click()});return}}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&_t==="digital"){let e=(ot("count")-1)*Ii/2;O("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(O("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(O("city").value="Personalizada"),["row","col"].includes(n.target.id))return Gd();["count","center","interval","font"].includes(n.target.id)&&(cn=-1),Nn(["count","center","interval","program"].includes(n.target.id))}}};O("align").onclick=()=>{O("tracking").value="auto",Nn(!1)};O("auto").onclick=async()=>{if(Zn(),O("lockW").value==="yes"){O("notice").textContent="Libera la ranura para optimizar.";return}let n=++hn,e=sn(O("date").value),t=Math.min(6,_e.pitch*.89,_e.pitch-ot("webMin"),_e.radius*Math.tan(Ii*Math.PI/720)*1.32),i=-1/0,r=_e.width;O("auto").disabled=!0,O("audit").disabled=!0,O("fit").disabled=!0;let s=Math.max(1,Math.ceil((kt[kt.length-1]-kt[0])*_e.cells.length*kt.length/18e4));for(let o=4;o<=13;o++){if(O("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==hn)return;let a={..._e,width:Math.max(.05,o*t/13)},c=0,l=new Set(Wr().times);for(let d=kt[0];d<=kt[kt.length-1];d+=s)l.add(d);let u=Ct.point?Ct.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:f}of u){let p=vi(a,si(d,f),vo(d,f),!0);c+=(kt.includes(d)?3:1)*((Cs(p)?1:0)+p.signal*.1-p.leak*.25)}c>i&&(i=c,r=a.width)}O("width").value=r.toFixed(3),await Nn(!1),!(!vn||hn!==n+1)&&(O("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};O("minute").oninput=n=>{Zn(),fi(+n.target.value,!0),clearTimeout(Qo),Qo=setTimeout(()=>fi(Wn),160)};O("play").onclick=()=>{if(ii("explode",!1),clearTimeout(Qo),Bl){Zn(),fi(Wn);return}Wn>=Wt.end&&fi(Wt.start,!0),O("play").textContent="\u2161 Pausa";let n=performance.now(),e=Wn>=Wt.end?Wt.start:Wn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ot("speed"),n=i,e>=Wt.end){Zn(),fi(Wt.end);return}Math.floor(e)!==Wn&&fi(Math.floor(e),!0),Bl=setTimeout(t,32)}t()};O("scene").addEventListener("pointerdown",xo);document.addEventListener("visibilitychange",()=>{document.hidden&&(Zn(),xo())});function qr(n){Vi=n;for(let e of["sceneView","shadow","sun","detail","flat"])ii(e,(e==="sceneView"?"scene":e)===Vi);n!=="scene"&&(xo(),ii("explode",!1),ii("rays",!1)),wn.state.home(),fi(Wn)}O("flat").onclick=()=>qr("flat");O("follow").onclick=()=>{ii("follow",!bs("follow")),wn.state.auto=!0,fi(Wn)};O("sceneView").onclick=()=>qr("scene");O("detail").onclick=()=>qr("detail");O("shadow").onclick=()=>qr("shadow");O("sun").onclick=()=>qr("sun");for(let n of["rays","explode"])O(n).onclick=()=>{Zn();let e=bs(n);Vi!=="scene"&&qr("scene"),ii(n,!e),ii(n==="rays"?"explode":"rays",!1),fi(Wn)};O("spin").onclick=()=>{if(zl)return xo();Vi!=="scene"&&qr("scene"),ii("spin",!0);function n(){wn.state.auto=!1,wn.state.yaw+=.009,wn.draw(),zl=requestAnimationFrame(n)}n()};O("reset").onclick=()=>{xo(),ii("explode",!1),ii("rays",!1),qr("scene")};for(let n of["minus","plus"])O(n).onclick=()=>{wn.state.cancelCamera(),wn.state.magnify=Math.max(.32,Math.min(8,wn.state.magnify*(n==="plus"?1.25:.8))),wn.draw()};O("audit").onclick=async()=>{if(Ct.point){let d=0,f=++hn;for(let[p,g]of Ct.slots.entries()){if(await new Promise(m=>setTimeout(m,0)),hn!==f)return;let v=si(g.t,g.delta);v.alt>0&&Cs(vi(_e,v,p,!0))&&d++}O("report").textContent=d+" de "+Ct.slots.length+" fechas con lectura clara";return}let n=++hn,e=+O("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=Cs,r=Wr().times,s=[],o=0,a=0,c=0;O("audit").disabled=!0,O("auto").disabled=!0,O("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(O("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==hn))return;let f=sn(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(vi(_e,si(Hi,f),vo(Hi,f),!1))&&o++}let u=sn(O("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(O("report").textContent="Comprobando "+Mn(d),await l(),n!==hn))return;let f=i(vi(_e,si(d,u),vo(d,u),!0));f||a++,r.includes(d)&&(f?c++:s.push(Mn(d)))}O("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",O("audit").disabled=!1,O("auto").disabled=!1,O("fit").disabled=!1};function Hr(n,e,t="gnomon"){if(!vn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:_t,planar:pt,releases:Wi})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(pt?"sunplanar-":"sun")+_t+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}O("help").onclick=()=>{Zn(),location.href=new URL("guia.html?instrument="+_t+(pt?"&family=planar":""),Gl)};O("export").onclick=()=>O("files").showModal();O("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!vn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return O("save").click();if(e==="png")return wn.draw(),(Vi==="flat"?wn.surface:O("scene")).toBlob(r=>Hr(e,r));if(pt&&["stl","step","svg"].includes(e)){let r=O("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Hr(e,da(_e,r),s);let o=ua(_e,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Hr(e,(e==="step"?es:Di)(o),s)}if(e==="step"&&Li.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<Li.points.length;r+=3)t.push(Array.from(Li.points.subarray(r,r+3)));for(let r=0;r<Li.indices.length;r+=3)i.push(Array.from(Li.indices.subarray(r,r+3)));if(e==="openscad")return Hr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Hr(e,(e==="step"?es:Di)({vertices:t,faces:i}))};var sM=ri.project({panel:O("project"),here:()=>({family:pt?"planar":"digital",mode:_t}),save:()=>({mode:_t,planar:pt,version:3,releases:Wi,values:ws(),blocked:cn}),restore:()=>O("defaults").click(),async open(n){let e=ws(),t=cn;try{if(n.mode!==_t||n.version!==2&&!!n.planar!==pt||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(Zi(hi),n.version===2&&(pt?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):n.values.width=String(_t==="poem"?hi.width:+(hi.width/1.5).toFixed(3))),n.values.designDelta||(O("designDelta").value=0),Zi(vm(n.values)),cn=Number.isInteger(n.blocked)?n.blocked:-1,ta(),await Nn(),!vn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw Zi(e),cn=t,ta(),await Nn(),i}}});O("defaults").onclick=()=>{Zn(),Gr.pause(),Si.profile(_t,pt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(t=>O(t)).map(t=>[t,O(t).value])),e=O("shape").value;Zi(hi),O("shape").value=e,pt&&Yd(),Zi(n),bs("pan")&&O("pan").click(),cn=-1,ta(),Nn(),O("reset").click()};O("tone").addEventListener("click",()=>{vn&&Hl()});var oM={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},bm=(n,e)=>Ct.point?vo(n,e):n<kt[0]||n>kt[kt.length-1]+(Ji()?360:0)?-1:vo(n,e);function Hl(){let n=O("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Wt.start)/Math.max(1,Wt.end-Wt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(kt[0]),0,s(kt[kt.length-1]+(Ji()?360:0))-s(kt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,f]of qd)t.fillStyle=a[d],t.fillRect(s(c),109,Math.ceil(s(c+f)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+f)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+f)-s(c)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(Mn(c),s(c),145);Number.isFinite(Wn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Wn)),0,3,118))}async function aM(n){let e=sn(O("date").value),t=Math.max(1,Math.ceil((Wt.end-Wt.start)/350));O("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Wr().times.filter(a=>a>=Wt.start&&a<=Wt.end),Wt.end])];for(let a=Wt.start;a<Wt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,c)=>a-c),s=0,o=performance.now();for(let[a,c]of r.entries()){if(n!==Jo)return;let l=si(c,e),u=bm(c,e),d=vi(_e,l,u,!1),f=Qi(l,d,u>=0);qd.push([c,d.signal,d.leak,f,(r[a+1]??c+1)-c]),f==="clear"&&s++,performance.now()-o>14&&(Hl(),await new Promise(p=>setTimeout(p,10)),o=performance.now())}n===Jo&&(Hl(),O("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}O("curve").onclick=n=>{if(!vn)return;Zn();let e=n.target.getBoundingClientRect();fi(Wt.start+(Wt.end-Wt.start)*(n.clientX-e.left)/e.width)};O("six").hidden=_t!=="digital";O("six").onclick=()=>{O("program").value="custom",O("center").value="13:00",O("count").value=1+360/parseInt(O("interval").value),cn=-1,O("lockW").value!=="yes"&&(O("width").value=(.66*ot("diam")/30).toFixed(3)),O("designDelta").value=sn(O("date").value).toFixed(2),O("align").click()};O("fit").onclick=async()=>{if(!vn)return;if(Ct.point||_s().type!=="clock"||Object.keys(_s().art).length||O("lockW").value==="yes"){O("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Ji()||O("resolution").value!=="native"||ot("webMin")){O("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Zn();let n=++hn,e=sn(O("date").value),t=(kt[kt.length-1]-kt[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];O("fit").disabled=!0,O("auto").disabled=O("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(l,u)=>Hi-t+u*o),c=Wd(a);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(O("lockD").value==="yes"?[ot("diam")]:[18,24,30,40,ot("diam")])]){let u=ic(c,l/2,.5,o,!1,cn);lc(u,ot("designDelta"),o);let d=ot("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let f of O("lockW").value==="yes"?[ot("width")]:[.32,.48,.66,.72,1.05]){if(f>=u.pitch*.9)continue;u.width=f;let p=0,g=0,v=Math.ceil(a.length/13),m=0;for(let h=0;h<a.length;h+=v){let w=vi(u,si(a[h],e),h,!1),M=Cs(w);if(M&&g++,p+=Number(M)+w.signal*.3-w.leak*.45,m++,h+1<a.length){let S=vi(u,si(a[h]+o*.35,e),h,!1);p+=.2*S.signal-.15*S.leak}}p=p/m-.003*l-.003*o,s.push({score:p,diameter:l,width:f,interval:o,count:a.length,clear:g,n:m,base:{...u},seq:a})}if(O("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+o+" min\u2026",await new Promise(f=>setTimeout(f,0)),n!==hn)return}}}for(let o of s.sort((a,c)=>c.score-a.score).slice(0,4)){let a=0;for(let[l,u]of o.seq.entries()){let d=vi(o.base,si(u,e),l,!0);if(Cs(d)&&a++,l%3===0&&(O("notice").textContent="Validando finalistas \xB7 "+Mn(u),await new Promise(f=>setTimeout(f,0)),n!==hn))return}let c=o.score+2*a/o.count;(!r||c>r.score)&&(r={...o,score:c,clear:a,n:o.count})}if(!r){O("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}O("diam").value=r.diameter,O("width").value=r.width,O("count").value=r.count,O("interval").value=r.interval+" min",Xd({..._s(),n:r.count,step:r.interval,preset:"custom"}),Gr.recover(_s()),await Nn(!1),O("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{vn&&(O("fit").disabled=O("audit").disabled=O("auto").disabled=!1)}};tm({refresh:()=>Nn(!1),save:Hr,viewer:wn,get:()=>({m:_e,times:kt,position:n=>si(n,sn(O("date").value)),token:hn}),stop:Zn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=O(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=hn;Si.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===hn&&await t(i)}finally{r===hn&&Si.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=O(n).onclick;e&&(O(n).onclick=async t=>{Si.busy(O(n).title||O(n).textContent);try{await e(t)}finally{Ms||Si.idle()}})}O("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');O("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');O("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Yd(){let[n,e]=zd()?[["6","0.36"],["7.5","0.45"]]:[["7.5","0.45"],["6","0.36"]];_t==="digital"&&+O("separation").value==+n[0]&&+O("width").value==+n[1]&&([O("separation").value,O("width").value]=e)}function lM(){if(!pt||wi)return;let n=tc(O("shape").value),e="#planar/"+_t+"/"+n.id,t=document.querySelector("h1.instrument .modeOpen");location.hash!==e&&history.replaceState(null,"",e);let i=ri.program(_t)+" \xB7 "+n.id;if(!t||t.title===i)return;ri.face(t,_t,i),t.firstElementChild.outerHTML=ec(n);let r=document.createElement("small");r.textContent=n.id,t.children[1].replaceChildren(ri.program(_t),r),t.id="chooseSheets",t.title=i,t.setAttribute("aria-label","Modo \xB7 "+i)}var cM=fh({$:O,go:(n,e)=>location.hash=ri.hash("planar",n)+"/"+e});document.addEventListener("click",n=>{!pt||!n.target.closest?.("h1.instrument .modeOpen")||(n.preventDefault(),n.stopPropagation(),cM.show_())},!0);var uM={full:"Cada estado desaparece antes del siguiente.",partial:"La luz baja entre estados sin llegar a apagarse.",continuous:"Los puntos comunes siguen encendidos en el cambio."};function dM(){O("handoverBox").hidden=pt||!!Ct?.point,O("handoverNote").textContent=uM[O("handover").value]+(_e?.partitions?" "+_e.partitions+" paredes interiores, "+_e.slivers+" de menos de 0,4 mm.":"")}function $d(){setTimeout(lM),O("arcLabel").hidden=!zd(),O("sheetLabel").previousElementSibling.textContent=pt?zd()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Mm(){Si.profile(_t,pt),O("sheetLabel").hidden=O("laser").hidden=!pt,O("files").querySelector("h2").textContent=pt?"Exportar SunPlanar":"Exportar gnomon",$d(),O("formats").nextElementSibling.hidden=pt,O("transfer").textContent="Copiar a "+(pt?"SunDigital":"SunPlanar"),O("generate").textContent=pt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",O("width").closest("label").firstChild.textContent=pt?"Abertura \xB7 mm":"Ranura \xB7 mm",O("six").hidden=pt||_t!=="digital"}var Zo,wi;O("transfer").onclick=()=>{try{let n=pt?"digital":"planar",e=(pt?"":"planar.")+_t,t=Gr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Zo={dest:n,mode:_t,draft:t},location.hash=ri.hash(n,_t)}catch(n){O("pending").textContent=n.message}};function wm(){let n=ri.route();++hn,++Jo,Zn(),xo(),Gr.pause(),clearTimeout(Qo),jd(),Si.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(wi)return;wi=document.createElement("iframe"),wi.title="SunRing",wi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",wi.src="/sunring-design/?v="+encodeURIComponent(Wi.ring),document.body.append(wi);return}if(wi){wi.remove(),wi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(_t=n.mode,pt=n.family==="planar",cn=-1,Nl=null,Vd="",Li=null,_e=null,vn=!1,xm(),cn=ym(),Mm(),Gr.profile(gm()),ta(!0),Zo?.dest===n.family&&Zo.mode===_t)try{Gr.loadDraft(Zo.draft),O("sequence").open=!0,O("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){O("pending").textContent=e.message}Zo=null,O("reset").click(),ea("Preparando "+ri.label(n.family)+"\u2026"),Nn()}addEventListener("message",n=>{if(n.origin!==location.origin||!wi||n.source!==wi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=ri.hash(e,ri.last(e)))});addEventListener("hashchange",wm);Mm();Fl.family==="ring"&&(history.replaceState(null,"","#ring"),wm());ea("Preparando geometr\xEDa\u2026");nm({locateFile:()=>new URL("geometry.wasm",Gl).href}).then(n=>{Ko=n,Ko.setup(),wi||Promise.resolve(Nn()).then(()=>sM.resume())}).catch(n=>{ea("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
