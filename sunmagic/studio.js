(()=>{var Cg=Object.create;var Jl=Object.defineProperty;var Rg=Object.getOwnPropertyDescriptor;var Pg=Object.getOwnPropertyNames;var Ig=Object.getPrototypeOf,Lg=Object.prototype.hasOwnProperty;var Dg=(n,e,t)=>e in n?Jl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ng=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Es=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ug=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Pg(e))!Lg.call(n,r)&&r!==t&&Jl(n,r,{get:()=>e[r],enumerable:!(i=Rg(e,r))||i.enumerable});return n};var lh=(n,e,t)=>(t=n!=null?Cg(Ig(n)):{},Ug(e||!n||!n.__esModule?Jl(t,"default",{value:n,enumerable:!0}):t,n));var ch=(n,e,t)=>Dg(n,typeof e!="symbol"?e+"":e,t);var xc=Es(Mr=>{"use strict";Object.defineProperty(Mr,"__esModule",{value:!0});Mr.loop=Mr.conditional=Mr.parse=void 0;var c0=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};Mr.parse=c0;var u0=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};Mr.conditional=u0;var d0=function(e,t){return function(i,r,s,o){for(var a=[],c=i.pos;t(i,r,s);){var l={};if(o(i,e,r,l),i.pos===c)break;c=i.pos,a.push(l)}return a}};Mr.loop=d0});var yc=Es(yn=>{"use strict";Object.defineProperty(yn,"__esModule",{value:!0});yn.readBits=yn.readArray=yn.readUnsigned=yn.readString=yn.peekBytes=yn.readBytes=yn.peekByte=yn.readByte=yn.buildStream=void 0;var h0=function(e){return{data:e,pos:0}};yn.buildStream=h0;var Fh=function(){return function(e){return e.data[e.pos++]}};yn.readByte=Fh;var f0=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};yn.peekByte=f0;var pa=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};yn.readBytes=pa;var p0=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};yn.peekBytes=p0;var m0=function(e){return function(t){return Array.from(pa(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};yn.readString=m0;var g0=function(e){return function(t){var i=pa(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};yn.readUnsigned=g0;var v0=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=pa(e),c=new Array(o),l=0;l<o;l++)c[l]=a(i);return c}};yn.readArray=v0;var x0=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},y0=function(e){return function(t){for(var i=Fh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=x0(r,c.index,c.length):o[a]=r[c.index],o},{})}};yn.readBits=y0});var Oh=Es(ga=>{"use strict";Object.defineProperty(ga,"__esModule",{value:!0});ga.default=void 0;var wr=xc(),Ut=yc(),ma={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Ut.readByte)()(e);o!==t&&o;o=(0,Ut.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Ut.readBytes)(a)(e)),s+=a;break}i.push((0,Ut.readBytes)(o)(e)),s+=o}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},_0=(0,wr.conditional)({gce:[{codes:(0,Ut.readBytes)(2)},{byteSize:(0,Ut.readByte)()},{extras:(0,Ut.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Ut.readUnsigned)(!0)},{transparentColorIndex:(0,Ut.readByte)()},{terminator:(0,Ut.readByte)()}]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),b0=(0,wr.conditional)({image:[{code:(0,Ut.readByte)()},{descriptor:[{left:(0,Ut.readUnsigned)(!0)},{top:(0,Ut.readUnsigned)(!0)},{width:(0,Ut.readUnsigned)(!0)},{height:(0,Ut.readUnsigned)(!0)},{lct:(0,Ut.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,wr.conditional)({lct:(0,Ut.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Ut.readByte)()},ma]}]},function(n){return(0,Ut.peekByte)()(n)===44}),M0=(0,wr.conditional)({text:[{codes:(0,Ut.readBytes)(2)},{blockSize:(0,Ut.readByte)()},{preData:function(e,t,i){return(0,Ut.readBytes)(i.text.blockSize)(e)}},ma]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),w0=(0,wr.conditional)({application:[{codes:(0,Ut.readBytes)(2)},{blockSize:(0,Ut.readByte)()},{id:function(e,t,i){return(0,Ut.readString)(i.blockSize)(e)}},ma]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),S0=(0,wr.conditional)({comment:[{codes:(0,Ut.readBytes)(2)},ma]},function(n){var e=(0,Ut.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),E0=[{header:[{signature:(0,Ut.readString)(3)},{version:(0,Ut.readString)(3)}]},{lsd:[{width:(0,Ut.readUnsigned)(!0)},{height:(0,Ut.readUnsigned)(!0)},{gct:(0,Ut.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Ut.readByte)()},{pixelAspectRatio:(0,Ut.readByte)()}]},(0,wr.conditional)({gct:(0,Ut.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,wr.loop)([_0,w0,S0,b0,M0],function(n){var e=(0,Ut.peekByte)()(n);return e===33||e===44})}],A0=E0;ga.default=A0});var Bh=Es(va=>{"use strict";Object.defineProperty(va,"__esModule",{value:!0});va.deinterlace=void 0;var T0=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(f,p){var m=e.slice(p*t,(p+1)*t);i.splice.apply(i,[f*t,t].concat(m))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<r;u+=a[l])s(u,c),c++;return i};va.deinterlace=T0});var zh=Es(xa=>{"use strict";Object.defineProperty(xa,"__esModule",{value:!0});xa.lzw=void 0;var C0=function(e,t,i){var r=4096,s=-1,o=i,a,c,l,u,d,f,p,C,m,v,I,g,k,G,M,b,h=new Array(i),w=new Array(r),_=new Array(r),A=new Array(r+1);for(g=e,c=1<<g,d=c+1,a=c+2,p=s,u=g+1,l=(1<<u)-1,m=0;m<c;m++)w[m]=0,_[m]=m;var I,C,T,k,G,b,M;for(I=C=T=k=G=b=M=0,v=0;v<o;){if(G===0){if(C<u){I+=t[M]<<C,C+=8,M++;continue}if(m=I&l,I>>=u,C-=u,m>a||m==d)break;if(m==c){u=g+1,l=(1<<u)-1,a=c+2,p=s;continue}if(p==s){A[G++]=_[m],p=m,k=m;continue}for(f=m,m==a&&(A[G++]=k,m=p);m>c;)A[G++]=_[m],m=w[m];k=_[m]&255,A[G++]=k,a<r&&(w[a]=p,_[a]=k,a++,(a&l)===0&&a<r&&(u++,l+=a)),p=f}G--,h[b++]=A[G],v++}for(v=b;v<o;v++)h[v]=0;return h};xa.lzw=C0});var Hh=Es(Sr=>{"use strict";Object.defineProperty(Sr,"__esModule",{value:!0});Sr.decompressFrames=Sr.decompressFrame=Sr.parseGIF=void 0;var R0=N0(Oh()),P0=xc(),I0=yc(),L0=Bh(),D0=zh();function N0(n){return n&&n.__esModule?n:{default:n}}var U0=function(e){var t=new Uint8Array(e);return(0,P0.parse)((0,I0.buildStream)(t),R0.default)};Sr.parseGIF=U0;var k0=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Vh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,D0.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,L0.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=k0(a)),a};Sr.decompressFrame=Vh;var F0=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Vh(i,e.gct,t)})};Sr.decompressFrames=F0});var kg={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},Fg={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function Kl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&Fg[r],o=s?5:3,a=s||kg[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,c=>Array.from({length:o},(l,u)=>+c>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function uh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,c)=>n[o-r]?.[c-i]||0))}var Ql=(n,e,t)=>'<svg aria-hidden="true" viewBox="0 0 '+n+'" fill="none" stroke="currentColor" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+e+'"/></svg>',ec=n=>Ql("60 44",n.path,2.5);function dh({title:n,items:e,selected:t,list:i,current:r,nameOf:s,choose:o}){let a=SunIdentity.chooser(n,e,v=>o(v)),c=a.querySelector(".menuBar strong"),l=a.querySelector(".menuGrid"),u=a.fill,d=v=>e().find(g=>g.key===v),f=document.createElement("button");f.type="button",f.className="menuBack",f.hidden=!0,f.setAttribute("aria-label","Volver al principio"),f.innerHTML=Ql("24 24","M15 5l-7 7 7 7",2),c.before(f);function p(v){a.style.removeProperty("--cards"),c.textContent=n,f.hidden=!0,u(t());for(let g of l.children){let h=g.dataset.model,w=i(h),_=d(h);w.length&&(g.classList.add("family"),g.setAttribute("aria-label",_.name+". "+(_.text?_.text+". ":"")+w.length+" versiones"),g.querySelector("strong").insertAdjacentHTML("beforeend",Ql("24 24","M9 5l7 7-7 7",2.2)),g.onclick=()=>m(h))}a.scrollTop=0,(v?l.querySelector('[data-model="'+v+'"]'):l.querySelector("[aria-pressed=true]"))?.focus()}function m(v){let g=t()===v?r(v):null;a.style.setProperty("--cards",i(v).length),c.textContent=d(v).name,f.hidden=!1,f.onclick=()=>p(v),l.replaceChildren(...i(v).map(h=>{let w=document.createElement("button"),_=document.createElement("i"),A=document.createElement("span"),I=document.createElement("strong"),C=document.createElement("small"),T=s(h);return w.type="button",w.dataset.version=h.id,w.setAttribute("aria-pressed",String(h===g)),_.innerHTML=ec(h),I.textContent=T[0].toUpperCase()+T.slice(1),C.textContent=h.text,A.append(I,C),w.append(_,A),w.onclick=()=>{a.close(),h!==g&&o(v,h.id)},w})),a.scrollTop=0,(l.querySelector("[aria-pressed=true]")||l.firstElementChild).focus()}return a.show_=()=>{a.showModal(),p()},a}var ra=[{id:"planas",value:"flat",text:"Dos chapas rectas. Las m\xE1s f\xE1ciles de cortar y montar.",path:"M14 6L34 14V40L14 32ZM28 2L48 10V36L34 30.4"},{id:"curvas",value:"curved",text:"Dos arcos con el mismo eje, abombados hacia el Sol.",path:"M10 8Q30 0 38 12V40Q30 28 10 36ZM22 3.6Q42 -3 50 9V37Q46 31 38 29"}],tc=n=>ra.find(e=>e.value===n)||ra[0],hh=n=>ra.find(e=>e.id===n.split("/")[2])?.value;function fh({$:n,go:e}){let t=dh({title:"SunPlanar \xB7 Elige modalidad",items:()=>[...n("variant").options].map(i=>({key:i.value,name:i.text})),selected:()=>n("variant").value,list:()=>ra,current:()=>tc(n("shape").value),nameOf:i=>i.id,choose:e});return t.id="sheetList",t}var yr=Math.PI/180,{sin:wo,cos:So,tan:Og,sqrt:ph,abs:nc,min:As,max:_r}=Math;function sa(n,e,t){let i=t*yr,r=So(i),s=wo(i),o=(e+1)%3,a=(e+2)%3,c=[...n];return c[o]=r*n[o]-s*n[a],c[a]=s*n[o]+r*n[a],c}function Zr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,c=e*yr,l=sa(sa([wo(c),So(c),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=p=>u.reduce((m,[v,g])=>sa(m,v,g),p),f=p=>u.reduceRight((m,[v,g])=>sa(m,v,-g),p);return{world:l,forward:d,inverse:f,local:f(l),alt:Math.asin(As(1,_r(-1,l[1])))/yr}}function ic(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(m=>m.length!==o||m.some(v=>v.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/o,l=c*.96,u=l*.85,d=a*l+e*.44,f=Array.from({length:a},(m,v)=>({x:(v-(a-1)/2)*l,cuts:[]})),p=[];for(let m=0;m<o;m++)for(let v=0;v<a;v++){let g=f[v],h=(m-(o-1)/2)*c,w=m*a+v;p.push({id:w,x:g.x,z:h,col:v}),w!==s&&n.forEach((_,A)=>{_[m][v]&&g.cuts.push({z:h,slope:Og((A-(n.length-1)/2)*(r?23.44:-i/4)*yr),id:w,k:A})})}return{rows:o,cols:a,columns:f,cells:p,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function rc(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,c=(ph((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return Bg(n,e.x+i,a,s,o,c);let l=nc(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/nc(s),u=n.columns[e.col].walls;if(u){let[m]=sc(u,a,o),v=As(c,l,m?_r(0,m[0]):1/0);return{open:v>=c-1e-6,end:v}}let d=0,f=[];for(let m of n.columns[e.col].cuts){let v=o-m.slope,g=m.z-a-n.width/2,h=g+n.width;if(nc(v)<1e-10){g<=0&&h>=0&&f.push([0,c]);continue}let w=As(g/v,h/v),_=_r(g/v,h/v);_>=0&&w<=c&&f.push([w,_])}f.sort((m,v)=>m[0]-v[0]);for(let[m,v]of f)if(m>d+1e-8||(d=_r(d,v),d>=c))break;let p=As(c,l,d);return{open:p>=c-1e-8,end:p}}function Bg(n,e,t,i,r,s){let o=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,f=i-l.axialSlope,p=r-l.slope,m=c.x-e,v=l.z-t;if(Math.abs(f)<1e-10){if(Math.abs(m)>n.slot/2)continue}else{let g=m/f,h=n.slot/2/Math.abs(f);if(u=_r(u,g-h),d=As(d,g+h),u>d)continue}if(Math.abs(p)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let g=v/p,h=n.width/2/Math.abs(p);if(u=_r(u,g-h),d=As(d,g+h),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((c,l)=>c[0]-l[0]);let a=0;for(let[c,l]of o){if(c>a+1e-8)break;a=_r(a,l)}return{open:a>=s-1e-8,end:a}}function mh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Jr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*yr)*ph(l/e);return n.map((f,p)=>f+d*(o[p]*So(u)+a[p]*wo(u)))})}function gh(n,e,t,i=!0){let r=Jr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(p=>{let m=0;if(e.alt>0)for(let g of r)for(let[h,w]of s)rc(n,p,g,h*n.slot,w*n.width).open&&m++;let v=m/(r.length*s.length);return d[p.id]?(o++,a+=v,v<.25&&l++):(c=_r(c,v),v>=.25&&u++),v}),signal:a/(o||1),leak:c,ghosts:u,lost:l}}function sc(n,e,t){let i=[];for(let s of n)for(let o=0,a=s.length;o<a;o++){let[c,l]=s[o],[u,d]=s[o+1===a?0:o+1],f=c-e-t*l,p=u-e-t*d;f>0!=p>0&&i.push(l+(d-l)*f/(f-p))}i.sort((s,o)=>s-o);let r=[];for(let s=0;s+1<i.length;s+=2)i[s+1]-i[s]>1e-6&&r.push([i[s],i[s+1]]);return r}function vh(n,e){let t=n*yr,i=e*yr,r=wo(t)*wo(i),s=So(t)*So(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/yr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function Qi(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}var zg=n=>n.map(e=>e.map(([t,i])=>[i,t])),Vg=(n,e)=>sc(zg(n),e,0);function Hg(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let f=n.radius*d/17,p=Math.sqrt(n.radius**2-f**2);if(u.walls){for(let[v,g]of Vg(u.walls,f).slice(1,-1))l++,g-v<e-1e-8&&c++;continue}let m=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*f)<=n.slot/2).map(v=>v.z+f*v.slope).filter(v=>Math.abs(v)<p+n.width/2).sort((v,g)=>v-g);for(let v=1;v<m.length;v++){let g=m[v]-m[v-1]-n.width;g>1e-6&&(l++,g<e-1e-8&&c++)}}return c&&o.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:c,axial:i,transverse:r,detail:s}}function xh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function yh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=Hg(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=a+". "+c}var Wi={magic:"0.30.0",dial:"0.18.0",digital:"0.20.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.18.0",engine:"0.11.0",custom:"0.8.0",planar:"0.20.0",shadow:"0.10.0"};var Nt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',Rt=n=>'<path d="'+n+'"/>',Eo=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',Cn={place:Rt("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+Eo(146,34,5)+Nt("M214 14L156 31"),hours:Rt("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Nt("M74 50V33",!1)+Nt("M194 50L208 38"),file:Rt("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Nt("M148 50H196M184 38L196 50 184 62"),library:Rt("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Nt("M136 50H186M174 38L186 50 174 62")+Rt("M200 26V74"),matrix:Rt("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Nt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:Rt("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Nt("M66 10L122 50 178 90"),sequence:Rt("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Nt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:Rt("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Nt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:Rt("M38 80H230M38 80V16")+Nt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:Rt("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Nt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:Rt("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Nt("M84 66Q134 20 184 66")+Rt("M116 74H152"),mechanics:Rt("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Nt("M142 50H70M80 42L70 50 80 58"),channel:Rt("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Nt("M40 34L82 45 186 55 228 66"),warning:Rt("M88 14H122V86H88ZM132 14H166V86H132Z")+Nt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:Rt("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Nt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:Rt("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Nt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:Rt("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Nt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+Eo(134,50,8),axis:Rt("M50 84H218M134 84L190 18M134 84V22")+Nt("M134 40A44 44 0 0 1 162 51"),balance:Rt("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Nt("M134 18V82"),grating:Rt("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Nt("M40 30L77 40 177 66 232 80"),hanging:Rt("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Nt("M104 62Q134 78 164 54"),spindle:Rt("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Nt("M60 26L128 50"),prism:Rt("M102 16H166L196 84H72Z")+Nt("M96 2L134 16 126 84"),ticks:Rt("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Nt("M112 14L120 48"),band:Rt("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Nt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:Rt("M60 10L208 90")+Eo(134,50,12)+Nt("M92 34L112 44M156 56L176 66",!1),style:Rt("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Nt("M126 28L150 56"),dome:Rt("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Nt("M190 24L134 82 86 44"),height:Rt("M92 20H176V80H92Z")+Nt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:Rt("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Nt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:Rt("M56 12V88H216")+Nt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:Rt("M104 18H164V82H104Z")+Nt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:Rt("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Nt("M88 50H180"),silhouette:Rt("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Nt("M100 50H124M116 43L124 50 116 57"),lamp:Rt("M236 10V90M124 28Q88 56 132 72L146 36Z")+Eo(20,50,8)+Nt("M32 48L232 14M32 52L232 86"),pieces:Rt("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Nt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:Rt("M40 8H236M88 8V42M186 8V42")+Rt("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Nt("M128 66H148"),about:Rt("M42 84H226M134 84V36")+Eo(70,22,9)+Nt("M134 36L200 84")},Wg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),_h=(n,e)=>{let t=Wg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},bh={title:"Sol y ubicaci\xF3n",art:Cn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},qg=[[/^Secuenciador/,{art:Cn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:Cn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:Cn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:Cn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:Cn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:Cn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:Cn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:Cn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,bh],[/^Inspección/,{art:Cn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:Cn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],Xg={art:Cn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Paso entre horas","Qu\xE9 pasa entre una hora y la siguiente. Completo la apaga del todo y necesita m\xE1s paredes finas. Continuo deja encendidos los puntos comunes y vac\xEDa m\xE1s el interior."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},jg={art:Cn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando una ranura de la primera queda alineada con otra de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Alto de cada ranura. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Ancho de las l\xE1minas","Con m\xE1s ancho, las ranuras son m\xE1s largas y las cifras m\xE1s claras."],["L\xEDneas por fila","L\xEDneas de luz que dibujan cada fila de una cifra. Con m\xE1s, se lee mejor y la l\xE1mina es m\xE1s alta."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},Yg=[[/^Sol y aro/,{art:Cn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:Cn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:Cn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,bh]];function oc(n,e,t){return e==="ring"?Yg.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?axes:/^Instrumento/.test(n)?t?jg:Xg:qg.find(([i])=>i.test(n))?.[1]}var bM={title:"Simulaci\xF3n solar",art:Cn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},MM={title:"Equilibrio",art:Cn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},wM={title:"\xD3ptica y fabricaci\xF3n",art:Cn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var $g={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ht=n=>document.getElementById(n),Zg={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Mh=n=>Zg[n]||"Sun"+n[0].toUpperCase()+n.slice(1),Jg=`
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
`;function Kg(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector(":scope>aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector(":scope>aside").offsetWidth:t.offsetHeight;s.setAttribute("aria-valuemin",r?310:240),s.setAttribute("aria-valuenow",Math.round(c()));function l(d,f=!0){let p=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",p+"px"):t.style.setProperty("height",p+"px","important"),s.setAttribute("aria-valuenow",p),f&&localStorage.setItem(a,p)}let u=()=>{+localStorage.getItem(a)&&l(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let f=c(),p=r?d.clientX:d.clientY;s.onpointermove=m=>l(f+(r?p-m.clientX:m.clientY-p)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function ac(n,e,t,i){let r=n==="ring",s=ht(r?"stage":"viewport"),o=ht(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Jg})),Kg(document.querySelector(r?".workspace":"main"),s,r?s:o),ht("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){ht("follow")?.getAttribute("aria-pressed")==="true"&&ht("follow").click()}ht("pan").onclick=()=>{let S=ht("pan").getAttribute("aria-pressed")!=="true";ht("pan").setAttribute("aria-pressed",S),o.style.cursor=S?"move":"grab",ht("pan").title=S?"Volver a girar":"Desplazar vista",S&&(a(),r&&ht("turn")?.getAttribute("aria-pressed")==="true"&&ht("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=ht("infobox"),l=ht("working");l.querySelector("button").onclick=t;function u(S,E){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+E,c.querySelector("h2").textContent=S,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,f=S=>S.textContent.trim().replace(/^⚠\s*/,""),p=S=>S.parentNode.parentNode.closest("details");function m(){for(let S of document.querySelectorAll("aside summary,#orn summary")){if(S.querySelector(".infoBtn")||p(S))continue;let E=S.textContent.trim();S.append(SunIdentity.infoButton(E,()=>{let R=S.textContent.trim(),N=document.body.dataset.family==="planar",F=oc(R,n,N),$=[...S.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(U=>U!==S&&!U.parentNode.parentNode.closest("[hidden]")).map(U=>({title:f(U),...oc(U.textContent.trim(),n,N)})).filter(U=>U.lead);F&&SunIdentity.help({title:f(S),...F,rows:_h(F.rows,S.parentNode),more:$,link:["Manual de "+(N?"SunPlanar":Mh(n)),d]})}))}}m(),document.addEventListener("sections",m),new MutationObserver(m).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",S=>S.target.classList.add("modified"));let v=document.createElement("div");v.id="history",(r?document.querySelector(".left"):ht("render").parentElement).append(v);function g(S){v.replaceChildren();for(let E of["magic",...S?["planar"]:[],n,...r?[]:["engine"]]){let R=document.createElement("button"),N="read."+E,F=Mh(E)+" "+Wi[E];R.textContent=F+(localStorage.getItem(N)===Wi[E]?"":" \u2022"),R.onclick=()=>{localStorage.setItem(N,Wi[E]),R.textContent=F,u(F,"<p>"+(Wi[E]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+$g[E]+"</p><a href='"+new URL("changelog.html#"+E,e)+"'>Historial completo</a>")},v.append(R)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(S=>S.json()).then(S=>{if(S[n]!==Wi[n]){let E=document.createElement("button");E.textContent="Actualizar a "+S[n],E.onclick=()=>location.reload(),v.append(E)}}).catch(()=>{});let h=document.createElement("a");if(h.textContent="Cuaderno de uso \xB7 PDF",h.href=d+"#pdf",r?ht("outputs").before(h):ht("files").append(h),r)return;let w=S=>ht(S).closest("label");for(let S of["finish","lockD","lockW","tracking","trim","offset","lift"])w(S).hidden=!0;ht("dial").hidden=ht("align").hidden=!0;let _=document.createElement("div");_.className="pair",ht("matrix").querySelector("summary").after(_),_.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),_.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let A=!1,I=!1,C=1;function T(S,E){let R=document.createElement("button");R.className="lock",R.type="button";function N(){let F=E?ht(E).value==="yes":S==="lengthMm"?A:I;R.title=(F?"Desbloquear ":"Bloquear ")+(S==="mx"?"proporciones":w(S).firstChild.textContent),R.setAttribute("aria-label",R.title),R.setAttribute("aria-pressed",F);let $=S==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(F?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):F?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";R.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+$+'"/></svg>'}return R.onclick=F=>{F.preventDefault(),E?ht(E).value=ht(E).value==="yes"?"no":"yes":S==="lengthMm"?A=!A:(I=!I,C=+ht("mx").value/+ht("my").value),N(),E&&ht(E).dispatchEvent(new Event("change",{bubbles:!0}))},ht(S).before(R),N(),N}let k=[T("diam","lockD"),T("width","lockW"),T("lengthMm"),T("mx")];for(let S of["mx","my"])ht(S).addEventListener("change",()=>{I&&(S==="mx"?ht("my").value=Math.round(ht("mx").value/C):ht("mx").value=Math.round(ht("my").value*C))},!0);ht("lengthMm").onchange=()=>{A=!0,k[2]()},ht("ratio").step="any";let G=ht("align").parentElement;ht("matrix").append(G);for(let[S,E]of[["auto","\u2194"],["fit","\u2699"]]){let R=ht(S);R.hidden=!1,R.title=R.textContent,R.setAttribute("aria-label",R.title),R.textContent=E}document.querySelector("aside").prepend(ht("matrix"),ht("sequence"));let b=[ht("matrix"),ht("panel"),document.querySelector("#matrix")];b[2]=[...document.querySelectorAll("aside details")].find(S=>/Mecánica/.test(S.querySelector("summary")?.textContent))||b[0],b.forEach((S,E)=>{for(let R of["pointerenter","pointerleave"])S.addEventListener(R,()=>o.dispatchEvent(new CustomEvent("part",{detail:R==="pointerenter"?E:-1})))}),o.addEventListener("pick",S=>{let E=b[S.detail];E.open=!0,E.scrollIntoView({block:"nearest"}),E.classList.add("lit"),setTimeout(()=>E.classList.remove("lit"),1300)});let M;return{profile(S,E){n=S,d=new URL("guia.html?instrument="+n+(E?"&family=planar":""),e).href,h.href=d+"#pdf",g(E),I=A=!1;for(let R of["diam","ratio","lengthMm"])w(R).hidden=E;w("width").querySelector("button").hidden=E;for(let R of["coupon","fit","auto","reviewLimits"])ht(R).hidden=E;ht("plates").hidden=!E},dimensions(S){if(A){let E=+ht("diam").value,R=(ht("lengthMm").value-.22*E)*100*S.length/(S[0].length*E*.68*.96);if(R<45||R>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ht("ratio").value=R}},sync(S){k.forEach(E=>E()),ht("resolution").value==="native"&&(ht("mx").value=S.cols,ht("my").value=S.rows),ht("lengthMm").value=S.length.toFixed(5),ht("dimensions").textContent+=" \xB7 Paso "+S.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(S.pitch-S.width).toFixed(3)+" mm \xB7 Inclinaci\xF3n para la fecha "+(+ht("trim").value).toFixed(1).replace(".",",")+"\xB0"},busy(S,E=!0){l.querySelector("button").hidden=!E,clearInterval(M);let R=performance.now();l.hidden=!1;function N(){l.firstChild.textContent=S+" \xB7 "+((performance.now()-R)/1e3).toFixed(1)+" s"}N(),M=setInterval(N,200)},idle(){clearInterval(M),l.hidden=!0}}}if(ht("stage")&&ht("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0300",document.head.append(n);let e=ht("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}ac("ring",new URL("/sunmagic/",location.href))}var Ao=Math.PI/180,{sin:Kr,cos:oa,tan:CM,atan2:Qg,asin:e0,max:RM,min:PM,abs:IM}=Math;function t0(n){let e=n/864e5-10957.5,t=280.46+.9856474*e,i=(357.528+.9856003*e)*Ao,r=(t+1.915*Kr(i)+.02*Kr(2*i))*Ao,s=(23.439-4e-7*e)*Ao,o=Qg(oa(s)*Kr(r),oa(r))/Ao;return{dec:e0(Kr(s)*Kr(r))/Ao,equation:4*(((t-o+180)%360+360)%360-180)}}var n0=n=>t0(Date.parse(n+"T12:00Z")),sn=n=>n0(n).dec;function To(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*oa(a)-.032077*Kr(a)-.014615*oa(2*a)-.040849*Kr(2*a)),l=new Date(o+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}function Qr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function lc(n,e,t){let i=(n.frames.length-1)/2,r=Qr(e,i*t),s=n.frames.map((o,a)=>{let[c,l,u]=Zr(0,e,720+(a-i)*t,720,r).local;return u/l});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var i0={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function r0(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||i0[e]||""}var wh=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],Sh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Eh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,f=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",f),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function p([v,g,h,w]){if(h<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=v,e.value=(+h).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,l.replaceChildren();let _=r0(v,g,+w);_&&(s.value=_),u.textContent=_?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",f(),a()}if(!o.options.length)for(let v of[...wh.map(g=>g[0]),"Personalizada"])o.add(new Option(v,v));o.value="Personalizada",o.onchange=v=>{v.stopPropagation();let g=wh[o.selectedIndex];g&&p(g)};function m(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=c.firstChild;d=v.lastChild,f(),v.onclick=g=>{let h=new DOMPoint(g.clientX,g.clientY).matrixTransform(v.getScreenCTM().inverse());p(["","",Math.max(-90,Math.min(90,90-h.y)),Math.max(-180,Math.min(180,h.x-180))])},i.oninput=()=>{let g=Sh(i.value.trim());if(l.replaceChildren(),g.length<2)return;let h={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(_=>Sh(_[0]).startsWith(g)||h[_[0]]?.startsWith(g)).slice(0,6)){let _=document.createElement("button");_.type="button",_.textContent=w[0]+" \xB7 "+w[1],_.onclick=()=>p(w),l.append(_)}}}if(typeof coast<"u"&&typeof cities<"u")m();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{m(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return f}function cc(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function c(p,m){let v=p+","+m;return o.has(v)||(o.set(v,r.length),r.push([p,m,0],[p,m,t])),o.get(v)}let l=n[e],u=(p,m)=>p-m,d=[...new Set([0,n.height,...l.flatMap(p=>[p.y,p.y+p.h]),...i])].sort(u),f=d.map(p=>[0,...l.filter(m=>m.y<=p&&m.y+m.h>=p).flatMap(m=>[m.x,m.x+m.w]),n.length].sort(u));for(let p=1;p<d.length;p++){let m=d[p-1],v=d[p],g=[0,...l.filter(h=>h.y<=m&&h.y+h.h>=v).flatMap(h=>[h.x,h.x+h.w]),n.length].sort(u);for(let h=0;h<g.length;h+=2){let w=g[h],_=g[h+1],A=T=>f[T].filter(k=>k>=w&&k<=_).map(k=>c(k,d[T])),I=[...A(p-1),...A(p).reverse()],C=c((w+_)/2,(m+v)/2);I.forEach((T,k)=>{let G=I[(k+1)%I.length];s.push([G,T,C],[T+1,G+1,C+1]),a.delete(G+","+T)||a.set(T+","+G,[T,G])})}}for(let[p,m]of a.values())s.push([p,m,m+1],[p,m+1,p+1]);return{vertices:r,faces:s}}function Di({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,c]=s.map(p=>n[p]),l=a.map((p,m)=>p-o[m]),u=c.map((p,m)=>p-o[m]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],f=Math.hypot(...d);if(!f)throw Error("Tri\xE1ngulo degenerado");for(let p of[...d.map(m=>m/f),...o,...a,...c])i.setFloat32(r,p,!0),r+=4;r+=2}return t}function es({vertices:n,faces:e}){let t=[];function i(A){let I="#"+(t.length+1);return t.push(I+"="+A+";"),I}let r=n.map(A=>i("CARTESIAN_POINT('',("+A.map(I=>I.toFixed(8)).join(",")+"))")),s=e.map(A=>{let I=i("POLY_LOOP('',("+A.map(F=>r[F]).join(",")+"))"),C=i("FACE_OUTER_BOUND('',"+I+",.T.)"),[T,k,G]=A.map(F=>n[F]),b=k.map((F,$)=>F-T[$]),M=G.map((F,$)=>F-T[$]),S=[b[1]*M[2]-b[2]*M[1],b[2]*M[0]-b[0]*M[2],b[0]*M[1]-b[1]*M[0]],E=F=>i("DIRECTION('',("+F.map($=>($/Math.hypot(...F)).toFixed(10)).join(",")+"))"),R=i("AXIS2_PLACEMENT_3D('',"+r[A[0]]+","+E(S)+","+E(b)+")"),N=i("PLANE('',"+R+")");return i("FACE_SURFACE('',("+C+"),"+N+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),f=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),p=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+p+")");let m=i("PRODUCT_CONTEXT('',"+p+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+m+"))"),g=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),h=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+p+",'design')"),w=i("PRODUCT_DEFINITION('','',"+g+","+h+")"),_=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+_+","+f+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:ns,cos:is,asin:aa,atan2:s0,hypot:uc,sqrt:ts,abs:qi,min:Ei,max:Rn,PI:dc}=Math,hc=dc/180,Th=80*hc,Ts={wall:1.2,cover:.8,lip:1},Ch=([,n,e])=>s0(e,n),la=n=>aa(Rn(-1,Ei(1,n)));function Ah(n,e,t,i,r){let s=Ch(e),o=e[0]/uc(e[1],e[2]),a=[t,t+r].map(m=>[m*ns(n.lo-s),m*ns(n.hi-s)]),c=Rn(...a.map(m=>m[0])),l=Ei(...a.map(m=>m[1])),u=l-c;if(is(n.phi-s)<is(Th)||Rn(qi(c),qi(l))>=t)return{clear:0};let d=(m,v)=>.0047*(ts(v*v-m*m)-ts(t*t-m*m))/ts(v*v-m*m),f=[],p=[];for(let m of[c,l])for(let v of[t+i,t+i+r]){f.push(s+la(m/v)-d(m,v),s+la(m/v)+d(m,v));for(let g of[t,t+r])p.push(o*(ts(v*v-m*m)-ts(g*g-m*m)))}for(let m of[c,l])for(let v of[t-Ts.cover,t+i+r+Ts.cover])f.push(s+la(m/v));return{rail:Rn(...f.map(qi)),clear:Rn(0,u)/Ei(...a.map(m=>m[1]-m[0])),lo:Ei(...f.slice(0,8)),hi:Rn(...f.slice(0,8)),l:Ei(...p),r:Rn(...p)}}function o0(n,e,t,i,r,s,o){let a=n.width/2,c=n.rows*o/2,l=c/ns(s/2*hc),u=Array.from({length:n.rows},(m,v)=>{let g=(v-(n.rows-1)/2)*o,h={z:g,phi:aa(g/l)},w=a;for(let _=0;_<4;_++){h.lo=aa((g-w)/l),h.hi=aa((g+w)/l);let A=e.vectors.map(C=>Ah(h,C.local,l,t,i)).filter(C=>C.clear>0).sort((C,T)=>C.lo-T.lo),I=0;for(let C=1;C<A.length;C++){let[T,k]=[A[C-1],A[C]];(k.lo-T.lo)*(l+t)>n.width/2&&(I=Rn(I,n.width/3-(k.lo-T.hi)*(l+t)))}if(I<1e-4||w<=a*.6)break;w=Rn(a*.6,w-I/2*is(h.phi))}return h}),d=1/0,f=0,p=0;for(let[m,v]of u.entries()){v.beams=e.vectors.map((h,w)=>{let _=Ah(v,h.local,l,t,i);return _.lost=_.clear<.5,_.lit=n.frames[w][m].some(Boolean),_});let g=v.beams.filter(h=>h.clear>0);if(v.from=Ei(v.phi,...g.map(h=>h.lo)),v.to=Rn(v.phi,...g.map(h=>h.hi)),p=Rn(p,...g.map(h=>Rn(qi(h.l),qi(h.r)))),f=Rn(f,qi(v.lo),qi(v.hi),...g.map(h=>h.rail)),m){let h=u[m-1];d=Ei(d,(v.from-h.to)*(l+t),(v.lo-h.hi)*l)}}return{R:l,rows:u,room:d,side:p,edge:f+(Ts.lip+r)/l}}var ca=[90,80,70,60,50,40,30,20];function a0(n,e,t,i,r,s){let o;for(let a of ca)try{let c=fc({...n,columns:n.columns.map(l=>({...l})),cells:n.cells.map(l=>({...l}))},e,t,i,r,a,s);if(a===ca.at(-1)||!c.missed.length)return Object.assign(n,c)}catch(c){o=c}throw o}function fc(n,e,t,i,r,s,o=0){if(s==="auto")return a0(n,e,t,i,r,o);let a=+s,c=Rn(.4,r),l=n.width/2;if(!(a>=10&&a<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,R]}of e.vectors)if(R<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let R of e.slots)if(Math.tan((R.duration||0)*dc/1440)*t>l)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let u=R=>o0(n,e,t,i,c,a,R),d=n.width+c,f=d;for(;u(f).room<c;)if(d=f,f*=1.3,f*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(f>d)for(let R=0;R<24;R++){let N=(d+f)/2;u(N).room<c?d=N:f=N}let p=f,{R:m,rows:v,side:g,edge:h}=u(p);if(h>Th)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let w=2*g+c,_=pc(n,o,w,p),A=_+w,I=n.cols*A+4,C={front:m+i/2,back:m+t+i/2},T={front:2*h*C.front,back:2*h*C.back},k=2*(m+t+i)*ns(h);if(Rn(I,...Object.values(T))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let G=[],b=[],M=new Map;Object.assign(n,{planar:!0,curved:!0,arc:a,bend:m,edge:h,rowsAt:v,fold:C,spans:T,axial:A,pitch:p,length:I,height:k,radius:k/2,slot:_,separation:t,thickness:i,front:G,back:b,merged:0,web:c});let S=mc(n,gc(n)),E=(R,N,F,$,U)=>({x:N+I/2,y:(F+h)*C[R],w:$,h:(U-F)*C[R]});for(let R of n.cells){let N=Math.floor(R.id/n.cols),F=v[N],$=R.x=(R.col-(n.cols-1)/2)*A;if(R.z=F.z,R.phi=F.phi,R.y=m*(is(F.phi)-1),n.columns[R.col].x=$,R.windows=[],n.block!==R.id){for(let[U,ie]of F.beams.entries())if(n.frames[U][N][R.col]){if(ie.lost){M.set(U,(M.get(U)||0)+1);continue}for(let[ue,[le,Z]]of S.entries()){let Y=$+ie.l+le,H=$+ie.r+Z,{lo:K,hi:re}=ie;for(let de=0;de<R.windows.length;){let we=R.windows[de];if(we.l>H+1e-6||Y>we.r+1e-6||we.lo>re+1e-8||K>we.hi+1e-8){de++;continue}Y=Ei(Y,we.l),H=Rn(H,we.r),K=Ei(K,we.lo),re=Rn(re,we.hi),R.windows.splice(de,1),ue||n.merged++,de=0}R.windows.push({l:Y,r:H,lo:K,hi:re})}}if(R.windows.length){G.push(E("front",$-_/2,F.lo,_,F.hi));for(let U of R.windows){b.push(E("back",U.l,U.lo,U.r-U.l,U.hi));for(let ie of R.windows)U!==ie&&(n.web=Ei(n.web,uc(Rn(0,U.l-ie.r,ie.l-U.r),Rn(0,U.lo-ie.hi,ie.lo-U.hi)*(m+t))))}}}}if(n.reach=Ei(...v.flatMap(R=>R.beams.filter(N=>N.lit).map(N=>N.clear))),n.missed=[...M].map(([R,N])=>({k:R,cells:N})).sort((R,N)=>R.k-N.k),!G.length)throw Error(M.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(b.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function Rh(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(qi(i)>n.slot/2||qi(r)>c)return{open:!1,end:0};let u=Ch(t),d=uc(t[1],t[2]),f=(l.lo+l.hi)/2,p=f+(l.hi-l.lo)/2*r/c;if(is(p-u)<=0)return{open:!1,end:0};let m=s*ns(p-u),v=ts(s*s-m*m),g=I=>{let C=ts(I*I-m*m)-v;return{phi:u+la(m/I),x:e.x+i+C*t[0]/d,end:C*t[1]/d}},h=g(s+a);if(h.phi<l.lo-1e-12||h.phi>l.hi+1e-12||qi(h.x-e.x)>n.slot/2)return{open:!1,end:0};let w=g(s+o),_=g(s+o+a),A=Math.round(w.x/n.axial+(n.cols-1)/2);if(A>=0&&A<n.cols){for(let I=0;I<n.rows;I++)if(!(w.phi<n.rowsAt[I].from-.2||w.phi>n.rowsAt[I].to+.2)){for(let C of n.cells[I*n.cols+A].windows)if([w,_].every(T=>T.x>=C.l-1e-9&&T.x<=C.r+1e-9&&T.phi>=C.lo-1e-12&&T.phi<=C.hi+1e-12))return{open:!0,end:_.end}}}return{open:!1,end:w.end}}var Ph=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*hc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function Ih(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*is(s)-n.bend,o*ns(s)]}function Lh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=Ei(dc/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*is(o)-n.bend,hi:s-n.bend,half:s*ns(o)}}var vc=.4,l0=2.4;function pc(n,e,t,i){return e?Math.max(n.width,Math.min(i,(e-4)/n.cols)-t):n.width}function mc(n,e){let t=2*Math.floor(n.slot/l0/2)+1;for(;t>1&&t*e>4500;)t-=2;let i=(n.slot-(t-1)*vc)/t;return n.sample=t>1?(t-1)/2*(i+vc):n.slot*.32,Array.from({length:t},(r,s)=>{let o=-n.slot/2+s*(i+vc);return[o,o+i]})}var gc=n=>n.frames.reduce((e,t)=>e+t.flat().filter(Boolean).length,0);function Dh(n,e,t,i,r,s="flat",o="auto",a=0){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return fc(n,e,t,i,r,o,a);let c=e.vectors.map(({local:[I,C,T]},k)=>{if(C<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[k].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[I/C,T/C]}),l=n.width/2,u=Math.max(.4,r),d=I=>2*(l+Math.max(...c.map(C=>Math.abs(C[I])))*(t+i))+u,f=d(1),p=pc(n,a,d(0)-n.width,f),m=d(0)-n.width+p,v=n.rows*f+4,g=n.cols*m+4;if(Math.max(g,v)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let h=[],w=[];Object.assign(n,{planar:!0,axial:m,pitch:f,length:g,height:v,radius:v/2,slot:p,separation:t,thickness:i,front:h,back:w,merged:0,web:u});let _=mc(n,gc(n)),A=(I,C,T,k)=>({x:I+g/2,y:C+v/2,w:T,h:k});for(let I of n.cells){let C=I.x=(I.col-(n.cols-1)/2)*m,T=I.z=(Math.floor(I.id/n.cols)-(n.rows-1)/2)*f;if(n.columns[I.col].x=C,I.windows=[],n.block===I.id)continue;let k=Math.floor(I.id/n.cols);for(let[G,[b,M]]of c.entries()){if(!n.frames[G][k][I.col])continue;let S=t+i/2;for(let[E,[R,N]]of _.entries()){let F=C+S*b+R-Math.abs(b)*i/2,$=C+S*b+N+Math.abs(b)*i/2,U=T+S*M-l-Math.abs(M)*i/2,ie=T+S*M+l+Math.abs(M)*i/2;for(let ue=0;ue<I.windows.length;){let le=I.windows[ue];if(le.l>$+1e-6||F>le.r+1e-6||le.lo>ie+1e-6||U>le.hi+1e-6){ue++;continue}F=Math.min(F,le.l),$=Math.max($,le.r),U=Math.min(U,le.lo),ie=Math.max(ie,le.hi),I.windows.splice(ue,1),E||n.merged++,ue=0}I.windows.push({l:F,r:$,lo:U,hi:ie})}}if(I.windows.length){h.push(A(C-p/2,T-l,p,n.width));for(let G of I.windows){w.push(A(G.l,G.lo,G.r-G.l,G.hi-G.lo));for(let b of I.windows)G!==b&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,G.l-b.r,b.l-G.r),Math.max(0,G.lo-b.hi,b.lo-G.hi))))}}}if(!h.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(w.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function br(n,e,t,i=0,r=0){if(!n.planar)return rc(n,e,t,i,r);if(n.curved)return Rh(n,e,t,i,r);let[s,o,a]=t,c=n.thickness,l=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(i+u*c))>n.slot/2||Math.max(Math.abs(r),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let f=e.x+i+u*l,p=e.z+r+d*l,m=Math.round(f/n.axial+(n.cols-1)/2),v=Math.round(p/n.pitch+(n.rows-1)/2),g=m<0||m>=n.cols?[]:n.cells[v*n.cols+m]?.windows||[];for(let h of g)if(f>=h.l&&f<=h.r&&p>=h.lo&&p<=h.hi&&f+c*u>=h.l&&f+c*u<=h.r&&p+c*d>=h.lo&&p+c*d<=h.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function vi(n,e,t,i=!0){if(!n.planar)return gh(n,e,t,i);let r=Jr(e.local,i?7:1),s=n.width*.32,o=n.sample,a=i?[[0,0],[o,s],[-o,s],[o,-s],[-o,-s]]:[[0,0]],c=n.frames[t]?.flat()||[],l=0,u=0,d=0,f=0,p=0;return{flux:n.cells.map(v=>{let g=0;if(e.alt>0)for(let w of r)for(let[_,A]of a)br(n,v,w,_,A).open&&g++;let h=g/(r.length*a.length);return c[v.id]?(l++,u+=h,h<.25&&p++):(d=Math.max(d,h),h>=.25&&f++),h}),signal:u/(l||1),leak:d,ghosts:f,lost:p}}var Nh=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function ua(n,e){if(!n.curved)return cc(n,e,n.thickness);let t=cc(Nh(n,e),e,n.thickness,Ph(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=Ih(n,e,i);return[o,s,r+n.length/2]})}}function da(n,e){let t=Nh(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g data-capa="corte" fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var Xe=n=>document.getElementById(n),Mt=n=>Xe(n).value,mn=n=>+Mt(n),Co=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",Ai=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',ha=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function fa(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let c=(a-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([f,p])=>Math.hypot(c-f,l-p)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function Uh(){let n=(e,t)=>Xe(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+Ai("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+Co("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+Ai("mx","Columnas",24,2,128,1)+Ai("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",Co("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Xe("trim").closest("label").insertAdjacentHTML("afterend",Co("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details data-section="comparar"><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function kh(n,e){Xe("resolution").onchange=()=>{Mt("resolution").includes("\xD7")&&([Xe("mx").value,Xe("my").value]=Mt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||Mt("lockW")==="yes"||Mt("resolution")!=="native"&&(Xe("width").value=Math.max(.05,Math.min(mn("width"),mn("diam")*.42/mn("my"))).toFixed(3))}for(let i of["mx","my"])Xe(i).onchange=()=>{Xe("resolution").value="Personalizada",t()};return Xe("trim").onchange=()=>Xe("tracking").value="manual",Xe("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=Xe("yearMap").getContext("2d"),c=Mt("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=sn(c+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),l.forEach((f,p)=>{let m=s(f,d),v=o(f,d),g=Qi(m,vi(i,m,v,!1),!0);a.fillStyle=m.alt<=0?"#445255":g==="clear"?"#56be94":g==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*p/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},Xe("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let c=0,l=0,u=sn(Mt("date")),d=i.seasonal?[720]:o;for(let p of d){let m=s(p,u),v=vi(i,m,a(p,u),!1);l+=v.signal-v.leak,c+=Qi(m,v,!0)==="clear"}let f=document.createElement("p");f.textContent=Mt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",Xe("compareRows").prepend(f),Xe("compareRows").children.length>2&&Xe("compareRows").lastChild.remove()},Eh({root:Xe("city").closest("details"),lat:Xe("lat"),lon:Xe("lon"),name:Xe("locality"),elev:Xe("elev"),zone:Xe("zone"),select:Xe("city"),commit:()=>e(!1)}),()=>{Xe("lat").dispatchEvent(new Event("input")),Xe("programHint").textContent=Mt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var _a=lh(Hh(),1),yt=n=>document.getElementById(n),Xi=n=>JSON.parse(JSON.stringify(n)),Ro=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),ya=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Wh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function er(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:ya(r.hour),delta:sn(r.date)}})}let e=+n.n,t=ya(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:sn(n.date)}))}function ba(n,e){let t=er(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):ya(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),o=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:Qr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:c,delta:l})=>Zr(e,l,c,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function qh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Xh(n,e){mh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Gh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function jh(n,e,t,i,r,s){let o=yt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Gh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Gh([5,10,15,20,30,60].map(Z=>[Z,Z+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label class="stack">Tipograf\xEDa<select id="seqFont">${yt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((Z,Y)=>'<button data-pen="'+Y+'">'+Z+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((Z,Y)=>'<option value="'+Y+'">'+Z+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json" aria-label="Abrir secuencia JSON"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,f=[],p=new Set,m=60,v,g=[],h=[],w=1,_=!1,A="sunmagic.sequences",I=0,C="sunmagic.draft."+n;function T(Z){yt("pending").textContent=Z}function k(){_=!0;try{sessionStorage.setItem(C,JSON.stringify(l))}catch{}T("Cambios pendientes de aplicar")}function G(){for(let[Y,H]of Object.entries(c))yt(Y).value=l[H];let Z=l.kind==="point";yt("seriesFields").hidden=Z,yt("points").hidden=yt("addPoint").hidden=!Z,yt("contentKind").closest("label").hidden=Z,yt("preset").closest("label").hidden=l.type!=="clock",yt("points").replaceChildren(),Z&&l.points.forEach((Y,H)=>{let K=document.createElement("div");K.className="eventRow",K.innerHTML='<button title="Seleccionar">'+(H+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[re,de,we]=K.querySelectorAll("button");re.onclick=()=>S(H),K.querySelectorAll("input").forEach((Re,Te)=>{let We=["date","hour","duration"][Te];Re.value=Y[We],Re.onchange=()=>{Y[We]=Te===2?+Re.value:Re.value,u=H,k(),E()}});function Le(Re){if(!Re&&l.points.length===1||Re===2&&l.points.length>=97)return;let Te=l.points.map((W,lt)=>l.texts?.[lt]);Te.splice(H,1,...Array(Re).fill(Te[H])),l.texts=Object.fromEntries(Te.map((W,lt)=>[lt,W]).filter(W=>W[1]));let We=l.points.map((W,lt)=>l.art[lt]||f[lt]);We.splice(H,1,...Array(Re).fill(We[H])),l.points.splice(H,1,...Array.from({length:Re},()=>Xi(Y))),l.art=Object.fromEntries(We.map((W,lt)=>[lt,W]).filter(W=>W[1])),k(),G(),E()}de.onclick=()=>Le(2),we.onclick=()=>Le(0),yt("points").append(K)}),Z&&yt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b(Z,Y){let H=Z.getContext("2d");H.fillStyle="#101b20",H.fillRect(0,0,Z.width,Z.height),H.fillStyle="#f1c783";let K=Z.width/Y[0].length,re=Z.height/Y.length;Y.forEach((de,we)=>de.forEach((Le,Re)=>{H.fillStyle=Le?"#f1c783":"#213537",H.fillRect(K*Re,re*we,K*.92,re*.92)}))}function M(){if(!f.length)return;let Z=f[u],Y=er(l)[u];b(yt("frame"),Z),yt("frameLabel").textContent=u+1+" / "+f.length+" \xB7 "+Y.date+" \xB7 "+Ro(Y.t)+" \xB7 "+Z[0].length+" \xD7 "+Z.length+" \xB7 Declinaci\xF3n de dise\xF1o "+Y.delta.toFixed(2)+"\xB0",[...yt("timeline").children].forEach((H,K)=>{if(H.setAttribute("aria-pressed",K===u||p.has(K)),K===u){b(H.firstChild,Z);let re=yt("timeline");re.scrollLeft+=H.getBoundingClientRect().left-re.getBoundingClientRect().left-(re.clientWidth-H.offsetWidth)/2}})}function S(Z,Y=!0){f.length&&(u=(Z+f.length)%f.length,M(),Y&&i(er(l)[u]))}function E(){try{let{slots:Z,vectors:Y}=ba(l,+yt("lat").value);f=e(l),u=Math.min(u,f.length-1),yt("rangeInfo").textContent=Ro(Z[0].t)+" \u2013 "+Ro(Z[Z.length-1].t)+" \xB7 "+Z.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),Y.some(H=>H.alt<=0)&&(yt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&Z.some((H,K)=>Z.slice(0,K).some(re=>Math.hypot(H.delta-re.delta,(H.t-re.t)/4)<.53))&&(yt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),yt("timeline").replaceChildren(),f.forEach((H,K)=>{let re=document.createElement("button"),de=document.createElement("canvas");de.width=100,de.height=64,b(de,H),re.append(de,Ro(Z[K].t)),re.onclick=we=>{we.ctrlKey||we.shiftKey||we.metaKey?p.has(K)?p.delete(K):p.add(K):p.clear(),S(K)},yt("timeline").append(re)}),M()}catch(Z){f=[],T(Z.message)}}function R(Z,Y=!1){if(N(),l=Xi(Z),_=!1,g=[],h=[],p.clear(),u=0,Y||sessionStorage.removeItem(C),Y)try{let H=sessionStorage.getItem(C);H&&(l=JSON.parse(H),_=!0)}catch{}G(),T(_?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),E()}a.addEventListener("change",Z=>Z.stopPropagation());for(let[Z,Y]of Object.entries(c))yt(Z).onchange=()=>{if(l[Y]=["step","n"].includes(Y)?+yt(Z).value:yt(Z).value,Y==="font")try{let H={...l.art};for(let[K,re]of Object.entries(l.texts||{}))H[K]=s(re,l.font);l.art=H}catch(H){T(H.message);return}["step","center","n","kind","type"].includes(Y)&&(l.preset="custom"),Y==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),Y==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=Xi(f)),l.type="custom"),k(),G(),E()};yt("addPoint").onclick=()=>{if(l.points.length>=97)return;let Z=l.points[l.points.length-1];l.points.push({...Z,hour:Ro((ya(Z.hour)+20)%1440)}),u=l.points.length-1,k(),G(),E()},yt("prev").onclick=()=>S(u-1),yt("next").onclick=()=>S(u+1);function N(){clearInterval(d),d=null,yt("previewPlay").textContent="\u25B6 Vista previa"}yt("previewPlay").onclick=()=>{if(d)return N();d=setInterval(()=>S(u+1,!1),420),yt("previewPlay").textContent="\u2161 Pausa"};for(let Z of["grow","shrink"])yt(Z).onclick=()=>{yt("timeline").style.setProperty("--thumb",(m=Math.min(150,Math.max(46,m+(Z==="grow"?14:-14))))+"px")};function F(){g.push(Xi([l.art,l.texts||{}])),g.length>24&&g.shift(),h=[]}let $=yt("frame"),U=yt("paintTools");$.onkeydown=Z=>{Z.key==="Enter"&&(U.hidden=!1)},$.onpointerdown=Z=>{if(!f.length)return;if(N(),U.hidden){U.hidden=!1;return}$.setPointerCapture(Z.pointerId),F(),l.texts&&delete l.texts[u];let Y=l.art[u]=Xi(f[u]);f[u]=Y;let H=K=>{let re=$.getBoundingClientRect(),de=Math.floor(Y[0].length*(K.clientX-re.left)/re.width),we=Math.floor(Y.length*(K.clientY-re.top)/re.height);Y[we]?.[de]!=null&&(Y[we][de]=w,M(),k())};$.onpointermove=H,$.onlostpointercapture=()=>$.onpointermove=null,H(Z)},U.onclick=Z=>{if(!Z.target.dataset.pen||!f.length)return;let Y=+Z.target.dataset.pen;if(Y<2){w=1-Y;for(let H of U.children)H.setAttribute("aria-pressed",H===Z.target);return}if(Y===8){U.hidden=!0;return}if(Y===4){v=Xi(f[u]);return}if(Y===6||Y===7){let H=Y===6?g:h,K=Y===6?h:g;if(!H.length)return;K.push(Xi([l.art,l.texts||{}])),[l.art,l.texts]=H.pop()}else{F();for(let H of new Set([u,...p]))f[H]&&(l.texts&&delete l.texts[H],l.art[H]=Y===5&&v?Xi(v):f[H].map(K=>K.map(re=>Y===2?1-re:Y===3?0:re)))}k(),E()};function ie(Z,Y){!f.length||!Z.length||(F(),Z.slice(0,f.length-u).forEach((H,K)=>{l.art[u+K]=H,l.texts??(l.texts={}),Y?l.texts[u+K]=Y[K]:delete l.texts[u+K]}),k(),E(),Z.length>f.length-u&&T("Se insertaron "+(f.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}yt("putText").onclick=()=>{try{let Z=yt("caption").value.split(`
`);ie(Z.map(Y=>s(Y,l.font)),Z)}catch(Z){T(Z.message)}},yt("examples").onchange=Z=>{if(!Z.target.value)return;let Y=+Z.target.value;Y>=10?(yt("caption").value=ha[Y-10],yt("putText").click()):ie(Array.from({length:Y<5?f.length-u:1},(H,K)=>fa(Y<5?"video":"picture",Y%5,K/Math.max(1,f.length-u-1)))),Z.target.value=""},yt("importMedia").onchange=async Z=>{let Y=I,H=[...Z.target.files];Z.target.value="";let K=document.createElement("canvas"),re=K.getContext("2d",{willReadFrequently:!0}),de=[];if(!f.length)return;K.width=f[0][0].length,K.height=f[0].length;function we(Re){if(Y!==I)throw Error();re.fillStyle="#000",re.fillRect(0,0,K.width,K.height),re.drawImage(Re,0,0,K.width,K.height);let Te=re.getImageData(0,0,K.width,K.height).data;de.push(f[0].map((We,W)=>We.map((lt,ct)=>{let pe=4*(ct+W*K.width);return+(Te[pe]*.3+Te[pe+1]*.59+Te[pe+2]*.11>127)})))}let Le=f.length-u;try{T("Leyendo archivos\u2026");for(let Re of H){if(de.length>=Le)break;if(Re.type==="image/gif"){let Te=(0,_a.parseGIF)(await Re.arrayBuffer()),We=document.createElement("canvas"),W=We.getContext("2d");if(We.width=Te.lsd.width,We.height=Te.lsd.height,We.width*We.height*Te.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let lt of(0,_a.decompressFrames)(Te,!0)){let{left:ct,top:pe,width:me,height:Ae}=lt.dims,ke=document.createElement("canvas");ke.width=me,ke.height=Ae,ke.getContext("2d").putImageData(new ImageData(lt.patch,me,Ae),0,0);let O=lt.disposalType===3?W.getImageData(0,0,We.width,We.height):null;if(W.drawImage(ke,ct,pe),we(We),de.length>=Le)break;lt.disposalType===2&&W.clearRect(ct,pe,me,Ae),O&&W.putImageData(O,0,0)}}else if(Re.type.startsWith("video")){let Te=document.createElement("video"),We=URL.createObjectURL(Re);try{await new Promise((lt,ct)=>{Te.onloadeddata=lt,Te.onerror=ct,Te.src=We});let W=Le-de.length;for(let lt=0;lt<W;lt++)await new Promise((ct,pe)=>{Te.onseeked=ct,Te.onerror=pe,Te.currentTime=Te.duration*(lt+.5)/W}),we(Te)}finally{URL.revokeObjectURL(We)}}else{let Te=await createImageBitmap(Re);we(Te),Te.close()}}Y===I&&ie(de)}catch(Re){Y===I&&T(Re.message||"No se pudo leer el archivo.")}};function ue(Z){if(er(Z),!["series","point"].includes(Z.kind)||!["clock","custom"].includes(Z.type)||!Array.isArray(Z.points)||!Z.points.length||Z.points.length>97)throw Error();if(e(Z),!Array.isArray(Z.points)||!Z.art||!Array.isArray(Z.base)||!Z.base.length)throw Error("Formato incompatible");R(Z),k()}function le(){let Z=JSON.parse(localStorage.getItem(A)||"[]");return yt("stored").replaceChildren(),Z.forEach((Y,H)=>{let K=document.createElement("button");K.textContent=Y.name,K.onclick=()=>ue(Y.data),yt("stored").append(K)}),Z}yt("storeSeq").onclick=()=>{let Z=prompt("Nombre de la secuencia");if(Z)try{localStorage.setItem(A,JSON.stringify([{name:Z,data:l},...le().filter(Y=>Y.name!==Z)])),le()}catch{T("Sin espacio. Exporta el JSON.")}},yt("downloadSeq").onclick=()=>{let Z=document.createElement("a");Z.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),Z.download="secuencia-solar.json",Z.click(),setTimeout(()=>URL.revokeObjectURL(Z.href),3e3)},yt("loadSeq").onchange=async Z=>{try{ue(JSON.parse(await Z.target.files[0].text()))}catch{T("Secuencia incompatible.")}Z.target.value=""};try{le()}catch{}return yt("discard").onclick=()=>{N(),sessionStorage.removeItem(C),R(r())},yt("generate").onclick=async()=>{N();let Z=I;try{er(l);let Y=JSON.stringify(l);T("Calculando geometr\xEDa\u2026");let H=await t(Xi(l));if(Z!==I)return;H&&JSON.stringify(l)===Y?(_=!1,sessionStorage.removeItem(C),T("Modelo actualizado.")):T("Revisa los cambios pendientes.")}catch(Y){T(Y.message)}},{recover:R,refresh:E,pause:N,loadDraft:ue,snapshot(){return er(l),e(l),Xi(l)},profile(Z){I++,N(),C="sunmagic.draft."+Z,v=null,U.hidden=!0}}}var Cs=n=>Qi({alt:1},n,!0)==="clear";function Yh(n,e,t,i,r,s,o){let a=.68/n,c=a*.96*i/100;if(r>0){let l=Math.max((r+.05)/a,(r+.05)/c);if(e=Math.max(e,o?(t+r)/a:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function $h(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*o,f=40+Math.floor(u/n.cols)*a;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,f,o*.92,a*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,f,o*.92,a*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/o),f=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/a);if(d<0||f<0||d>=n.cols||f>=n.rows)return;let p=document.getElementById("col");p.value=d+1,document.getElementById("row").value=f+1,p.closest("details").open=!0,i(),p.scrollIntoView({block:"center"})}}function Zh(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small><div id="handoverBox"><label>Paso entre horas<select id="handover"><option value="full">Apagado completo</option><option value="partial">Apagado parcial</option><option value="continuous">Continuo</option></select></label><small id="handoverNote"></small></div>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div></div>'),n("viewport").prepend(n("scene"),n("unfold"));for(let o of["plus","minus","reset"])n("lens").append(n(o));SunIdentity.dock(n("views"),n("viewport")),n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var O0=0,Jh=1,B0=2;var np=1,z0=2,or=3,Nr=0,Yn=1,Gn=2,Lr=0,Ws=1,Qa=2,Kh=3,Qh=4,V0=5,ds=100,H0=101,G0=102,W0=103,q0=104,X0=200,j0=201,Y0=202,$0=203,eu=204,tu=205,Z0=206,J0=207,K0=208,Q0=209,ev=210,tv=211,nv=212,iv=213,rv=214,nu=0,iu=1,ru=2,Ys=3,su=4,ou=5,au=6,lu=7,ip=0,sv=1,ov=2,Dr=0,av=1,lv=2,cv=3,vd=4,uv=5,dv=6,hv=7;var rp=300,$s=301,Zs=302,cu=303,uu=304,El=306,du=1e3,cr=1001,hu=1002,Ci=1003,fv=1004;var Ma=1005;var Fi=1006,_c=1007;var fs=1008;var hr=1009,sp=1010,op=1011,zo=1012,xd=1013,ps=1014,ur=1015,jo=1016,yd=1017,_d=1018,Js=1020,ap=35902,lp=1021,cp=1022,Oi=1023,up=1024,dp=1025,qs=1026,Ks=1027,hp=1028,bd=1029,fp=1030,Md=1031;var wd=1033,ja=33776,Ya=33777,$a=33778,Za=33779,fu=35840,pu=35841,mu=35842,gu=35843,vu=36196,xu=37492,yu=37496,_u=37808,bu=37809,Mu=37810,wu=37811,Su=37812,Eu=37813,Au=37814,Tu=37815,Cu=37816,Ru=37817,Pu=37818,Iu=37819,Lu=37820,Du=37821,Ja=36492,Nu=36494,Uu=36495,pp=36283,ku=36284,Fu=36285,Ou=36286;var el=2300,Bu=2301,bc=2302,ef=2400,tf=2401,nf=2402;var pv=3200,mv=3201;var mp=0,gv=1,Ir="",ei="srgb",Br="srgb-linear",Sd="display-p3",Al="display-p3-linear",tl="linear",on="srgb",nl="rec709",il="p3";var Rs=7680;var rf=519,vv=512,xv=513,yv=514,gp=515,_v=516,bv=517,Mv=518,wv=519,sf=35044;var of="300 es",dr=2e3,rl=2001,Ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,zu=180/Math.PI;function Yo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function ti(n,e,t){return Math.max(e,Math.min(t,n))}function Sv(n,e){return(n%e+e)%e}function wc(n,e,t){return(1-t)*n+t*e}function Po(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ti(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],m=i[8],v=r[0],g=r[3],h=r[6],w=r[1],_=r[4],A=r[7],I=r[2],C=r[5],T=r[8];return s[0]=o*v+a*w+c*I,s[3]=o*g+a*_+c*C,s[6]=o*h+a*A+c*T,s[1]=l*v+u*w+d*I,s[4]=l*g+u*_+d*C,s[7]=l*h+u*A+d*T,s[2]=f*v+p*w+m*I,s[5]=f*g+p*_+m*C,s[8]=f*h+p*A+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*s,p=l*s-o*c,m=t*d+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(r*l-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new It;function vp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ev(){let n=sl("canvas");return n.style.display="block",n}var af={};function Ka(n){n in af||(af[n]=!0,console.warn(n))}function Av(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Tv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Cv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var lf=new It().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cf=new It().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Io={[Br]:{transfer:tl,primaries:nl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ei]:{transfer:on,primaries:nl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Al]:{transfer:tl,primaries:il,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(cf),fromReference:n=>n.applyMatrix3(lf)},[Sd]:{transfer:on,primaries:il,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(cf),fromReference:n=>n.applyMatrix3(lf).convertLinearToSRGB()}},Rv=new Set([Br,Al]),Yt={enabled:!0,_workingColorSpace:Br,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Rv.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Io[e].toReference,r=Io[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Io[n].primaries},getTransfer:function(n){return n===Ir?tl:Io[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Io[e].luminanceCoefficients)}};function Xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ec(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,Vu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=sl("canvas")),Ps.width=e.width,Ps.height=e.height;let i=Ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Xs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pv=0,ol=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=Yo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ac(r[o].image)):s.push(Ac(r[o]))}else s=Ac(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Iv=0,_i=class n extends Ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cr,r=cr,s=Fi,o=fs,a=Oi,c=hr,l=n.DEFAULT_ANISOTROPY,u=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Yo(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case du:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case hu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case du:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case hu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=rp;_i.DEFAULT_ANISOTROPY=1;var Jt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],m=c[9],v=c[2],g=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,A=(p+1)/2,I=(h+1)/2,C=(u+f)/4,T=(d+v)/4,k=(m+g)/4;return _>A&&_>I?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=C/i,s=T/i):A>I?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=C/r,s=k/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=T/s,r=k/s),this.set(i,r,s,t),this}let w=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(d-v)/w,this.z=(f-u)/w,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hu=class extends Ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new _i(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ol(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=class extends Hu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},al=class extends _i{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gu=class extends _i{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==f||l!==p||u!==m){let g=1-a,h=c*f+l*p+u*m+d*v,w=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){let I=Math.sqrt(_),C=Math.atan2(I,h*w);g=Math.sin(g*C)/I,a=Math.sin(a*C)/I}let A=a*w;if(c=c*g+f*A,l=l*g+p*A,u=u*g+m*A,d=d*g+v*A,g===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=I,l*=I,u*=I,d*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*d+c*p-l*f,e[t+1]=c*m+u*f+l*d-a*p,e[t+2]=l*m+u*p+a*f-c*d,e[t+3]=u*m-a*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),f=c(i/2),p=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case"YXZ":this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case"ZXY":this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case"ZYX":this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case"YZX":this._x=f*u*d+l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d-f*p*m;break;case"XZY":this._x=f*u*d-l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ti(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ti(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new J,uf=new kr,Ri=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Sa.subVectors(this.max,Lo),Is.subVectors(e.a,Lo),Ls.subVectors(e.b,Lo),Ds.subVectors(e.c,Lo),Er.subVectors(Ls,Is),Ar.subVectors(Ds,Ls),rs.subVectors(Is,Ds);let t=[0,-Er.z,Er.y,0,-Ar.z,Ar.y,0,-rs.z,rs.y,Er.z,0,-Er.x,Ar.z,0,-Ar.x,rs.z,0,-rs.x,-Er.y,Er.x,0,-Ar.y,Ar.x,0,-rs.y,rs.x,0];return!Cc(t,Is,Ls,Ds,Sa)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Is,Ls,Ds,Sa))?!1:(Ea.crossVectors(Er,Ar),t=[Ea.x,Ea.y,Ea.z],Cc(t,Is,Ls,Ds,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},tr=[new J,new J,new J,new J,new J,new J,new J,new J],Ni=new J,wa=new Ri,Is=new J,Ls=new J,Ds=new J,Er=new J,Ar=new J,rs=new J,Lo=new J,Sa=new J,Ea=new J,ss=new J;function Cc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ss.fromArray(n,s);let a=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Lv=new Ri,Do=new J,Rc=new J,Qs=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Do,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Rc)),this.expandByPoint(Do.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},nr=new J,Pc=new J,Aa=new J,Tr=new J,Ic=new J,Ta=new J,Lc=new J,Vo=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pc.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(Pc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Tr.dot(this.direction),c=-Tr.dot(Aa),l=Tr.lengthSq(),u=Math.abs(1-o*o),d,f,p,m;if(u>0)if(d=o*c-a,f=o*a-c,m=s*u,d>=0)if(f>=-m)if(f<=m){let v=1/u;d*=v,f*=v,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+l);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Pc).addScaledVector(Aa,f),p}intersectSphere(e,t){nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){Ic.subVectors(t,e),Ta.subVectors(i,e),Lc.crossVectors(Ic,Ta);let o=this.direction.dot(Lc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tr.subVectors(this.origin,e);let c=a*this.direction.dot(Ta.crossVectors(Tr,Ta));if(c<0)return null;let l=a*this.direction.dot(Ic.cross(Tr));if(l<0||c+l>o)return null;let u=-a*Tr.dot(Lc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,f,p,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,f,p,m,v,g)}set(e,t,i,r,s,o,a,c,l,u,d,f,p,m,v,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=m,h[11]=v,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*d,m=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,m=l*u,v=l*d;t[0]=f+v*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,m=l*u,v=l*d;t[0]=f-v*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*d,m=a*u,v=a*d;t[0]=c*u,t[4]=m*l-p,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*d,t[8]=m*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+m,t[10]=f-v*d}else if(e.order==="XZY"){let f=o*c,p=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=o*u,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dv,e,Nv)}lookAt(e,t,i){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Cr.crossVectors(i,xi),Cr.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Cr.crossVectors(i,xi)),Cr.normalize(),Ca.crossVectors(xi,Cr),r[0]=Cr.x,r[4]=Ca.x,r[8]=xi.x,r[1]=Cr.y,r[5]=Ca.y,r[9]=xi.y,r[2]=Cr.z,r[6]=Ca.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],m=i[2],v=i[6],g=i[10],h=i[14],w=i[3],_=i[7],A=i[11],I=i[15],C=r[0],T=r[4],k=r[8],G=r[12],b=r[1],M=r[5],S=r[9],E=r[13],R=r[2],N=r[6],F=r[10],$=r[14],U=r[3],ie=r[7],ue=r[11],le=r[15];return s[0]=o*C+a*b+c*R+l*U,s[4]=o*T+a*M+c*N+l*ie,s[8]=o*k+a*S+c*F+l*ue,s[12]=o*G+a*E+c*$+l*le,s[1]=u*C+d*b+f*R+p*U,s[5]=u*T+d*M+f*N+p*ie,s[9]=u*k+d*S+f*F+p*ue,s[13]=u*G+d*E+f*$+p*le,s[2]=m*C+v*b+g*R+h*U,s[6]=m*T+v*M+g*N+h*ie,s[10]=m*k+v*S+g*F+h*ue,s[14]=m*G+v*E+g*$+h*le,s[3]=w*C+_*b+A*R+I*U,s[7]=w*T+_*M+A*N+I*ie,s[11]=w*k+_*S+A*F+I*ue,s[15]=w*G+_*E+A*$+I*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],m=e[3],v=e[7],g=e[11],h=e[15];return m*(+s*c*d-r*l*d-s*a*f+i*l*f+r*a*p-i*c*p)+v*(+t*c*p-t*l*f+s*o*f-r*o*p+r*l*u-s*c*u)+g*(+t*l*d-t*a*p-s*o*d+i*o*p+s*a*u-i*l*u)+h*(-r*a*u-t*c*d+t*a*f+r*o*d-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],v=e[13],g=e[14],h=e[15],w=d*g*l-v*f*l+v*c*p-a*g*p-d*c*h+a*f*h,_=m*f*l-u*g*l-m*c*p+o*g*p+u*c*h-o*f*h,A=u*v*l-m*d*l+m*a*p-o*v*p-u*a*h+o*d*h,I=m*d*c-u*v*c-m*a*f+o*v*f+u*a*g-o*d*g,C=t*w+i*_+r*A+s*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=w*T,e[1]=(v*f*s-d*g*s-v*r*p+i*g*p+d*r*h-i*f*h)*T,e[2]=(a*g*s-v*c*s+v*r*l-i*g*l-a*r*h+i*c*h)*T,e[3]=(d*c*s-a*f*s-d*r*l+i*f*l+a*r*p-i*c*p)*T,e[4]=_*T,e[5]=(u*g*s-m*f*s+m*r*p-t*g*p-u*r*h+t*f*h)*T,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*h-t*c*h)*T,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*p+t*c*p)*T,e[8]=A*T,e[9]=(m*d*s-u*v*s-m*i*p+t*v*p+u*i*h-t*d*h)*T,e[10]=(o*v*s-m*a*s+m*i*l-t*v*l-o*i*h+t*a*h)*T,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*p-t*a*p)*T,e[12]=I*T,e[13]=(u*v*r-m*d*r+m*i*f-t*v*f-u*i*g+t*d*g)*T,e[14]=(m*a*r-o*v*r-m*i*c+t*v*c+o*i*g-t*a*g)*T,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*f+t*a*f)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,f=s*l,p=s*u,m=s*d,v=o*u,g=o*d,h=a*d,w=c*l,_=c*u,A=c*d,I=i.x,C=i.y,T=i.z;return r[0]=(1-(v+h))*I,r[1]=(p+A)*I,r[2]=(m-_)*I,r[3]=0,r[4]=(p-A)*C,r[5]=(1-(f+h))*C,r[6]=(g+w)*C,r[7]=0,r[8]=(m+_)*T,r[9]=(g-w)*T,r[10]=(1-(f+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ns.set(r[0],r[1],r[2]).length(),o=Ns.set(r[4],r[5],r[6]).length(),a=Ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ui.copy(this);let l=1/s,u=1/o,d=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=dr){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,m;if(a===dr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===rl)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=dr){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(o-s),f=(t+e)*l,p=(i+r)*u,m,v;if(a===dr)m=(o+s)*d,v=-2*d;else if(a===rl)m=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ns=new J,Ui=new en,Dv=new J(0,0,0),Nv=new J(1,1,1),Cr=new J,Ca=new J,xi=new J,df=new en,hf=new kr,Yi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ti(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ti(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ti(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hf.setFromEuler(this),this.setFromQuaternion(hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uv=0,ff=new J,Us=new kr,ir=new en,Ra=new J,No=new J,kv=new J,Fv=new kr,pf=new J(1,0,0),mf=new J(0,1,0),gf=new J(0,0,1),vf={type:"added"},Ov={type:"removed"},ks={type:"childadded",child:null},Dc={type:"childremoved",child:null},$n=class n extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new Yi,i=new kr,r=new J(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new en},normalMatrix:{value:new It}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(No,Ra,this.up):ir.lookAt(Ra,No,this.up),this.quaternion.setFromRotationMatrix(ir),r&&(ir.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(ir),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ov),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,kv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};$n.DEFAULT_UP=new J(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new J,rr=new J,Nc=new J,sr=new J,Fs=new J,Os=new J,xf=new J,Uc=new J,kc=new J,Fc=new J,Oc=new Jt,Bc=new Jt,zc=new Jt,lr=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ki.subVectors(e,t),r.cross(ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ki.subVectors(r,t),rr.subVectors(i,t),Nc.subVectors(e,t);let o=ki.dot(ki),a=ki.dot(rr),c=ki.dot(Nc),l=rr.dot(rr),u=rr.dot(Nc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,m=(o*u-a*c)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,sr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,sr.x),c.addScaledVector(o,sr.y),c.addScaledVector(a,sr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Oc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Oc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,i),zc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oc,s.x),o.addScaledVector(Bc,s.y),o.addScaledVector(zc,s.z),o}static isFrontFacing(e,t,i,r){return ki.subVectors(i,t),rr.subVectors(e,t),ki.cross(rr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),ki.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Fs.subVectors(r,i),Os.subVectors(s,i),Uc.subVectors(e,i);let c=Fs.dot(Uc),l=Os.dot(Uc);if(c<=0&&l<=0)return t.copy(i);kc.subVectors(e,r);let u=Fs.dot(kc),d=Os.dot(kc);if(u>=0&&d<=u)return t.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Fs,o);Fc.subVectors(e,s);let p=Fs.dot(Fc),m=Os.dot(Fc);if(m>=0&&p<=m)return t.copy(s);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Os,a);let g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return xf.subVectors(s,r),a=(d-u)/(d-u+(p-m)),t.copy(r).addScaledVector(xf,a);let h=1/(g+v+f);return o=v*h,a=f*h,t.copy(i).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Yt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Yt.workingColorSpace){if(e=Sv(e,1),t=ti(t,0,1),i=ti(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Vc(o,s,e+1/3),this.g=Vc(o,s,e),this.b=Vc(o,s,e-1/3)}return Yt.toWorkingColorSpace(this,r),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let i=xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=Ec(e.r),this.g=Ec(e.g),this.b=Ec(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return Yt.fromWorkingColorSpace(jn.copy(this),e),Math.round(ti(jn.r*255,0,255))*65536+Math.round(ti(jn.g*255,0,255))*256+Math.round(ti(jn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.fromWorkingColorSpace(jn.copy(this),t);let i=jn.r,r=jn.g,s=jn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=ei){Yt.fromWorkingColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,r=jn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Pa);let i=wc(Rr.h,Pa.h,t),r=wc(Rr.s,Pa.s,t),s=wc(Rr.l,Pa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new wt;wt.NAMES=xp;var Bv=0,Fr=class extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Yo(),this.name="",this.type="Material",this.blending=Ws,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=tu,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eu&&(i.blendSrc=this.blendSrc),this.blendDst!==tu&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},di=class extends Fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _n=new J,Ia=new kt,Pn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=ur,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Po(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ci(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Po(t,this.array)),t}setX(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Po(t,this.array)),t}setY(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Po(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Po(t,this.array)),t}setW(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array),r=ci(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array),r=ci(r,this.array),s=ci(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}};var ll=class extends Pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cl=class extends Pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tn=class extends Pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},zv=0,Ti=new en,Hc=new $n,Bs=new J,yi=new Ri,Uo=new Ri,Fn=new J,In=class n extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?cl:ll)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new It().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new tn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(yi.min,Uo.min),yi.expandByPoint(Fn),Fn.addVectors(yi.max,Uo.max),yi.expandByPoint(Fn)):(yi.expandByPoint(Uo.min),yi.expandByPoint(Uo.max))}yi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Fn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fn.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),Fn.add(Bs)),r=Math.max(r,i.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<i.count;k++)a[k]=new J,c[k]=new J;let l=new J,u=new J,d=new J,f=new kt,p=new kt,m=new kt,v=new J,g=new J;function h(k,G,b){l.fromBufferAttribute(i,k),u.fromBufferAttribute(i,G),d.fromBufferAttribute(i,b),f.fromBufferAttribute(s,k),p.fromBufferAttribute(s,G),m.fromBufferAttribute(s,b),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let M=1/(p.x*m.y-m.x*p.y);isFinite(M)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(M),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(M),a[k].add(v),a[G].add(v),a[b].add(v),c[k].add(g),c[G].add(g),c[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let k=0,G=w.length;k<G;++k){let b=w[k],M=b.start,S=b.count;for(let E=M,R=M+S;E<R;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new J,A=new J,I=new J,C=new J;function T(k){I.fromBufferAttribute(r,k),C.copy(I);let G=a[k];_.copy(G),_.sub(I.multiplyScalar(I.dot(G))).normalize(),A.crossVectors(C,G);let M=A.dot(c[k])<0?-1:1;o.setXYZW(k,_.x,_.y,_.z,M)}for(let k=0,G=w.length;k<G;++k){let b=w[k],M=b.start,S=b.count;for(let E=M,R=M+S;E<R;E+=3)T(e.getX(E+0)),T(e.getX(E+1)),T(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new J,s=new J,o=new J,a=new J,c=new J,l=new J,u=new J,d=new J;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let h=0;h<u;h++)f[m++]=l[p++]}return new Pn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new en,os=new Vo,La=new Qs,_f=new J,Da=new J,Na=new J,Ua=new J,Gc=new J,ka=new J,bf=new J,Fa=new J,$t=class extends $n{constructor(e=new In,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ka.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Gc.fromBufferAttribute(d,e),o?ka.addScaledVector(Gc,u):ka.addScaledVector(Gc.sub(t),u))}t.add(ka)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),os.copy(e.ray).recast(e.near),!(La.containsPoint(os.origin)===!1&&(os.intersectSphere(La,_f)===null||os.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(yf.copy(s).invert(),os.copy(e.ray).applyMatrix4(yf),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],h=o[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let A=w,I=_;A<I;A+=3){let C=a.getX(A),T=a.getX(A+1),k=a.getX(A+2);r=Oa(this,h,e,i,l,u,d,C,T,k),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){let w=a.getX(g),_=a.getX(g+1),A=a.getX(g+2);r=Oa(this,o,e,i,l,u,d,w,_,A),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],h=o[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let A=w,I=_;A<I;A+=3){let C=A,T=A+1,k=A+2;r=Oa(this,h,e,i,l,u,d,C,T,k),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){let w=g,_=g+1,A=g+2;r=Oa(this,o,e,i,l,u,d,w,_,A),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Vv(n,e,t,i,r,s,o,a){let c;if(e.side===Yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Nr,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Fa);return l<t.near||l>t.far?null:{distance:l,point:Fa.clone(),object:n}}function Oa(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Da),n.getVertexPosition(c,Na),n.getVertexPosition(l,Ua);let u=Vv(n,e,t,i,Da,Na,Ua,bf);if(u){let d=new J;lr.getBarycoord(bf,Da,Na,Ua,d),r&&(u.uv=lr.getInterpolatedAttribute(r,a,c,l,d,new kt)),s&&(u.uv1=lr.getInterpolatedAttribute(s,a,c,l,d,new kt)),o&&(u.normal=lr.getInterpolatedAttribute(o,a,c,l,d,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new J,materialIndex:0};lr.getNormal(Da,Na,Ua,f.normal),u.face=f,u.barycoord=d}return u}var ms=class n extends In{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function m(v,g,h,w,_,A,I,C,T,k,G){let b=A/T,M=I/k,S=A/2,E=I/2,R=C/2,N=T+1,F=k+1,$=0,U=0,ie=new J;for(let ue=0;ue<F;ue++){let le=ue*M-E;for(let Z=0;Z<N;Z++){let Y=Z*b-S;ie[v]=Y*w,ie[g]=le*_,ie[h]=R,l.push(ie.x,ie.y,ie.z),ie[v]=0,ie[g]=0,ie[h]=C>0?1:-1,u.push(ie.x,ie.y,ie.z),d.push(Z/T),d.push(1-ue/k),$+=1}}for(let ue=0;ue<k;ue++)for(let le=0;le<T;le++){let Z=f+le+N*ue,Y=f+le+N*(ue+1),H=f+(le+1)+N*(ue+1),K=f+(le+1)+N*ue;c.push(Z,Y,K),c.push(Y,H,K),U+=6}a.addGroup(p,U,G),p+=U,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=eo(n[t]);for(let r in i)e[r]=i[r]}return e}function Hv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}var Gv={clone:eo,merge:Qn},Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$i=class extends Fr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=Hv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ul=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=dr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pr=new J,Mf=new kt,wf=new kt,ui=class extends ul{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zu*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,wf),t.subVectors(wf,Mf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=-90,Vs=1,Wu=class extends $n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ui(zs,Vs,e,t);r.layers=this.layers,this.add(r);let s=new ui(zs,Vs,e,t);s.layers=this.layers,this.add(s);let o=new ui(zs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new ui(zs,Vs,e,t);a.layers=this.layers,this.add(a);let c=new ui(zs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new ui(zs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===dr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},dl=class extends _i{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qu=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new dl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ms(5,5,5),s=new $i({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Lr});s.uniforms.tEquirect.value=t;let o=new $t(r,s),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=Fi),new Wu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Wc=new J,Xv=new J,jv=new It,ar=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Wc.subVectors(i,t).cross(Xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jv.getNormalMatrix(e),r=this.coplanarPoint(Wc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new Qs,Ba=new J,Go=class{constructor(e=new ar,t=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=dr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],v=r[10],g=r[11],h=r[12],w=r[13],_=r[14],A=r[15];if(i[0].setComponents(c-s,f-l,g-p,A-h).normalize(),i[1].setComponents(c+s,f+l,g+p,A+h).normalize(),i[2].setComponents(c+o,f+u,g+m,A+w).normalize(),i[3].setComponents(c-o,f-u,g-m,A-w).normalize(),i[4].setComponents(c-a,f-d,g-v,A-_).normalize(),t===dr)i[5].setComponents(c+a,f+d,g+v,A+_).normalize();else if(t===rl)i[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _p(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Yv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<d.length;p++){let m=d[f],v=d[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let v=d[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var gs=class n extends In{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,f=t/c,p=[],m=[],v=[],g=[];for(let h=0;h<u;h++){let w=h*f-o;for(let _=0;_<l;_++){let A=_*d-s;m.push(A,-w,0),v.push(0,0,1),g.push(_/a),g.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<a;w++){let _=w+l*h,A=w+l*(h+1),I=w+1+l*(h+1),C=w+1+l*h;p.push(_,A,C),p.push(A,I,C)}this.setIndex(p),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$v=`#ifdef USE_ALPHAHASH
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
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,Fx=`#ifdef USE_LIGHTMAP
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fy=`#ifdef USE_SKINNING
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
}`,Pt={alphahash_fragment:$v,alphahash_pars_fragment:Zv,alphamap_fragment:Jv,alphamap_pars_fragment:Kv,alphatest_fragment:Qv,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:rx,begin_vertex:sx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:vx,common:xx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:_x,displacementmap_pars_vertex:bx,displacementmap_vertex:Mx,emissivemap_fragment:wx,emissivemap_pars_fragment:Sx,colorspace_fragment:Ex,colorspace_pars_fragment:Ax,envmap_fragment:Tx,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Rx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Vx,envmap_vertex:Ix,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Nx,fog_pars_fragment:Ux,gradientmap_pars_fragment:kx,lightmap_pars_fragment:Fx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Bx,lights_pars_begin:zx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:qx,lights_physical_fragment:Xx,lights_physical_pars_fragment:jx,lights_fragment_begin:Yx,lights_fragment_maps:$x,lights_fragment_end:Zx,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:ey,map_fragment:ty,map_pars_fragment:ny,map_particle_fragment:iy,map_particle_pars_fragment:ry,metalnessmap_fragment:sy,metalnessmap_pars_fragment:oy,morphinstance_vertex:ay,morphcolor_vertex:ly,morphnormal_vertex:cy,morphtarget_pars_vertex:uy,morphtarget_vertex:dy,normal_fragment_begin:hy,normal_fragment_maps:fy,normal_pars_fragment:py,normal_pars_vertex:my,normal_vertex:gy,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:_y,iridescence_pars_fragment:by,opaque_fragment:My,packing:wy,premultiplied_alpha_fragment:Sy,project_vertex:Ey,dithering_fragment:Ay,dithering_pars_fragment:Ty,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Py,shadowmap_pars_vertex:Iy,shadowmap_vertex:Ly,shadowmask_pars_fragment:Dy,skinbase_vertex:Ny,skinning_pars_vertex:Uy,skinning_vertex:ky,skinnormal_vertex:Fy,specularmap_fragment:Oy,specularmap_pars_fragment:By,tonemapping_fragment:zy,tonemapping_pars_fragment:Vy,transmission_fragment:Hy,transmission_pars_fragment:Gy,uv_pars_fragment:Wy,uv_pars_vertex:qy,uv_vertex:Xy,worldpos_vertex:jy,background_vert:Yy,background_frag:$y,backgroundCube_vert:Zy,backgroundCube_frag:Jy,cube_vert:Ky,cube_frag:Qy,depth_vert:e1,depth_frag:t1,distanceRGBA_vert:n1,distanceRGBA_frag:i1,equirect_vert:r1,equirect_frag:s1,linedashed_vert:o1,linedashed_frag:a1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:u1,meshlambert_frag:d1,meshmatcap_vert:h1,meshmatcap_frag:f1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:v1,meshphysical_vert:x1,meshphysical_frag:y1,meshtoon_vert:_1,meshtoon_frag:b1,points_vert:M1,points_frag:w1,shadow_vert:S1,shadow_frag:E1,sprite_vert:A1,sprite_frag:T1},je={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ji={basic:{uniforms:Qn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Qn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new wt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Qn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Qn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Qn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new wt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Qn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Qn([je.points,je.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Qn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Qn([je.common,je.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Qn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Qn([je.sprite,je.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Qn([je.common,je.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Qn([je.lights,je.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};ji.physical={uniforms:Qn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var za={r:0,b:0,g:0},ls=new Yi,C1=new en;function R1(n,e,t,i,r,s,o){let a=new wt(0),c=s===!0?0:1,l,u,d=null,f=0,p=null;function m(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function v(w){let _=!1,A=m(w);A===null?h(a,c):A&&A.isColor&&(h(A,1),_=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,_){let A=m(_);A&&(A.isCubeTexture||A.mapping===El)?(u===void 0&&(u=new $t(new ms(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:eo(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(ls)),u.material.toneMapped=Yt.getTransfer(A.colorSpace)!==on,(d!==A||f!==A.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=A,f=A.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new $t(new gs(2,2),new $i({name:"BackgroundMaterial",uniforms:eo(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(A.colorSpace)!==on,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=A,f=A.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,_){w.getRGB(za,yp(n)),i.buffers.color.setClear(za.r,za.g,za.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),c=_,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(a,c)},render:v,addToRenderList:g}}function P1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(b,M,S,E,R){let N=!1,F=d(E,S,M);s!==F&&(s=F,l(s.object)),N=p(b,E,S,R),N&&m(b,E,S,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,A(b,M,S,E),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,M,S){let E=S.wireframe===!0,R=i[b.id];R===void 0&&(R={},i[b.id]=R);let N=R[M.id];N===void 0&&(N={},R[M.id]=N);let F=N[E];return F===void 0&&(F=f(c()),N[E]=F),F}function f(b){let M=[],S=[],E=[];for(let R=0;R<t;R++)M[R]=0,S[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:S,attributeDivisors:E,object:b,attributes:{},index:null}}function p(b,M,S,E){let R=s.attributes,N=M.attributes,F=0,$=S.getAttributes();for(let U in $)if($[U].location>=0){let ue=R[U],le=N[U];if(le===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),ue===void 0||ue.attribute!==le||le&&ue.data!==le.data)return!0;F++}return s.attributesNum!==F||s.index!==E}function m(b,M,S,E){let R={},N=M.attributes,F=0,$=S.getAttributes();for(let U in $)if($[U].location>=0){let ue=N[U];ue===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor));let le={};le.attribute=ue,ue&&ue.data&&(le.data=ue.data),R[U]=le,F++}s.attributes=R,s.attributesNum=F,s.index=E}function v(){let b=s.newAttributes;for(let M=0,S=b.length;M<S;M++)b[M]=0}function g(b){h(b,0)}function h(b,M){let S=s.newAttributes,E=s.enabledAttributes,R=s.attributeDivisors;S[b]=1,E[b]===0&&(n.enableVertexAttribArray(b),E[b]=1),R[b]!==M&&(n.vertexAttribDivisor(b,M),R[b]=M)}function w(){let b=s.newAttributes,M=s.enabledAttributes;for(let S=0,E=M.length;S<E;S++)M[S]!==b[S]&&(n.disableVertexAttribArray(S),M[S]=0)}function _(b,M,S,E,R,N,F){F===!0?n.vertexAttribIPointer(b,M,S,R,N):n.vertexAttribPointer(b,M,S,E,R,N)}function A(b,M,S,E){v();let R=E.attributes,N=S.getAttributes(),F=M.defaultAttributeValues;for(let $ in N){let U=N[$];if(U.location>=0){let ie=R[$];if(ie===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){let ue=ie.normalized,le=ie.itemSize,Z=e.get(ie);if(Z===void 0)continue;let Y=Z.buffer,H=Z.type,K=Z.bytesPerElement,re=H===n.INT||H===n.UNSIGNED_INT||ie.gpuType===xd;if(ie.isInterleavedBufferAttribute){let de=ie.data,we=de.stride,Le=ie.offset;if(de.isInstancedInterleavedBuffer){for(let Re=0;Re<U.locationSize;Re++)h(U.location+Re,de.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Re=0;Re<U.locationSize;Re++)g(U.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Re=0;Re<U.locationSize;Re++)_(U.location+Re,le/U.locationSize,H,ue,we*K,(Le+le/U.locationSize*Re)*K,re)}else{if(ie.isInstancedBufferAttribute){for(let de=0;de<U.locationSize;de++)h(U.location+de,ie.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let de=0;de<U.locationSize;de++)g(U.location+de);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let de=0;de<U.locationSize;de++)_(U.location+de,le/U.locationSize,H,ue,le*K,le/U.locationSize*de*K,re)}}else if(F!==void 0){let ue=F[$];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(U.location,ue);break;case 3:n.vertexAttrib3fv(U.location,ue);break;case 4:n.vertexAttrib4fv(U.location,ue);break;default:n.vertexAttrib1fv(U.location,ue)}}}}w()}function I(){k();for(let b in i){let M=i[b];for(let S in M){let E=M[S];for(let R in E)u(E[R].object),delete E[R];delete M[S]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let M=i[b.id];for(let S in M){let E=M[S];for(let R in E)u(E[R].object),delete E[R];delete M[S]}delete i[b.id]}function T(b){for(let M in i){let S=i[M];if(S[b.id]===void 0)continue;let E=S[b.id];for(let R in E)u(E[R].object),delete E[R];delete S[b.id]}}function k(){G(),o=!0,s!==r&&(s=r,l(s.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:k,resetDefaultState:G,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function I1(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];t.update(p,i,1)}function c(l,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v];for(let v=0;v<f.length;v++)t.update(m,i,f[v])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function L1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Oi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let k=T===jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==hr&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ur&&!k)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:A,vertexTextures:I,maxSamples:C}}function D1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ar,a=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,h=n.get(d);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let w=s?0:i,_=w*4,A=h.clippingState||null;c.value=A,A=u(m,f,_,p);for(let I=0;I!==_;++I)A[I]=t[I];h.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let h=p+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<h)&&(g=new Float32Array(h));for(let _=0,A=p;_!==v;++_,A+=4)o.copy(d[_]).applyMatrix4(w,a),o.normal.toArray(g,A),g[A+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function N1(n){let e=new WeakMap;function t(o,a){return a===cu?o.mapping=$s:a===uu&&(o.mapping=Zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cu||a===uu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new qu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var to=class extends ul{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gs=4,Sf=[.125,.215,.35,.446,.526,.582],hs=20,qc=new to,Ef=new wt,Xc=null,jc=0,Yc=0,$c=!1,us=(1+Math.sqrt(5))/2,Hs=1/us,Af=[new J(-us,Hs,0),new J(us,Hs,0),new J(-Hs,0,us),new J(Hs,0,us),new J(0,us,-Hs),new J(0,us,Hs),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],no=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,jc,Yc),this._renderer.xr.enabled=$c,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:jo,format:Oi,colorSpace:Br,depthBuffer:!1},r=Tf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U1(s)),this._blurMaterial=k1(s,e,t)}return r}_compileMaterial(e){let t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,r){let a=new ui(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ef),u.toneMapping=Dr,u.autoClear=!1;let p=new di({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),m=new $t(new ms,p),v=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(Ef),v=!0);for(let h=0;h<6;h++){let w=h%3;w===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):w===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));let _=this._cubeSize;Va(r,w*_,h>2?_:0,_,_),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===$s||e.mapping===Zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Va(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Af[(r-s-1)%Af.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new $t(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*hs-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):hs;g>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let h=[],w=0;for(let T=0;T<hs;++T){let k=T/v,G=Math.exp(-k*k/2);h.push(G),T===0?w+=G:T<g&&(w+=2*G)}for(let T=0;T<h.length;T++)h[T]=h[T]/w;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-i;let A=this._sizeLods[r],I=3*A*(r>_-Gs?r-_+Gs:0),C=4*(this._cubeSize-A);Va(t,I,C,3*A,2*A),c.setRenderTarget(t),c.render(d,qc)}};function U1(n){let e=[],t=[],i=[],r=n,s=n-Gs+1+Sf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Gs?c=Sf[o-n+Gs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,m=6,v=3,g=2,h=1,w=new Float32Array(v*m*p),_=new Float32Array(g*m*p),A=new Float32Array(h*m*p);for(let C=0;C<p;C++){let T=C%3*2/3-1,k=C>2?0:-1,G=[T,k,0,T+2/3,k,0,T+2/3,k+1,0,T,k,0,T+2/3,k+1,0,T,k+1,0];w.set(G,v*m*C),_.set(f,g*m*C);let b=[C,C,C,C,C,C];A.set(b,h*m*C)}let I=new In;I.setAttribute("position",new Pn(w,v)),I.setAttribute("uv",new Pn(_,g)),I.setAttribute("faceIndex",new Pn(A,h)),e.push(I),r>Gs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tf(n,e,t){let i=new fr(n,e,t);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Va(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function k1(n,e,t){let i=new Float32Array(hs),r=new J(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ed(),fragmentShader:`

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
	`}function F1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===cu||c===uu,u=c===$s||c===Zs;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new no(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new no(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function O1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ka("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function B1(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,h=v.length;g<h;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let m in p){let v=p[m];for(let g=0,h=v.length;g<h;g++)e.update(v[g],n.ARRAY_BUFFER)}}function l(d){let f=[],p=d.index,m=d.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let _=0,A=w.length;_<A;_+=3){let I=w[_+0],C=w[_+1],T=w[_+2];f.push(I,C,C,T,T,I)}}else if(m!==void 0){let w=m.array;v=m.version;for(let _=0,A=w.length/3-1;_<A;_+=3){let I=_+0,C=_+1,T=_+2;f.push(I,C,C,T,T,I)}}else return;let g=new(vp(f)?cl:ll)(f,1);g.version=v;let h=s.get(d);h&&e.remove(h),s.set(d,g)}function u(d){let f=s.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function z1(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function l(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,f*o,m),t.update(p,i,m))}function u(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,m);let g=0;for(let h=0;h<m;h++)g+=p[h];t.update(g,i,1)}function d(f,p,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<f.length;h++)l(f[h]/o,p[h],v[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,v,0,m);let h=0;for(let w=0;w<m;w++)h+=p[w];for(let w=0;w<v.length;w++)t.update(h,i,v[w])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function V1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function H1(n,e,t){let i=new WeakMap,r=new Jt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let G=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let A=a.attributes.position.count*_,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let C=new Float32Array(A*I*4*d),T=new al(C,A,I,d);T.type=ur,T.needsUpdate=!0;let k=_*4;for(let b=0;b<d;b++){let M=g[b],S=h[b],E=w[b],R=A*I*4*b;for(let N=0;N<M.count;N++){let F=N*k;p===!0&&(r.fromBufferAttribute(M,N),C[R+F+0]=r.x,C[R+F+1]=r.y,C[R+F+2]=r.z,C[R+F+3]=0),m===!0&&(r.fromBufferAttribute(S,N),C[R+F+4]=r.x,C[R+F+5]=r.y,C[R+F+6]=r.z,C[R+F+7]=0),v===!0&&(r.fromBufferAttribute(E,N),C[R+F+8]=r.x,C[R+F+9]=r.y,C[R+F+10]=r.z,C[R+F+11]=E.itemSize===4?r.w:1)}}f={count:d,texture:T,size:new kt(A,I)},i.set(a,f),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function G1(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var hl=class extends _i{constructor(e,t,i,r,s,o,a,c,l,u=qs){if(u!==qs&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===qs&&(i=ps),i===void 0&&u===Ks&&(i=Js),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ci,this.minFilter=c!==void 0?c:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bp=new _i,Pf=new hl(1,1),Mp=new al,wp=new Gu,Sp=new dl,If=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function ao(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=If[r];if(s===void 0&&(s=new Float32Array(r),If[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=Lf[e];t===void 0&&(t=new Int32Array(e),Lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function W1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function Y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),Dn(t,i)}}function $1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),Dn(t,i)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),Dn(t,i)}}function J1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function t_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function s_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Pf.compareFunction=gp,s=Pf):s=bp,t.setTexture2D(e||s,r)}function o_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wp,r)}function a_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Sp,r)}function l_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mp,r)}function c_(n){switch(n){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return j1;case 35674:return Y1;case 35675:return $1;case 35676:return Z1;case 5124:case 35670:return J1;case 35667:case 35671:return K1;case 35668:case 35672:return Q1;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}function u_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=ao(e,this.size,2);n.uniform2fv(this.addr,t)}function h_(n,e){let t=ao(e,this.size,3);n.uniform3fv(this.addr,t)}function f_(n,e){let t=ao(e,this.size,4);n.uniform4fv(this.addr,t)}function p_(n,e){let t=ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function m_(n,e){let t=ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function g_(n,e){let t=ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function v_(n,e){n.uniform1iv(this.addr,e)}function x_(n,e){n.uniform2iv(this.addr,e)}function y_(n,e){n.uniform3iv(this.addr,e)}function __(n,e){n.uniform4iv(this.addr,e)}function b_(n,e){n.uniform1uiv(this.addr,e)}function M_(n,e){n.uniform2uiv(this.addr,e)}function w_(n,e){n.uniform3uiv(this.addr,e)}function S_(n,e){n.uniform4uiv(this.addr,e)}function E_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||bp,s[o])}function A_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wp,s[o])}function T_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Sp,s[o])}function C_(n,e,t){let i=this.cache,r=e.length,s=Tl(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Mp,s[o])}function R_(n){switch(n){case 5126:return u_;case 35664:return d_;case 35665:return h_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return v_;case 35667:case 35671:return x_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return b_;case 36294:return M_;case 36295:return w_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return C_}}var Xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function kf(n,e){n.seq.push(e),n.map[e.id]=e}function P_(n,e,t){let i=n.name,r=i.length;for(Zc.lastIndex=0;;){let s=Zc.exec(i),o=Zc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){kf(t,l===void 0?new Xu(a,n,e):new ju(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Yu(a),kf(t,d)),t=d}}}var js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);P_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Ff(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var I_=37297,L_=0;function D_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function N_(n){let e=Yt.getPrimaries(Yt.workingColorSpace),t=Yt.getPrimaries(n),i;switch(e===t?i="":e===il&&t===nl?i="LinearDisplayP3ToLinearSRGB":e===nl&&t===il&&(i="LinearSRGBToLinearDisplayP3"),n){case Br:case Al:return[i,"LinearTransferOETF"];case ei:case Sd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Of(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+D_(n.getShaderSource(e),o)}else return r}function U_(n,e){let t=N_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function k_(n,e){let t;switch(e){case av:t="Linear";break;case lv:t="Reinhard";break;case cv:t="Cineon";break;case vd:t="ACESFilmic";break;case dv:t="AgX";break;case hv:t="Neutral";break;case uv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new J;function F_(){Yt.getLuminanceCoefficients(Ha);let n=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),e}function X_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===np?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===z0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===or&&(e="SHADOWMAP_TYPE_VSM"),e}function j_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Zs:e="ENVMAP_TYPE_CUBE";break;case El:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function $_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ip:e="ENVMAP_BLENDING_MULTIPLY";break;case sv:e="ENVMAP_BLENDING_MIX";break;case ov:e="ENVMAP_BLENDING_ADD";break}return e}function Z_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function J_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=X_(t),l=j_(t),u=Y_(t),d=$_(t),f=Z_(t),p=O_(t),m=B_(s),v=r.createProgram(),g,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Oo).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Oo).join(`
`),h.length>0&&(h+=`
`)):(g=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),h=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Dr?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),F_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),o=$u(o),o=Bf(o,t),o=zf(o,t),a=$u(a),a=Bf(a,t),a=zf(a,t),o=Vf(o),a=Vf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=w+g+o,A=w+h+a,I=Ff(r,r.VERTEX_SHADER,_),C=Ff(r,r.FRAGMENT_SHADER,A);r.attachShader(v,I),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(M){if(n.debug.checkShaderErrors){let S=r.getProgramInfoLog(v).trim(),E=r.getShaderInfoLog(I).trim(),R=r.getShaderInfoLog(C).trim(),N=!0,F=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,I,C);else{let $=Of(r,I,"vertex"),U=Of(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+S+`
`+$+`
`+U)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(E===""||R==="")&&(F=!1);F&&(M.diagnostics={runnable:N,programLog:S,vertexShader:{log:E,prefix:g},fragmentShader:{log:R,prefix:h}})}r.deleteShader(I),r.deleteShader(C),k=new js(r,v),G=z_(r,v)}let k;this.getUniforms=function(){return k===void 0&&T(this),k};let G;this.getAttributes=function(){return G===void 0&&T(this),G};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,I_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=C,this}var K_=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ju(e),t.set(e,i)),i}},Ju=class{constructor(e){this.id=K_++,this.code=e,this.usedTimes=0}};function Q_(n,e,t,i,r,s,o){let a=new Ho,c=new Zu,l=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,p=r.vertexTextures,m=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function h(b,M,S,E,R){let N=E.fog,F=R.geometry,$=b.isMeshStandardMaterial?E.environment:null,U=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),ie=U&&U.mapping===El?U.image.height:null,ue=v[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let le=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Z=le!==void 0?le.length:0,Y=0;F.morphAttributes.position!==void 0&&(Y=1),F.morphAttributes.normal!==void 0&&(Y=2),F.morphAttributes.color!==void 0&&(Y=3);let H,K,re,de;if(ue){let pn=ji[ue];H=pn.vertexShader,K=pn.fragmentShader}else H=b.vertexShader,K=b.fragmentShader,c.update(b),re=c.getVertexShaderID(b),de=c.getFragmentShaderID(b);let we=n.getRenderTarget(),Le=R.isInstancedMesh===!0,Re=R.isBatchedMesh===!0,Te=!!b.map,We=!!b.matcap,W=!!U,lt=!!b.aoMap,ct=!!b.lightMap,pe=!!b.bumpMap,me=!!b.normalMap,Ae=!!b.displacementMap,ke=!!b.emissiveMap,O=!!b.metalnessMap,P=!!b.roughnessMap,oe=b.anisotropy>0,be=b.clearcoat>0,Pe=b.dispersion>0,_e=b.iridescence>0,ve=b.sheen>0,Ee=b.transmission>0,ye=oe&&!!b.anisotropyMap,Ie=be&&!!b.clearcoatMap,xe=be&&!!b.clearcoatNormalMap,ze=be&&!!b.clearcoatRoughnessMap,Ze=_e&&!!b.iridescenceMap,Ke=_e&&!!b.iridescenceThicknessMap,He=ve&&!!b.sheenColorMap,ot=ve&&!!b.sheenRoughnessMap,Je=!!b.specularMap,St=!!b.specularColorMap,q=!!b.specularIntensityMap,qe=Ee&&!!b.transmissionMap,he=Ee&&!!b.thicknessMap,Se=!!b.gradientMap,Ue=!!b.alphaMap,Fe=b.alphaTest>0,gt=!!b.alphaHash,Ot=!!b.extensions,un=Dr;b.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(un=n.toneMapping);let Lt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:H,fragmentShader:K,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Re,batchingColor:Re&&R._colorsTexture!==null,instancing:Le,instancingColor:Le&&R.instanceColor!==null,instancingMorph:Le&&R.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Br,alphaToCoverage:!!b.alphaToCoverage,map:Te,matcap:We,envMap:W,envMapMode:W&&U.mapping,envMapCubeUVHeight:ie,aoMap:lt,lightMap:ct,bumpMap:pe,normalMap:me,displacementMap:p&&Ae,emissiveMap:ke,normalMapObjectSpace:me&&b.normalMapType===gv,normalMapTangentSpace:me&&b.normalMapType===mp,metalnessMap:O,roughnessMap:P,anisotropy:oe,anisotropyMap:ye,clearcoat:be,clearcoatMap:Ie,clearcoatNormalMap:xe,clearcoatRoughnessMap:ze,dispersion:Pe,iridescence:_e,iridescenceMap:Ze,iridescenceThicknessMap:Ke,sheen:ve,sheenColorMap:He,sheenRoughnessMap:ot,specularMap:Je,specularColorMap:St,specularIntensityMap:q,transmission:Ee,transmissionMap:qe,thicknessMap:he,gradientMap:Se,opaque:b.transparent===!1&&b.blending===Ws&&b.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Fe,alphaHash:gt,combine:b.combine,mapUv:Te&&g(b.map.channel),aoMapUv:lt&&g(b.aoMap.channel),lightMapUv:ct&&g(b.lightMap.channel),bumpMapUv:pe&&g(b.bumpMap.channel),normalMapUv:me&&g(b.normalMap.channel),displacementMapUv:Ae&&g(b.displacementMap.channel),emissiveMapUv:ke&&g(b.emissiveMap.channel),metalnessMapUv:O&&g(b.metalnessMap.channel),roughnessMapUv:P&&g(b.roughnessMap.channel),anisotropyMapUv:ye&&g(b.anisotropyMap.channel),clearcoatMapUv:Ie&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(b.sheenRoughnessMap.channel),specularMapUv:Je&&g(b.specularMap.channel),specularColorMapUv:St&&g(b.specularColorMap.channel),specularIntensityMapUv:q&&g(b.specularIntensityMap.channel),transmissionMapUv:qe&&g(b.transmissionMap.channel),thicknessMapUv:he&&g(b.thicknessMap.channel),alphaMapUv:Ue&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(me||oe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Te||Ue),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:R.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Y,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:un,decodeVideoTexture:Te&&b.map.isVideoTexture===!0&&Yt.getTransfer(b.map.colorSpace)===on,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===Yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function w(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let S in b.defines)M.push(S),M.push(b.defines[S]);return b.isRawShaderMaterial===!1&&(_(M,b),A(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function A(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),b.push(a.mask)}function I(b){let M=v[b.type],S;if(M){let E=ji[M];S=Gv.clone(E.uniforms)}else S=b.uniforms;return S}function C(b,M){let S;for(let E=0,R=u.length;E<R;E++){let N=u[E];if(N.cacheKey===M){S=N,++S.usedTimes;break}}return S===void 0&&(S=new J_(n,M,b,s),u.push(S)),S}function T(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function k(b){c.remove(b)}function G(){c.dispose()}return{getParameters:h,getProgramCacheKey:w,getUniforms:I,acquireProgram:C,releaseProgram:T,releaseShaderCache:k,programs:u,dispose:G}}function eb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function tb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,p,m,v,g){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=m,h.renderOrder=d.renderOrder,h.z=v,h.group=g),e++,h}function a(d,f,p,m,v,g){let h=o(d,f,p,m,v,g);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function c(d,f,p,m,v,g){let h=o(d,f,p,m,v,g);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||tb),i.length>1&&i.sort(f||Gf),r.length>1&&r.sort(f||Gf)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function nb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Wf,n.set(i,[o])):r>=s.length?(o=new Wf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ib(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new wt};break;case"SpotLight":t={position:new J,direction:new J,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function rb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var sb=0;function ob(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ab(n){let e=new ib,t=rb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new J);let r=new J,s=new en,o=new en;function a(l){let u=0,d=0,f=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let p=0,m=0,v=0,g=0,h=0,w=0,_=0,A=0,I=0,C=0,T=0;l.sort(ob);for(let G=0,b=l.length;G<b;G++){let M=l[G],S=M.color,E=M.intensity,R=M.distance,N=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=S.r*E,d+=S.g*E,f+=S.b*E;else if(M.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(M.sh.coefficients[F],E);T++}else if(M.isDirectionalLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let $=M.shadow,U=t.get(M);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=M.shadow.matrix,w++}i.directional[p]=F,p++}else if(M.isSpotLight){let F=e.get(M);F.position.setFromMatrixPosition(M.matrixWorld),F.color.copy(S).multiplyScalar(E),F.distance=R,F.coneCos=Math.cos(M.angle),F.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),F.decay=M.decay,i.spot[v]=F;let $=M.shadow;if(M.map&&(i.spotLightMap[I]=M.map,I++,$.updateMatrices(M),M.castShadow&&C++),i.spotLightMatrix[v]=$.matrix,M.castShadow){let U=t.get(M);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=N,A++}v++}else if(M.isRectAreaLight){let F=e.get(M);F.color.copy(S).multiplyScalar(E),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=F,g++}else if(M.isPointLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),F.distance=M.distance,F.decay=M.decay,M.castShadow){let $=M.shadow,U=t.get(M);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,U.shadowCameraNear=$.camera.near,U.shadowCameraFar=$.camera.far,i.pointShadow[m]=U,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=M.shadow.matrix,_++}i.point[m]=F,m++}else if(M.isHemisphereLight){let F=e.get(M);F.skyColor.copy(M.color).multiplyScalar(E),F.groundColor.copy(M.groundColor).multiplyScalar(E),i.hemi[h]=F,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=je.LTC_FLOAT_1,i.rectAreaLTC2=je.LTC_FLOAT_2):(i.rectAreaLTC1=je.LTC_HALF_1,i.rectAreaLTC2=je.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let k=i.hash;(k.directionalLength!==p||k.pointLength!==m||k.spotLength!==v||k.rectAreaLength!==g||k.hemiLength!==h||k.numDirectionalShadows!==w||k.numPointShadows!==_||k.numSpotShadows!==A||k.numSpotMaps!==I||k.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=A+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,k.directionalLength=p,k.pointLength=m,k.spotLength=v,k.rectAreaLength=g,k.hemiLength=h,k.numDirectionalShadows=w,k.numPointShadows=_,k.numSpotShadows=A,k.numSpotMaps=I,k.numLightProbes=T,i.version=sb++)}function c(l,u){let d=0,f=0,p=0,m=0,v=0,g=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let _=l[h];if(_.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),d++}else if(_.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let A=i.rectArea[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let A=i.hemi[v];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function qf(n){let e=new ab(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function lb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new qf(n),e.set(r,[a])):s>=o.length?(a=new qf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ku=class extends Fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qu=class extends Fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},cb=`void main() {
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
}`;function db(n,e,t){let i=new Go,r=new kt,s=new kt,o=new Jt,a=new Ku({depthPacking:mv}),c=new Qu,l={},u=t.maxTextureSize,d={[Nr]:Yn,[Yn]:Nr,[Gn]:Gn},f=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:cb,fragmentShader:ub}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new In;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=np;let h=this.type;this.render=function(C,T,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let G=n.getRenderTarget(),b=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),S=n.state;S.setBlending(Lr),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let E=h!==or&&this.type===or,R=h===or&&this.type!==or;for(let N=0,F=C.length;N<F;N++){let $=C[N],U=$.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let ie=U.getFrameExtents();if(r.multiply(ie),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ie.x),r.x=s.x*ie.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ie.y),r.y=s.y*ie.y,U.mapSize.y=s.y)),U.map===null||E===!0||R===!0){let le=this.type!==or?{minFilter:Ci,magFilter:Ci}:{};U.map!==null&&U.map.dispose(),U.map=new fr(r.x,r.y,le),U.map.texture.name=$.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let ue=U.getViewportCount();for(let le=0;le<ue;le++){let Z=U.getViewport(le);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),S.viewport(o),U.updateMatrices($,le),i=U.getFrustum(),A(T,k,U.camera,$,this.type)}U.isPointLightShadow!==!0&&this.type===or&&w(U,k),U.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(G,b,M)};function w(C,T){let k=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new fr(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,k,f,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,k,p,v,null)}function _(C,T,k,G){let b=null,M=k.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(M!==void 0)b=M;else if(b=k.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let S=b.uuid,E=T.uuid,R=l[S];R===void 0&&(R={},l[S]=R);let N=R[E];N===void 0&&(N=b.clone(),R[E]=N,T.addEventListener("dispose",I)),b=N}if(b.visible=T.visible,b.wireframe=T.wireframe,G===or?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let S=n.properties.get(b);S.light=k}return b}function A(C,T,k,G,b){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===or)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,C.matrixWorld);let E=e.update(C),R=C.material;if(Array.isArray(R)){let N=E.groups;for(let F=0,$=N.length;F<$;F++){let U=N[F],ie=R[U.materialIndex];if(ie&&ie.visible){let ue=_(C,ie,G,b);C.onBeforeShadow(n,C,T,k,E,ue,U),n.renderBufferDirect(k,null,E,ue,C,U),C.onAfterShadow(n,C,T,k,E,ue,U)}}}else if(R.visible){let N=_(C,R,G,b);C.onBeforeShadow(n,C,T,k,E,N,null),n.renderBufferDirect(k,null,E,N,C,null),C.onAfterShadow(n,C,T,k,E,N,null)}}let S=C.children;for(let E=0,R=S.length;E<R;E++)A(S[E],T,k,G,b)}function I(C){C.target.removeEventListener("dispose",I);for(let k in l){let G=l[k],b=C.target.uuid;b in G&&(G[b].dispose(),delete G[b])}}}var hb={[nu]:iu,[ru]:au,[su]:lu,[Ys]:ou,[iu]:nu,[au]:ru,[lu]:su,[ou]:Ys};function fb(n){function e(){let q=!1,qe=new Jt,he=null,Se=new Jt(0,0,0,0);return{setMask:function(Ue){he!==Ue&&!q&&(n.colorMask(Ue,Ue,Ue,Ue),he=Ue)},setLocked:function(Ue){q=Ue},setClear:function(Ue,Fe,gt,Ot,un){un===!0&&(Ue*=Ot,Fe*=Ot,gt*=Ot),qe.set(Ue,Fe,gt,Ot),Se.equals(qe)===!1&&(n.clearColor(Ue,Fe,gt,Ot),Se.copy(qe))},reset:function(){q=!1,he=null,Se.set(-1,0,0,0)}}}function t(){let q=!1,qe=!1,he=null,Se=null,Ue=null;return{setReversed:function(Fe){qe=Fe},setTest:function(Fe){Fe?re(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(Fe){he!==Fe&&!q&&(n.depthMask(Fe),he=Fe)},setFunc:function(Fe){if(qe&&(Fe=hb[Fe]),Se!==Fe){switch(Fe){case nu:n.depthFunc(n.NEVER);break;case iu:n.depthFunc(n.ALWAYS);break;case ru:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case au:n.depthFunc(n.GREATER);break;case lu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Fe}},setLocked:function(Fe){q=Fe},setClear:function(Fe){Ue!==Fe&&(n.clearDepth(Fe),Ue=Fe)},reset:function(){q=!1,he=null,Se=null,Ue=null}}}function i(){let q=!1,qe=null,he=null,Se=null,Ue=null,Fe=null,gt=null,Ot=null,un=null;return{setTest:function(Lt){q||(Lt?re(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(Lt){qe!==Lt&&!q&&(n.stencilMask(Lt),qe=Lt)},setFunc:function(Lt,pn,Sn){(he!==Lt||Se!==pn||Ue!==Sn)&&(n.stencilFunc(Lt,pn,Sn),he=Lt,Se=pn,Ue=Sn)},setOp:function(Lt,pn,Sn){(Fe!==Lt||gt!==pn||Ot!==Sn)&&(n.stencilOp(Lt,pn,Sn),Fe=Lt,gt=pn,Ot=Sn)},setLocked:function(Lt){q=Lt},setClear:function(Lt){un!==Lt&&(n.clearStencil(Lt),un=Lt)},reset:function(){q=!1,qe=null,he=null,Se=null,Ue=null,Fe=null,gt=null,Ot=null,un=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,f=[],p=null,m=!1,v=null,g=null,h=null,w=null,_=null,A=null,I=null,C=new wt(0,0,0),T=0,k=!1,G=null,b=null,M=null,S=null,E=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec($)[1]),N=F>=1):$.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),N=F>=2);let U=null,ie={},ue=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),Z=new Jt().fromArray(ue),Y=new Jt().fromArray(le);function H(q,qe,he,Se){let Ue=new Uint8Array(4),Fe=n.createTexture();n.bindTexture(q,Fe),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<he;gt++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(qe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(qe+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Fe}let K={};K[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),re(n.DEPTH_TEST),s.setFunc(Ys),ct(!1),pe(Jh),re(n.CULL_FACE),W(Lr);function re(q){l[q]!==!0&&(n.enable(q),l[q]=!0)}function de(q){l[q]!==!1&&(n.disable(q),l[q]=!1)}function we(q,qe){return u[q]!==qe?(n.bindFramebuffer(q,qe),u[q]=qe,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=qe),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=qe),!0):!1}function Le(q,qe){let he=f,Se=!1;if(q){he=d.get(qe),he===void 0&&(he=[],d.set(qe,he));let Ue=q.textures;if(he.length!==Ue.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Fe=0,gt=Ue.length;Fe<gt;Fe++)he[Fe]=n.COLOR_ATTACHMENT0+Fe;he.length=Ue.length,Se=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Se=!0);Se&&n.drawBuffers(he)}function Re(q){return p!==q?(n.useProgram(q),p=q,!0):!1}let Te={[ds]:n.FUNC_ADD,[H0]:n.FUNC_SUBTRACT,[G0]:n.FUNC_REVERSE_SUBTRACT};Te[W0]=n.MIN,Te[q0]=n.MAX;let We={[X0]:n.ZERO,[j0]:n.ONE,[Y0]:n.SRC_COLOR,[eu]:n.SRC_ALPHA,[ev]:n.SRC_ALPHA_SATURATE,[K0]:n.DST_COLOR,[Z0]:n.DST_ALPHA,[$0]:n.ONE_MINUS_SRC_COLOR,[tu]:n.ONE_MINUS_SRC_ALPHA,[Q0]:n.ONE_MINUS_DST_COLOR,[J0]:n.ONE_MINUS_DST_ALPHA,[tv]:n.CONSTANT_COLOR,[nv]:n.ONE_MINUS_CONSTANT_COLOR,[iv]:n.CONSTANT_ALPHA,[rv]:n.ONE_MINUS_CONSTANT_ALPHA};function W(q,qe,he,Se,Ue,Fe,gt,Ot,un,Lt){if(q===Lr){m===!0&&(de(n.BLEND),m=!1);return}if(m===!1&&(re(n.BLEND),m=!0),q!==V0){if(q!==v||Lt!==k){if((g!==ds||_!==ds)&&(n.blendEquation(n.FUNC_ADD),g=ds,_=ds),Lt)switch(q){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.ONE,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}h=null,w=null,A=null,I=null,C.set(0,0,0),T=0,v=q,k=Lt}return}Ue=Ue||qe,Fe=Fe||he,gt=gt||Se,(qe!==g||Ue!==_)&&(n.blendEquationSeparate(Te[qe],Te[Ue]),g=qe,_=Ue),(he!==h||Se!==w||Fe!==A||gt!==I)&&(n.blendFuncSeparate(We[he],We[Se],We[Fe],We[gt]),h=he,w=Se,A=Fe,I=gt),(Ot.equals(C)===!1||un!==T)&&(n.blendColor(Ot.r,Ot.g,Ot.b,un),C.copy(Ot),T=un),v=q,k=!1}function lt(q,qe){q.side===Gn?de(n.CULL_FACE):re(n.CULL_FACE);let he=q.side===Yn;qe&&(he=!he),ct(he),q.blending===Ws&&q.transparent===!1?W(Lr):W(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),r.setMask(q.colorWrite);let Se=q.stencilWrite;o.setTest(Se),Se&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ae(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(q){G!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),G=q)}function pe(q){q!==O0?(re(n.CULL_FACE),q!==b&&(q===Jh?n.cullFace(n.BACK):q===B0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),b=q}function me(q){q!==M&&(N&&n.lineWidth(q),M=q)}function Ae(q,qe,he){q?(re(n.POLYGON_OFFSET_FILL),(S!==qe||E!==he)&&(n.polygonOffset(qe,he),S=qe,E=he)):de(n.POLYGON_OFFSET_FILL)}function ke(q){q?re(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function O(q){q===void 0&&(q=n.TEXTURE0+R-1),U!==q&&(n.activeTexture(q),U=q)}function P(q,qe,he){he===void 0&&(U===null?he=n.TEXTURE0+R-1:he=U);let Se=ie[he];Se===void 0&&(Se={type:void 0,texture:void 0},ie[he]=Se),(Se.type!==q||Se.texture!==qe)&&(U!==he&&(n.activeTexture(he),U=he),n.bindTexture(q,qe||K[q]),Se.type=q,Se.texture=qe)}function oe(){let q=ie[U];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function be(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ie(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ze(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ze(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ke(q){Z.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),Z.copy(q))}function He(q){Y.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),Y.copy(q))}function ot(q,qe){let he=c.get(qe);he===void 0&&(he=new WeakMap,c.set(qe,he));let Se=he.get(q);Se===void 0&&(Se=n.getUniformBlockIndex(qe,q.name),he.set(q,Se))}function Je(q,qe){let Se=c.get(qe).get(q);a.get(qe)!==Se&&(n.uniformBlockBinding(qe,Se,q.__bindingPointIndex),a.set(qe,Se))}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},U=null,ie={},u={},d=new WeakMap,f=[],p=null,m=!1,v=null,g=null,h=null,w=null,_=null,A=null,I=null,C=new wt(0,0,0),T=0,k=!1,G=null,b=null,M=null,S=null,E=null,Z.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:re,disable:de,bindFramebuffer:we,drawBuffers:Le,useProgram:Re,setBlending:W,setMaterial:lt,setFlipSided:ct,setCullFace:pe,setLineWidth:me,setPolygonOffset:Ae,setScissorTest:ke,activeTexture:O,bindTexture:P,unbindTexture:oe,compressedTexImage2D:be,compressedTexImage3D:Pe,texImage2D:ze,texImage3D:Ze,updateUBOMapping:ot,uniformBlockBinding:Je,texStorage2D:Ie,texStorage3D:xe,texSubImage2D:_e,texSubImage3D:ve,compressedTexSubImage2D:Ee,compressedTexSubImage3D:ye,scissor:Ke,viewport:He,reset:St}}function Xf(n,e,t,i){let r=pb(i);switch(t){case lp:return n*e;case up:return n*e;case dp:return n*e*2;case hp:return n*e/r.components*r.byteLength;case bd:return n*e/r.components*r.byteLength;case fp:return n*e*2/r.components*r.byteLength;case Md:return n*e*2/r.components*r.byteLength;case cp:return n*e*3/r.components*r.byteLength;case Oi:return n*e*4/r.components*r.byteLength;case wd:return n*e*4/r.components*r.byteLength;case ja:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:case gu:return Math.max(n,16)*Math.max(e,8)/4;case fu:case mu:return Math.max(n,8)*Math.max(e,8)/2;case vu:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ja:case Nu:case Uu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pp:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fu:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pb(n){switch(n){case hr:case sp:return{byteLength:1,components:1};case zo:case op:case jo:return{byteLength:2,components:1};case yd:case _d:return{byteLength:2,components:4};case ps:case xd:case ur:return{byteLength:4,components:1};case ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function mb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,P){return p?new OffscreenCanvas(O,P):sl("canvas")}function v(O,P,oe){let be=1,Pe=ke(O);if((Pe.width>oe||Pe.height>oe)&&(be=oe/Math.max(Pe.width,Pe.height)),be<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let _e=Math.floor(be*Pe.width),ve=Math.floor(be*Pe.height);d===void 0&&(d=m(_e,ve));let Ee=P?m(_e,ve):d;return Ee.width=_e,Ee.height=ve,Ee.getContext("2d").drawImage(O,0,0,_e,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Pe.width+"x"+Pe.height+") to ("+_e+"x"+ve+")."),Ee}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Pe.width+"x"+Pe.height+")."),O;return O}function g(O){return O.generateMipmaps&&O.minFilter!==Ci&&O.minFilter!==Fi}function h(O){n.generateMipmap(O)}function w(O,P,oe,be,Pe=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _e=P;if(P===n.RED&&(oe===n.FLOAT&&(_e=n.R32F),oe===n.HALF_FLOAT&&(_e=n.R16F),oe===n.UNSIGNED_BYTE&&(_e=n.R8)),P===n.RED_INTEGER&&(oe===n.UNSIGNED_BYTE&&(_e=n.R8UI),oe===n.UNSIGNED_SHORT&&(_e=n.R16UI),oe===n.UNSIGNED_INT&&(_e=n.R32UI),oe===n.BYTE&&(_e=n.R8I),oe===n.SHORT&&(_e=n.R16I),oe===n.INT&&(_e=n.R32I)),P===n.RG&&(oe===n.FLOAT&&(_e=n.RG32F),oe===n.HALF_FLOAT&&(_e=n.RG16F),oe===n.UNSIGNED_BYTE&&(_e=n.RG8)),P===n.RG_INTEGER&&(oe===n.UNSIGNED_BYTE&&(_e=n.RG8UI),oe===n.UNSIGNED_SHORT&&(_e=n.RG16UI),oe===n.UNSIGNED_INT&&(_e=n.RG32UI),oe===n.BYTE&&(_e=n.RG8I),oe===n.SHORT&&(_e=n.RG16I),oe===n.INT&&(_e=n.RG32I)),P===n.RGB_INTEGER&&(oe===n.UNSIGNED_BYTE&&(_e=n.RGB8UI),oe===n.UNSIGNED_SHORT&&(_e=n.RGB16UI),oe===n.UNSIGNED_INT&&(_e=n.RGB32UI),oe===n.BYTE&&(_e=n.RGB8I),oe===n.SHORT&&(_e=n.RGB16I),oe===n.INT&&(_e=n.RGB32I)),P===n.RGBA_INTEGER&&(oe===n.UNSIGNED_BYTE&&(_e=n.RGBA8UI),oe===n.UNSIGNED_SHORT&&(_e=n.RGBA16UI),oe===n.UNSIGNED_INT&&(_e=n.RGBA32UI),oe===n.BYTE&&(_e=n.RGBA8I),oe===n.SHORT&&(_e=n.RGBA16I),oe===n.INT&&(_e=n.RGBA32I)),P===n.RGB&&oe===n.UNSIGNED_INT_5_9_9_9_REV&&(_e=n.RGB9_E5),P===n.RGBA){let ve=Pe?tl:Yt.getTransfer(be);oe===n.FLOAT&&(_e=n.RGBA32F),oe===n.HALF_FLOAT&&(_e=n.RGBA16F),oe===n.UNSIGNED_BYTE&&(_e=ve===on?n.SRGB8_ALPHA8:n.RGBA8),oe===n.UNSIGNED_SHORT_4_4_4_4&&(_e=n.RGBA4),oe===n.UNSIGNED_SHORT_5_5_5_1&&(_e=n.RGB5_A1)}return(_e===n.R16F||_e===n.R32F||_e===n.RG16F||_e===n.RG32F||_e===n.RGBA16F||_e===n.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function _(O,P){let oe;return O?P===null||P===ps||P===Js?oe=n.DEPTH24_STENCIL8:P===ur?oe=n.DEPTH32F_STENCIL8:P===zo&&(oe=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ps||P===Js?oe=n.DEPTH_COMPONENT24:P===ur?oe=n.DEPTH_COMPONENT32F:P===zo&&(oe=n.DEPTH_COMPONENT16),oe}function A(O,P){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ci&&O.minFilter!==Fi?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function I(O){let P=O.target;P.removeEventListener("dispose",I),T(P),P.isVideoTexture&&u.delete(P)}function C(O){let P=O.target;P.removeEventListener("dispose",C),G(P)}function T(O){let P=i.get(O);if(P.__webglInit===void 0)return;let oe=O.source,be=f.get(oe);if(be){let Pe=be[P.__cacheKey];Pe.usedTimes--,Pe.usedTimes===0&&k(O),Object.keys(be).length===0&&f.delete(oe)}i.remove(O)}function k(O){let P=i.get(O);n.deleteTexture(P.__webglTexture);let oe=O.source,be=f.get(oe);delete be[P.__cacheKey],o.memory.textures--}function G(O){let P=i.get(O);if(O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(P.__webglFramebuffer[be]))for(let Pe=0;Pe<P.__webglFramebuffer[be].length;Pe++)n.deleteFramebuffer(P.__webglFramebuffer[be][Pe]);else n.deleteFramebuffer(P.__webglFramebuffer[be]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[be])}else{if(Array.isArray(P.__webglFramebuffer))for(let be=0;be<P.__webglFramebuffer.length;be++)n.deleteFramebuffer(P.__webglFramebuffer[be]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let be=0;be<P.__webglColorRenderbuffer.length;be++)P.__webglColorRenderbuffer[be]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[be]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let oe=O.textures;for(let be=0,Pe=oe.length;be<Pe;be++){let _e=i.get(oe[be]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(oe[be])}i.remove(O)}let b=0;function M(){b=0}function S(){let O=b;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),b+=1,O}function E(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function R(O,P){let oe=i.get(O);if(O.isVideoTexture&&me(O),O.isRenderTargetTexture===!1&&O.version>0&&oe.__version!==O.version){let be=O.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(oe,O,P);return}}t.bindTexture(n.TEXTURE_2D,oe.__webglTexture,n.TEXTURE0+P)}function N(O,P){let oe=i.get(O);if(O.version>0&&oe.__version!==O.version){Y(oe,O,P);return}t.bindTexture(n.TEXTURE_2D_ARRAY,oe.__webglTexture,n.TEXTURE0+P)}function F(O,P){let oe=i.get(O);if(O.version>0&&oe.__version!==O.version){Y(oe,O,P);return}t.bindTexture(n.TEXTURE_3D,oe.__webglTexture,n.TEXTURE0+P)}function $(O,P){let oe=i.get(O);if(O.version>0&&oe.__version!==O.version){H(oe,O,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture,n.TEXTURE0+P)}let U={[du]:n.REPEAT,[cr]:n.CLAMP_TO_EDGE,[hu]:n.MIRRORED_REPEAT},ie={[Ci]:n.NEAREST,[fv]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[Fi]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},ue={[vv]:n.NEVER,[wv]:n.ALWAYS,[xv]:n.LESS,[gp]:n.LEQUAL,[yv]:n.EQUAL,[Mv]:n.GEQUAL,[_v]:n.GREATER,[bv]:n.NOTEQUAL};function le(O,P){if(P.type===ur&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Fi||P.magFilter===_c||P.magFilter===Ma||P.magFilter===fs||P.minFilter===Fi||P.minFilter===_c||P.minFilter===Ma||P.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,U[P.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,U[P.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,U[P.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,ie[P.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,ie[P.minFilter]),P.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,ue[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ci||P.minFilter!==Ma&&P.minFilter!==fs||P.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Z(O,P){let oe=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",I));let be=P.source,Pe=f.get(be);Pe===void 0&&(Pe={},f.set(be,Pe));let _e=E(P);if(_e!==O.__cacheKey){Pe[_e]===void 0&&(Pe[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,oe=!0),Pe[_e].usedTimes++;let ve=Pe[O.__cacheKey];ve!==void 0&&(Pe[O.__cacheKey].usedTimes--,ve.usedTimes===0&&k(P)),O.__cacheKey=_e,O.__webglTexture=Pe[_e].texture}return oe}function Y(O,P,oe){let be=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(be=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(be=n.TEXTURE_3D);let Pe=Z(O,P),_e=P.source;t.bindTexture(be,O.__webglTexture,n.TEXTURE0+oe);let ve=i.get(_e);if(_e.version!==ve.__version||Pe===!0){t.activeTexture(n.TEXTURE0+oe);let Ee=Yt.getPrimaries(Yt.workingColorSpace),ye=P.colorSpace===Ir?null:Yt.getPrimaries(P.colorSpace),Ie=P.colorSpace===Ir||Ee===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let xe=v(P.image,!1,r.maxTextureSize);xe=Ae(P,xe);let ze=s.convert(P.format,P.colorSpace),Ze=s.convert(P.type),Ke=w(P.internalFormat,ze,Ze,P.colorSpace,P.isVideoTexture);le(be,P);let He,ot=P.mipmaps,Je=P.isVideoTexture!==!0,St=ve.__version===void 0||Pe===!0,q=_e.dataReady,qe=A(P,xe);if(P.isDepthTexture)Ke=_(P.format===Ks,P.type),St&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Ke,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Ke,xe.width,xe.height,0,ze,Ze,null));else if(P.isDataTexture)if(ot.length>0){Je&&St&&t.texStorage2D(n.TEXTURE_2D,qe,Ke,ot[0].width,ot[0].height);for(let he=0,Se=ot.length;he<Se;he++)He=ot[he],Je?q&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,He.width,He.height,ze,Ze,He.data):t.texImage2D(n.TEXTURE_2D,he,Ke,He.width,He.height,0,ze,Ze,He.data);P.generateMipmaps=!1}else Je?(St&&t.texStorage2D(n.TEXTURE_2D,qe,Ke,xe.width,xe.height),q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe.width,xe.height,ze,Ze,xe.data)):t.texImage2D(n.TEXTURE_2D,0,Ke,xe.width,xe.height,0,ze,Ze,xe.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Je&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Ke,ot[0].width,ot[0].height,xe.depth);for(let he=0,Se=ot.length;he<Se;he++)if(He=ot[he],P.format!==Oi)if(ze!==null)if(Je){if(q)if(P.layerUpdates.size>0){let Ue=Xf(He.width,He.height,P.format,P.type);for(let Fe of P.layerUpdates){let gt=He.data.subarray(Fe*Ue/He.data.BYTES_PER_ELEMENT,(Fe+1)*Ue/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Fe,He.width,He.height,1,ze,gt,0,0)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,He.width,He.height,xe.depth,ze,He.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Ke,He.width,He.height,xe.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,He.width,He.height,xe.depth,ze,Ze,He.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Ke,He.width,He.height,xe.depth,0,ze,Ze,He.data)}else{Je&&St&&t.texStorage2D(n.TEXTURE_2D,qe,Ke,ot[0].width,ot[0].height);for(let he=0,Se=ot.length;he<Se;he++)He=ot[he],P.format!==Oi?ze!==null?Je?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,He.width,He.height,ze,He.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Ke,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?q&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,He.width,He.height,ze,Ze,He.data):t.texImage2D(n.TEXTURE_2D,he,Ke,He.width,He.height,0,ze,Ze,He.data)}else if(P.isDataArrayTexture)if(Je){if(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Ke,xe.width,xe.height,xe.depth),q)if(P.layerUpdates.size>0){let he=Xf(xe.width,xe.height,P.format,P.type);for(let Se of P.layerUpdates){let Ue=xe.data.subarray(Se*he/xe.data.BYTES_PER_ELEMENT,(Se+1)*he/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,xe.width,xe.height,1,ze,Ze,Ue)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,ze,Ze,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,xe.width,xe.height,xe.depth,0,ze,Ze,xe.data);else if(P.isData3DTexture)Je?(St&&t.texStorage3D(n.TEXTURE_3D,qe,Ke,xe.width,xe.height,xe.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,ze,Ze,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,xe.width,xe.height,xe.depth,0,ze,Ze,xe.data);else if(P.isFramebufferTexture){if(St)if(Je)t.texStorage2D(n.TEXTURE_2D,qe,Ke,xe.width,xe.height);else{let he=xe.width,Se=xe.height;for(let Ue=0;Ue<qe;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Ke,he,Se,0,ze,Ze,null),he>>=1,Se>>=1}}else if(ot.length>0){if(Je&&St){let he=ke(ot[0]);t.texStorage2D(n.TEXTURE_2D,qe,Ke,he.width,he.height)}for(let he=0,Se=ot.length;he<Se;he++)He=ot[he],Je?q&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ze,Ze,He):t.texImage2D(n.TEXTURE_2D,he,Ke,ze,Ze,He);P.generateMipmaps=!1}else if(Je){if(St){let he=ke(xe);t.texStorage2D(n.TEXTURE_2D,qe,Ke,he.width,he.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze,Ze,xe)}else t.texImage2D(n.TEXTURE_2D,0,Ke,ze,Ze,xe);g(P)&&h(be),ve.__version=_e.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function H(O,P,oe){if(P.image.length!==6)return;let be=Z(O,P),Pe=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+oe);let _e=i.get(Pe);if(Pe.version!==_e.__version||be===!0){t.activeTexture(n.TEXTURE0+oe);let ve=Yt.getPrimaries(Yt.workingColorSpace),Ee=P.colorSpace===Ir?null:Yt.getPrimaries(P.colorSpace),ye=P.colorSpace===Ir||ve===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ie=P.isCompressedTexture||P.image[0].isCompressedTexture,xe=P.image[0]&&P.image[0].isDataTexture,ze=[];for(let Se=0;Se<6;Se++)!Ie&&!xe?ze[Se]=v(P.image[Se],!0,r.maxCubemapSize):ze[Se]=xe?P.image[Se].image:P.image[Se],ze[Se]=Ae(P,ze[Se]);let Ze=ze[0],Ke=s.convert(P.format,P.colorSpace),He=s.convert(P.type),ot=w(P.internalFormat,Ke,He,P.colorSpace),Je=P.isVideoTexture!==!0,St=_e.__version===void 0||be===!0,q=Pe.dataReady,qe=A(P,Ze);le(n.TEXTURE_CUBE_MAP,P);let he;if(Ie){Je&&St&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,ot,Ze.width,Ze.height);for(let Se=0;Se<6;Se++){he=ze[Se].mipmaps;for(let Ue=0;Ue<he.length;Ue++){let Fe=he[Ue];P.format!==Oi?Ke!==null?Je?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,0,0,Fe.width,Fe.height,Ke,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,ot,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,0,0,Fe.width,Fe.height,Ke,He,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue,ot,Fe.width,Fe.height,0,Ke,He,Fe.data)}}}else{if(he=P.mipmaps,Je&&St){he.length>0&&qe++;let Se=ke(ze[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,ot,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(xe){Je?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ze[Se].width,ze[Se].height,Ke,He,ze[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ot,ze[Se].width,ze[Se].height,0,Ke,He,ze[Se].data);for(let Ue=0;Ue<he.length;Ue++){let gt=he[Ue].image[Se].image;Je?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,0,0,gt.width,gt.height,Ke,He,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,ot,gt.width,gt.height,0,Ke,He,gt.data)}}else{Je?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ke,He,ze[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ot,Ke,He,ze[Se]);for(let Ue=0;Ue<he.length;Ue++){let Fe=he[Ue];Je?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,0,0,Ke,He,Fe.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ue+1,ot,Ke,He,Fe.image[Se])}}}g(P)&&h(n.TEXTURE_CUBE_MAP),_e.__version=Pe.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function K(O,P,oe,be,Pe,_e){let ve=s.convert(oe.format,oe.colorSpace),Ee=s.convert(oe.type),ye=w(oe.internalFormat,ve,Ee,oe.colorSpace);if(!i.get(P).__hasExternalTextures){let xe=Math.max(1,P.width>>_e),ze=Math.max(1,P.height>>_e);Pe===n.TEXTURE_3D||Pe===n.TEXTURE_2D_ARRAY?t.texImage3D(Pe,_e,ye,xe,ze,P.depth,0,ve,Ee,null):t.texImage2D(Pe,_e,ye,xe,ze,0,ve,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),pe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,Pe,i.get(oe).__webglTexture,0,ct(P)):(Pe===n.TEXTURE_2D||Pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,be,Pe,i.get(oe).__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(O,P,oe){if(n.bindRenderbuffer(n.RENDERBUFFER,O),P.depthBuffer){let be=P.depthTexture,Pe=be&&be.isDepthTexture?be.type:null,_e=_(P.stencilBuffer,Pe),ve=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=ct(P);pe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,_e,P.width,P.height):oe?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,_e,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,_e,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,O)}else{let be=P.textures;for(let Pe=0;Pe<be.length;Pe++){let _e=be[Pe],ve=s.convert(_e.format,_e.colorSpace),Ee=s.convert(_e.type),ye=w(_e.internalFormat,ve,Ee,_e.colorSpace),Ie=ct(P);oe&&pe(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,ye,P.width,P.height):pe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,ye,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ye,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),R(P.depthTexture,0);let be=i.get(P.depthTexture).__webglTexture,Pe=ct(P);if(P.depthTexture.format===qs)pe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,be,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,be,0);else if(P.depthTexture.format===Ks)pe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,be,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,be,0);else throw new Error("Unknown depthTexture format")}function we(O){let P=i.get(O),oe=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let be=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),be){let Pe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,be.removeEventListener("dispose",Pe)};be.addEventListener("dispose",Pe),P.__depthDisposeCallback=Pe}P.__boundDepthTexture=be}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");de(P.__webglFramebuffer,O)}else if(oe){P.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[be]),P.__webglDepthbuffer[be]===void 0)P.__webglDepthbuffer[be]=n.createRenderbuffer(),re(P.__webglDepthbuffer[be],O,!1);else{let Pe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=P.__webglDepthbuffer[be];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),re(P.__webglDepthbuffer,O,!1);else{let be=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(O,P,oe){let be=i.get(O);P!==void 0&&K(be.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),oe!==void 0&&we(O)}function Re(O){let P=O.texture,oe=i.get(O),be=i.get(P);O.addEventListener("dispose",C);let Pe=O.textures,_e=O.isWebGLCubeRenderTarget===!0,ve=Pe.length>1;if(ve||(be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture()),be.__version=P.version,o.memory.textures++),_e){oe.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(P.mipmaps&&P.mipmaps.length>0){oe.__webglFramebuffer[Ee]=[];for(let ye=0;ye<P.mipmaps.length;ye++)oe.__webglFramebuffer[Ee][ye]=n.createFramebuffer()}else oe.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){oe.__webglFramebuffer=[];for(let Ee=0;Ee<P.mipmaps.length;Ee++)oe.__webglFramebuffer[Ee]=n.createFramebuffer()}else oe.__webglFramebuffer=n.createFramebuffer();if(ve)for(let Ee=0,ye=Pe.length;Ee<ye;Ee++){let Ie=i.get(Pe[Ee]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&pe(O)===!1){oe.__webglMultisampledFramebuffer=n.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let Ee=0;Ee<Pe.length;Ee++){let ye=Pe[Ee];oe.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,oe.__webglColorRenderbuffer[Ee]);let Ie=s.convert(ye.format,ye.colorSpace),xe=s.convert(ye.type),ze=w(ye.internalFormat,Ie,xe,ye.colorSpace,O.isXRRenderTarget===!0),Ze=ct(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,ze,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,oe.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(oe.__webglDepthRenderbuffer=n.createRenderbuffer(),re(oe.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,be.__webglTexture),le(n.TEXTURE_CUBE_MAP,P);for(let Ee=0;Ee<6;Ee++)if(P.mipmaps&&P.mipmaps.length>0)for(let ye=0;ye<P.mipmaps.length;ye++)K(oe.__webglFramebuffer[Ee][ye],O,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ye);else K(oe.__webglFramebuffer[Ee],O,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);g(P)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let Ee=0,ye=Pe.length;Ee<ye;Ee++){let Ie=Pe[Ee],xe=i.get(Ie);t.bindTexture(n.TEXTURE_2D,xe.__webglTexture),le(n.TEXTURE_2D,Ie),K(oe.__webglFramebuffer,O,Ie,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),g(Ie)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ee=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,be.__webglTexture),le(Ee,P),P.mipmaps&&P.mipmaps.length>0)for(let ye=0;ye<P.mipmaps.length;ye++)K(oe.__webglFramebuffer[ye],O,P,n.COLOR_ATTACHMENT0,Ee,ye);else K(oe.__webglFramebuffer,O,P,n.COLOR_ATTACHMENT0,Ee,0);g(P)&&h(Ee),t.unbindTexture()}O.depthBuffer&&we(O)}function Te(O){let P=O.textures;for(let oe=0,be=P.length;oe<be;oe++){let Pe=P[oe];if(g(Pe)){let _e=O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ve=i.get(Pe).__webglTexture;t.bindTexture(_e,ve),h(_e),t.unbindTexture()}}}let We=[],W=[];function lt(O){if(O.samples>0){if(pe(O)===!1){let P=O.textures,oe=O.width,be=O.height,Pe=n.COLOR_BUFFER_BIT,_e=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(O),Ee=P.length>1;if(Ee)for(let ye=0;ye<P.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<P.length;ye++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Pe|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Pe|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Ie=i.get(P[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,oe,be,0,0,oe,be,Pe,n.NEAREST),c===!0&&(We.length=0,W.length=0,We.push(n.COLOR_ATTACHMENT0+ye),O.depthBuffer&&O.resolveDepthBuffer===!1&&(We.push(_e),W.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let ye=0;ye<P.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Ie=i.get(P[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let P=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function ct(O){return Math.min(r.maxSamples,O.samples)}function pe(O){let P=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function me(O){let P=o.render.frame;u.get(O)!==P&&(u.set(O,P),O.update())}function Ae(O,P){let oe=O.colorSpace,be=O.format,Pe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||oe!==Br&&oe!==Ir&&(Yt.getTransfer(oe)===on?(be!==Oi||Pe!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),P}function ke(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=S,this.resetTextureUnits=M,this.setTexture2D=R,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=$,this.rebindTextures=Le,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=K,this.useMultisampledRTT=pe}function gb(n,e){function t(i,r=Ir){let s,o=Yt.getTransfer(r);if(i===hr)return n.UNSIGNED_BYTE;if(i===yd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_d)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ap)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sp)return n.BYTE;if(i===op)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===xd)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===ur)return n.FLOAT;if(i===jo)return n.HALF_FLOAT;if(i===lp)return n.ALPHA;if(i===cp)return n.RGB;if(i===Oi)return n.RGBA;if(i===up)return n.LUMINANCE;if(i===dp)return n.LUMINANCE_ALPHA;if(i===qs)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===hp)return n.RED;if(i===bd)return n.RED_INTEGER;if(i===fp)return n.RG;if(i===Md)return n.RG_INTEGER;if(i===wd)return n.RGBA_INTEGER;if(i===ja||i===Ya||i===$a||i===Za)if(o===on)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fu||i===pu||i===mu||i===gu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vu||i===xu||i===yu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vu||i===xu)return o===on?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===yu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_u||i===bu||i===Mu||i===wu||i===Su||i===Eu||i===Au||i===Tu||i===Cu||i===Ru||i===Pu||i===Iu||i===Lu||i===Du)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_u)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Su)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ru)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Iu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lu)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return o===on?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ja||i===Nu||i===Uu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ja)return o===on?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pp||i===ku||i===Fu||i===Ou)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ku)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ou)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ed=class extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bi=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),h=this._getHandJoint(l,v);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xb=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new _i,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $i({vertexShader:xb,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Ur{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,m=null,v=new td,g=t.getContextAttributes(),h=null,w=null,_=[],A=[],I=new kt,C=null,T=new ui;T.layers.enable(1),T.viewport=new Jt;let k=new ui;k.layers.enable(2),k.viewport=new Jt;let G=[T,k],b=new ed;b.layers.enable(1),b.layers.enable(2);let M=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=_[H];return K===void 0&&(K=new Bo,_[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=_[H];return K===void 0&&(K=new Bo,_[H]=K),K.getGripSpace()},this.getHand=function(H){let K=_[H];return K===void 0&&(K=new Bo,_[H]=K),K.getHandSpace()};function E(H){let K=A.indexOf(H.inputSource);if(K===-1)return;let re=_[K];re!==void 0&&(re.update(H.inputSource,H.frame,l||o),re.dispatchEvent({type:H.type,data:H.inputSource}))}function R(){r.removeEventListener("select",E),r.removeEventListener("selectstart",E),r.removeEventListener("selectend",E),r.removeEventListener("squeeze",E),r.removeEventListener("squeezestart",E),r.removeEventListener("squeezeend",E),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",N);for(let H=0;H<_.length;H++){let K=A[H];K!==null&&(A[H]=null,_[H].disconnect(K))}M=null,S=null,v.reset(),e.setRenderTarget(h),p=null,f=null,d=null,r=null,w=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",E),r.addEventListener("selectstart",E),r.addEventListener("selectend",E),r.addEventListener("squeeze",E),r.addEventListener("squeezestart",E),r.addEventListener("squeezeend",E),r.addEventListener("end",R),r.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),r.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new fr(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,re=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?Ks:qs,re=g.stencil?Js:ps);let we={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(we),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new fr(f.textureWidth,f.textureHeight,{format:Oi,type:hr,depthTexture:new hl(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Y.setContext(r),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(H){for(let K=0;K<H.removed.length;K++){let re=H.removed[K],de=A.indexOf(re);de>=0&&(A[de]=null,_[de].disconnect(re))}for(let K=0;K<H.added.length;K++){let re=H.added[K],de=A.indexOf(re);if(de===-1){for(let Le=0;Le<_.length;Le++)if(Le>=A.length){A.push(re),de=Le;break}else if(A[Le]===null){A[Le]=re,de=Le;break}if(de===-1)break}let we=_[de];we&&we.connect(re)}}let F=new J,$=new J;function U(H,K,re){F.setFromMatrixPosition(K.matrixWorld),$.setFromMatrixPosition(re.matrixWorld);let de=F.distanceTo($),we=K.projectionMatrix.elements,Le=re.projectionMatrix.elements,Re=we[14]/(we[10]-1),Te=we[14]/(we[10]+1),We=(we[9]+1)/we[5],W=(we[9]-1)/we[5],lt=(we[8]-1)/we[0],ct=(Le[8]+1)/Le[0],pe=Re*lt,me=Re*ct,Ae=de/(-lt+ct),ke=Ae*-lt;if(K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ke),H.translateZ(Ae),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),we[10]===-1)H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let O=Re+Ae,P=Te+Ae,oe=pe-ke,be=me+(de-ke),Pe=We*Te/P*O,_e=W*Te/P*O;H.projectionMatrix.makePerspective(oe,be,Pe,_e,O,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ie(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let K=H.near,re=H.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(re=v.depthFar)),b.near=k.near=T.near=K,b.far=k.far=T.far=re,(M!==b.near||S!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,S=b.far);let de=H.parent,we=b.cameras;ie(b,de);for(let Le=0;Le<we.length;Le++)ie(we[Le],de);we.length===2?U(b,T,k):b.projectionMatrix.copy(T.projectionMatrix),ue(H,b,de)};function ue(H,K,re){re===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(re.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=zu*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let le=null;function Z(H,K){if(u=K.getViewerPose(l||o),m=K,u!==null){let re=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let de=!1;re.length!==b.cameras.length&&(b.cameras.length=0,de=!0);for(let Le=0;Le<re.length;Le++){let Re=re[Le],Te=null;if(p!==null)Te=p.getViewport(Re);else{let W=d.getViewSubImage(f,Re);Te=W.viewport,Le===0&&(e.setRenderTargetTextures(w,W.colorTexture,f.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(w))}let We=G[Le];We===void 0&&(We=new ui,We.layers.enable(Le),We.viewport=new Jt,G[Le]=We),We.matrix.fromArray(Re.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Re.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Te.x,Te.y,Te.width,Te.height),Le===0&&(b.matrix.copy(We.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),de===!0&&b.cameras.push(We)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){let Le=d.getDepthInformation(re[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,r.renderState)}}for(let re=0;re<_.length;re++){let de=A[re],we=_[re];de!==null&&we!==void 0&&we.update(de,K,l||o)}le&&le(H,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let Y=new _p;Y.setAnimationLoop(Z),this.setAnimationLoop=function(H){le=H},this.dispose=function(){}}},cs=new Yi,_b=new en;function bb(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,yp(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,w,_,A){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),d(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h)):h.isMeshStandardMaterial?(s(g,h),f(g,h),h.isMeshPhysicalMaterial&&p(g,h,A)):h.isMeshMatcapMaterial?(s(g,h),m(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),v(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?c(g,h,w,_):h.isSpriteMaterial?l(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Yn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Yn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let w=e.get(h),_=w.envMap,A=w.envMapRotation;_&&(g.envMap.value=_,cs.copy(A),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),g.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(cs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,w,_){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*w,g.scale.value=_*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function l(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function d(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,w){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Yn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function v(g,h){let w=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Mb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,_){let A=_.program;i.uniformBlockBinding(w,A)}function l(w,_){let A=r[w.id];A===void 0&&(m(w),A=u(w),r[w.id]=A,w.addEventListener("dispose",g));let I=_.program;i.updateUBOMapping(w,I);let C=e.render.frame;s[w.id]!==C&&(f(w),s[w.id]=C)}function u(w){let _=d();w.__bindingPointIndex=_;let A=n.createBuffer(),I=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,A),A}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let _=r[w.id],A=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let C=0,T=A.length;C<T;C++){let k=Array.isArray(A[C])?A[C]:[A[C]];for(let G=0,b=k.length;G<b;G++){let M=k[G];if(p(M,C,G,I)===!0){let S=M.__offset,E=Array.isArray(M.value)?M.value:[M.value],R=0;for(let N=0;N<E.length;N++){let F=E[N],$=v(F);typeof F=="number"||typeof F=="boolean"?(M.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,S+R,M.__data)):F.isMatrix3?(M.__data[0]=F.elements[0],M.__data[1]=F.elements[1],M.__data[2]=F.elements[2],M.__data[3]=0,M.__data[4]=F.elements[3],M.__data[5]=F.elements[4],M.__data[6]=F.elements[5],M.__data[7]=0,M.__data[8]=F.elements[6],M.__data[9]=F.elements[7],M.__data[10]=F.elements[8],M.__data[11]=0):(F.toArray(M.__data,R),R+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,_,A,I){let C=w.value,T=_+"_"+A;if(I[T]===void 0)return typeof C=="number"||typeof C=="boolean"?I[T]=C:I[T]=C.clone(),!0;{let k=I[T];if(typeof C=="number"||typeof C=="boolean"){if(k!==C)return I[T]=C,!0}else if(k.equals(C)===!1)return k.copy(C),!0}return!1}function m(w){let _=w.uniforms,A=0,I=16;for(let T=0,k=_.length;T<k;T++){let G=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=G.length;b<M;b++){let S=G[b],E=Array.isArray(S.value)?S.value:[S.value];for(let R=0,N=E.length;R<N;R++){let F=E[R],$=v(F),U=A%I,ie=U%$.boundary,ue=U+ie;A+=ie,ue!==0&&I-ue<$.storage&&(A+=I-ue),S.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=A,A+=$.storage}}}let C=A%I;return C>0&&(A+=I-C),w.__size=A,w.__cache={},this}function v(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function g(w){let _=w.target;_.removeEventListener("dispose",g);let A=o.indexOf(_.__bindingPointIndex);o.splice(A,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function h(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}var fl=class{constructor(e={}){let{canvas:t=Ev(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),m=new Int32Array(4),v=null,g=null,h=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=Dr,this.toneMappingExposure=1;let _=this,A=!1,I=0,C=0,T=null,k=-1,G=null,b=new Jt,M=new Jt,S=null,E=new wt(0),R=0,N=t.width,F=t.height,$=1,U=null,ie=null,ue=new Jt(0,0,N,F),le=new Jt(0,0,N,F),Z=!1,Y=new Go,H=!1,K=!1,re=new en,de=new en,we=new J,Le=new Jt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function We(){return T===null?$:1}let W=i;function lt(D,Q){return t.getContext(D,Q)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),W===null){let Q="webgl2";if(W=lt(Q,D),W===null)throw lt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ct,pe,me,Ae,ke,O,P,oe,be,Pe,_e,ve,Ee,ye,Ie,xe,ze,Ze,Ke,He,ot,Je,St,q;function qe(){ct=new O1(W),ct.init(),Je=new gb(W,ct),pe=new L1(W,ct,e,Je),me=new fb(W),pe.reverseDepthBuffer&&me.buffers.depth.setReversed(!0),Ae=new V1(W),ke=new eb,O=new mb(W,ct,me,ke,pe,Je,Ae),P=new N1(_),oe=new F1(_),be=new Yv(W),St=new P1(W,be),Pe=new B1(W,be,Ae,St),_e=new G1(W,Pe,be,Ae),Ke=new H1(W,pe,O),xe=new D1(ke),ve=new Q_(_,P,oe,ct,pe,St,xe),Ee=new bb(_,ke),ye=new nb,Ie=new lb(ct),Ze=new R1(_,P,oe,me,_e,f,c),ze=new db(_,_e,pe),q=new Mb(W,Ae,pe,me),He=new I1(W,ct,Ae),ot=new z1(W,ct,Ae),Ae.programs=ve.programs,_.capabilities=pe,_.extensions=ct,_.properties=ke,_.renderLists=ye,_.shadowMap=ze,_.state=me,_.info=Ae}qe();let he=new nd(_,W);this.xr=he,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let D=ct.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ct.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(D){D!==void 0&&($=D,this.setSize(N,F,!1))},this.getSize=function(D){return D.set(N,F)},this.setSize=function(D,Q,ae=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=D,F=Q,t.width=Math.floor(D*$),t.height=Math.floor(Q*$),ae===!0&&(t.style.width=D+"px",t.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(N*$,F*$).floor()},this.setDrawingBufferSize=function(D,Q,ae){N=D,F=Q,$=ae,t.width=Math.floor(D*ae),t.height=Math.floor(Q*ae),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(b)},this.getViewport=function(D){return D.copy(ue)},this.setViewport=function(D,Q,ae,ce){D.isVector4?ue.set(D.x,D.y,D.z,D.w):ue.set(D,Q,ae,ce),me.viewport(b.copy(ue).multiplyScalar($).round())},this.getScissor=function(D){return D.copy(le)},this.setScissor=function(D,Q,ae,ce){D.isVector4?le.set(D.x,D.y,D.z,D.w):le.set(D,Q,ae,ce),me.scissor(M.copy(le).multiplyScalar($).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(D){me.setScissorTest(Z=D)},this.setOpaqueSort=function(D){U=D},this.setTransparentSort=function(D){ie=D},this.getClearColor=function(D){return D.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(D=!0,Q=!0,ae=!0){let ce=0;if(D){let ee=!1;if(T!==null){let Be=T.texture.format;ee=Be===wd||Be===Md||Be===bd}if(ee){let Be=T.texture.type,Ye=Be===hr||Be===ps||Be===zo||Be===Js||Be===yd||Be===_d,tt=Ze.getClearColor(),it=Ze.getClearAlpha(),mt=tt.r,xt=tt.g,at=tt.b;Ye?(p[0]=mt,p[1]=xt,p[2]=at,p[3]=it,W.clearBufferuiv(W.COLOR,0,p)):(m[0]=mt,m[1]=xt,m[2]=at,m[3]=it,W.clearBufferiv(W.COLOR,0,m))}else ce|=W.COLOR_BUFFER_BIT}Q&&(ce|=W.DEPTH_BUFFER_BIT,W.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ae&&(ce|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ye.dispose(),Ie.dispose(),ke.dispose(),P.dispose(),oe.dispose(),_e.dispose(),St.dispose(),q.dispose(),ve.dispose(),he.dispose(),he.removeEventListener("sessionstart",oi),he.removeEventListener("sessionend",Dt),Et.stop()};function Se(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=Ae.autoReset,Q=ze.enabled,ae=ze.autoUpdate,ce=ze.needsUpdate,ee=ze.type;qe(),Ae.autoReset=D,ze.enabled=Q,ze.autoUpdate=ae,ze.needsUpdate=ce,ze.type=ee}function Fe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function gt(D){let Q=D.target;Q.removeEventListener("dispose",gt),Ot(Q)}function Ot(D){un(D),ke.remove(D)}function un(D){let Q=ke.get(D).programs;Q!==void 0&&(Q.forEach(function(ae){ve.releaseProgram(ae)}),D.isShaderMaterial&&ve.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,ae,ce,ee,Be){Q===null&&(Q=Re);let Ye=ee.isMesh&&ee.matrixWorld.determinant()<0,tt=Un(D,Q,ae,ce,ee);me.setMaterial(ce,Ye);let it=ae.index,mt=1;if(ce.wireframe===!0){if(it=Pe.getWireframeAttribute(ae),it===void 0)return;mt=2}let xt=ae.drawRange,at=ae.attributes.position,Bt=xt.start*mt,Zt=(xt.start+xt.count)*mt;Be!==null&&(Bt=Math.max(Bt,Be.start*mt),Zt=Math.min(Zt,(Be.start+Be.count)*mt)),it!==null?(Bt=Math.max(Bt,0),Zt=Math.min(Zt,it.count)):at!=null&&(Bt=Math.max(Bt,0),Zt=Math.min(Zt,at.count));let Qt=Zt-Bt;if(Qt<0||Qt===1/0)return;St.setup(ee,ce,tt,ae,it);let Kn,Ht=He;if(it!==null&&(Kn=be.get(it),Ht=ot,Ht.setIndex(Kn)),ee.isMesh)ce.wireframe===!0?(me.setLineWidth(ce.wireframeLinewidth*We()),Ht.setMode(W.LINES)):Ht.setMode(W.TRIANGLES);else if(ee.isLine){let et=ce.linewidth;et===void 0&&(et=1),me.setLineWidth(et*We()),ee.isLineSegments?Ht.setMode(W.LINES):ee.isLineLoop?Ht.setMode(W.LINE_LOOP):Ht.setMode(W.LINE_STRIP)}else ee.isPoints?Ht.setMode(W.POINTS):ee.isSprite&&Ht.setMode(W.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Ht.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let et=ee._multiDrawStarts,An=ee._multiDrawCounts,zt=ee._multiDrawCount,qn=it?be.get(it).bytesPerElement:1,xr=ke.get(ce).currentProgram.getUniforms();for(let zn=0;zn<zt;zn++)xr.setValue(W,"_gl_DrawID",zn),Ht.render(et[zn]/qn,An[zn])}else if(ee.isInstancedMesh)Ht.renderInstances(Bt,Qt,ee.count);else if(ae.isInstancedBufferGeometry){let et=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,An=Math.min(ae.instanceCount,et);Ht.renderInstances(Bt,Qt,An)}else Ht.render(Bt,Qt)};function Lt(D,Q,ae){D.transparent===!0&&D.side===Gn&&D.forceSinglePass===!1?(D.side=Yn,D.needsUpdate=!0,bt(D,Q,ae),D.side=Nr,D.needsUpdate=!0,bt(D,Q,ae),D.side=Gn):bt(D,Q,ae)}this.compile=function(D,Q,ae=null){ae===null&&(ae=D),g=Ie.get(ae),g.init(Q),w.push(g),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),D!==ae&&D.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),g.setupLights();let ce=new Set;return D.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Be=ee.material;if(Be)if(Array.isArray(Be))for(let Ye=0;Ye<Be.length;Ye++){let tt=Be[Ye];Lt(tt,ae,ee),ce.add(tt)}else Lt(Be,ae,ee),ce.add(Be)}),w.pop(),g=null,ce},this.compileAsync=function(D,Q,ae=null){let ce=this.compile(D,Q,ae);return new Promise(ee=>{function Be(){if(ce.forEach(function(Ye){ke.get(Ye).currentProgram.isReady()&&ce.delete(Ye)}),ce.size===0){ee(D);return}setTimeout(Be,10)}ct.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let pn=null;function Sn(D){pn&&pn(D)}function oi(){Et.stop()}function Dt(){Et.start()}let Et=new _p;Et.setAnimationLoop(Sn),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(D){pn=D,he.setAnimationLoop(D),D===null?Et.stop():Et.start()},he.addEventListener("sessionstart",oi),he.addEventListener("sessionend",Dt),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Q),Q=he.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,Q,T),g=Ie.get(D,w.length),g.init(Q),w.push(g),de.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y.setFromProjectionMatrix(de),K=this.localClippingEnabled,H=xe.init(this.clippingPlanes,K),v=ye.get(D,h.length),v.init(),h.push(v),he.enabled===!0&&he.isPresenting===!0){let Be=_.xr.getDepthSensingMesh();Be!==null&&nn(Be,Q,-1/0,_.sortObjects)}nn(D,Q,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(U,ie),Te=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Te&&Ze.addToRenderList(v,D),this.info.render.frame++,H===!0&&xe.beginShadows();let ae=g.state.shadowsArray;ze.render(ae,D,Q),H===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=v.opaque,ee=v.transmissive;if(g.setupLights(),Q.isArrayCamera){let Be=Q.cameras;if(ee.length>0)for(let Ye=0,tt=Be.length;Ye<tt;Ye++){let it=Be[Ye];Ve(ce,ee,D,it)}Te&&Ze.render(D);for(let Ye=0,tt=Be.length;Ye<tt;Ye++){let it=Be[Ye];Jn(v,D,it,it.viewport)}}else ee.length>0&&Ve(ce,ee,D,Q),Te&&Ze.render(D),Jn(v,D,Q);T!==null&&(O.updateMultisampleRenderTarget(T),O.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(_,D,Q),St.resetDefaultState(),k=-1,G=null,w.pop(),w.length>0?(g=w[w.length-1],H===!0&&xe.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function nn(D,Q,ae,ce){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)ae=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Y.intersectsSprite(D)){ce&&Le.setFromMatrixPosition(D.matrixWorld).applyMatrix4(de);let Ye=_e.update(D),tt=D.material;tt.visible&&v.push(D,Ye,tt,ae,Le.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Y.intersectsObject(D))){let Ye=_e.update(D),tt=D.material;if(ce&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Le.copy(D.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),Le.copy(Ye.boundingSphere.center)),Le.applyMatrix4(D.matrixWorld).applyMatrix4(de)),Array.isArray(tt)){let it=Ye.groups;for(let mt=0,xt=it.length;mt<xt;mt++){let at=it[mt],Bt=tt[at.materialIndex];Bt&&Bt.visible&&v.push(D,Ye,Bt,ae,Le.z,at)}}else tt.visible&&v.push(D,Ye,tt,ae,Le.z,null)}}let Be=D.children;for(let Ye=0,tt=Be.length;Ye<tt;Ye++)nn(Be[Ye],Q,ae,ce)}function Jn(D,Q,ae,ce){let ee=D.opaque,Be=D.transmissive,Ye=D.transparent;g.setupLightsView(ae),H===!0&&xe.setGlobalState(_.clippingPlanes,ae),ce&&me.viewport(b.copy(ce)),ee.length>0&&ft(ee,Q,ae),Be.length>0&&ft(Be,Q,ae),Ye.length>0&&ft(Ye,Q,ae),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ve(D,Q,ae,ce){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ce.id]===void 0&&(g.state.transmissionRenderTarget[ce.id]=new fr(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?jo:hr,minFilter:fs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let Be=g.state.transmissionRenderTarget[ce.id],Ye=ce.viewport||b;Be.setSize(Ye.z,Ye.w);let tt=_.getRenderTarget();_.setRenderTarget(Be),_.getClearColor(E),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear(),Te&&Ze.render(ae);let it=_.toneMapping;_.toneMapping=Dr;let mt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),g.setupLightsView(ce),H===!0&&xe.setGlobalState(_.clippingPlanes,ce),ft(D,ae,ce),O.updateMultisampleRenderTarget(Be),O.updateRenderTargetMipmap(Be),ct.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let at=0,Bt=Q.length;at<Bt;at++){let Zt=Q[at],Qt=Zt.object,Kn=Zt.geometry,Ht=Zt.material,et=Zt.group;if(Ht.side===Gn&&Qt.layers.test(ce.layers)){let An=Ht.side;Ht.side=Yn,Ht.needsUpdate=!0,dt(Qt,ae,ce,Kn,Ht,et),Ht.side=An,Ht.needsUpdate=!0,xt=!0}}xt===!0&&(O.updateMultisampleRenderTarget(Be),O.updateRenderTargetMipmap(Be))}_.setRenderTarget(tt),_.setClearColor(E,R),mt!==void 0&&(ce.viewport=mt),_.toneMapping=it}function ft(D,Q,ae){let ce=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,Be=D.length;ee<Be;ee++){let Ye=D[ee],tt=Ye.object,it=Ye.geometry,mt=ce===null?Ye.material:ce,xt=Ye.group;tt.layers.test(ae.layers)&&dt(tt,Q,ae,it,mt,xt)}}function dt(D,Q,ae,ce,ee,Be){D.onBeforeRender(_,Q,ae,ce,ee,Be),D.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ee.onBeforeRender(_,Q,ae,ce,D,Be),ee.transparent===!0&&ee.side===Gn&&ee.forceSinglePass===!1?(ee.side=Yn,ee.needsUpdate=!0,_.renderBufferDirect(ae,Q,ce,ee,D,Be),ee.side=Nr,ee.needsUpdate=!0,_.renderBufferDirect(ae,Q,ce,ee,D,Be),ee.side=Gn):_.renderBufferDirect(ae,Q,ce,ee,D,Be),D.onAfterRender(_,Q,ae,ce,ee,Be)}function bt(D,Q,ae){Q.isScene!==!0&&(Q=Re);let ce=ke.get(D),ee=g.state.lights,Be=g.state.shadowsArray,Ye=ee.state.version,tt=ve.getParameters(D,ee.state,Be,Q,ae),it=ve.getProgramCacheKey(tt),mt=ce.programs;ce.environment=D.isMeshStandardMaterial?Q.environment:null,ce.fog=Q.fog,ce.envMap=(D.isMeshStandardMaterial?oe:P).get(D.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,mt===void 0&&(D.addEventListener("dispose",gt),mt=new Map,ce.programs=mt);let xt=mt.get(it);if(xt!==void 0){if(ce.currentProgram===xt&&ce.lightsStateVersion===Ye)return En(D,tt),xt}else tt.uniforms=ve.getUniforms(D),D.onBeforeCompile(tt,_),xt=ve.acquireProgram(tt,it),mt.set(it,xt),ce.uniforms=tt.uniforms;let at=ce.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(at.clippingPlanes=xe.uniform),En(D,tt),ce.needsLights=pi(D),ce.lightsStateVersion=Ye,ce.needsLights&&(at.ambientLightColor.value=ee.state.ambient,at.lightProbe.value=ee.state.probe,at.directionalLights.value=ee.state.directional,at.directionalLightShadows.value=ee.state.directionalShadow,at.spotLights.value=ee.state.spot,at.spotLightShadows.value=ee.state.spotShadow,at.rectAreaLights.value=ee.state.rectArea,at.ltc_1.value=ee.state.rectAreaLTC1,at.ltc_2.value=ee.state.rectAreaLTC2,at.pointLights.value=ee.state.point,at.pointLightShadows.value=ee.state.pointShadow,at.hemisphereLights.value=ee.state.hemi,at.directionalShadowMap.value=ee.state.directionalShadowMap,at.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,at.spotShadowMap.value=ee.state.spotShadowMap,at.spotLightMatrix.value=ee.state.spotLightMatrix,at.spotLightMap.value=ee.state.spotLightMap,at.pointShadowMap.value=ee.state.pointShadowMap,at.pointShadowMatrix.value=ee.state.pointShadowMatrix),ce.currentProgram=xt,ce.uniformsList=null,xt}function Vt(D){if(D.uniformsList===null){let Q=D.currentProgram.getUniforms();D.uniformsList=js.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function En(D,Q){let ae=ke.get(D);ae.outputColorSpace=Q.outputColorSpace,ae.batching=Q.batching,ae.batchingColor=Q.batchingColor,ae.instancing=Q.instancing,ae.instancingColor=Q.instancingColor,ae.instancingMorph=Q.instancingMorph,ae.skinning=Q.skinning,ae.morphTargets=Q.morphTargets,ae.morphNormals=Q.morphNormals,ae.morphColors=Q.morphColors,ae.morphTargetsCount=Q.morphTargetsCount,ae.numClippingPlanes=Q.numClippingPlanes,ae.numIntersection=Q.numClipIntersection,ae.vertexAlphas=Q.vertexAlphas,ae.vertexTangents=Q.vertexTangents,ae.toneMapping=Q.toneMapping}function Un(D,Q,ae,ce,ee){Q.isScene!==!0&&(Q=Re),O.resetTextureUnits();let Be=Q.fog,Ye=ce.isMeshStandardMaterial?Q.environment:null,tt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Br,it=(ce.isMeshStandardMaterial?oe:P).get(ce.envMap||Ye),mt=ce.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,xt=!!ae.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),at=!!ae.morphAttributes.position,Bt=!!ae.morphAttributes.normal,Zt=!!ae.morphAttributes.color,Qt=Dr;ce.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Qt=_.toneMapping);let Kn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ht=Kn!==void 0?Kn.length:0,et=ke.get(ce),An=g.state.lights;if(H===!0&&(K===!0||D!==G)){let ai=D===G&&ce.id===k;xe.setState(ce,D,ai)}let zt=!1;ce.version===et.__version?(et.needsLights&&et.lightsStateVersion!==An.state.version||et.outputColorSpace!==tt||ee.isBatchedMesh&&et.batching===!1||!ee.isBatchedMesh&&et.batching===!0||ee.isBatchedMesh&&et.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&et.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&et.instancing===!1||!ee.isInstancedMesh&&et.instancing===!0||ee.isSkinnedMesh&&et.skinning===!1||!ee.isSkinnedMesh&&et.skinning===!0||ee.isInstancedMesh&&et.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&et.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&et.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&et.instancingMorph===!1&&ee.morphTexture!==null||et.envMap!==it||ce.fog===!0&&et.fog!==Be||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==xe.numPlanes||et.numIntersection!==xe.numIntersection)||et.vertexAlphas!==mt||et.vertexTangents!==xt||et.morphTargets!==at||et.morphNormals!==Bt||et.morphColors!==Zt||et.toneMapping!==Qt||et.morphTargetsCount!==Ht)&&(zt=!0):(zt=!0,et.__version=ce.version);let qn=et.currentProgram;zt===!0&&(qn=bt(ce,Q,ee));let xr=!1,zn=!1,yo=!1,dn=qn.getUniforms(),Gi=et.uniforms;if(me.useProgram(qn.program)&&(xr=!0,zn=!0,yo=!0),ce.id!==k&&(k=ce.id,zn=!0),xr||G!==D){pe.reverseDepthBuffer?(re.copy(D.projectionMatrix),Tv(re),Cv(re),dn.setValue(W,"projectionMatrix",re)):dn.setValue(W,"projectionMatrix",D.projectionMatrix),dn.setValue(W,"viewMatrix",D.matrixWorldInverse);let ai=dn.map.cameraPosition;ai!==void 0&&ai.setValue(W,we.setFromMatrixPosition(D.matrixWorld)),pe.logarithmicDepthBuffer&&dn.setValue(W,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&dn.setValue(W,"isOrthographic",D.isOrthographicCamera===!0),G!==D&&(G=D,zn=!0,yo=!0)}if(ee.isSkinnedMesh){dn.setOptional(W,ee,"bindMatrix"),dn.setOptional(W,ee,"bindMatrixInverse");let ai=ee.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),dn.setValue(W,"boneTexture",ai.boneTexture,O))}ee.isBatchedMesh&&(dn.setOptional(W,ee,"batchingTexture"),dn.setValue(W,"batchingTexture",ee._matricesTexture,O),dn.setOptional(W,ee,"batchingIdTexture"),dn.setValue(W,"batchingIdTexture",ee._indirectTexture,O),dn.setOptional(W,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dn.setValue(W,"batchingColorTexture",ee._colorsTexture,O));let Xr=ae.morphAttributes;if((Xr.position!==void 0||Xr.normal!==void 0||Xr.color!==void 0)&&Ke.update(ee,ae,qn),(zn||et.receiveShadow!==ee.receiveShadow)&&(et.receiveShadow=ee.receiveShadow,dn.setValue(W,"receiveShadow",ee.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Gi.envMap.value=it,Gi.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Q.environment!==null&&(Gi.envMapIntensity.value=Q.environmentIntensity),zn&&(dn.setValue(W,"toneMappingExposure",_.toneMappingExposure),et.needsLights&&Bn(Gi,yo),Be&&ce.fog===!0&&Ee.refreshFogUniforms(Gi,Be),Ee.refreshMaterialUniforms(Gi,ce,$,F,g.state.transmissionRenderTarget[D.id]),js.upload(W,Vt(et),Gi,O)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(js.upload(W,Vt(et),Gi,O),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&dn.setValue(W,"center",ee.center),dn.setValue(W,"modelViewMatrix",ee.modelViewMatrix),dn.setValue(W,"normalMatrix",ee.normalMatrix),dn.setValue(W,"modelMatrix",ee.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let ai=ce.uniformsGroups;for(let Ss=0,Wl=ai.length;Ss<Wl;Ss++){let na=ai[Ss];q.update(na,qn),q.bind(na,qn)}}return qn}function Bn(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function pi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,Q,ae){ke.get(D.texture).__webglTexture=Q,ke.get(D.depthTexture).__webglTexture=ae;let ce=ke.get(D);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=ae===void 0,ce.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){let ae=ke.get(D);ae.__webglFramebuffer=Q,ae.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,ae=0){T=D,I=Q,C=ae;let ce=!0,ee=null,Be=!1,Ye=!1;if(D){let it=ke.get(D);if(it.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(W.FRAMEBUFFER,null),ce=!1;else if(it.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(it.__hasExternalTextures)O.rebindTextures(D,ke.get(D.texture).__webglTexture,ke.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let at=D.depthTexture;if(it.__boundDepthTexture!==at){if(at!==null&&ke.has(at)&&(D.width!==at.image.width||D.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}let mt=D.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Ye=!0);let xt=ke.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(xt[Q])?ee=xt[Q][ae]:ee=xt[Q],Be=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?ee=ke.get(D).__webglMultisampledFramebuffer:Array.isArray(xt)?ee=xt[ae]:ee=xt,b.copy(D.viewport),M.copy(D.scissor),S=D.scissorTest}else b.copy(ue).multiplyScalar($).floor(),M.copy(le).multiplyScalar($).floor(),S=Z;if(me.bindFramebuffer(W.FRAMEBUFFER,ee)&&ce&&me.drawBuffers(D,ee),me.viewport(b),me.scissor(M),me.setScissorTest(S),Be){let it=ke.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Q,it.__webglTexture,ae)}else if(Ye){let it=ke.get(D.texture),mt=Q||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,it.__webglTexture,ae||0,mt)}k=-1},this.readRenderTargetPixels=function(D,Q,ae,ce,ee,Be,Ye){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(tt=tt[Ye]),tt){me.bindFramebuffer(W.FRAMEBUFFER,tt);try{let it=D.texture,mt=it.format,xt=it.type;if(!pe.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-ce&&ae>=0&&ae<=D.height-ee&&W.readPixels(Q,ae,ce,ee,Je.convert(mt),Je.convert(xt),Be)}finally{let it=T!==null?ke.get(T).__webglFramebuffer:null;me.bindFramebuffer(W.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(D,Q,ae,ce,ee,Be,Ye){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ye!==void 0&&(tt=tt[Ye]),tt){let it=D.texture,mt=it.format,xt=it.type;if(!pe.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-ce&&ae>=0&&ae<=D.height-ee){me.bindFramebuffer(W.FRAMEBUFFER,tt);let at=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,at),W.bufferData(W.PIXEL_PACK_BUFFER,Be.byteLength,W.STREAM_READ),W.readPixels(Q,ae,ce,ee,Je.convert(mt),Je.convert(xt),0);let Bt=T!==null?ke.get(T).__webglFramebuffer:null;me.bindFramebuffer(W.FRAMEBUFFER,Bt);let Zt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Av(W,Zt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,at),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Be),W.deleteBuffer(at),W.deleteSync(Zt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,ae=0){D.isTexture!==!0&&(Ka("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);let ce=Math.pow(2,-ae),ee=Math.floor(D.image.width*ce),Be=Math.floor(D.image.height*ce),Ye=Q!==null?Q.x:0,tt=Q!==null?Q.y:0;O.setTexture2D(D,0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,Ye,tt,ee,Be),me.unbindTexture()},this.copyTextureToTexture=function(D,Q,ae=null,ce=null,ee=0){D.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,D=arguments[1],Q=arguments[2],ee=arguments[3]||0,ae=null);let Be,Ye,tt,it,mt,xt;ae!==null?(Be=ae.max.x-ae.min.x,Ye=ae.max.y-ae.min.y,tt=ae.min.x,it=ae.min.y):(Be=D.image.width,Ye=D.image.height,tt=0,it=0),ce!==null?(mt=ce.x,xt=ce.y):(mt=0,xt=0);let at=Je.convert(Q.format),Bt=Je.convert(Q.type);O.setTexture2D(Q,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Q.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Q.unpackAlignment);let Zt=W.getParameter(W.UNPACK_ROW_LENGTH),Qt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Kn=W.getParameter(W.UNPACK_SKIP_PIXELS),Ht=W.getParameter(W.UNPACK_SKIP_ROWS),et=W.getParameter(W.UNPACK_SKIP_IMAGES),An=D.isCompressedTexture?D.mipmaps[ee]:D.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,An.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,An.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,tt),W.pixelStorei(W.UNPACK_SKIP_ROWS,it),D.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,ee,mt,xt,Be,Ye,at,Bt,An.data):D.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,ee,mt,xt,An.width,An.height,at,An.data):W.texSubImage2D(W.TEXTURE_2D,ee,mt,xt,Be,Ye,at,Bt,An),W.pixelStorei(W.UNPACK_ROW_LENGTH,Zt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Qt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Kn),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ht),W.pixelStorei(W.UNPACK_SKIP_IMAGES,et),ee===0&&Q.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),me.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,ae=null,ce=null,ee=0){D.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,ce=arguments[1]||null,D=arguments[2],Q=arguments[3],ee=arguments[4]||0);let Be,Ye,tt,it,mt,xt,at,Bt,Zt,Qt=D.isCompressedTexture?D.mipmaps[ee]:D.image;ae!==null?(Be=ae.max.x-ae.min.x,Ye=ae.max.y-ae.min.y,tt=ae.max.z-ae.min.z,it=ae.min.x,mt=ae.min.y,xt=ae.min.z):(Be=Qt.width,Ye=Qt.height,tt=Qt.depth,it=0,mt=0,xt=0),ce!==null?(at=ce.x,Bt=ce.y,Zt=ce.z):(at=0,Bt=0,Zt=0);let Kn=Je.convert(Q.format),Ht=Je.convert(Q.type),et;if(Q.isData3DTexture)O.setTexture3D(Q,0),et=W.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)O.setTexture2DArray(Q,0),et=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Q.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Q.unpackAlignment);let An=W.getParameter(W.UNPACK_ROW_LENGTH),zt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),qn=W.getParameter(W.UNPACK_SKIP_PIXELS),xr=W.getParameter(W.UNPACK_SKIP_ROWS),zn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Qt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Qt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,it),W.pixelStorei(W.UNPACK_SKIP_ROWS,mt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,xt),D.isDataTexture||D.isData3DTexture?W.texSubImage3D(et,ee,at,Bt,Zt,Be,Ye,tt,Kn,Ht,Qt.data):Q.isCompressedArrayTexture?W.compressedTexSubImage3D(et,ee,at,Bt,Zt,Be,Ye,tt,Kn,Qt.data):W.texSubImage3D(et,ee,at,Bt,Zt,Be,Ye,tt,Kn,Ht,Qt),W.pixelStorei(W.UNPACK_ROW_LENGTH,An),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,zt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,qn),W.pixelStorei(W.UNPACK_SKIP_ROWS,xr),W.pixelStorei(W.UNPACK_SKIP_IMAGES,zn),ee===0&&Q.generateMipmaps&&W.generateMipmap(et),me.unbindTexture()},this.initRenderTarget=function(D){ke.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),me.unbindTexture()},this.resetState=function(){I=0,C=0,T=null,me.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Sd?"display-p3":"srgb",t.unpackColorSpace=Yt.workingColorSpace===Al?"display-p3":"srgb"}};var io=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ro=class extends Fr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new J,ml=new J,jf=new en,ko=new Vo,Ga=new Qs,Jc=new J,Yf=new J,Wo=class extends $n{constructor(e=new In,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)pl.fromBufferAttribute(t,r-1),ml.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=s,e.ray.intersectsSphere(Ga)===!1)return;jf.copy(r).invert(),ko.copy(e.ray).applyMatrix4(jf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=l){let h=u.getX(v),w=u.getX(v+1),_=Wa(this,e,ko,c,h,w);_&&t.push(_)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(p),h=Wa(this,e,ko,c,v,g);h&&t.push(h)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=l){let h=Wa(this,e,ko,c,v,v+1);h&&t.push(h)}if(this.isLineLoop){let v=Wa(this,e,ko,c,m-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Wa(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(pl.fromBufferAttribute(o,r),ml.fromBufferAttribute(o,s),t.distanceSqToSegment(pl,ml,Jc,Yf)>i)return;Jc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jc);if(!(c<e.near||c>e.far))return{distance:c,point:Yf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var $f=new J,Zf=new J,id=class extends Wo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)$f.fromBufferAttribute(t,r),Zf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+$f.distanceTo(Zf);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var so=class extends _i{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gl=class n extends In{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new J,u=new kt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new tn(o,3)),this.setAttribute("normal",new tn(a,3)),this.setAttribute("uv",new tn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vl=class n extends In{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],p=[],m=0,v=[],g=i/2,h=0;w(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new tn(d,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(p,2));function w(){let A=new J,I=new J,C=0,T=(t-e)/i;for(let k=0;k<=s;k++){let G=[],b=k/s,M=b*(t-e)+e;for(let S=0;S<=r;S++){let E=S/r,R=E*c+a,N=Math.sin(R),F=Math.cos(R);I.x=M*N,I.y=-b*i+g,I.z=M*F,d.push(I.x,I.y,I.z),A.set(N,T,F).normalize(),f.push(A.x,A.y,A.z),p.push(E,1-b),G.push(m++)}v.push(G)}for(let k=0;k<r;k++)for(let G=0;G<s;G++){let b=v[G][k],M=v[G+1][k],S=v[G+1][k+1],E=v[G][k+1];e>0&&(u.push(b,M,E),C+=3),t>0&&(u.push(M,S,E),C+=3)}l.addGroup(h,C,0),h+=C}function _(A){let I=m,C=new kt,T=new J,k=0,G=A===!0?e:t,b=A===!0?1:-1;for(let S=1;S<=r;S++)d.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;let M=m;for(let S=0;S<=r;S++){let R=S/r*c+a,N=Math.cos(R),F=Math.sin(R);T.x=G*F,T.y=g*b,T.z=G*N,d.push(T.x,T.y,T.z),f.push(0,b,0),C.x=N*.5+.5,C.y=F*.5*b+.5,p.push(C.x,C.y),m++}for(let S=0;S<r;S++){let E=I+S,R=M+S;A===!0?u.push(R,R+1,E):u.push(R+1,R,E),k+=3}l.addGroup(h,k,A===!0?1:2),h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xl=class n extends In{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new J,f=new J,p=[],m=[],v=[],g=[];for(let h=0;h<=i;h++){let w=[],_=h/i,A=0;h===0&&o===0?A=.5/t:h===i&&c===Math.PI&&(A=-.5/t);for(let I=0;I<=t;I++){let C=I/t;d.x=-e*Math.cos(r+C*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+C*s)*Math.sin(o+_*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(C+A,1-_),w.push(l++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){let _=u[h][w+1],A=u[h][w],I=u[h+1][w],C=u[h+1][w+1];(h!==0||o>0)&&p.push(_,A,C),(h!==i-1||c<Math.PI)&&p.push(A,I,C)}this.setIndex(p),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class extends Fr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mp,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yl=class extends Or{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ti(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function qa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var oo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rd=class extends oo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:s=e,a=2*t-i;break;case nf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,c=2*i-t;break;case nf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,g=v*m,h=-f*g+2*f*v-f*m,w=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-p)*g+(1.5+p)*v+.5*m,A=p*g-p*v;for(let I=0;I!==a;++I)s[I]=h*o[u+I]+w*o[l+I]+_*o[c+I]+A*o[d+I];return s}},sd=class extends oo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*d+o[c+f]*u;return s}},od=class extends oo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case el:t=this.InterpolantFactoryMethodDiscrete;break;case Bu:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return el;case this.InterpolantFactoryMethodLinear:return Bu;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&wb(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,f=d-i,p=d+i;for(let m=0;m!==i;++m){let v=t[d+m];if(v!==t[f+m]||v!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Bu;var vs=class extends zi{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=el;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends zi{};ad.prototype.ValueTypeName="color";var ld=class extends zi{};ld.prototype.ValueTypeName="number";var cd=class extends oo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)kr.slerpFlat(s,0,o,l-a,o,l,c);return s}},_l=class extends zi{InterpolantFactoryMethodLinear(e){return new cd(this.times,this.values,this.getValueSize(),e)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends zi{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=el;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends zi{};ud.prototype.ValueTypeName="vector";var dd=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},Sb=new dd,hd=class{constructor(e){this.manager=e!==void 0?e:Sb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hd.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends $n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bl=class extends qo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kc=new en,Jf=new J,Kf=new J,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qf=new en,Fo=new J,Qc=new J,fd=class extends Ml{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Fo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Fo),Qc.copy(i.position),Qc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Qc),i.updateMatrixWorld(),r.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Qf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qf)}},wl=class extends qo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pd=class extends Ml{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new pd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ad="\\[\\]\\.:\\/",Eb=new RegExp("["+Ad+"]","g"),Td="[^"+Ad+"]",Ab="[^"+Ad.replace("\\.","")+"]",Tb=/((?:WC+[\/:])*)/.source.replace("WC",Td),Cb=/(WCOD+)?/.source.replace("WCOD",Ab),Rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Td),Pb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Td),Ib=new RegExp("^"+Tb+Cb+Rb+Pb+"$"),Lb=["material","materials","bones","map"],md=class{constructor(e,t,i){let r=i||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ln=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(e){let t=Ib.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Lb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=md;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aw=new Float32Array(1);var ep=new en,ys=class{constructor(e,t,i=0,r=1/0){this.ray=new Vo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ep.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(e,t=!0,i=[]){return gd(e,this,i,t),i.sort(tp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)gd(e[r],this,i,t);return i.sort(tp),i}};function tp(n,e){return n.distance-e.distance}function gd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)gd(s[o],e,t,!0)}}var Xa=new Ri,Sl=class extends id{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new In;s.setIndex(new Pn(i,1)),s.setAttribute("position",new Pn(r,3)),super(s,new ro({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Xa.setFromObject(this.object),Xa.isEmpty())return;let t=Xa.min,i=Xa.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var lo=(n,e,t)=>Co(n,e,Object.entries(t)),pr=Math.PI/180,ni=n=>+n.toFixed(3),Db=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),mr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Cd(){let n=Mt("date"),e=Date.parse(Mt("fromDay")),t=Date.parse(Mt("toDay"));if(Mt("period")==="day")return[n];if(Mt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function Rd(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let c=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*c,Math.atan2(i-o*c,s*c)/pr]}function Nb({m:n,times:e,position:t,mode:i}){let r=Math.max(mn("radius"),Math.ceil(n.radius+3)),s=mn("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of Cd())for(let f of a){let p=t(f,sn(d));for(let m of[-1,1])for(let v=-6;v<=6;v++){let g=Rd(p,r,m*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);g&&o.push(g)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(o.reduce((d,f)=>Math.max(d,Math.abs(f[1])*2),15)+2*s/r/pr)),l=Array.from({length:41},(d,f)=>{let p=(f/40-.5)*c,m=o.filter(h=>Math.abs(p-h[1])<c/40+8+s/r/pr);m.length||(m=[o.reduce((h,w)=>Math.abs(h[1]-p)<Math.abs(w[1]-p)?h:w)]);let v=m.reduce((h,w)=>Math.min(h,w[0]),1/0)-s,g=m.reduce((h,w)=>Math.max(h,w[0]),-1/0)+s;return[ni((v+g)/2),ni(Math.max(n.length*.55,g-v))]}),u=Math.max(...l.map(([d,f])=>2*Math.abs(d)+f));if(u>mn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Xe("radius").value=r,Xe("aperture").value=c;for(let d of["rx","ry","rz","tilt"])Xe(d).value=0;return["orbit","sella","petal","double"].includes(Mt("receiver"))||(Xe("receiver").value="orbit"),Xe("envelope").value=JSON.stringify({rows:l,width:u}),o.length+" puntos \xB7 "+Cd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Ap({m:n,marks:e,scale:t,titles:i,back:r=!1,color:s="#26363a"}){let o=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),a=14,c=r?Math.ceil(5*Math.sqrt(Math.max(30,Math.min(260,Math.max(n.radius*t,n.length*.14*t)))/60)):0,l=n.planar?n.height/2:n.radius,u=[];for(let{s:_}of e.filter(A=>A.program))for(let A of[-1,1])for(let I of[-1,1]){let C=Rd(_,o,A*n.length/2,I*l);C&&Math.abs(C[1])<150&&u.push(C)}if(!u.length)return null;let d=Math.min(300,Math.ceil(2*Math.max(...u.map(_=>Math.abs(_[1])))+22/o/pr)),f=Math.min(...u.map(_=>_[0]))-a-c,p=Math.max(...u.map(_=>_[0]))+a,m=ni(p-f),v=o*d*pr,g={hours:[],frame:[],signature:[]},h=3.6;g.frame.push([[1,1],[m-1,1],[m-1,v-1],[1,v-1],[1,1]]);let w=[];for(let{s:_,label:A,major:I}of e){let C=Rd(_,o,0,0);if(!C)continue;let T=ni((C[1]/d+.5)*v);if(T<9||T>v-9)continue;let k=I?3.4:1.7;g.hours.push([[1,T],[1+k,T]],[[m-1-c-k,T],[m-1-c,T]]),I&&A&&w.every(G=>Math.abs(G-T)>h*1.25)&&w.push(T)&&g.signature.push({x:5.4,y:T+h*.35,t:A,f:h},{x:m-c-5.4,y:T+h*.35,t:A,f:h,a:"end"})}return g.signature.push({x:m/2,y:6,t:i[0],f:h*.86,a:"middle"},{x:m/2,y:v-4,t:i[1],f:h*.86,a:"middle"}),{r:o,arc:d,profile:{rows:[[ni((f+p)/2),m],[ni((f+p)/2),m]],width:m},art:{layers:g,w:m,h:v,stroke:.3,font:h,exclusion:0,color:s}}}function Pd(n,{position:e}){let t=n.o.back,i=t&&n.o.r?1+n.o.thick/n.o.r:1,r=n.width,s=n.height,o=Mt("date").slice(0,4),a=Mt("date"),c={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},l=(h,w,_)=>c.signature.push({x:h,y:w,t:_}),u=(h,w)=>{w.length>1&&c[h].push(w)};function d(h,w){let _=e(h,sn(w));if(_.alt<=0)return null;let A=n.trace(new J,new J(..._.world).negate());return A?.face.materialIndex===0?[ni((t?1-A.uv.x:A.uv.x)*r),ni((1-A.uv.y)*s)]:null}function f(h,w){let _=[];for(let A of w)(!A||_.length&&Math.abs(_.at(-1)[1]-A[1])>s*.55)&&(u(h,_),_=[]),A&&_.push(A);u(h,_)}let p=Math.max(1,mn("spacing"));if(Mt("grid")==="polar"){for(let h=0;h<360;h+=30)u("grid",[[r/2,s/2],[r/2+Math.min(r,s)*.47*Math.cos(h*pr),s/2+Math.min(r,s)*.47*Math.sin(h*pr)]]);for(let h=p;h<Math.min(r,s)/2;h+=p)u("grid",Array.from({length:73},(w,_)=>[r/2+h*Math.cos(_*5*pr),s/2+h*Math.sin(_*5*pr)]))}else if(Mt("grid")!=="off"){for(let h=p;h<r;h+=p)u("grid",[[h,0],[h,s]]);for(let h=p;h<s;h+=p)u("grid",[[0,h],[r,h]])}let m=Array.from({length:12},(h,w)=>o+"-"+String(w+1).padStart(2,"0")+"-21"),v=[o+"-12-21",o+"-03-20",o+"-06-21"];if(Mt("lines")!=="off"){for(let h of Mt("lines")==="monthly"?m:[a,...v])f("tracks",Array.from({length:73},(w,_)=>d(360+_*10,h)));for(let h=360;h<=1080;h+=Math.max(1,mn("hourStep")))f("hours",Array.from({length:13},(w,_)=>d(h,new Date(Date.UTC(+o,5,21+_*15)).toISOString().slice(0,10)))),h%60===0&&Mt("lines")==="monthly"&&f("analemmas",[...m,m[0]].map(w=>{let _=To(w,h,mn("lon"),Mt("zone")).match(/(\d\d):(\d\d)/);if(!_)return null;let A=60*+_[1]+ +_[2]-h;return A-=1440*Math.round(A/1440),d(h-A,w)}))}if(Mt("border")!=="off")for(let h of Mt("border")==="two"?[.6,1.2]:[.6])u("frame",[[h,h],[r-h,h],[r-h,s-h],[h,s-h],[h,h]]);let g=n.o.kind==="screen"&&Mt("marks")?JSON.parse(Mt("marks")):null;if(g&&(c.hours.push(...g.layers.hours),c.signature.push(...g.layers.signature),Mt("border")==="off"&&c.frame.push(...g.layers.frame)),Mt("importArt")&&(c.external=JSON.parse(Mt("importArt")).map(h=>h.map(([w,_])=>[w*r,_*s]))),Mt("legendText")&&!g&&l(mn("tx"),mn("ty"),Mt("legendText")),Mt("coords")==="yes"&&l(2,s-2,Mt("lat")+"\xB0  "+Mt("lon")+"\xB0  "+Mt("elev")+" m"),i!==1)for(let h in c)c[h]=c[h].map(w=>Array.isArray(w)?w.map(([_,A])=>[_,ni(A*i)]):{...w,y:ni(w.y*i)});return{layers:c,w:r,h:ni(s*i),stroke:mn("stroke"),font:mn("letterSize"),exclusion:mn("reserve"),color:g&&Mt("inkColor")==="#885627"?g.color:Mt("inkColor")}}function co(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,c,a,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=c,e.font=a+"px Georgia");for(let[d,f]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+c+'" fill="none">';for(let p of f){if(p.t!=null){if(![p.x,p.y].every(Number.isFinite))continue;let v=Number.isFinite(p.f)?p.f:a,g=["middle","end"].includes(p.a)?p.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=g==="middle"?"center":g,e.fillText(p.t,p.x,p.y)),u+='<text x="'+p.x+'" y="'+p.y+'" font-size="'+v+'" text-anchor="'+g+'" font-family="Georgia" stroke="none" fill="'+o+'">'+Db(p.t)+"</text>";continue}let m="M"+p.map(v=>v.map(ni).join(" ")).join("L");e&&e.stroke(new Path2D(m)),u+='<path d="'+m+'"/>'}u+="</g>"}return e&&e.restore(),mr(i,r,u)}function Tp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Xe("receiver").add(new Option(e,n));Xe("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+lo("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+Ai("margin","Margen \xB7 mm",3,0,25)+Ai("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Xe("panel").insertAdjacentHTML("afterend",'<details data-section="inscripciones"><summary>Inscripciones \xB7 receptor</summary>'+lo("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+lo("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+lo("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+lo("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+lo("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+Ai("spacing","Paso \xB7 mm",5,1,50)+Ai("stroke","Trazo \xB7 mm",.12,.02,1)+Ai("letterSize","Texto \xB7 mm",2,.5,8)+Ai("reserve","Franja libre \xB7 mm",0,0,100)+Ai("tx","X \xB7 mm",2,0,600)+Ai("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function Cp(n,e,t,i){Xe("emptyLines").onclick=()=>{Xe("importArt").value="",Xe("applyArt").click()},Xe("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),c=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(f=>u.getAttribute(f)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let f of d.split("M").filter(Boolean)){let p=f.trim().split(/[ ,L\s]+/).map(Number);if(p.length<4||p.length%2||!p.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:p.length/2},(m,v)=>[(p[2*v]-c[0])/c[2],(p[2*v+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");Xe("importArt").value=JSON.stringify(l),Xe("applyArt").click()}catch(o){Xe("artInfo").textContent=o.message}finally{s.target.value=""}},Xe("adapt").onclick=async()=>{let s=Xe("adaptInfo");try{let o=Nb(n());Xe("art").value="",e(!1);let{m:a,viewer:c,times:l,position:u,mode:d}=n(),f=c.receiver,p=d==="calendar"?[720]:l,m=Cd(),v=Xe("cover"),g=v.getContext("2d");v.hidden=!1,g.clearRect(0,0,480,180);let h=0,w=0;for(let[_,A]of m.entries()){if(c.receiver!==f)return;for(let[I,C]of p.entries()){let T=i(f,a,u(C,sn(A)));g.fillStyle=T.open?T.hits===T.open?"#479f83":T.hits?"#d19a41":"#c55043":"#566465",g.fillRect(480*I/p.length,180*_/m.length,480/p.length-1,180/m.length-1),h+=T.open,w+=T.hits}s.textContent=o+" "+w+"/"+h+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Xe("artInfo").textContent="Activa primero un receptor.";return}return Pd(s,n())}Xe("applyArt").onclick=()=>{let s=r();s&&(Xe("art").value=JSON.stringify(s),e(!1),Xe("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Xe("clearArt").onclick=()=>{Xe("art").value="",e(!1)},Xe("svgArt").onclick=()=>{let s=r();s&&t("svg",co(s),"inscripciones")}}function Rp(n,e){let t=ni,{o:i,width:r}=n,s=e.h,o=["screen","orbit","petal","double"].includes(i.kind),a=Array.from({length:121},(f,p)=>o?n.section(p/120):[0,r]),c=Math.min(...a.map(([f,p])=>f-p/2)),l=Math.max(...a.map(([f,p])=>f+p/2));function u([f,p]){let[m,v]=o?n.section(Math.max(0,Math.min(1,p/s))):[0,r];return[t(i.back?l-m+(f/r-.5)*v:m-c+(f/r-.5)*v),t(p)]}let d=[...a.map((f,p)=>u([0,s*p/120])),...a.map((f,p)=>u([r,s*p/120])).reverse()];return d.push(d[0]),{map:u,loop:d,sections:a,approx:["sphere","sella","spiral"].includes(i.kind),wide:t(l-c),h:s,w:r}}function Id(n,e){let{o:t,width:i}=n;return t.engrave==="Ninguno"?"":'<g data-capa="grabado" fill="none" stroke="black" stroke-width=".08">'+Array.from({length:21},(r,s)=>'<path d="M0 '+s*e/20+"h"+(s%5?7:15)*i/512+'"/>').join("")+"</g>"+(t.engrave==="Escala y nombre"?'<text x="'+20*i/512+'" y="'+18*e/512+'" font-size="'+14*e/512+'" font-family="Georgia">SunMagic</text>':"")}var Ub=n=>String(Math.round(n*10)/10).replace(".",",");function Pp(n,e){let t=ni,{map:i,loop:r,approx:s,wide:o,h:a}=Rp(n,e),{o:c}=n,l='<path data-capa="'+(s?"referencia":"corte")+'" fill="none" stroke="black" d="M'+r.slice(0,-1).map(f=>f.join(" ")).join("L")+'Z"/>',u=["flat","axial"].includes(c.kind),d=c.back?"exterior":"interior";return{name:"receptor",title:"Receptor \xB7 cara "+d,w:o,h:t(a),note:s?"AVISO: esta superficie no se puede aplanar sin deformarla. El dibujo es un mapa orientativo: no lo cortes ni lo pegues.":u?"Pieza plana.":"Cara "+d+" de un cilindro de \xD8 "+Ub(2*(c.r+(c.back?c.thick:0)))+" mm. "+(c.back?"Sirve con eje rotatorio, con el arco en vertical, o en plano sobre una l\xE1mina fina.":"El haz no entra bien: graba en plano una l\xE1mina fina y p\xE9gala."),sources:[{svg:mr(o,t(a),l)},{svg:co(e),map:i},{svg:mr(n.width,a,Id(n,a)),map:i}]}}function Ip(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,c=i.radius+25,l=ni,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(S,E,R,N)=>u+='<rect x="'+S+'" y="'+E+'" width="'+R+'" height="'+N+'"/>';d(a+t.B,c-i.radius*.58,i.length,i.radius),d(a-5,c+18,10,r),d(a-t.foot,c+t.H-2.5,2*t.foot,9.5),d(a-6,c-6,12,24),d(a+4,c-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let f=(S,E,R)=>'<text x="'+S+'" y="'+E+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+R+"</text>";u+=f(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+f(a+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+f(a+8,c+18,"Eje \xD84 \xB7 Z")+f(a+8,c+20+r/2,"\xD810 \xD7 "+r)+f(a-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 9,5 \xB7 altura del eje "+(t.H+8));let p={"planos/alzado.svg":mr(s,o,u)};if(!n)return p;p["receptor/completo.svg"]=co(e);for(let S of Object.keys(e.layers))p["receptor/"+S+".svg"]=co(e,null,S);let{map:m,loop:v,sections:g,approx:h,wide:w,h:_,w:A}=Rp(n,e),{o:I}=n,C=h?"receptor/mapa-uv":"receptor/desarrollo-"+(I.back?"exterior":"interior"),T=[[h?"UV":"CUT",v]];for(let[S,E]of Object.entries(e.layers))for(let R of E)if(Array.isArray(R)){let N=[];for(let F=1;F<R.length;F++){let[$,U]=R[F-1],[ie,ue]=R[F],le=Math.min(240,Math.max(1,Math.ceil(Math.hypot(ie-$,ue-U))));for(let Z=0;Z<=le;Z++){let Y=[$+(ie-$)*Z/le,U+(ue-U)*Z/le];e.exclusion>0&&Math.abs(Y[0]-A/2)<e.exclusion/2?(N.length>1&&T.push([S,N]),N=[]):N.push(m(Y))}}N.length>1&&T.push([S,N])}let k=T.map(([S,E])=>'<polyline data-layer="'+S+'" stroke="'+(S==="CUT"?"#d02824":"#175791")+'" points="'+E.map(R=>R.join(",")).join(" ")+'"/>'),G=S=>mr(w,l(_),'<g fill="none" stroke-width="'+e.stroke+'">'+S+"</g>");p[C+".svg"]=G(k.join("")),p[C+"-contorno.svg"]=G(k[0]);let b=["0","SECTION","2","ENTITIES"];for(let[S,E]of T)for(let R=1;R<E.length;R++){let[N,F]=E[R-1],[$,U]=E[R];(N!==$||F!==U)&&b.push(0,"LINE",8,S,10,l(N),20,l(_-F),30,0,11,l($),21,l(_-U),31,0)}p[C+".dxf"]=b.concat(0,"ENDSEC",0,"EOF","").join(`
`);let M=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let S=0;S<=12;S++){let E=0;for(let N=0;N<80;N++)E+=n.point(N/80,S/12).distanceTo(n.point((N+1)/80,S/12));let R=g[S*10][1];M.push([l(S/12),l(R),l(E),l(E-R)].join(";"))}return p["receptor/deformacion.csv"]=M.join(`
`),p}var Lp={magic:"0.30.0",dial:"0.18.0",digital:"0.20.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.18.0",engine:"0.11.0",custom:"0.8.0",planar:"0.20.0",shadow:"0.10.0"};var uo=n=>!["off","flat","cylinder"].includes(n),Ld=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),Dp=(n,e,t)=>n+(e-n)*t,Up=(n,e,t)=>Math.max(e,Math.min(t,n)),Dd=n=>Math.sqrt(Up(n,30,260)/60),kp=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2,e.o.back?e.width/2-e.section(.5)[0]-n.length/2:0),clear:3.4*Dd(e.o.r)+2.5});function Fp(n,e){let{rim:t,clear:i}=kp(n,e),r=Dd(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function Np(n,e){let t=r=>n[Up(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,c,l,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(c.map((d,f)=>.5*(2*c[f]+(l[f]-a[f])*o+(2*a[f]-5*c[f]+4*l[f]-u[f])*o*o+(3*c[f]-a[f]-3*l[f]+u[f])*o**3)))}return[...i,n.at(-1)]}function Op({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=I=>(o.push(I),I),c={mounts:[],error:"",parts:[]},{r:l,thick:u,arc:d}=r.o,f=r.width,p=r.height,m=Dd(l),{rim:v,clear:g}=kp(e,r),h=(I,C,T)=>t.inverse(r.point(I/f,.5+C/p,T).toArray()),w=(I,C)=>{let T=G=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(I.flat()),triVerts:new Uint32Array(G.flat())}))),k=T(C);if(k.status()!=="NoError"||Math.abs(k.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return k.volume()<0?T(C.map(G=>[G[0],G[2],G[1]])):k},_=I=>{let C=a(s.sphere(1,28)),T=I.map(([k,G,b,M])=>a(a(C.scale(M)).translate([k,G,b])));return a(s.union(T.slice(1).map((k,G)=>a(s.hull([T[G],k])))))};function A(I){let C=Math.max(24,Math.ceil(d/3)),T=12,k=(C+1)*(T+1),G=[],b=[];for(let E of[-I,u])for(let R=0;R<=C;R++)for(let N=0;N<=T;N++)G.push(t.inverse(r.point(N/T,R/C,E).toArray()));let M=(E,R,N)=>E*k+R*(T+1)+N,S=(E,R,N,F)=>b.push([E,R,N],[E,N,F]);for(let E=0;E<C;E++){for(let R=0;R<T;R++)S(M(0,E,R),M(0,E+1,R),M(0,E+1,R+1),M(0,E,R+1)),S(M(1,E,R),M(1,E,R+1),M(1,E+1,R+1),M(1,E+1,R));S(M(0,E,0),M(1,E,0),M(1,E+1,0),M(0,E+1,0)),S(M(0,E,T),M(0,E+1,T),M(1,E+1,T),M(1,E,T))}for(let E=0;E<T;E++)S(M(0,0,E),M(0,0,E+1),M(1,0,E+1),M(1,0,E)),S(M(0,C,E),M(1,C,E),M(1,C,E+1),M(0,C,E+1));return w(G,b)}try{let I=w(r.mesh.vertices.map(U=>t.inverse(U)),r.mesh.faces),C=w(i.parts[0].mesh.vertices.map(U=>t.inverse(Ld(U,i.center,-1))),i.parts[0].mesh.faces),T=h(-g*.55,0,u+2.6*m),k=[-(e.length/2+v+g+1.5),-i.y-3.2],G=T[1]-k[1],b=Np([[k[0]+1,k[1]+1,0,3.7],[k[0],k[1]-4,0,4.2],[k[0]-2.2*m,k[1]+G*.42,Dp(0,T[2],.42),3.2*m],[k[0]-1.2*m,k[1]+G*.78,Dp(0,T[2],.78),3.5*m],[...T,4.4*m],[...h(r.o.back?0:f*.16,0,u+2*m),4.5*m]],9),M=Math.min(p*.43,l*1.35),S=U=>Np(r.o.back?[[0,0,3.9*m],[0,U*M*.3,3.4*m],[0,U*M*.65,2.8*m],[0,U*M,2*m]]:[[f*.05,0,3.9*m],[f*.3,U*M*.07,3.6*m],[f*.47,U*M*.3,3.2*m],[f*.52,U*M*.65,2.6*m],[f*.5,U*M,1.9*m]],7).map(([ie,ue,le])=>[...h(ie,ue,u+le*.35),le]),R=a(s.difference([a(s.union([_(b),_(S(-1)),_(S(1))])),A(Math.min(12,l*.3)),I,C])).decompose().map(a).sort((U,ie)=>ie.volume()-U.volume())[0];if(!R||R.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let N=R.getMesh(),F=[],$=[];for(let U=0;U<N.vertProperties.length;U+=N.numProp)F.push(Ld(t.forward(Array.from(N.vertProperties.slice(U,U+3))),i.center));for(let U=0;U<N.triVerts.length;U+=3)$.push(Array.from(N.triVerts.slice(U,U+3)));c.mounts=[-1,1].map(U=>Ld(t.forward(h(r.o.back?1:f*.5,U*M*.9,u)),i.center)),c.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+R.volume().toFixed(3),mesh:{vertices:F,faces:$},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(I){c.error=I.message}finally{o.reverse().forEach(I=>I.delete())}return c}function Bp(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let c=new Uint8Array(a.reduce((d,f)=>d+(Array.isArray(f)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of a)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,o=0;for(let[a,c]of Object.entries(n)){let l=e.encode(a),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let v of u){d^=v;for(let g=0;g<8;g++)d=d>>>1^(d&1?3988292384:0)}let f=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],p=r([67324752],...f),m=r([33639248],20,...f,0,0,0,[0],[s]);t.push(p,l,u),i.push(m,l),s+=p.length+l.length+u.length,o+=m.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Nd,zp=(n=new URL(".",document.querySelector('script[src*="studio.js"]').src).href)=>Nd??(Nd=new Promise((e,t)=>{let i=document.createElement("script");i.src=n+"laser.js?v=0300",i.onload=()=>e(globalThis.sunLaser),i.onerror=()=>{Nd=null,t(Error("Archivos para l\xE1ser no disponibles"))},document.head.append(i)}));var Gt=n=>+n.toFixed(3),bi=Math.PI/180;function Pi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function Ud(n,e,t,i,r,s=0,o=!0,a=0,c=0){let l=n.Manifold,u=[],d=b=>(u.push(b),b),f=(b,M,S,E)=>d(b.translate([M,S,E])),p=(b,M,S,E,R,N)=>f(d(l.cube([E,R,N],!0)),b,M,S),m=(b,M,S=0,E=0,R=0,N=2,F=72)=>{let $=d(l.cylinder(M,b,b,F,!0));return N!==2&&($=d($.rotate(N===0?[0,90,0]:[-90,0,0]))),f($,S,E,R)},v=(...b)=>d(l.difference(b)),g=(...b)=>d(l.union(b)),h=e.radius,w=e.length,_=19+h*.67+(e.reach||0),A=i+18,I=Math.max(32,h*1.54+6)+c,C=Math.min(3.2,h*.185),T=[],k=[];function G(b,M,S,E,R,N=!1){if(S.status()!=="NoError"||S.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let F=N?d(S.rotate([0,0,r])):S,$=F.getMesh(),U={vertices:Pi($.vertProperties),faces:Pi($.triVerts)};return T.push({name:b,material:M,mesh:U,note:E,dir:R,volume:Gt(F.volume())}),S}try{let $=function(pe,me,Ae,ke,O){let P=Math.max(8,Math.ceil(Ae/bi)),oe=[];for(let[Pe,_e]of[[pe,1],[me,-1]])for(let ve=0;ve<=P;ve++){let Ee=_e*Ae*(2*ve/P-1);oe.push([Pe*Math.sin(Ee),Pe*Math.cos(Ee)-e.bend])}let be=d(new n.CrossSection([oe]));return f(d(d(be.extrude(O-ke)).rotate([0,90,0])),ke,S,0)},U=function(pe,me){let{inner:Ae,outer:ke,angle:O}=M,P=Math.min(t,.1);return v($(Ae,ke,O,pe,me),$(Math.max(.1,Ae-9),ke+9,e.edge-N/e.bend,_+N,_+w-N),...[0,e.separation].map(oe=>$(e.bend+oe-P,e.bend+oe+e.thickness+P,e.edge+t/e.bend,_-t,_+w+t)))},ie=function(pe,me){if(M)return U(pe,me);let Ae=(pe+me)/2,ke=me-pe;return v(p(Ae,S+b/2,0,ke,b+2*R,2*(h+t+E)),p(_+w/2,S+b/2,0,w-2*N,b+20,2*(h-N)),...F())},ue=function(pe,me){let Ae=pe+me*(C-2)/2,ke=v(m(h+t+1,C+2,Ae,S,0,0),p(Ae,S-h-2,0,C+4,2*h+2,2*h+8)),O=m(h+t,C+1,pe+me*(C+1)/2,S,0,0);return v(ke,O,p(pe+me*(C+1)/2,S-h,0,C+1,2*h,2*h+6))},b=e.planar?e.separation+e.thickness:0,M=e.curved?Lh(e,t,Ts):null,S=M?-(M.lo+M.hi)/2:e.planar?-b/2:-h*.42,{wall:E,cover:R,lip:N}=Ts,F=()=>[0,e.separation].map(pe=>p(_+w/2,S+pe+e.thickness/2,0,w+2*t,e.thickness+2*Math.min(t,.1),2*(h+t))),le=e.planar?g(m(3,_-26,(_+2)/2,0,0,0),d(l.hull([m(3,1,_-12,0,0,0),M?$(M.inner,M.outer,Math.min(M.angle,7/e.bend),_-1.2,_-.2):p(_-.7,0,0,1,b+2*R,14)]))):d(l.hull([p(14,0,0,1,6,9),p(_-1.6,0,0,1.3,Math.max(3,h*.65),h*1.35)])),Z=v(g(m(5.8,11.8),p(8,0,0,13,6,9),le,e.planar?ie(_-1.2,_+w-1.4):ue(_,1)),m(3.025,14)),Y=e.planar?null:f(d(d(l.sphere(h,64)).scale([.68,1,1])),_+w+1,S,0),H=e.planar?null:d(l.intersection([Y,p(_+w+1+h/2,S+h/2,0,h,h,2*h+2)])),K=e.planar?ie(_+w-1.4,_+w+1.2):g(ue(_+w,-1),H);G("01-portacartucho","Aluminio",Z,(e.planar?(M?"Marco curvo de radio interior "+Gt(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Gt(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Gt(h+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),G(e.planar?"02-cierre":"02-nariz","Resina opaca",K,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Gt(h+t)+" \xB7 fondo 2 \xB7 labio "+Gt(C),[2,0,0],!0);let re=v(g(p(-9,-15.9,0,9,4.2,12),p(-13,-7,0,5,17,12),m(4,27,-24.5,0,0,0),...[-1,1].map(pe=>g(p(0,-7,pe*7.8,12,14,3.6),m(6,3.6,0,0,pe*7.8))),p(0,-15.9,0,12,4.2,19.2)),m(2.15,24),m(1.05,12,-27,0,0,2),m(1.05,12,-27,0,0,1));G("03-horquilla","Aluminio",re,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let de=v(m(3,11.7),m(2.05,14));G("04-casquillo","Bronce",de,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let we=(pe,me,Ae,ke)=>f(d(d(l.cylinder(Ae,pe,me,96,!0)).rotate([-90,0,0])),0,ke+Ae/2,0),Le=v(g(we(8,5,3,-A),m(5,i,0,-A+i/2,0,1)),m(1.65,14,0,-24,0,1),m(1.65,14,0,-A+6,0,1));G("05-pedestal","Lat\xF3n",Le,"Columna \xD810 \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let Re=v(g(m(I,8.5,0,-A-2.75,0,1),we(I,I-1,1,-A+1.5)),m(I-2.9,9,0,-A-4.5,0,1),m(8.15,8,0,-A+2,0,1));G("06-base","Nogal",Re,"\xD8"+Gt(2*I)+" \xD7 9,5 \xB7 nogal o PETG \xB7 cajeado inferior \xD8"+Gt(2*I-5.8)+" \xD7 7 \xB7 paso \xD816,3 \xB7 pegada al lastre",[0,-3,0]),G("06-lastre","Acero",v(m(I-3,7,0,-A-3.5,0,1),m(2.2,10,0,-A-3,0,1),m(4,5,0,-A-5.3,0,1)),"\xD8"+Gt(2*I-6)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-4,0]),G("07-apoyo","Elast\xF3mero",v(m(I-1,1,0,-A-7.5,0,1),m(5,3,0,-A-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-5,0]);let Te=v(m(13,.8,0,0,-10),m(2.25,2,0,0,-10));G("08-limbo","Lat\xF3n",Te,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),G("09-eje","Acero",g(m(2,25,0,0,2.1),m(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),G("10-tuerca","Acero",v(m(4.04,3.2,0,0,11.2,2,6),m(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let We=(pe,me,Ae)=>g(m(3.5,Ae,0,pe+me*Ae/2,0,1),m(1.63,12.1,0,pe-me*5.95,0,1));G("11-fijacion-superior","Acero",m(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),G("12-fijacion-inferior","Acero",We(-A-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-6,0]);let W=d(m(4.075,65,0,0,0,0).rotate([0,0,s])),lt=(pe,me)=>d(d(m(pe,me).rotate([a,0,0])).rotate([0,0,s])),ct=v(g(d(m(9,18,0,0,0,0).rotate([0,0,s])),m(5,15,0,-10.5,0,1)),W,lt(1.1,28),m(1.65,10,0,-14,0,1));G("14-cojinete-polar","Bronce",ct,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),G("15-pasador","Acero",lt(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Gt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let pe of o?[...new Set([...Array.from({length:61},(me,Ae)=>Ae-30),r])]:[]){let me=d(Z.rotate([0,0,pe])),Ae=d(l.intersection([me,re])).volume();k.push([pe,Gt(Ae)])}return{parts:T,tests:k,B:_,H:A,y:S,angle:r,foot:I,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function Gp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/bi,s=Math.atan2(-i,e)/bi,o=d=>{let f=Math.cos(s*bi),p=Math.sin(s*bi);return[d[0]*f-d[2]*p,d[1],d[0]*p+d[2]*f]},[a,c,l]=o(n.forward([0,1,0])),u=-a*Math.sin(r*bi)+c*Math.cos(r*bi);return{lat:Gt(r),turn:s,index:Gt(Math.atan2(l,u)/bi)}}function Wp(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(l=>-l),c=(l,u)=>l.map((d,f)=>d+u[f]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),a);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let f=Math.cos(s*bi),p=Math.sin(s*bi);l.mesh.vertices=l.mesh.vertices.map(([m,v,g])=>[m*f+g*p,v,-m*p+g*f])}d&&(l.mesh.vertices=l.mesh.vertices.map(f=>c(d(f),a)),l.dir=d(l.dir))}return n.lat=r,n}function Cl(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function qp(n,e,t,i,r,s,o){let a=i&&uo(i.o.kind);e.reach=a?Math.max(0,Fp(e,i)-19-e.radius*.67):0;let c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(m=>m.map((v,g)=>v+u.center[g])),faces:i.mesh.faces}});if(a){let m=12-(u.center[1]+u.H+8+i.minY);m>0&&(u=s(c=Math.ceil(m),0));let v=()=>Xp(n,[...u.parts.filter(g=>/^(05|06|07|14)-/.test(g.name)),d()]).some(g=>g.includes("13-receptor"));for(let g=0;g<10&&v();g++)u=s(c+=15,l)}let f=()=>{if(i&&o)try{Fb(n,e,t,u,i)}catch(m){u.mountError=m.message}};f();let p={name:"00",material:"Resina opaca",mesh:{vertices:Pi(r.points).map(m=>t.forward(m).map((v,g)=>v+u.center[g])),faces:Pi(r.indices)}};for(let m=0;m<16;m++){let{weight:v,X:g,Z:h}=jp([p,...u.parts,...a?[d()]:[]]),w=u.foot-1-Math.hypot(g,h)/v;if(w>=10)break;u=s(c,l+=Math.ceil((13-w)/2.4)),f()}return u}function Fb(n,e,t,i,r){if(!uo(r.o.kind))return Ob(n,i,r);let s=Op({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function Ob(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(Cl(n,t.mesh)),c=s(a.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(f=>Array.from({length:15},(p,m)=>t.point(f,.15+.05*m,t.o.thick).toArray().map((v,g)=>v+e.center[g]))).sort((f,p)=>f[1]-p[1]),u=[],d=0;for(let[f,p,m]of l){if(p-o<12||Math.hypot(f,m)<e.foot+8||u.some(T=>Math.hypot(T[0]-f,T[1]-m)<18))continue;if(++d>24)break;let v=(T,k,G)=>s(s(i.cylinder(k,T,T,32)).rotate([-90,0,0])).translate([f,G,m]),g=s(v(2.5,p-o+10,o)),h=s(v(7,3,o)),w=s(v(1.25,10,o-1)),I=s(i.difference([s(i.union([g,h])),w,c])).decompose().map(s).find(T=>T.boundingBox().min[1]<o+.01);if(!I||I.boundingBox().max[1]>p+9.99)continue;let C=I.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:I.volume(),mesh:{vertices:Pi(C.vertProperties),faces:Pi(C.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Gt(f)+" Z "+Gt(m)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([f,m]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Xp(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=Cl(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(o.some((f,p)=>f>=u.max[p]-1e-5||a[p]<=u.min[p]+1e-5))continue;let d=n.Manifold.intersection([s,l]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let f=d.volume();f>1e-4&&i.push([e[c].name,r.name,f.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function Vp(n,e,t,i,r=Mt("date")){let s=(u,d)=>[Gt(13+d*Math.sin(u*bi)),Gt(13-d*Math.cos(u*bi))],o='<g data-capa="referencia"><circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/></g>',a="";function c(u,d,f){let[p,m]=s(u,12-d),[v,g]=s(u,12);o+='<path d="M'+p+" "+m+"L"+v+" "+g+'"/>',f!=null&&l(u,9.3,f)}function l(u,d,f){let[p,m]=s(u,d);a+='<text x="'+p+'" y="'+m+'" text-anchor="middle" dominant-baseline="middle">'+f+"</text>"}if(n==="calendar"){let u=p=>{let m=sn(r.slice(0,4)+"-"+String(p).padStart(2,"0")+"-21");return t==="digital"?Qr(m,Math.min(330,i)):m},d=[[9.6,[12,1,2,3,4,5,6]],[8,[11,10,9,8,7]]],f=[];for(let[p,m]of d){let v=m.map(u),g=m.length>>1,h=[...v],w=Math.sign(v.at(-1)-v[0])||1,_=1/p/bi;for(let A=g+1;A<v.length;A++)h[A]=w*Math.max(w*v[A],w*h[A-1]+_);for(let A=g-1;A>=0;A--)h[A]=w*Math.min(w*v[A],w*h[A+1]-_);m.forEach((A,I)=>{f.some(C=>Math.abs(C-v[I])<1)||(f.push(v[I]),c(v[I],1.4)),l(h[I],p,A)})}}else if(n==="vernier")for(let u=0;u<=10;u++)c(u*.9,u%5?1:2),u%5===0&&l(u*.9+(u===10?1.8:0),9.3,u);else for(let u=-90;u<=90;u+=e)c(u,u%10===0?2:u%5===0?1.4:.75,u%10?null:u);return mr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+o+'</g><g font-family="sans-serif" font-size=".83">'+a+"</g>")}function Hp({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let f=e.columns.slice(d,d+i).reduce((p,m)=>p+m.cuts.length,0);f>s&&(s=f,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=Cl(n,{vertices:Pi(t.points),faces:Pi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([o,0,0]),u=n.Manifold.intersection([a,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:Pi(d.vertProperties).map(([f,p,m])=>[f-o,-m,p]),faces:Pi(d.triVerts)}}}finally{for(let d of[u,l,c,a])d.delete()}}var Bb={Cer\u00E1mica:2.35,Madera:.65,Nogal:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function jp(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:c}}of n){let l=0,u=0,d=0;for(let[g,h,w]of c){let[_,A,I]=a[g],[C,T,k]=a[h],[G,b,M]=a[w],S=_*(T*M-k*b)-A*(C*M-k*G)+I*(C*b-T*G);l+=S,u+=S*(_+C+G),d+=S*(I+k+M)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let f=Bb[o]||1,p=f*Math.abs(l)/6e3,m=u/(4*l),v=d/(4*l);r.push([s,f,Gt(p),Gt(m),Gt(v)].join(";")),e+=p,t+=p*m,i+=p*v}return{weight:e,X:t,Z:i,rows:r}}function Yp(){Xe("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Xe("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function $p(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=Ud(a,s,u.gap,u.H-18,-mn("trim"),mn("lat")).tests;let d={vertices:Pi(o.points).map(([I,C,T])=>n().sun.forward([I,C,T]).map((k,G)=>k+u.center[G])),faces:Pi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:o.volume,material:Mt("process")==="filament"?"Filamento opaco":Mt("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(I=>I.map((C,T)=>C+u.center[T])),faces:l.receiver.mesh.faces},material:Mt("surface"),note:l.receiver.o.back?"Pantalla transl\xFAcida de "+String(l.receiver.o.thick).replace(".",",")+" mm, en porcelana fina o resina blanca. Prueba antes una muestra a contraluz. La escala va en la cara exterior":"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Xp(a,t);let f=u.tests.some(I=>I[1]>1e-4),p=s.axial-s.slot,m=d.vertices.reduce((I,C)=>Math.min(I,C[1]),1/0)+u.H+8;Xe("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Gt(p)+" mm"+(p<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Gt(m)+" mm"+(m<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:v,X:g,Z:h,rows:w}=jp(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...w];let _=u.foot-1-Math.hypot(g,h)/v;u.balance="Masa estimada "+Gt(v)+" g \xB7 margen est\xE1tico "+Gt(_)+" mm sobre el apoyo. "+(_<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Xe("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let A=Xe("parts");A.replaceChildren();for(let I of t){let C=document.createElement("button");C.textContent=I.name+" \xB7 STL",C.onclick=()=>e("stl",Di(I.mesh),I.name);let T=document.createElement("p");T.textContent=I.note,A.append(C,T)}return u}function r(s){try{s()}catch(o){Xe("measures").textContent=o.message,console.error(o)}}return Xe("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=Hp(s);e("stl",Di(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Xe("inspect").onclick=()=>r(i),Xe("collection").onchange=()=>{let[s,o,a,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Xe("collection").selectedIndex];Xe("finish").value=s,Xe("surface").value=o,Xe("sheen").value=a,Xe("inkColor").value=c},Xe("scale").onclick=()=>e("svg",Vp("angular",mn("tick")),"limbo"),Xe("exportKit").onclick=()=>{Xe("files").close(),Xe("machine").open=!0,Xe("machine").scrollIntoView(),Xe("package").click()},Xe("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:Lp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[p,m]of t.entries()){let v=(p===0||m.name.startsWith("02-")||o.m.planar&&p===1?"aditiva/":parseInt(m.name)===7?"corte/":[9,10,11,12].includes(parseInt(m.name))?"comerciales/":m.name.startsWith("13-")?"receptor/":m.name.startsWith("15-")?"comerciales/":"cnc/")+m.name;c[v+".stl"]=Di(m.mesh),m.mesh.faces.length<=35e3&&(c[v+".step"]=es(m.mesh)),l.push([m.name,1,m.material,m.note].join(";")),u.push('color("'+(p===0?"DimGray":p%2?"Goldenrod":"Silver")+'") import("'+v+'.stl");')}if(a&&!s.arms?.length){let p=(s.mounts||[]).map(([m,v])=>'<circle cx="'+Gt(m+300)+'" cy="'+Gt(v+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=mr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+p+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[p,m]of[["front","salida"],["back","entrada"]])c["laminas/"+m+".svg"]=da(o.m,p),o.m.curved&&(c["laminas/"+m+"-curva.stl"]=Di(ua(o.m,p)));else try{let p=Hp(o);c["control/probeta.stl"]=Di(p.mesh),c["control/probeta.txt"]="Columnas "+p.first+" a "+(p.first+p.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(p){c["control/probeta.txt"]=p.message}c["solapes.csv"]=s.clashes.join(`
`),c["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,c["masas.csv"]=s.mass.join(`
`),c["equilibrio.txt"]=s.balance,c["limites-de-fabricacion.txt"]=Xe("buildAdvice").textContent+`
`+Xe("measures").textContent,c["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",c["bom.csv"]=l.join(`
`),c["montaje.scad"]=u.join(`
`),c["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(p=>p.join(";")).join(`
`),c["montaje.txt"]=[o.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",o.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":o.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla el lastre de acero desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pasa la tapa de nogal por la columna antes de montar el cojinete, p\xE9gala sobre el lastre y pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Presenta el soporte bajo el portacartucho y apoya la pantalla en sus dos ramas, con el borde inferior junto al codo. Comprueba que las cifras caen dentro. Pega las dos uniones con epoxi y sujeta el conjunto hasta que cure.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.",...a?.o.back?["","LECTURA POR DETR\xC1S. Las cifras de esta pieza van invertidas. La hora se lee por la cara exterior de la pantalla y por delante se ve en espejo. No sirve para una pantalla opaca."]:[],"","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF de la carpeta receptor no llevan texto. Los de la carpeta laser, s\xED.","laser contiene los grabados en SVG y DXF, con las letras como contornos. Empieza por laser/leeme.txt.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let p of["angular","calendar","vernier"])c["escalas/"+p+".svg"]=Vp(p,mn("tick"),o.mode,(mn("count")-1)*o.step/2);let d=a?Pd(a,o):null;Object.assign(c,Ip(a,d,s,o.m,s.H-18)),c["planos/alzado.svg"]=zb(o.lib,t);let f=[["angular","Limbo de inclinaci\xF3n"],["calendar","Calendario"],["vernier","Nonio"]].map(([p,m])=>({name:p,title:m,note:"Pieza plana. El contorno azul es el borde de la pieza ya hecha.",sources:c["escalas/"+p+".svg"]}));if(a&&f.push(Pp(a,d)),o.m.planar)for(let[p,m]of[["salida","L\xE1mina de salida"],["entrada","L\xE1mina de entrada"]])f.push({name:"lamina-"+p,title:m,note:o.m.curved?"Se corta en plano y se curva despu\xE9s.":"Pieza plana.",sources:c["laminas/"+p+".svg"]});zp().then(p=>Object.assign(c,p(f))).catch(p=>{console.warn(p),Xe("measures").textContent+=" Falta la carpeta laser: vuelve a intentarlo con conexi\xF3n."}).finally(()=>e("zip",Bp(c),"fabricacion"))}),()=>{Xe("parts").replaceChildren(),Xe("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function zb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let l of e){let u=Cl(n,l.mesh);try{let d=u.project();try{let f="";for(let p of d.toPolygons()){for(let[m,[v,g]]of p.entries())t=Math.min(t,v),i=Math.max(i,v),r=Math.min(r,g),s=Math.max(s,g),f+=(m?"L":"M")+Gt(v)+" "+Gt(-g);f+="Z"}o.push('<path id="p-'+l.name+'" d="'+f+'"/>')}finally{d.delete()}}finally{u.delete()}}let a=Gt(i-t),c=Gt(s-r);return mr(Math.max(110,a+16),c+26,'<g transform="translate('+Gt(8-t)+" "+Gt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+c+" mm \xB7 1:1</text>")}var Rl=Math.PI/180,On=(...n)=>new J(...n),zr="Negro de proyecci\xF3n",fo="Resina blanca",gr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Jp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),back:n("reading")==="back",engrave:n("marking")}}function Pl(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,f=s*Rl,p=d?.width||e.length+6,m=Math.min(2.6,p/r),[v,g,h]=i==="cylinder"||i==="flat"?[On(0,1,0),On(-1,0,0),On(0,0,1)]:[On(...t.forward([1,0,0])),On(...t.forward([0,1,0])),On(...t.forward([0,0,1]))];g.applyAxisAngle(v,n.tilt*Rl),h.applyAxisAngle(v,n.tilt*Rl);let w=On(n.x,n.y,n.z),_=s===360&&!a&&!l,A=c?32:i==="sella"?12:1,I=a?1:Math.max(8,Math.ceil(s/3)),C=c?r*m:p,T=a?p:r*f*(l?1.2:1);function k(re){let de=d?.rows.length-1,we=Math.floor(re*de),Le=re*de-we,[Re,Te]=d?d.rows[we].map((W,lt)=>W*(1-Le)+d.rows[Math.min(we+1,de)][lt]*Le):[0,p],We=i==="double"?1+.15*Math.sin(2*Math.PI*re)**2:i==="petal"?1+.12*Math.sin(Math.PI*re):1;return[Re,Te*We]}function G(re,de,we=0){let Le=(de-.5)*f,Re=(re-.5)*m,Te=r*(l?1+.4*de:i==="sella"?1+.12*((2*re-1)**2-Math.sin(Math.PI*de)**2):1)+we,We=Te*(c?Math.cos(Re):1),[W,lt]=k(de);return w.clone().addScaledVector(v,c?Te*Math.sin(Re):W+(re-.5)*lt).addScaledVector(g,a?-Te:-We*Math.cos(Le)).addScaledVector(h,a?(de-.5)*p:We*Math.sin(Le))}let b=[],M=[],S=[],E=[],R=[],N=[];for(let re=0;re<2;re++)for(let de=0;de<=I;de++)for(let we=0;we<=A;we++)b.push(G(we/A,de/I,re*o).toArray()),S.push(we/A,1-de/I);let F=(A+1)*(I+1);function $(re,de,we,Le,Re){re.push([de,we,Le],[de,Le,Re])}for(let re=0;re<I;re++)for(let de=0;de<A;de++){let we=re*(A+1)+de,Le=we+1,Re=Le+A+1,Te=Re-1;$(E,we,Te,Re,Le),$(R,we+F,Le+F,Re+F,Te+F),de===0&&$(N,we,we+F,Te+F,Te),de===A-1&&$(N,Le,Re,Re+F,Le+F),!_&&re===0&&$(N,we,Le,Le+F,we+F),!_&&re===I-1&&$(N,Te,Te+F,Re+F,Re)}let U=new Map,ie=[],ue=b.map((re,de)=>{let we=_&&de%F>=F-(A+1)?de-I*(A+1):de;return U.has(we)||(U.set(we,ie.length),ie.push(b[we])),U.get(we)});for(let re of[...E,...R,...N])M.push(re.map(de=>ue[de]));let le=new In;le.setAttribute("position",new tn(b.flat(),3)),le.setAttribute("uv",new tn(S,2)),le.setIndex([...E,...R,...N].flat()),le.addGroup(0,E.length*3,0),le.addGroup(E.length*3,R.length*3,1),le.addGroup(3*(E.length+R.length),N.length*3,2),le.computeVertexNormals();let Z=new di({side:Gn}),Y=new $t(le,[Z,Z,Z]),H=Math.min(...b.map(re=>re[1]));function K(re,de){return new ys(re,de,.001).intersectObject(Y,!1)[0]}return{point:G,section:k,width:C,height:T,minY:H,g:le,trace:K,inner:E,vertices:b,mesh:{vertices:ie,faces:M},o:n,dispose(){le.dispose(),Z.dispose()}}}var Vb=.533*Rl;function Kp(n,e){let t=n*Vb,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function Zp(n,e,t,i,r){let s=On(...e).normalize(),o=On(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),c=r/2-t.dot(o),l=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:f}of n){let p=new Float32Array(d.length),m=On();for(let v=0;v<d.length;v+=3)m.fromArray(d,v),p[v]=m.dot(o)+c,p[v+1]=m.dot(a)+l,p[v+2]=m.dot(s);for(let v=0;v<f.length;v+=3){let g=3*f[v],h=3*f[v+1],w=3*f[v+2];p[g+1]>p[h+1]&&([g,h]=[h,g]),p[h+1]>p[w+1]&&([h,w]=[w,h]),p[g+1]>p[h+1]&&([g,h]=[h,g]);let _=p[g+1],A=p[h+1],I=p[w+1];for(let C=Math.max(0,Math.ceil(_-.5));C<Math.min(r,I-.5);C++){let T=C+.5,k=T<A?g:h,G=T<A?h:w,b=(T-_)/(I-_),M=(T-p[k+1])/(p[G+1]-p[k+1]),S=p[g]+(p[w]-p[g])*b,E=p[k]+(p[G]-p[k])*M,R=p[g+2]+(p[w+2]-p[g+2])*b,N=p[k+2]+(p[G+2]-p[k+2])*M;S>E&&([S,E]=[E,S],[R,N]=[N,R]);let F=(N-R)/(E-S);for(let $=Math.max(0,Math.ceil(S-.5));$<Math.min(r,E-.5);$++){let U=C*r+$;u[U]=Math.max(u[U],R+($+.5-S)*F)}}}}return(d,f)=>{let p=Math.floor(d.dot(o)+c),m=Math.floor(d.dot(a)+l);return p>=0&&p<r&&m>=0&&m<r&&u[m*r+p]>d.dot(s)+f}}function kd(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],c=[];for(let l=0;l<=o;l++){let u=n.edge*(2*l/o-1);for(let d of[-i,i])a.push(...On(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(a),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>On(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var ho;function Qp(n,e,t,i,r,s,o){let a=r,c=a.getContext("2d");ho??(ho=document.createElement("canvas"));let l=ho.width=s?a.width/2:a.width,u=ho.height=s?a.height/2:a.height,d=ho.getContext("2d"),f=d.createImageData(l,u),p=f.data,m=2.1*Math.max(...n.vertices.map(M=>On(...M).length())),v=o?.fine&&!s?4096:1024,g=Jr(t.world,s?1:7),h=new Uint8Array(l*u),w=new Uint8Array(l*u),_=On();if(n.coords?.length!==l*u*3){let M=n.coords=new Float32Array(l*u*3);for(let S=0;S<u;S++)for(let E=0;E<l;E++)n.point((E+.5)/l,(S+.5)/u).toArray(M,3*(S*l+E))}if(n.facing?.length!==l*u*3){let M=n.facing=new Float32Array(l*u*3),S=On();for(let E=0;E<u;E++)for(let R=0;R<l;R++){let N=(R+.5)/l,F=(E+.5)/u;S.copy(n.point(N,F,0)).sub(n.point(N,F,1)).normalize().toArray(M,3*(E*l+R))}}let A=On(...t.world).normalize(),I=new Float32Array(l*u),C=m/v;for(let M=0;M<I.length;M++){let S=Math.max(.05,_.fromArray(n.facing,3*M).dot(A));I[M]=C*Math.min(8,1.6+Math.sqrt(1-Math.min(1,S*S))/S)}if(t.alt>0)for(let M of g){if(M[1]<=0)continue;let S=Zp(e,M,i,m,v),E=o&&Zp([o],M,i,m,v);for(let R=0;R<h.length;R++)S(_.fromArray(n.coords,3*R).add(i),I[R])||(h[R]++,E?.(_,C*1.6)&&w[R]++)}let T={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[fo]:[250,249,245]}[n.o.material],k=n.o.material===zr,G=g.length,b=M=>Math.max(0,Math.min(1,_.fromArray(n.facing,3*M).dot(A)*1.6));for(let M=0;M<h.length;M++){if(k){let E=b(M),R=E*(h[M]-w[M])/G,N=E*(w[M]/G)**(o?.fine?.5:.8);for(let F=0;F<3;F++)p[4*M+F]=gr.shadow[F]*Math.max(0,1-R-N)+gr.direct[F]*R+gr.signal[F]*N;p[4*M+3]=255;continue}let S=.17+.83*b(M)*((h[M]-w[M])/G+(w[M]/G)**(o?.fine?.5:.8));for(let E=0;E<3;E++)p[4*M+E]=T[E]*S;p[4*M+3]=255}if(d.putImageData(f,0,0),c.imageSmoothingEnabled=!0,c.drawImage(ho,0,0,a.width,a.height),c.save(),n.o.back&&(c.translate(a.width,0),c.scale(-1,1)),n.o.art&&co(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:M,height:S}=a;c.fillStyle=k?"#e9d9b4":[fo,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let E=0;E<=20;E++)c.fillRect(0,E*(S-2)/20,E%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}c.restore()}function po(n,e,t,i=!1){let r=0,s=0,o=0,a=0,c=On(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!br(e,u,t.local).open)continue;r++;let d=On(...t.forward([u.x,u.y||0,u.z])),f=n.trace(d,l);if(!(!f||f.face.materialIndex!==0)){if(n.trace(d,c)){o++;continue}s++,a+=1-Math.abs(f.face.normal.dot(c))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=m=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[m]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=m=>m==="custom"?n[m]:"Sun"+n[m],a=m=>m==="digital"?"SunClock":o(m);function c(m){try{return localStorage.getItem("solar.nav."+m)}catch{}}function l(m,v){try{localStorage.setItem("solar.nav."+m,v)}catch{}}function u(m){let v=c(m);return r.includes(v)?v:"digital"}function d(m,v){return"#"+(m==="ring"?"ring":(m==="planar"?"planar/":"")+v)}function f(){let m=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[v,g]=m.split("/"),h=v==="planar"||v==="lab"?"planar":v==="ring"?"ring":"digital",w=h==="planar"||g&&v==="digital"?g:v;return{family:h,mode:r.includes(w)?w:u(h)}}function p(m,v=!1,g=!1){let h=N=>document.querySelector(N),w=v?"lab":m,_=document.createElement("style");_.textContent=`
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
@media print{header#bar,nav#tools{display:none}}`,_.textContent+=`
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
`,document.head.append(_);let A=document.createElement("button"),I=matchMedia("(prefers-color-scheme: light)");A.id="tone",h("#help").before(A);let C="auto";try{C=localStorage.getItem("solar.theme")||C}catch{}function T(){document.documentElement.dataset.theme=C==="auto"?I.matches?"light":"dark":C;let N=$=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+$+"</svg>";A.innerHTML=N({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[C]);let F=h("button#reset[aria-label*=Restablecer]");F&&(F.innerHTML=N('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),A.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[C]+" \xB7 Cambiar",A.setAttribute("aria-label",A.title)}A.onclick=()=>{C={auto:"light",light:"dark",dark:"auto"}[C];try{localStorage.setItem("solar.theme",C)}catch{}T()},I.addListener(T),T(),document.addEventListener("DOMContentLoaded",T),addEventListener("storage",N=>{N.key==="solar.theme"&&(C=N.newValue||"auto",T())}),h("header").id="bar",h("#brand").href="/sunmagic/",h("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",h("#help").textContent=g?"Taller":"Manual";let k=h("nav");k.id="tools",k.setAttribute("aria-label","Instrumentos");let G=h("h1");G.className=g?"guideTitle":"instrument",_.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,M={};for(let N of i){let F=M[N]=document.createElement("a");F.innerHTML=t(N)+"<span>"+o(N)+"</span>",F.onclick=$=>{$.ctrlKey||$.metaKey||$.shiftKey||$.altKey||(N==="shadow"||N==="dial")&&m!==N||(b&&N!=="ring"?($.preventDefault(),parent.postMessage({sunFamily:N},location.origin)):!g&&F.hasAttribute("aria-current")&&$.preventDefault())},k.append(F)}let S=h("link[rel=icon]")||document.createElement("link");S.rel="icon",document.head.append(S);function E(N,F,$=""){let U=N==="ring";!g&&N!=="shadow"&&N!=="dial"&&(l("last",d(N,F).slice(1)),U||l(N,F));for(let ue of i){let le=M[ue];le.removeAttribute("aria-current"),ue===N&&le.setAttribute("aria-current","page"),le.href=ue==="dial"||ue==="shadow"?"/sunmagic/"+ue+"/":(g||U||m==="shadow"||m==="dial"?"/sunmagic/":"")+d(ue,u(ue)),b&&(le.target="_top")}G.innerHTML="";let ie=U?"ring":F;if(g)G.innerHTML=t(ie)+"Manual \xB7 "+(N==="planar"?"SunPlanar \xB7 ":"")+a(ie);else if(N==="dial"){G.innerHTML="";let ue=document.createElement("span");ue.className="caption",ue.textContent=$,G.append(ue)}else{let ue=document.createElement("label"),le=document.createElement("select");ue.innerHTML=t(ie),le.id="variant",le.setAttribute("aria-label","Modo de "+o(N));for(let Y of U?Object.keys(s):r)le.add(new Option(U?s[Y]:a(Y),Y));le.value=F,le.onchange=()=>{U?h('#forms [data-mode="'+le.value+'"]')?.click():location.hash=d(N,le.value)},ue.append(le),G.append(ue);let Z=document.createElement("span");Z.className="caption",Z.textContent=$,G.append(Z)}S.href="data:image/svg+xml,"+encodeURIComponent(t(N).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=E,E(m==="dial"?"dial":m==="shadow"?"shadow":m==="ring"?"ring":v?"planar":"digital",m==="ring"?"movil1":m),h("#brand").href="/sunmagic/changelog.html#magic",h("#brand").title="Versiones e historial de SunMagic",g&&b&&(h("#help").href="./")}globalThis.SunIdentity={mount:p,icon:t,route:f,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
/* Visor con las esquinas redondeadas en todos los talleres. */
html:root body :is(#viewport,#stage .view),html body .visual #stage{margin:0;border-radius:12px;overflow:hidden}
/* La vista 3D va en su propia tarjeta y los mandos en otra, igual en los cinco talleres. */
html:root[data-theme] body .splitCards.splitCards{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none;overflow:visible!important}
html[data-theme] body article:has(>.splitCards){background:transparent!important}
html:root[data-theme] body :is(.visorCard,.underCard){box-sizing:border-box;border:1px solid var(--line);border-radius:16px;background:var(--panel)!important}
html:root[data-theme] body .visorCard{margin:0 0 12px;padding:7px}
html:root[data-theme] body .underCard{overflow:hidden}
html body .underCard>:first-child{border-top:0}
html.pageHeld{overflow:hidden!important;padding-right:var(--bar,0px)}
.wheelTip{position:absolute;z-index:20;display:flex;align-items:center;gap:7px;padding:6px 11px 6px 9px;border-radius:9px;background:rgba(13,26,30,.82);color:#f2eadd;font:500 13px/1.4 system-ui;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .2s}
.wheelTip.on{opacity:1}.wheelTip svg{width:17px;height:17px;flex:none;color:#ecbc62}
@media(prefers-reduced-motion:reduce){.wheelTip{transition:none}}
html body .visorCard .visorHint{margin:2px 0;padding:0 8px;color:var(--muted);font-size:13px;line-height:19px}
html body .visorCard:has(#scene[hidden]) .visorHint{visibility:hidden}
html body .visorCard:has(>#stage[hidden]),html body .underCard:not(:has(>:not([hidden],:empty))){display:none}
@media(max-width:600px){html:root[data-theme] body .visorCard{padding:4px}html body .visorCard .visorHint{font-size:12px;padding:0 6px}}
html body #stage .toolbar{background:transparent!important}
/* Vista maximizada: el visor llena la ventana y la simulaci\xF3n completa queda debajo. */
html.maxed,html.maxed body{overflow:hidden!important}html.maxed [inert]{visibility:hidden!important}
html:root[data-theme] body .maxBox.maxBox{position:fixed!important;inset:0!important;z-index:1000;box-sizing:border-box;display:flex!important;flex-direction:column;gap:10px;width:100%!important;height:100dvh!important;max-width:none!important;max-height:none!important;margin:0!important;padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left))!important;border-radius:0!important;background:var(--paper)!important;overflow:hidden auto!important;overscroll-behavior:contain}
html body .maxBox>.splitCards{display:contents!important}
html:root[data-theme] body .maxBox .visorCard.visorCard{flex:1 0 0;min-height:max(47dvh,min(300px,100dvh - 100px));position:sticky;top:0;z-index:2;box-shadow:0 0 0 10px var(--paper);display:flex;flex-direction:column;margin:0;padding:5px}
/* El visor llena lo que sobra. Si no cabe todo, queda fijo arriba con sitio para sus mandos y se desplaza lo de abajo. */
/* La altura elegida con el tirador va en l\xEDnea y con !important: en el visor la anula flex-basis y en el lienzo, los l\xEDmites. */
html body .maxBox .visorCard>.maxView.maxView{flex:1 1 0;min-height:0!important;max-height:none;width:100%}
html body .maxBox .maxView>canvas:first-of-type{position:absolute;inset:0;width:100%!important;min-height:100%!important;max-height:100%!important}
html body .maxBox :is(.sizer,.visorHint,#history,aside.zone){display:none!important}
html:root[data-theme] body .maxBox :is(.underCard,.underCard~*,.splitCards~*,.visorCard~section){flex:none;margin:0!important}
/* En pantallas anchas la gr\xE1fica del d\xEDa va al lado de los mandos, y todo cabe sin desplazarse. */
@media(min-width:1100px){html body .maxBox .pad:has(>#quality){display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);column-gap:26px;align-items:start}html body .maxBox .pad>*{grid-column:1;min-width:0}html body .maxBox .pad>#quality{grid-column:2;grid-row:1/span 7;margin:0;padding:0;border:0}}
/* Con poca altura, como en un m\xF3vil apaisado, los mandos se juntan para que quepan todos. */
@media(max-height:480px){html body .maxBox :is(#stage .toolbar,#tools3d,#lens,#stage .row){gap:3px}html body .maxBox :is(#stage .toolbar,#tools3d,#lens,#stage .row) button{height:36px;min-height:36px}}
/* SunRing tiene siete mandos: en un visor bajo se estrechan para no tapar la (i). */
@media(max-height:480px),(max-width:600px) and (max-height:740px){html body #stage .toolbar:has(>:nth-child(7)){gap:2px!important}html body #stage .toolbar:has(>:nth-child(7)) button{height:32px!important;min-height:32px!important}}
@media(max-height:480px){html body .maxBox #stage:not(.flat) .toolbar:has(>:nth-child(7)){margin-top:17px}}
#maximize svg{width:20px;height:20px;display:block}
@media(prefers-reduced-motion:no-preference){.maxBox{animation:maxIn .2s ease-out}@keyframes maxIn{from{opacity:.3}}}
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
`,document.head.append(e);let t='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',i='<path d="M12 2.5l7 3-7 3-7-3zM5 12l7 3 7-3M5 18l7 3 7-3"/>',r='<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5"/>',s='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',o='<path d="M3 4l12 12M9 3l9 9M3 10l9 9M18 21h-6M21 18v-6"/>',c={sceneView:t,scene:t,detail:s,piece:s,shadow:'<circle cx="8" cy="7" r="4"/><path d="M11 11l9 9M4 20h16M7 11.5V20"/>',rays:o,beamView:o,explode:i,splitView:i,spin:r,turn:r,readView:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',mounted:'<circle cx="12" cy="8" r="5"/><path d="M12 13v5M5 21h14M8 18h8"/>',fold:'<path d="M12 5v15M12 5C9 3 5 3 3 4v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 1"/>',flat:'<path d="M3 6h18v12H3zM8 6v12M13 6v12M18 6v12"/>',follow:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',aim:'<circle cx="12" cy="17" r="4"/><circle cx="12" cy="17" r=".8"/><path d="M20 3l-6.5 10M13 9.5v4l4-1"/>',source:'<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v1.5h-7z"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="12" cy="12" r="2.5"/>'},l=/Mac/.test(navigator.platform)?"\u2318":"Ctrl",u,d;document.addEventListener("solarwheel",S=>{u||(u=document.createElement("div"),u.className="wheelTip",u.setAttribute("aria-hidden","true"),u.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19zM12 10v4.5M12 17.2v.1"/></svg>',u.append("Usa "+l+" + ruleta para ampliar"));let E=S.target.offsetParent||document.body,R=S.target.getBoundingClientRect(),N=E.getBoundingClientRect();u.parentElement!==E&&E.append(u);let F=S.target.closest("article,dialog")?.getBoundingClientRect().bottom??innerHeight,$=u.offsetWidth,U=u.offsetHeight,ie=Math.min(R.bottom,F,innerHeight)-U-12,ue=R.right-$-12;for(let le of E.querySelectorAll("button")){let Z=le.getBoundingClientRect();Z.width&&Z.left>R.left+R.width/2&&Z.bottom>ie-6&&Z.top<ie+U+6&&(ue=Math.min(ue,Z.left-$-12))}u.style.left=Math.max(ue,R.left+6)-N.left+E.scrollLeft+"px",u.style.top=ie-N.top+E.scrollTop+"px",u.classList.add("on"),clearTimeout(d),d=setTimeout(()=>u.classList.remove("on"),1400)});function f(){let S=document.documentElement,E=!!document.querySelector("dialog:modal");E!==S.classList.contains("pageHeld")&&(E&&S.style.setProperty("--bar",Math.max(0,innerWidth-S.clientWidth)+"px"),S.classList.toggle("pageHeld",E))}new MutationObserver(f).observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:["open"]});let p="Arrastra para girar. Pellizca o usa "+l+" + ruleta para ampliar.";function m(S){let E=S.closest(".visorCard");if(E){let ie=E.querySelector(".visorHint");ie&&(ie.textContent=p);return}let R=S.parentElement,N=document.createElement("div"),F=document.createElement("div"),$=document.createElement("p");N.className="visorCard",F.className="underCard",$.className="visorHint",$.textContent=p;let U=S.nextElementSibling;for(S.before(N),N.append(S);U;){let ie=U;U=ie.nextElementSibling,(ie.matches(".sizer")?N:F).append(ie)}N.append($),N.after(F),R.classList.add("splitCards")}SunIdentity.dock=function(S,E){let R=document.createElement("span"),N;R.className="dockTip",R.hidden=!0,R.setAttribute("aria-hidden","true"),S.className="dock";let F=()=>{clearTimeout(N),R.hidden=!0},$=(U,ie)=>{F(),R.textContent=U.textContent.trim(),R.hidden=!1;let ue=U.getBoundingClientRect(),le=E.getBoundingClientRect();R.style.top=ue.top-le.top+ue.height/2+"px",ie&&(N=setTimeout(F,ie))};for(let U of S.querySelectorAll("button")){let ie=c[U.dataset.view||U.id];if(!ie)throw Error("Falta el icono de "+U.textContent);U.style.setProperty("--icon",'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+ie+"</svg>")+'")'),U.title&&(U.setAttribute("aria-description",U.title),U.removeAttribute("title")),U.addEventListener("pointerenter",ue=>{ue.pointerType==="mouse"&&$(U)}),U.addEventListener("pointerleave",ue=>{ue.pointerType==="mouse"&&F()}),U.addEventListener("focus",()=>{U.matches(":focus-visible")&&$(U)}),U.addEventListener("blur",F),U.addEventListener("click",()=>setTimeout(()=>$(U,1400)))}E.append(S,R),m(E),g(E)};let v={max:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",min:"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"};function g(S){let E=S.querySelector("#lens,#tools3d,.toolbar,.row"),R=document.createElement("button"),N=document.documentElement,F=null;R.id="maximize",R.type="button",S.classList.add("maxView"),E.append(R);let $=()=>{let ie=F?"Salir de la vista maximizada":"Maximizar la vista 3D";R.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+v[F?"min":"max"]+'"/></svg>',R.title=ie,R.setAttribute("aria-label",ie),R.setAttribute("aria-pressed",!!F)},U=()=>{let ie=S.closest(".visorCard"),ue=ie.closest(".left")||ie.parentElement,le=[],Z=[];for(let Y=ue;Y!==document.body;Y=Y.parentElement){Z.push([Y.parentElement,Y.parentElement.scrollTop]);for(let H of Y.parentElement.children)H!==Y&&!H.inert&&!H.matches("dialog,script,style,#working")&&(H.inert=!0,le.push(H))}Z.push([N,N.scrollTop]),ue.classList.add("maxBox"),N.classList.add("maxed"),N.dataset.wheel="zoom",F=()=>{ue.classList.remove("maxBox"),N.classList.remove("maxed"),delete N.dataset.wheel;for(let Y of le)Y.inert=!1;for(let[Y,H]of Z)Y.scrollTop=H}};R.onclick=()=>{F?(F(),F=null):U(),$()},addEventListener("keydown",ie=>{ie.key==="Escape"&&F&&!ie.defaultPrevented&&!document.querySelector("dialog[open]")&&(R.click(),R.focus({preventScroll:!0}))}),$()}SunIdentity.corners=function(S){let E=(le,Z)=>{let Y=document.createElement(le);return Y.className=Z,Y},R="solar.viewer.info",N=E("p","corner cornerState"),F=E("button","cornerInfo"),$=E("div","cornerPanel");F.type="button",F.setAttribute("aria-label","Datos del instrumento"),F.title="Datos del instrumento",F.textContent="i",$.setAttribute("role","region"),$.setAttribute("aria-label","Datos del instrumento"),S.append(N,F,$);let U=(le,Z=!0)=>{if($.hidden=!le,F.setAttribute("aria-expanded",le),Z)try{localStorage.setItem(R,le?"1":"")}catch{}},ie="";try{ie=localStorage.getItem(R)}catch{}U(!!ie&&innerWidth>700,!1),F.onclick=()=>U($.hidden);for(let le of["pointerdown","wheel","touchstart","dblclick"])for(let Z of[F,$])Z.addEventListener(le,Y=>Y.stopPropagation(),{passive:!0});S.addEventListener("keydown",le=>{le.key==="Escape"&&!$.hidden&&(le.stopPropagation(),U(!1),F.focus())});let ue;return le=>{let Z=le.state.filter(Boolean).join(" \xB7 ");N.textContent!==Z&&(N.textContent=Z);let Y=[["Lectura",le.reading],["Dise\xF1o",le.setup]].map(([K,re])=>[K,(re||[]).filter(Boolean)]).filter(K=>K[1].length),H=JSON.stringify(Y);H!==ue&&(ue=H,$.replaceChildren(...Y.flatMap(([K,re])=>{let de=E("b","");return de.textContent=K,[de,...re.map(we=>{let Le=E("p","");return Le.append(...we.map(Re=>{let Te=E("span","");return Te.textContent=Re,Te})),Le})]})))}},SunIdentity.figure=(S,E=1)=>String(+(+S).toFixed(E)).replace(".",",").replace("-","\u2212"),SunIdentity.margin=S=>S===null||!Number.isFinite(S)?"sin luz":S<.95?"\xB1"+Math.round(S*60)+" s":"\xB1"+SunIdentity.figure(S,S<10?1:0)+" min",SunIdentity.latitude=S=>SunIdentity.figure(Math.abs(S))+"\xB0 "+(S<0?"S":"N"),SunIdentity.day=(S,E)=>+S+" "+"ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC".split(" ")[E-1];let h=S=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[S][1]+'"/></svg>';SunIdentity.glyph=h,SunIdentity.about=S=>n[S]?.[0]||"",SunIdentity.help=function({title:S,art:E,lead:R,rows:N=[],more:F=[],link:$}){let U=document.getElementById("helpBox"),ie=(H,K)=>{let re=document.createElement(H);return K&&(re.textContent=K),re};U||(U=ie("dialog"),U.id="helpBox",U.onclick=H=>{H.target===U&&U.close()},document.body.append(U));let ue=ie("div"),le=ie("button","\xD7"),Z=ie("div");if(ue.className="helpBar",le.type="button",le.setAttribute("aria-label","Cerrar"),le.onclick=()=>U.close(),ue.append(ie("h2",S),le),Z.className="helpText",E){let H=ie("figure");H.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+E+"</svg>",Z.append(H)}for(let H of[R].flat().filter(Boolean))Z.append(ie("p",H));let Y=H=>{let K=ie("dl");for(let[re,de]of H)K.append(ie("dt",re),ie("dd",de));Z.append(K)};N.length&&Y(N);for(let H of F)Z.append(ie("h3",H.title),ie("p",H.lead)),H.rows?.length&&Y(H.rows);if($){let H=ie("a",$[0]);H.href=$[1],Z.append(H)}U.setAttribute("aria-label",S),U.replaceChildren(ue,Z),U.showModal(),U.scrollTop=0},SunIdentity.infoButton=function(S,E){let R=document.createElement("button");return R.type="button",R.className="infoBtn",R.setAttribute("aria-label","Informaci\xF3n \xB7 "+S),R.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',R.onclick=N=>{N.preventDefault(),N.stopPropagation(),E()},R};let w="solar.open",_="solar.before",A="/sunmagic/abrir/",I=16e3,C=3e7,T=S=>{let E="";for(let R=0;R<S.length;R+=8192)E+=String.fromCharCode(...S.subarray(R,R+8192));return btoa(E).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},k=S=>Uint8Array.from(atob(S.replaceAll("-","+").replaceAll("_","/")),E=>E.charCodeAt(0));async function G(S){let E=[],R=S.getReader(),N=0;for(;;){let{done:F,value:$}=await R.read();if(F)break;if(N+=$.length,N>C)throw R.cancel(),Error("tama\xF1o");E.push($)}return new Uint8Array(await new Blob(E).arrayBuffer())}SunIdentity.pack=async function(S){let E=new TextEncoder().encode(JSON.stringify(S));return globalThis.CompressionStream?"z"+T(await G(new Blob([E]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+T(E)},SunIdentity.unpack=async function(S){let E=k(S.slice(1));if(S[0]==="z")E=await G(new Blob([E]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(S[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(E))},SunIdentity.receive=async function(S){try{let E=await SunIdentity.unpack(location.hash.slice(1)),R=SunIdentity.owner(E);if(!R)throw Error("tipo");sessionStorage.setItem(w,JSON.stringify(E)),sessionStorage.setItem(w+".shared","1"),location.replace(R.url)}catch(E){console.warn(E),S()}},SunIdentity.owner=function(S){if(!S||typeof S!="object")return null;if(typeof S.type=="string"&&S.type.startsWith("sundial-")){let E=S.model||"libra";return/^[a-z]+$/.test(E)?{family:"dial",mode:E,url:"/sunmagic/dial/#"+E}:null}if(S.type==="sunshadow-1"||S.state?.parts&&Array.isArray(S.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(S.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof S.mode=="string"&&S.values&&typeof S.values=="object"){let E=S.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(S.mode)?{family:E,mode:S.mode,url:"/sunmagic/"+SunIdentity.hash(E,S.mode)}:null}return null},SunIdentity.project=function({panel:S,here:E,save:R,open:N,restore:F,inset:$=!1}){let U=(pe,me,Ae)=>{let ke=document.createElement(pe);return me&&!document.getElementById(me)&&(ke.id=me),Ae&&(ke.textContent=Ae),ke},ie=U("summary","","Proyecto"),ue=U("div"),le=U("p","projectNote"),Z=U("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),Y=U("button","save","Guardar archivo"),H=U("button","open","Abrir archivo"),K=U("button","","Restaurar modelo"),re=U("button","share","Copiar enlace"),de=U("input","load");for(let pe of[Y,H,re,K])pe.type="button";ue.className="projectActions",le.setAttribute("role","status"),de.type="file",de.accept=".json,application/json",de.hidden=!0,de.setAttribute("aria-label","Archivo de proyecto");let we=U("div");we.className=$?"projectInset":"",ue.append(Y,H,re,K),we.append(ue,de,le,Z),S.append(ie,we);let Le=pe=>le.textContent=pe;ie.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),Y.onclick=()=>{try{let pe=E(),me=R(),Ae=document.createElement("a"),ke=new Date,O=P=>String(P).padStart(2,"0");Ae.href=URL.createObjectURL(new Blob([JSON.stringify(me,null,1)],{type:"application/json"})),Ae.download="sun"+pe.family+(pe.mode===pe.family?"":"-"+pe.mode)+"-"+ke.getFullYear()+O(ke.getMonth()+1)+O(ke.getDate())+".json",Ae.click(),setTimeout(()=>URL.revokeObjectURL(Ae.href),3e4),Le("Proyecto guardado en "+Ae.download+".")}catch(pe){Le("No se pudo guardar el proyecto."),console.error(pe)}},H.onclick=()=>de.click(),K.onclick=()=>{F(),Le("Modelo restaurado.")};async function Re(pe){try{return await N(pe),Le("Proyecto abierto."),!0}catch(me){Le("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(me)}}de.onchange=async()=>{let pe=de.files[0];if(pe)try{if(pe.size>3e7)throw Error("tama\xF1o");let me=JSON.parse(await pe.text()),Ae=SunIdentity.owner(me),ke=E();if(!Ae)throw Error("tipo");if(Ae.family===ke.family&&(Ae.mode===ke.mode||!["digital","planar"].includes(Ae.family)))return await Re(me);try{sessionStorage.setItem(w,JSON.stringify(me))}catch{return Le("Este proyecto es de Sun"+Ae.family[0].toUpperCase()+Ae.family.slice(1)+". \xC1brelo desde ese taller.")}let O=window.top,P=new URL(Ae.url,location.origin).pathname===O.location.pathname;O.location.href=Ae.url,P&&O.location.reload()}catch(me){Le("El archivo no es un proyecto de SunMagic."),console.warn(me)}finally{de.value=""}};async function Te(){let pe=await SunIdentity.pack(R());if(pe.length>I)throw RangeError("largo");return location.origin+A+"#"+pe}re.onclick=async()=>{re.disabled=!0;try{let pe=Te(),me=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":pe.then(Ae=>new Blob([Ae],{type:"text/plain"}))})])}catch{let Ae=await pe;try{await navigator.clipboard.writeText(Ae)}catch{me=!1,We(Ae)}}await pe,me&&Le("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(pe){Le(pe instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),pe instanceof RangeError||console.error(pe)}finally{re.disabled=!1}};function We(pe){let me=U("input");me.readOnly=!0,me.value=pe,me.setAttribute("aria-label","Enlace del dise\xF1o"),le.replaceChildren("Copia este enlace:",me),me.focus(),me.select()}let W=()=>{let{family:pe,mode:me}=E();return _+"."+(["ring","shadow"].includes(pe)?pe:pe+"."+me)};function lt(){let pe=W(),me;try{me=JSON.parse(localStorage.getItem(pe))}catch{}SunIdentity.owner(me)&&ct("Est\xE1s viendo un dise\xF1o compartido.",me,pe)}function ct(pe,me,Ae){document.querySelector(".shareNote")?.remove();let ke=U("div"),O=U("span","",pe),P=U("button","","Volver al m\xEDo"),oe=U("button","","\xD7");ke.className="shareNote",ke.setAttribute("role","status"),oe.setAttribute("aria-label",me?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let Pe of[P,oe])Pe.type="button";let be=()=>{ke.remove(),Ae&&localStorage.removeItem(Ae)};P.onclick=async()=>{P.disabled=!0,await Re(me),be()},oe.onclick=be,ke.append(...me?[O,P,oe]:[O,oe]),document.body.append(ke)}return{say:Le,resume(){let pe;try{pe=JSON.parse(sessionStorage.getItem(w))}catch{}let me=SunIdentity.owner(pe),Ae=E();if(!me||me.family!==Ae.family||["digital","planar"].includes(me.family)&&me.mode!==Ae.mode)return lt(),!1;let ke=sessionStorage.getItem(w+".shared");if(sessionStorage.removeItem(w),sessionStorage.removeItem(w+".shared"),S.open=!0,ke){let O=W();try{localStorage.getItem(O)||localStorage.setItem(O,JSON.stringify(R()))}catch{}Re(pe).then(P=>{P?lt():(localStorage.removeItem(O),ct("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else Re(pe);return!0}}},SunIdentity.chooser=function(S,E,R){let N=document.createElement("dialog");N.className="modeMenu",N.setAttribute("aria-label",S);let F=document.createElement("div"),$=document.createElement("strong"),U=document.createElement("button"),ie=document.createElement("div");return F.className="menuBar",$.textContent=S,U.type="button",U.textContent="\xD7",U.setAttribute("aria-label","Cerrar"),U.onclick=()=>N.close(),F.append($,U),ie.className="menuGrid",N.append(F,ie),document.body.append(N),N.onclick=ue=>{ue.target===N&&N.close()},N.fill=ue=>{ie.replaceChildren();for(let le of E()){let Z=document.createElement("button"),Y=document.createElement("span"),H=document.createElement("strong"),K=document.createElement("small"),re=document.createElement("i");Z.type="button",Z.dataset.model=le.key,re.innerHTML=h(le.key),H.textContent=le.name,K.textContent=le.text||n[le.key][0],Y.append(H,K),Z.append(re,Y),Z.setAttribute("aria-pressed",String(le.key===ue)),Z.onclick=()=>{N.close(),le.key!==ue&&R(le.key)},ie.append(Z)}},N.show_=ue=>{N.fill(ue),N.showModal(),N.querySelector("[aria-pressed=true]")?.focus()},N},SunIdentity.face=(S,E,R)=>{S.innerHTML=h(E)+'<span></span><em aria-hidden="true">\u25BE</em>',S.children[1].textContent=R};function b(S){let E=document.createElement("button");E.type="button",E.className="modeOpen",E.setAttribute("aria-haspopup","dialog");let R=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",N=SunIdentity.chooser(R+" \xB7 Elige modalidad",()=>[...S.options].map(U=>({key:U.value,name:U.text})),U=>{S.value=U,S.dispatchEvent(new Event("change",{bubbles:!0}))});S.after(E),S.classList.add("enhanced"),S.tabIndex=-1,S.setAttribute("aria-hidden","true");function F(){let U=S.selectedOptions[0];!U||!n[U.value]||(SunIdentity.face(E,U.value,U.text),E.setAttribute("aria-label","Modo \xB7 "+U.text))}S.addEventListener("change",()=>queueMicrotask(F)),S.syncMenu=F,F(),E.onclick=U=>{U.preventDefault(),N.show_(S.value)};let $=new MutationObserver(()=>{S.isConnected||(N.remove(),$.disconnect())});$.observe(S.closest("h1")||S.parentNode,{childList:!0,subtree:!0})}function M(){for(let S of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))S.options.length&&[...S.options].every(E=>n[E.value])&&b(S)}addEventListener("DOMContentLoaded",()=>{M(),new MutationObserver(M).observe(document.body,{childList:!0,subtree:!0})})})();var Kt=n=>document.getElementById(n),Fd=()=>Jp(n=>Kt(n).value);function em({receptor:n,height:e,check:t},i,r){Kt("scene").hidden=i,Kt("unfold").hidden=!i,Kt("surfaceInfo").hidden=!n,Kt("controls").hidden=Kt("flat").hidden=Kt("wallFormats").hidden=!n,Kt("shadow").hidden=!!n,Kt("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])Kt(o).closest("label").hidden=s;if(Kt("screenSize").closest("label").hidden=!s,Kt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?"":" Elige la geometr\xEDa del receptor."),!!n){if(r&&uo(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=Kp(n.o.r,r);Kt("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),Kt("wallInfo").classList.toggle("warn",a<.6)}else Kt("wallInfo").classList.remove("warn");n.o.back&&(Kt("wallInfo").textContent+=" La hora se lee por detr\xE1s. Las cifras del "+(document.body.dataset.family==="planar"?"par de l\xE1minas":"gnomon")+" van invertidas y por delante se ven en espejo."),Kt("mounts").options[0].text=uo(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",Kt("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",Kt("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.back?"Vista desde atr\xE1s":n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function tm({refresh:n,save:e,viewer:t,get:i,stop:r}){Kt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),c=o.width,l=o.height*(o.o.back?1+o.o.thick/o.o.r:1),u='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><rect id="contorno" fill="none" stroke="black" stroke-width=".08" width="'+c+'" height="'+l+'"/>'+Id(o,l)+"</svg>";e(a,a==="svg"?u:a==="step"?es(o.mesh):Di(o.mesh),"receptor")},Kt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:c}=i();if(!s)return;r();let l,u=Kt("searchResult");Kt("searchWall").disabled=!0;try{let d=o.filter((f,p)=>p%Math.ceil(o.length/7)===0);for(let f of["coax","cylinder","sphere","spiral","flat"])for(let p of[1.6,2.1,2.7].map(m=>Math.ceil(m*s.radius))){let m={...Fd(),kind:f,r:p,arc:f==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(p<10||p>180)continue;let v=Pl(m,s,a(o[0])),g=0,h=0,w=0;for(let _ of d){let A=po(v,s,a(_));h+=A.hits,w+=A.open,g+=(A.hits*(1-.35*A.stretch)-A.blocked)/(A.open||1)}if(g=g/d.length-8e-4*(2*p+Math.max(0,-v.minY)),v.dispose(),w&&h&&(!l||l.score<g)&&(l={o:m,score:g,hits:h,total:w}),u.textContent="Comparando "+f+" \xB7 "+p+" mm\u2026",await new Promise(_=>setTimeout(_,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Kt("receiver").value=l.o.kind,Kt("radius").value=l.o.r,Kt("aperture").value=l.o.arc;for(let f of["rx","ry","rz","tilt"])Kt(f).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Kt("searchWall").disabled=!1}}}async function Hb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:x}=await import("node:module");var o=x(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function x(V,j,fe=(Ne=>Ne)){if(j)for(let Ne of j)V.push_back(fe(Ne));return V}function y(V=0){return typeof V!="object"&&(V={segments:V}),{...t._DefaultCircularQuality(),...V}}t.segmentsFor=function(V,j){return t._SegmentsFor(y(j),V)},t.forDivisions=function(V,j){return t._ForDivisions(V,j)};function L(V,j=(fe=>fe)){let fe=[],Ne=V.size();for(let Ge=0;Ge<Ne;Ge++)fe.push(j(V.get(Ge)));return fe}function B(V,j,fe){let Ne={failed:!1,failure:void 0},Ge=sh(V(Ne),j),st;try{st=fe(Ge)}finally{oh(Ge)}if(Ne.failed)throw st.delete(),Ne.failure;return st}function X(V){return V._IsEmpty()?V.status():"NoError"}function te(V){let j=X(V);if(j!=="NoError")throw new t.ManifoldError(j)}function se(V){for(let j of V){let fe=X(j);if(fe!=="NoError"){for(let Ne of V)Ne.delete();throw new t.ManifoldError(fe)}}return V}function ne(V){return se([V])[0]}function ge(V){return typeof V?.[0]=="number"||typeof V?.x=="number"}function Ce(V){let j=Array.isArray(V)?V:[...V];if(j.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};ge(j[0])&&(j=[j]);let fe=j.length,Ne=0,Ge=j!==V;for(let fn=0;fn<fe;fn++){let gi=j[fn];Array.isArray(gi)||(Ge||(j=j.slice(),Ge=!0),gi=[...gi],j[fn]=gi),Ne+=gi.length}let st=new Float64Array(Ne*2),qt=new Uint32Array(fe+1),Tt=0,rn=0;for(let fn=0;fn<fe;fn++){let gi=j[fn],an=gi.length;for(let bo=0;bo<an;bo++){let Mo=gi[bo];Array.isArray(Mo)?(st[Tt++]=Mo[0],st[Tt++]=Mo[1]):(st[Tt++]=Mo.x,st[Tt++]=Mo.y)}rn+=an,qt[fn+1]=rn}return{points:st,offsets:qt}}function De(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0}:V[0]}function Oe(V){return V[0]instanceof Array?{x:V[0][0],y:V[0][1],z:V[0][2]}:typeof V[0]=="number"?{x:V[0],y:V[1]??0,z:V[2]??0}:V[0]}function $e(V){if(V==="Square")return 0;if(V==="Round")return 1;if(V==="Miter")return 2;if(V==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Qe(V,j){if(V.length!==j)throw new TypeError(`Expected matrix with ${j} elements`)}let nt=t.CrossSection;function ut(V,j){if(V instanceof nt)return j(V);let fe=new t.CrossSection(V);try{return j(fe)}finally{fe.delete()}}t.CrossSection.prototype.translate=function(...V){return this._Translate(De(V))},t.CrossSection.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V}):this._Scale(De([V]))},t.CrossSection.prototype.transform=function(V){return Qe(V,9),this._Transform(V)},t.CrossSection.prototype.mirror=function(V){return this._Mirror(De([V]))},t.CrossSection.prototype.warp=function(V){return B(j=>function(fe){if(!j.failed)try{let Ne=Ae(fe,"double"),Ge=Ae(fe+8,"double"),st=[Ne,Ge];V(st),O(fe,st[0],"double"),O(fe+8,st[1],"double")}catch(Ne){j.failed=!0,j.failure=Ne}},"vi",j=>this._Warp(j))},t.CrossSection.prototype.warpBatch=function(V){return B(j=>function(fe,Ne){if(!j.failed)try{let Ge=t.HEAPF64??N;if(!Ge)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let st=new Float64Array(Ge.buffer,fe,Ne*2).slice();V(st,Ne);let qt=t.HEAPF64??N;new Float64Array(qt.buffer,fe,Ne*2).set(st)}catch(Ge){j.failed=!0,j.failure=Ge}},"vii",j=>this._WarpBatch(j))},t.CrossSection.prototype.decompose=function(){let V=this._Decompose(),j=L(V);return V.delete(),j},t.CrossSection.prototype.bounds=function(){let V=this._Bounds();return{min:["x","y"].map(j=>V.min[j]),max:["x","y"].map(j=>V.max[j])}},t.CrossSection.prototype.windingNumber=function(V){let j=new t.Vector_vec2;for(let Ge of V)j.push_back(De([Ge]));let fe=this._WindingNumber(j);j.delete();let Ne=L(fe);return fe.delete(),Ne},t.CrossSection.prototype.offset=function(V,j="Round",fe=2,Ne=0){return this._Offset(V,$e(j),fe,y(Ne))},t.CrossSection.prototype.simplify=function(V=0){return this._Simplify(V)},t.CrossSection.prototype.extrude=function(V,j=0,fe=0,Ne=[1,1],Ge=!1){typeof Ne=="number"&&(Ne=[Ne,Ne]),Ne=De([Ne]);let st=this._ToPolygons(),qt=t._Extrude(st,V,j,fe,Ne);st.delete();let Tt=ne(qt);if(!Ge)return Tt;let rn=Tt._Translate({x:0,y:0,z:-V/2});return Tt.delete(),rn},t.CrossSection.prototype.revolve=function(V=0,j=360){let fe=this._ToPolygons(),Ne=t._Revolve(fe,y(V),j);return fe.delete(),ne(Ne)},t.CrossSection.prototype.add=function(V){return ut(V,j=>this._add(j))},t.CrossSection.prototype.subtract=function(V){return ut(V,j=>this._subtract(j))},t.CrossSection.prototype.intersect=function(V){return ut(V,j=>this._intersect(j))},t.CrossSection.prototype.toPolygons=function(){let{points:V,offsets:j}=this._ToPolygonsPacked(),fe=j.length-1,Ne=new Array(fe);for(let Ge=0;Ge<fe;Ge++){let st=j[Ge],qt=j[Ge+1],Tt=new Array(qt-st);for(let rn=st,fn=0;rn<qt;rn++,fn++)Tt[fn]=[V[rn*2],V[rn*2+1]];Ne[Ge]=Tt}return Ne},t.Manifold.prototype.warp=function(V){let j=B(fe=>function(Ne){if(!fe.failed)try{let Ge=Ae(Ne,"double"),st=Ae(Ne+8,"double"),qt=Ae(Ne+16,"double"),Tt=[Ge,st,qt];V(Tt),O(Ne,Tt[0],"double"),O(Ne+8,Tt[1],"double"),O(Ne+16,Tt[2],"double")}catch(Ge){fe.failed=!0,fe.failure=Ge}},"vi",fe=>this._Warp(fe));return ne(j)},t.Manifold.prototype.warpBatch=function(V){let j=B(fe=>function(Ne,Ge){if(!fe.failed)try{let st=t.HEAPF64??N;if(!st)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let qt=new Float64Array(st.buffer,Ne,Ge*3).slice();V(qt,Ge);let Tt=t.HEAPF64??N;new Float64Array(Tt.buffer,Ne,Ge*3).set(qt)}catch(st){fe.failed=!0,fe.failure=st}},"vii",fe=>this._WarpBatch(fe));return ne(j)};for(let V of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let j=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...fe){return ne(j.apply(this,fe))}}t.Manifold.prototype.asOriginal=function(V=-1){return ne(this._AsOriginal(V))};for(let V of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let j=t.Manifold.prototype["_"+V[0].toUpperCase()+V.slice(1)];t.Manifold.prototype[V]=function(...fe){return te(this),j.apply(this,fe)}}t.Manifold.prototype.getPrecision=function(){let V=this._GetPrecision();return te(this),V},t.Manifold.prototype.minGap=function(V,j){return te(this),te(V),this._MinGap(V,j)},t.Manifold.prototype.calculateNormals=function(V=52.5){return ne(this._CalculateNormals(V))},t.Manifold.prototype.smoothByNormals=function(){return ne(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(V,j){let fe=this._NumProp(),Ne=B(Ge=>function(st,qt,Tt){if(!Ge.failed)try{let rn=[];for(let an=0;an<V;++an)rn[an]=Ae(st+8*an,"double");let fn=[];for(let an=0;an<3;++an)fn[an]=Ae(qt+8*an,"double");let gi=[];for(let an=0;an<fe;++an)gi[an]=Ae(Tt+8*an,"double");j(rn,fn,gi);for(let an=0;an<V;++an)O(st+8*an,rn[an],"double")}catch(rn){Ge.failed=!0,Ge.failure=rn}},"viii",Ge=>this._SetProperties(V,Ge));return ne(Ne)},t.Manifold.prototype.translate=function(...V){return this._Translate(Oe(V))},t.Manifold.prototype.rotate=function(V,j,fe){return Array.isArray(V)?this._Rotate(...V):this._Rotate(V,j??0,fe??0)},t.Manifold.prototype.scale=function(V){return typeof V=="number"?this._Scale({x:V,y:V,z:V}):this._Scale(Oe([V]))},t.Manifold.prototype.transform=function(V){return Qe(V,16),this._Transform(V)},t.Manifold.prototype.mirror=function(V){return this._Mirror(Oe([V]))},t.Manifold.prototype.trimByPlane=function(V,j=0){return this._TrimByPlane(Oe([V]),j)},t.Manifold.prototype.slice=function(V=0){te(this);let j=this._Slice(V),fe=new nt(j);return j.delete(),fe},t.Manifold.prototype.project=function(){te(this);let V=this._Project(),j=new nt(V);return V.delete(),j},t.Manifold.prototype.windingNumber=function(V){te(this);let j=new t.Vector_vec3;for(let Ge of V)j.push_back(Oe([Ge]));let fe=this._WindingNumber(j);j.delete();let Ne=L(fe);return fe.delete(),Ne},t.Manifold.prototype.rayCast=function(V,j){te(this);let fe=this._RayCast(Oe([V]),Oe([j])),Ne=L(fe,Ge=>({originalID:Ge.originalID,faceID:Ge.faceID,distance:Ge.distance,position:["x","y","z"].map(st=>Ge.position[st]),normal:["x","y","z"].map(st=>Ge.normal[st]),crossing:Ge.crossing}));return fe.delete(),Ne},t.Manifold.prototype.split=function(V){let j=this._Split(V),fe=L(j);return j.delete(),se(fe)},t.Manifold.prototype.splitByPlane=function(V,j=0){let fe=this._SplitByPlane(Oe([V]),j),Ne=L(fe);return fe.delete(),se(Ne)},t.Manifold.prototype.decompose=function(){let V=this._Decompose(),j=L(V);return V.delete(),se(j)},t.Manifold.prototype.boundingBox=function(){te(this);let V=this._boundingBox();return{min:["x","y","z"].map(j=>V.min[j]),max:["x","y","z"].map(j=>V.max[j])}},t.Manifold.prototype.simplify=function(V=0){return ne(this._Simplify(V))};class vt{constructor(j,{numProp:fe=3,triVerts:Ne=new Uint32Array,vertProperties:Ge=new j,mergeFromVert:st=new Uint32Array,mergeToVert:qt=new Uint32Array,runIndex:Tt=new Uint32Array,runOriginalID:rn=new Uint32Array,faceID:fn=new Uint32Array,halfedgeTangent:gi=new j,runTransform:an=new j,runFlags:bo=new Uint8Array}={}){this.numProp=fe,this.triVerts=Ne,this.vertProperties=Ge,this.mergeFromVert=st,this.mergeToVert=qt,this.runIndex=Tt,this.runOriginalID=rn,this.faceID=fn,this.halfedgeTangent=gi,this.runTransform=an,this.runFlags=bo}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(j){return this.triVerts.subarray(3*j,3*(j+1))}position(j){return this.vertProperties.subarray(this.numProp*j,this.numProp*j+3)}extras(j){return this.vertProperties.subarray(this.numProp*j+3,this.numProp*(j+1))}tangent(j){return this.halfedgeTangent.subarray(4*j,4*(j+1))}transform(j){let fe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(j>=0&&12*(j+1)<=(this.runTransform?.length??0)))return fe;for(let Ne of[0,1,2,3])for(let Ge of[0,1,2])fe[4*Ne+Ge]=this.runTransform[12*j+3*Ne+Ge];return fe}backside(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&1)!==0}hasNormals(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&2)!==0}}class At extends vt{constructor(j){super(Float32Array,j)}merge(j=0){return new At(t._Merge(this,j))}}class Xt extends vt{constructor(j){super(Float64Array,j)}merge(j=0){return new Xt(t._Merge64(this,j))}}let jt=Symbol.for("manifold-3d.Mesh64");Xt.prototype[jt]=!0,t.Mesh=At,t.Mesh64=Xt,t.Manifold.prototype.getMesh=function(){return te(this),new At(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return te(this),new Xt(this._GetMesh64JS())},t.ManifoldError=function(j,...fe){let Ne=t._ErrorMessage(t.status[j]?.value??-1),Ge=Error.apply(this,[Ne,...fe]);Ge.name=this.name="ManifoldError",this.message=Ge.message,this.stack=Ge.stack,this.code=j},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(V){let{points:j,offsets:fe}=Ce(V);return t._OfPolygonsPacked(j,fe)},t.CrossSection.evenOdd=function(V){let{points:j,offsets:fe}=Ce(V);return t._EvenOdd(j,fe)},t.CrossSection.nonZero=function(V){let{points:j,offsets:fe}=Ce(V);return t._NonZero(j,fe)},t.CrossSection.square=function(...V){let j;V.length==0?j={x:1,y:1}:typeof V[0]=="number"?j={x:V[0],y:V[0]}:j=De(V);let fe=V[1]||!1;return t._Square(j,fe)},t.CrossSection.circle=function(V,j=0){return t._Circle(V,y(j))};function kn(V){return function(...j){j.length==1&&(j=j[0]);let fe=new t.Vector_crossSection;for(let Ge of j)ut(Ge,st=>fe.push_back(st));let Ne=t["_crossSection"+V](fe);return fe.delete(),Ne}}t.CrossSection.union=kn("UnionN"),t.CrossSection.difference=kn("DifferenceN"),t.CrossSection.intersection=kn("IntersectionN");function Tn(V,j){x(V,j,fe=>fe instanceof Array?{x:fe[0],y:fe[1]}:fe)}t.CrossSection.hull=function(...V){V.length==1&&(V=V[0]);let j=new t.Vector_vec2;for(let Ne of V)if(Ne instanceof nt)t._crossSectionCollectVertices(j,Ne);else if(ge(Ne))Tn(j,[Ne]);else{let Ge=ge(Ne[0])?[Ne]:Ne;for(let st of Ge)Tn(j,st)}let fe=t._crossSectionHullPoints(j);return j.delete(),fe},t.CrossSection.prototype=Object.create(nt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>V=>V instanceof nt});let Vn=t.Manifold;t.Manifold=function(V){return ne(V?.[jt]?t._FromMesh64(V):t._FromMesh(V))},t.Manifold.tetrahedron=function(){return ne(t._Tetrahedron())},t.Manifold.cube=function(...V){let j;V.length==0?j={x:1,y:1,z:1}:typeof V[0]=="number"?j={x:V[0],y:V[0],z:V[0]}:j=Oe(V);let fe=V[1]||!1;return ne(t._Cube(j,fe))},t.Manifold.cylinder=function(V,j,fe=-1,Ne=0,Ge=!1){return ne(t._Cylinder(V,j,fe,y(Ne),Ge))},t.Manifold.sphere=function(V,j=0){return ne(t._Sphere(V,y(j)))},t.Manifold.extrude=function(V,j,fe=0,Ne=0,Ge=[1,1],st=!1){return ut(V,qt=>qt.extrude(j,fe,Ne,Ge,st))},t.Manifold.revolve=function(V,j=0,fe=360){return ut(V,Ne=>Ne.revolve(j,fe))},t.Manifold.reserveIDs=function(V){return t._ReserveIDs(V)};function Hn(V){return function(...j){j.length==1&&(j=j[0]);let fe=new t.Vector_manifold;for(let Ge of j)fe.push_back(Ge);let Ne=t["_manifold"+V+"N"](fe);return fe.delete(),Ne}}t.Manifold.union=Hn("Union"),t.Manifold.difference=Hn("Difference"),t.Manifold.intersection=Hn("Intersection");function li(V,j,fe){return B(Ne=>function(Ge){if(Ne.failed)return j-1;try{let st=Ae(Ge,"double"),qt=Ae(Ge+8,"double"),Tt=Ae(Ge+16,"double");return V([st,qt,Tt])}catch(st){return Ne.failed=!0,Ne.failure=st,j-1}},"di",fe)}t.Manifold.levelSet=function(V,j,fe,Ne=0,Ge=-1){let st={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return ne(li(V,Ne,qt=>t._LevelSet(qt,st,fe,Ne,Ge)))},t.ExecutionContext.prototype.fromMesh=function(V){return ne(V?.[jt]?this._FromMesh64(V):this._FromMesh(V))},t.ExecutionContext.prototype.levelSet=function(V,j,fe,Ne=0,Ge=-1){let st={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return ne(li(V,Ne,qt=>this._LevelSet(qt,st,fe,Ne,Ge)))};function mi(V,j){x(V,j,fe=>fe instanceof Array?{x:fe[0],y:fe[1],z:fe[2]}:fe)}t.Manifold.hull=function(...V){V.length==1&&(V=V[0]);let j=[],fe=new t.Vector_vec3;for(let Tt of V)Tt instanceof Vn?j.push(Tt):ge(Tt)?mi(fe,[Tt]):mi(fe,Tt);if(fe.size()==0){let Tt=new t.Vector_manifold;x(Tt,j),fe.delete();let rn=t._manifoldHull(Tt);return Tt.delete(),ne(rn)}let Ne=1/0;for(let Tt of j){let rn=X(Tt);if(rn!=="NoError")throw fe.delete(),new t.ManifoldError(rn);t._manifoldCollectVertices(fe,Tt),Tt._IsEmpty()||(Ne=Math.min(Ne,Tt._GetPrecision()))}let Ge=t._manifoldHullPoints(fe);if(fe.delete(),!isFinite(Ne)||Ne==Ge._GetPrecision())return ne(Ge);let st=Ge._WithPrecision(Ne);Ge.delete();let qt=st._Hull();return st.delete(),ne(qt)},t.Manifold.prototype=Object.create(Vn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>V=>V instanceof Vn}),t.triangulate=function(V,j=-1,fe=!0){let{points:Ne,offsets:Ge}=Ce(V),st=t._Triangulate(Ne,Ge,j,fe),qt=st.length/3,Tt=new Array(qt);for(let rn=0,fn=0;rn<qt;rn++,fn+=3)Tt[rn]=[st[fn],st[fn+1],st[fn+2]];return Tt},t.version=function(){let V=t._Version();return[V[0],V[1],V[2]]}};var c=[],l="./this.program",u=(x,y)=>{throw y},d=document.currentScript.src,f="";function p(x){return t.locateFile?t.locateFile(x,f):f+x}var m,v;if(s){var g=o("node:fs");d.startsWith("file:")&&(f=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),v=x=>{x=I(x)?new URL(x):x;var y=g.readFileSync(x);return y},m=async(x,y=!0)=>{x=I(x)?new URL(x):x;var L=g.readFileSync(x,y?void 0:"utf8");return L},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(x,y)=>{throw process.exitCode=x,y}}else if(i||r){try{f=new URL(".",d).href}catch{}r&&(v=x=>{var y=new XMLHttpRequest;return y.open("GET",x,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),m=async x=>{if(I(x))return new Promise((L,B)=>{var X=new XMLHttpRequest;X.open("GET",x,!0),X.responseType="arraybuffer",X.onload=()=>{if(X.status==200||X.status==0&&X.response){L(X.response);return}B(X.status)},X.onerror=B,X.send(null)});var y=await fetch(x,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var h=console.log.bind(console),w=console.error.bind(console),_,A=!1,I=x=>x.startsWith("file://"),C,T,k,G,b,M,S,E,R,N,F,$,U=!1;function ie(){var x=ia.buffer;k=new Int8Array(x),b=new Int16Array(x),G=new Uint8Array(x),M=new Uint16Array(x),S=new Int32Array(x),E=new Uint32Array(x),R=new Float32Array(x),N=new Float64Array(x),F=new BigInt64Array(x),$=new BigUint64Array(x)}function ue(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)me(t.preRun.shift());W(pe)}function le(){U=!0,$r.K()}function Z(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ct(t.postRun.shift());W(lt)}function Y(x){t.onAbort?.(x),x="Aborted("+x+")",w(x),A=!0,x+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(x);throw T?.(y),y}var H;function K(){return t.locateFile?p("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function re(x){if(x==H&&_)return new Uint8Array(_);if(v)return v(x);throw"both async and sync fetching of the wasm failed"}async function de(x){if(!_)try{var y=await m(x);return new Uint8Array(y)}catch{}return re(x)}async function we(x,y){try{var L=await de(x),B=await WebAssembly.instantiate(L,y);return B}catch(X){w(`failed to asynchronously prepare wasm: ${X}`),Y(X)}}async function Le(x,y,L){if(!x&&!I(y)&&!s)try{var B=fetch(y,{credentials:"same-origin"}),X=await WebAssembly.instantiateStreaming(B,L);return X}catch(te){w(`wasm streaming compile failed: ${te}`),w("falling back to ArrayBuffer instantiation")}return we(y,L)}function Re(){var x={a:Eg};return x}async function Te(){function x(te,se){return $r=te.exports,$r=Ag($r),Sg($r),ie(),$r}function y(te){return x(te.instance)}var L=Re();if(t.instantiateWasm)return new Promise((te,se)=>{t.instantiateWasm(L,(ne,ge)=>{te(x(ne,ge))})});H??(H=K());var B=await Le(_,H,L),X=y(B);return X}class We{constructor(y){ch(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var W=x=>{for(;x.length>0;)x.shift()(t)},lt=[],ct=x=>lt.push(x),pe=[],me=x=>pe.push(x);function Ae(x,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return k[x>>>0];case"i8":return k[x>>>0];case"i16":return b[x>>>1>>>0];case"i32":return S[x>>>2>>>0];case"i64":return F[x>>>3>>>0];case"float":return R[x>>>2>>>0];case"double":return N[x>>>3>>>0];case"*":return E[x>>>2>>>0];default:Y(`invalid type for getValue: ${y}`)}}var ke=!0;function O(x,y,L="i8"){switch(L.endsWith("*")&&(L="*"),L){case"i1":k[x>>>0]=y;break;case"i8":k[x>>>0]=y;break;case"i16":b[x>>>1>>>0]=y;break;case"i32":S[x>>>2>>>0]=y;break;case"i64":F[x>>>3>>>0]=BigInt(y);break;case"float":R[x>>>2>>>0]=y;break;case"double":N[x>>>3>>>0]=y;break;case"*":E[x>>>2>>>0]=y;break;default:Y(`invalid type for setValue: ${L}`)}}class P{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){E[this.ptr+4>>>2>>>0]=y}get_type(){return E[this.ptr+4>>>2>>>0]}set_destructor(y){E[this.ptr+8>>>2>>>0]=y}get_destructor(){return E[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,k[this.ptr+12>>>0]=y}get_caught(){return k[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,k[this.ptr+13>>>0]=y}get_rethrown(){return k[this.ptr+13>>>0]!=0}init(y,L){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(L)}set_adjusted_ptr(y){E[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return E[this.ptr+16>>>2>>>0]}}var oe=0,be=0;function Pe(x,y,L){x>>>=0,y>>>=0,L>>>=0;var B=new P(x);throw B.init(y,L),oe=x,be++,oe}var _e=()=>Y(""),ve={},Ee=x=>{for(;x.length;){var y=x.pop(),L=x.pop();L(y)}};function ye(x){return this.fromWireType(E[x>>>2>>>0])}var Ie={},xe={},ze={},Ze=class extends Error{constructor(y){super(y),this.name="InternalError"}},Ke=x=>{throw new Ze(x)},He=(x,y,L)=>{x.forEach(ne=>ze[ne]=y);function B(ne){var ge=L(ne);ge.length!==x.length&&Ke("Mismatched type converter count");for(var Ce=0;Ce<x.length;++Ce)he(x[Ce],ge[Ce])}var X=new Array(y.length),te=[],se=0;for(let[ne,ge]of y.entries())xe.hasOwnProperty(ge)?X[ne]=xe[ge]:(te.push(ge),Ie.hasOwnProperty(ge)||(Ie[ge]=[]),Ie[ge].push(()=>{X[ne]=xe[ge],++se,se===te.length&&B(X)}));te.length===0&&B(X)},ot=function(x){x>>>=0;var y=ve[x];delete ve[x];var L=y.rawConstructor,B=y.rawDestructor,X=y.fields,te=X.map(se=>se.getterReturnType).concat(X.map(se=>se.setterArgumentType));He([x],te,se=>{var ne={};for(var[ge,Ce]of X.entries()){let De=se[ge],Oe=Ce.getter,$e=Ce.getterContext,Qe=se[ge+X.length],nt=Ce.setter,ut=Ce.setterContext;ne[Ce.fieldName]={read:vt=>De.fromWireType(Oe($e,vt)),write:(vt,At)=>{var Xt=[];nt(ut,vt,Qe.toWireType(Xt,At)),Ee(Xt)},optional:De.optional}}return[{name:y.name,fromWireType:De=>{var Oe={};for(var $e in ne)Oe[$e]=ne[$e].read(De);return B(De),Oe},toWireType:(De,Oe)=>{for(var $e in ne)if(!($e in Oe)&&!ne[$e].optional)throw new TypeError(`Missing field: "${$e}"`);var Qe=L();for($e in ne)ne[$e].write(Qe,Oe[$e]);return De!==null&&De.push(B,Qe),Qe},readValueFromPointer:ye,destructorFunction:B}]})},Je=x=>{x>>>=0;for(var y="";;){var L=G[x++>>>0];if(!L)return y;y+=String.fromCharCode(L)}},St=class extends Error{constructor(y){super(y),this.name="BindingError"}},q=x=>{throw new St(x)};function qe(x,y,L={}){var B=y.name;if(x||q(`type "${B}" must have a positive integer typeid pointer`),xe.hasOwnProperty(x)){if(L.ignoreDuplicateRegistrations)return;q(`Cannot register type '${B}' twice`)}if(xe[x]=y,delete ze[x],Ie.hasOwnProperty(x)){var X=Ie[x];delete Ie[x],X.forEach(te=>te())}}function he(x,y,L={}){return qe(x,y,L)}var Se=(x,y,L)=>{switch(y){case 1:return L?B=>k[B>>>0]:B=>G[B>>>0];case 2:return L?B=>b[B>>>1>>>0]:B=>M[B>>>1>>>0];case 4:return L?B=>S[B>>>2>>>0]:B=>E[B>>>2>>>0];case 8:return L?B=>F[B>>>3>>>0]:B=>$[B>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${x}`)}},Ue=function(x,y,L,B,X){x>>>=0,y>>>=0,L>>>=0,y=Je(y);let te=B===0n,se=ne=>ne;if(te){let ne=L*8;se=ge=>BigInt.asUintN(ne,ge),X=se(X)}he(x,{name:y,fromWireType:se,toWireType:(ne,ge)=>(typeof ge=="number"&&(ge=BigInt(ge)),ge),readValueFromPointer:Se(y,L,!te),destructorFunction:null})};function Fe(x,y,L,B){x>>>=0,y>>>=0,y=Je(y),he(x,{name:y,fromWireType:function(X){return!!X},toWireType:function(X,te){return te?L:B},readValueFromPointer:function(X){return this.fromWireType(G[X>>>0])},destructorFunction:null})}var gt=x=>({count:x.count,deleteScheduled:x.deleteScheduled,preservePointerOnDelete:x.preservePointerOnDelete,ptr:x.ptr,ptrType:x.ptrType,smartPtr:x.smartPtr,smartPtrType:x.smartPtrType}),Ot=x=>{function y(L){return L.$$.ptrType.registeredClass.name}q(y(x)+" instance already deleted")},un=!1,Lt=x=>{},pn=x=>{x.smartPtr?x.smartPtrType.rawDestructor(x.smartPtr):x.ptrType.registeredClass.rawDestructor(x.ptr)},Sn=x=>{x.count.value-=1;var y=x.count.value===0;y&&pn(x)},oi=x=>globalThis.FinalizationRegistry?(un=new FinalizationRegistry(y=>{Sn(y.$$)}),oi=y=>{var L=y.$$,B=!!L.smartPtr;if(B){var X={$$:L};un.register(y,X,y)}return y},Lt=y=>un.unregister(y),oi(x)):(oi=y=>y,x),Dt=[],Et=()=>{for(;Dt.length;){var x=Dt.pop();x.$$.deleteScheduled=!1,x.delete()}},nn,Jn=()=>{let x=Ve.prototype;Object.assign(x,{isAliasOf(L){if(!(this instanceof Ve)||!(L instanceof Ve))return!1;var B=this.$$.ptrType.registeredClass,X=this.$$.ptr;L.$$=L.$$;for(var te=L.$$.ptrType.registeredClass,se=L.$$.ptr;B.baseClass;)X=B.upcast(X),B=B.baseClass;for(;te.baseClass;)se=te.upcast(se),te=te.baseClass;return B===te&&X===se},clone(){if(this.$$.ptr||Ot(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var L=oi(Object.create(Object.getPrototypeOf(this),{$$:{value:gt(this.$$)}}));return L.$$.count.value+=1,L.$$.deleteScheduled=!1,L},delete(){this.$$.ptr||Ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&q("Object already scheduled for deletion"),Lt(this),Sn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Ot(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&q("Object already scheduled for deletion"),Dt.push(this),Dt.length===1&&nn&&nn(Et),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(x[y]=x.delete)};function Ve(){}var ft=(x,y)=>Object.defineProperty(y,"name",{value:x}),dt={},bt=(x,y,L)=>{if(x[y].overloadTable===void 0){var B=x[y];x[y]=function(...X){return x[y].overloadTable.hasOwnProperty(X.length)||q(`Function '${L}' called with an invalid number of arguments (${X.length}) - expects one of (${x[y].overloadTable})!`),x[y].overloadTable[X.length].apply(this,X)},x[y].overloadTable=[],x[y].overloadTable[B.argCount]=B}},Vt=(x,y,L)=>{t.hasOwnProperty(x)?((L===void 0||t[x].overloadTable!==void 0&&t[x].overloadTable[L]!==void 0)&&q(`Cannot register public name '${x}' twice`),bt(t,x,x),t[x].overloadTable.hasOwnProperty(L)&&q(`Cannot register multiple overloads of a function with the same number of arguments (${L})!`),t[x].overloadTable[L]=y):(t[x]=y,t[x].argCount=L)},En=48,Un=57,Bn=x=>{x=x.replace(/[^a-zA-Z0-9_]/g,"$");var y=x.charCodeAt(0);return y>=En&&y<=Un?`_${x}`:x};function pi(x,y,L,B,X,te,se,ne){this.name=x,this.constructor=y,this.instancePrototype=L,this.rawDestructor=B,this.baseClass=X,this.getActualType=te,this.upcast=se,this.downcast=ne,this.pureVirtualFunctions=[]}var D=(x,y,L)=>{for(;y!==L;)y.upcast||q(`Expected null or instance of ${L.name}, got an instance of ${y.name}`),x=y.upcast(x),y=y.baseClass;return x},Q=x=>{if(x===null)return"null";var y=typeof x;return y==="object"||y==="array"||y==="function"?x.toString():""+x};function ae(x,y){if(y===null)return this.isReference&&q(`null is not a valid ${this.name}`),0;y.$$||q(`Cannot pass "${Q(y)}" as a ${this.name}`),y.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`);var L=y.$$.ptrType.registeredClass,B=D(y.$$.ptr,L,this.registeredClass);return B}function ce(x,y){var L;if(y===null)return this.isReference&&q(`null is not a valid ${this.name}`),this.isSmartPointer?(L=this.rawConstructor(),x!==null&&x.push(this.rawDestructor,L),L):0;(!y||!y.$$)&&q(`Cannot pass "${Q(y)}" as a ${this.name}`),y.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&q(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var B=y.$$.ptrType.registeredClass;if(L=D(y.$$.ptr,B,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&q("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?L=y.$$.smartPtr:q(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:L=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)L=y.$$.smartPtr;else{var X=y.clone();L=this.rawShare(L,xn.toHandle(()=>X.delete())),x!==null&&x.push(this.rawDestructor,L)}break;default:q("Unsupported sharing policy")}return L}function ee(x,y){if(y===null)return this.isReference&&q(`null is not a valid ${this.name}`),0;y.$$||q(`Cannot pass "${Q(y)}" as a ${this.name}`),y.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&q(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var L=y.$$.ptrType.registeredClass,B=D(y.$$.ptr,L,this.registeredClass);return B}var Be=(x,y,L)=>{if(y===L)return x;if(L.baseClass===void 0)return null;var B=Be(x,y,L.baseClass);return B===null?null:L.downcast(B)},Ye={},tt=(x,y)=>{for(y===void 0&&q("ptr should not be undefined");x.baseClass;)y=x.upcast(y),x=x.baseClass;return y},it=(x,y)=>(y=tt(x,y),Ye[y]),mt=(x,y)=>{(!y.ptrType||!y.ptr)&&Ke("makeClassHandle requires ptr and ptrType");var L=!!y.smartPtrType,B=!!y.smartPtr;return L!==B&&Ke("Both smartPtrType and smartPtr must be specified"),y.count={value:1},oi(Object.create(x,{$$:{value:y,writable:!0}}))};function xt(x){var y=this.getPointee(x);if(!y)return this.destructor(x),null;var L=it(this.registeredClass,y);if(L!==void 0){if(L.$$.count.value===0)return L.$$.ptr=y,L.$$.smartPtr=x,L.clone();var B=L.clone();return this.destructor(x),B}function X(){return this.isSmartPointer?mt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:x}):mt(this.registeredClass.instancePrototype,{ptrType:this,ptr:x})}var te=this.registeredClass.getActualType(y),se=dt[te];if(!se)return X.call(this);var ne;this.isConst?ne=se.constPointerType:ne=se.pointerType;var ge=Be(y,this.registeredClass,ne.registeredClass);return ge===null?X.call(this):this.isSmartPointer?mt(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:ge,smartPtrType:this,smartPtr:x}):mt(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:ge})}var at=()=>{Object.assign(Bt.prototype,{getPointee(x){return this.rawGetPointee&&(x=this.rawGetPointee(x)),x},destructor(x){this.rawDestructor?.(x)},readValueFromPointer:ye,fromWireType:xt})};function Bt(x,y,L,B,X,te,se,ne,ge,Ce,De){this.name=x,this.registeredClass=y,this.isReference=L,this.isConst=B,this.isSmartPointer=X,this.pointeeType=te,this.sharingPolicy=se,this.rawGetPointee=ne,this.rawConstructor=ge,this.rawShare=Ce,this.rawDestructor=De,!X&&y.baseClass===void 0?B?(this.toWireType=ae,this.destructorFunction=null):(this.toWireType=ee,this.destructorFunction=null):this.toWireType=ce}var Zt=(x,y,L)=>{t.hasOwnProperty(x)||Ke("Replacing nonexistent public symbol"),t[x].overloadTable!==void 0&&L!==void 0?t[x].overloadTable[L]=y:(t[x]=y,t[x].argCount=L)},Qt=x=>_o.get(x),Kn=(x,y,L=[],B=!1)=>{var X=Qt(y),te=X(...L);function se(ne){return x[0]=="p"?ne>>>0:ne}return se(te)},Ht=(x,y,L=!1)=>(...B)=>Kn(x,y,B,L),et=(x,y,L=!1)=>{x=Je(x);function B(){if(x.includes("p"))return Ht(x,y,L);var te=Qt(y);return te}var X=B();return typeof X!="function"&&q(`unknown function pointer with signature ${x}: ${y}`),X};class An extends Error{}var zt=x=>{var y=ah(x),L=Je(y);return Ki(y),L},qn=(x,y)=>{var L=[],B={};function X(te){if(!B[te]&&!xe[te]){if(ze[te]){ze[te].forEach(X);return}L.push(te),B[te]=!0}}throw y.forEach(X),new An(`${x}: `+L.map(zt).join([", "]))};function xr(x,y,L,B,X,te,se,ne,ge,Ce,De,Oe,$e){x>>>=0,y>>>=0,L>>>=0,B>>>=0,X>>>=0,te>>>=0,se>>>=0,ne>>>=0,ge>>>=0,Ce>>>=0,De>>>=0,Oe>>>=0,$e>>>=0,De=Je(De),te=et(X,te),ne&&(ne=et(se,ne)),Ce&&(Ce=et(ge,Ce)),$e=et(Oe,$e);var Qe=Bn(De);Vt(Qe,function(){qn(`Cannot construct ${De} due to unbound types`,[B])}),He([x,y,L],B?[B]:[],nt=>{var Hn;nt=nt[0];var ut,vt;B?(ut=nt.registeredClass,vt=ut.instancePrototype):vt=Ve.prototype;var At=ft(De,function(...li){if(Object.getPrototypeOf(this)!==Xt)throw new St(`Use 'new' to construct ${De}`);if(jt.constructor_body===void 0)throw new St(`${De} has no accessible constructor`);var mi=jt.constructor_body[li.length];if(mi===void 0)throw new St(`Tried to invoke ctor of ${De} with invalid number of parameters (${li.length}) - expected (${Object.keys(jt.constructor_body).toString()}) parameters instead!`);return mi.apply(this,li)}),Xt=Object.create(vt,{constructor:{value:At}});At.prototype=Xt;var jt=new pi(De,At,Xt,$e,ut,te,ne,Ce);jt.baseClass&&((Hn=jt.baseClass).__derivedClasses??(Hn.__derivedClasses=[]),jt.baseClass.__derivedClasses.push(jt));var kn=new Bt(De,jt,!0,!1,!1),Tn=new Bt(De+"*",jt,!1,!1,!1),Vn=new Bt(De+" const*",jt,!1,!0,!1);return dt[x]={pointerType:Tn,constPointerType:Vn},Zt(Qe,At),[kn,Tn,Vn]})}var zn=(x,y)=>{for(var L=[],B=0;B<x;B++)L.push(E[y+B*4>>>2>>>0]);return L};function yo(x){for(var y=1;y<x.length;++y)if(x[y]!==null&&x[y].destructorFunction===void 0)return!0;return!1}var dn={ftfn:function(y,L,B,X,te,se,ne,ge){return function(Ce){var De=ge(null,Ce),Oe=B(X,De),$e=se(Oe);return $e}},ftf:function(y,L,B,X,te,se,ne){return function(){var ge=B(X),Ce=se(ge);return Ce}},tffn:function(y,L,B,X,te,se,ne){return function(){var ge=ne(null,this);B(X,ge)}},ttfn:function(y,L,B,X,te,se,ne){return function(){var ge=ne(null,this),Ce=B(X,ge),De=se(Ce);return De}},ttfnn:function(y,L,B,X,te,se,ne,ge){return function(Ce){var De=ne(null,this),Oe=ge(null,Ce),$e=B(X,De,Oe),Qe=se($e);return Qe}},ttfnntnnn:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe,$e,Qe){return function(nt,ut,vt,At,Xt){var jt=ne(null,this),kn=ge(null,nt),Tn=Ce(null,ut),Vn=De(null,vt),Hn=Oe(null,At),li=$e(null,Xt),mi=B(X,jt,kn,Tn,Vn,Hn,li);Qe(Tn);var V=se(mi);return V}},tffnt:function(y,L,B,X,te,se,ne,ge,Ce){return function(De){var Oe=ne(null,this),$e=ge(null,De);B(X,Oe,$e),Ce($e)}},tffnnt:function(y,L,B,X,te,se,ne,ge,Ce,De){return function(Oe,$e){var Qe=ne(null,this),nt=ge(null,Oe),ut=Ce(null,$e);B(X,Qe,nt,ut),De(ut)}},ttfnnt:function(y,L,B,X,te,se,ne,ge,Ce,De){return function(Oe,$e){var Qe=ne(null,this),nt=ge(null,Oe),ut=Ce(null,$e),vt=B(X,Qe,nt,ut);De(ut);var At=se(vt);return At}},tffnn:function(y,L,B,X,te,se,ne,ge){return function(Ce){var De=ne(null,this),Oe=ge(null,Ce);B(X,De,Oe)}},tffnnn:function(y,L,B,X,te,se,ne,ge,Ce){return function(De,Oe){var $e=ne(null,this),Qe=ge(null,De),nt=Ce(null,Oe);B(X,$e,Qe,nt)}},ttfnnn:function(y,L,B,X,te,se,ne,ge,Ce){return function(De,Oe){var $e=ne(null,this),Qe=ge(null,De),nt=Ce(null,Oe),ut=B(X,$e,Qe,nt),vt=se(ut);return vt}},ttfnt:function(y,L,B,X,te,se,ne,ge,Ce){return function(De){var Oe=ne(null,this),$e=ge(null,De),Qe=B(X,Oe,$e);Ce($e);var nt=se(Qe);return nt}},ttfnnnnt:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe,$e){return function(Qe,nt,ut,vt){var At=ne(null,this),Xt=ge(null,Qe),jt=Ce(null,nt),kn=De(null,ut),Tn=Oe(null,vt),Vn=B(X,At,Xt,jt,kn,Tn);$e(Tn);var Hn=se(Vn);return Hn}},ftfnn:function(y,L,B,X,te,se,ne,ge,Ce){return function(De,Oe){var $e=ge(null,De),Qe=Ce(null,Oe),nt=B(X,$e,Qe),ut=se(nt);return ut}},ftftn:function(y,L,B,X,te,se,ne,ge,Ce,De){return function(Oe,$e){var Qe=ge(null,Oe),nt=Ce(null,$e),ut=B(X,Qe,nt);De(Qe);var vt=se(ut);return vt}},ftfnt:function(y,L,B,X,te,se,ne,ge,Ce,De){return function(Oe,$e){var Qe=ge(null,Oe),nt=Ce(null,$e),ut=B(X,Qe,nt);De(nt);var vt=se(ut);return vt}},fffnn:function(y,L,B,X,te,se,ne,ge,Ce){return function(De,Oe){var $e=ge(null,De),Qe=Ce(null,Oe);B(X,$e,Qe)}},ttfntn:function(y,L,B,X,te,se,ne,ge,Ce,De){return function(Oe,$e){var Qe=ne(null,this),nt=ge(null,Oe),ut=Ce(null,$e),vt=B(X,Qe,nt,ut);De(nt);var At=se(vt);return At}},ttfnnnn:function(y,L,B,X,te,se,ne,ge,Ce,De){return function(Oe,$e,Qe){var nt=ne(null,this),ut=ge(null,Oe),vt=Ce(null,$e),At=De(null,Qe),Xt=B(X,nt,ut,vt,At),jt=se(Xt);return jt}},ttfntt:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe){return function($e,Qe){var nt=ne(null,this),ut=ge(null,$e),vt=Ce(null,Qe),At=B(X,nt,ut,vt);De(ut),Oe(vt);var Xt=se(At);return Xt}},ftfnnntn:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe,$e,Qe){return function(nt,ut,vt,At,Xt){var jt=ge(null,nt),kn=Ce(null,ut),Tn=De(null,vt),Vn=Oe(null,At),Hn=$e(null,Xt),li=B(X,jt,kn,Tn,Vn,Hn);Qe(Vn);var mi=se(li);return mi}},ftfnnnnt:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe,$e,Qe){return function(nt,ut,vt,At,Xt){var jt=ge(null,nt),kn=Ce(null,ut),Tn=De(null,vt),Vn=Oe(null,At),Hn=$e(null,Xt),li=B(X,jt,kn,Tn,Vn,Hn);Qe(Hn);var mi=se(li);return mi}},ftfnnnn:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe){return function($e,Qe,nt,ut){var vt=ge(null,$e),At=Ce(null,Qe),Xt=De(null,nt),jt=Oe(null,ut),kn=B(X,vt,At,Xt,jt),Tn=se(kn);return Tn}},ftfntn:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe){return function($e,Qe,nt){var ut=ge(null,$e),vt=Ce(null,Qe),At=De(null,nt),Xt=B(X,ut,vt,At);Oe(vt);var jt=se(Xt);return jt}},ftfntnnn:function(y,L,B,X,te,se,ne,ge,Ce,De,Oe,$e,Qe){return function(nt,ut,vt,At,Xt){var jt=ge(null,nt),kn=Ce(null,ut),Tn=De(null,vt),Vn=Oe(null,At),Hn=$e(null,Xt),li=B(X,jt,kn,Tn,Vn,Hn);Qe(kn);var mi=se(li);return mi}},fff:function(y,L,B,X,te,se,ne){return function(){B(X)}}};function Gi(x,y,L,B){let X=[y?"t":"f",L?"t":"f",B?"t":"f"];for(let te=y?1:2;te<x.length;++te){let se=x[te],ne="";se.destructorFunction===void 0?ne="u":se.destructorFunction===null?ne="n":ne="t",X.push(ne)}return X.join("")}function Xr(x,y,L,B,X,te){var se=y.length;se<2&&q("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var ne=y[1]!==null&&L!==null,ge=yo(y),Ce=!y[0].isVoid,De=y[0],Oe=y[1],$e=[x,q,B,X,Ee,De.fromWireType.bind(De),Oe?.toWireType.bind(Oe)],Qe=2;Qe<se;++Qe){var nt=y[Qe];$e.push(nt.toWireType.bind(nt))}if(!ge)for(var Qe=ne?1:2;Qe<y.length;++Qe)y[Qe].destructorFunction!==null&&$e.push(y[Qe].destructorFunction);var ut=Gi(y,ne,Ce,te),vt=dn[ut](...$e);return ft(x,vt)}var ai=function(x,y,L,B,X,te){x>>>=0,L>>>=0,B>>>=0,X>>>=0,te>>>=0;var se=zn(y,L);X=et(B,X),He([],[x],ne=>{ne=ne[0];var ge=`constructor ${ne.name}`;if(ne.registeredClass.constructor_body===void 0&&(ne.registeredClass.constructor_body=[]),ne.registeredClass.constructor_body[y-1]!==void 0)throw new St(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${ne.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return ne.registeredClass.constructor_body[y-1]=()=>{qn(`Cannot construct ${ne.name} due to unbound types`,se)},He([],se,Ce=>(Ce.splice(1,0,null),ne.registeredClass.constructor_body[y-1]=Xr(ge,Ce,null,X,te),[])),[]})},Ss=x=>{x=x.trim();let y=x.indexOf("(");return y===-1?x:x.slice(0,y)},Wl=function(x,y,L,B,X,te,se,ne,ge,Ce){x>>>=0,y>>>=0,B>>>=0,X>>>=0,te>>>=0,se>>>=0;var De=zn(L,B);y=Je(y),y=Ss(y),te=et(X,te,ge),He([],[x],Oe=>{Oe=Oe[0];var $e=`${Oe.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),ne&&Oe.registeredClass.pureVirtualFunctions.push(y);function Qe(){qn(`Cannot call ${$e} due to unbound types`,De)}var nt=Oe.registeredClass.instancePrototype,ut=nt[y];return ut===void 0||ut.overloadTable===void 0&&ut.className!==Oe.name&&ut.argCount===L-2?(Qe.argCount=L-2,Qe.className=Oe.name,nt[y]=Qe):(bt(nt,y,$e),nt[y].overloadTable[L-2]=Qe),He([],De,vt=>{var At=Xr($e,vt,Oe,te,se,ge);return nt[y].overloadTable===void 0?(At.argCount=L-2,nt[y]=At):nt[y].overloadTable[L-2]=At,[]}),[]})},na=function(x,y,L){x>>>=0,y>>>=0,x=Je(x),He([],[y],B=>(B=B[0],t[x]=B.fromWireType(L),[]))},Zd=[],jr=[0,1,,1,null,1,!0,1,!1,1];function ql(x){x>>>=0,x>9&&--jr[x+1]===0&&(jr[x]=void 0,Zd.push(x))}var xn={toValue:x=>(x||q(`Cannot use deleted val. handle = ${x}`),jr[x]),toHandle:x=>{switch(x){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=Zd.pop()||jr.length;return jr[y]=x,jr[y+1]=1,y}}}},Jd={name:"emscripten::val",fromWireType:x=>{var y=xn.toValue(x);return ql(x),y},toWireType:(x,y)=>xn.toHandle(y),readValueFromPointer:ye,destructorFunction:null};function Sm(x){return x>>>=0,he(x,Jd)}var Xl=(x,y,L)=>{switch(y){case 1:return L?function(B){return this.fromWireType(k[B>>>0])}:function(B){return this.fromWireType(G[B>>>0])};case 2:return L?function(B){return this.fromWireType(b[B>>>1>>>0])}:function(B){return this.fromWireType(M[B>>>1>>>0])};case 4:return L?function(B){return this.fromWireType(S[B>>>2>>>0])}:function(B){return this.fromWireType(E[B>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${x}`)}};function Em(x){return x===0?"object":x===1?"number":"string"}function Am(x,y,L,B,X){x>>>=0,y>>>=0,L>>>=0,y=Je(y);let te=Em(X);switch(te){case"object":{let Ce=function(){};Ce.values={},he(x,{name:y,constructor:Ce,valueType:te,fromWireType:function(De){return this.constructor.values[De]},toWireType:(De,Oe)=>Oe.value,readValueFromPointer:Xl(y,L,B),destructorFunction:null}),Vt(y,Ce);break}case"number":{var se={};he(x,{name:y,keysMap:se,valueType:te,fromWireType:Ce=>Ce,toWireType:(Ce,De)=>De,readValueFromPointer:Xl(y,L,B),destructorFunction:null}),Vt(y,se),delete t[y].argCount;break}case"string":{var ne={},ge={},se={};he(x,{name:y,valuesMap:ne,reverseMap:ge,keysMap:se,valueType:te,fromWireType:function(De){return this.reverseMap[De]},toWireType:function(De,Oe){return this.valuesMap[Oe]},readValueFromPointer:Xl(y,L,B),destructorFunction:null}),Vt(y,se),delete t[y].argCount;break}}}var Kd=(x,y)=>{var L=xe[x];return L===void 0&&q(`${y} has unknown type ${zt(x)}`),L};function Tm(x,y,L){x>>>=0,y>>>=0;var B=Kd(x,"enum");switch(y=Je(y),B.valueType){case"object":{var X=B.constructor,te=Object.create(B.constructor.prototype,{value:{value:L},constructor:{value:ft(`${B.name}_${y}`,function(){})}});X.values[L]=te,X[y]=te;break}case"number":{B.keysMap[y]=L;break}case"string":{B.valuesMap[y]=L,B.reverseMap[L]=y,B.keysMap[y]=y;break}}}var Cm=(x,y)=>{switch(y){case 4:return function(L){return this.fromWireType(R[L>>>2>>>0])};case 8:return function(L){return this.fromWireType(N[L>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${x}`)}},Rm=function(x,y,L){x>>>=0,y>>>=0,L>>>=0,y=Je(y),he(x,{name:y,fromWireType:B=>B,toWireType:(B,X)=>X,readValueFromPointer:Cm(y,L),destructorFunction:null})};function Pm(x,y,L,B,X,te,se,ne){x>>>=0,L>>>=0,B>>>=0,X>>>=0,te>>>=0;var ge=zn(y,L);x=Je(x),x=Ss(x),X=et(B,X,se),Vt(x,function(){qn(`Cannot call ${x} due to unbound types`,ge)},y-1),He([],ge,Ce=>{var De=[Ce[0],null].concat(Ce.slice(1));return Zt(x,Xr(x,De,null,X,te,se),y-1),[]})}var Im=function(x,y,L,B,X){x>>>=0,y>>>=0,L>>>=0,y=Je(y);let te=B===0,se=ge=>ge;if(te){var ne=32-8*L;se=ge=>ge<<ne>>>ne,X=se(X)}he(x,{name:y,fromWireType:se,toWireType:(ge,Ce)=>Ce,readValueFromPointer:Se(y,L,B!==0),destructorFunction:null})},Lm=(x,y,L)=>{let B=(X,te)=>{let se=0;return{next(){if(se>=X)return{done:!0};let ne=se;return se++,{value:te(ne),done:!1}},[Symbol.iterator](){return this}}};x[Symbol.iterator]||(x[Symbol.iterator]=function(){let X=this[y]();return B(X,te=>this[L](te))})},Dm=function(x,y,L,B){x>>>=0,y>>>=0,L>>>=0,B>>>=0,L=Je(L),B=Je(B),He([],[x,y],X=>{let te=X[0];return Lm(te.registeredClass.instancePrototype,L,B),[]})};function Nm(x,y,L){x>>>=0,L>>>=0;var B=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],X=B[y];function te(se){var ne=E[se>>>2>>>0],ge=E[se+4>>>2>>>0];return new X(k.buffer,ge,ne)}L=Je(L),he(x,{name:L,fromWireType:te,readValueFromPointer:te},{ignoreDuplicateRegistrations:!0})}var Um=Object.assign({optional:!0},Jd);function km(x,y){x>>>=0,y>>>=0,he(x,Um)}var Fm=(x,y,L,B)=>{if(L>>>=0,!(B>0))return 0;for(var X=L,te=L+B-1,se=0;se<x.length;++se){var ne=x.codePointAt(se);if(ne<=127){if(L>=te)break;y[L++>>>0]=ne}else if(ne<=2047){if(L+1>=te)break;y[L++>>>0]=192|ne>>6,y[L++>>>0]=128|ne&63}else if(ne<=65535){if(L+2>=te)break;y[L++>>>0]=224|ne>>12,y[L++>>>0]=128|ne>>6&63,y[L++>>>0]=128|ne&63}else{if(L+3>=te)break;y[L++>>>0]=240|ne>>18,y[L++>>>0]=128|ne>>12&63,y[L++>>>0]=128|ne>>6&63,y[L++>>>0]=128|ne&63,se++}}return y[L>>>0]=0,L-X},Om=(x,y,L)=>Fm(x,G,y,L),Bm=x=>{for(var y=0,L=0;L<x.length;++L){var B=x.charCodeAt(L);B<=127?y++:B<=2047?y+=2:B>=55296&&B<=57343?(y+=4,++L):y+=3}return y},Qd=globalThis.TextDecoder&&new TextDecoder,eh=(x,y,L,B)=>{var X=y+L;if(B)return X;for(;x[y]&&!(y>=X);)++y;return y},zm=(x,y=0,L,B)=>{y>>>=0;var X=eh(x,y,L,B);if(X-y>16&&x.buffer&&Qd)return Qd.decode(x.subarray(y,X));for(var te="";y<X;){var se=x[y++];if(!(se&128)){te+=String.fromCharCode(se);continue}var ne=x[y++]&63;if((se&224)==192){te+=String.fromCharCode((se&31)<<6|ne);continue}var ge=x[y++]&63;if((se&240)==224?se=(se&15)<<12|ne<<6|ge:se=(se&7)<<18|ne<<12|ge<<6|x[y++]&63,se<65536)te+=String.fromCharCode(se);else{var Ce=se-65536;te+=String.fromCharCode(55296|Ce>>10,56320|Ce&1023)}}return te},Vm=(x,y,L)=>(x>>>=0,x?zm(G,x,y,L):"");function Hm(x,y){x>>>=0,y>>>=0,y=Je(y);var L=!0;he(x,{name:y,fromWireType(B){var X=E[B>>>2>>>0],te=B+4,se;if(L)se=Vm(te,X,!0);else{se="";for(var ne=0;ne<X;++ne)se+=String.fromCharCode(G[te+ne>>>0])}return Ki(B),se},toWireType(B,X){X instanceof ArrayBuffer&&(X=new Uint8Array(X));var te,se=typeof X=="string";se||ArrayBuffer.isView(X)&&X.BYTES_PER_ELEMENT==1||q("Cannot pass non-string to std::string"),L&&se?te=Bm(X):te=X.length;var ne=Zl(4+te+1),ge=ne+4;if(E[ne>>>2>>>0]=te,se)if(L)Om(X,ge,te+1);else for(var Ce=0;Ce<te;++Ce){var De=X.charCodeAt(Ce);De>255&&(Ki(ne),q("String has UTF-16 code units that do not fit in 8 bits")),G[ge+Ce>>>0]=De}else G.set(X,ge>>>0);return B!==null&&B.push(Ki,ne),ne},readValueFromPointer:ye,destructorFunction(B){Ki(B)}})}var th=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Gm=(x,y,L)=>{var B=x>>>1,X=eh(M,B,y/2,L);if(X-B>16&&th)return th.decode(M.subarray(B>>>0,X>>>0));for(var te="",se=B;se<X;++se){var ne=M[se>>>0];te+=String.fromCharCode(ne)}return te},Wm=(x,y,L)=>{if(L??(L=2147483647),L<2)return 0;L-=2;for(var B=y,X=L<x.length*2?L/2:x.length,te=0;te<X;++te){var se=x.charCodeAt(te);b[y>>>1>>>0]=se,y+=2}return b[y>>>1>>>0]=0,y-B},qm=x=>x.length*2,Xm=(x,y,L)=>{for(var B="",X=x>>>2,te=0;!(te>=y/4);te++){var se=E[X+te>>>0];if(!se&&!L)break;B+=String.fromCodePoint(se)}return B},jm=(x,y,L)=>{if(y>>>=0,L??(L=2147483647),L<4)return 0;for(var B=y,X=B+L-4,te=0;te<x.length;++te){var se=x.codePointAt(te);if(se>65535&&te++,S[y>>>2>>>0]=se,y+=4,y+4>X)break}return S[y>>>2>>>0]=0,y-B},Ym=x=>{for(var y=0,L=0;L<x.length;++L){var B=x.codePointAt(L);B>65535&&L++,y+=4}return y};function $m(x,y,L){x>>>=0,y>>>=0,L>>>=0,L=Je(L);var B,X,te;y===2?(B=Gm,X=Wm,te=qm):(B=Xm,X=jm,te=Ym),he(x,{name:L,fromWireType:se=>{var ne=E[se>>>2>>>0],ge=B(se+4,ne*y,!0);return Ki(se),ge},toWireType:(se,ne)=>{typeof ne!="string"&&q(`Cannot pass non-string to C++ string type ${L}`);var ge=te(ne),Ce=Zl(4+ge+y);return E[Ce>>>2>>>0]=ge/y,X(ne,Ce+4,ge+y),se!==null&&se.push(Ki,Ce),Ce},readValueFromPointer:ye,destructorFunction(se){Ki(se)}})}function Zm(x,y,L,B,X,te){x>>>=0,y>>>=0,L>>>=0,B>>>=0,X>>>=0,te>>>=0,ve[x]={name:Je(y),rawConstructor:et(L,B),rawDestructor:et(X,te),fields:[]}}function Jm(x,y,L,B,X,te,se,ne,ge,Ce){x>>>=0,y>>>=0,L>>>=0,B>>>=0,X>>>=0,te>>>=0,se>>>=0,ne>>>=0,ge>>>=0,Ce>>>=0,ve[x].fields.push({fieldName:Je(y),getterReturnType:L,getter:et(B,X),getterContext:te,setterArgumentType:se,setter:et(ne,ge),setterContext:Ce})}var Km=function(x,y){x>>>=0,y>>>=0,y=Je(y),he(x,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(L,B)=>{}})};function Qm(x,y){x>>>=0,y>>>=0,x=xn.toValue(x),y=xn.toValue(y),x.set(y)}var jl=[],eg=x=>{var y=jl.length;return jl.push(x),y},tg=(x,y)=>{for(var L=new Array(x),B=0;B<x;++B)L[B]=Kd(E[y+B*4>>>2>>>0],`parameter ${B}`);return L},ng=(x,y,L)=>{var B=[],X=x(B,L);return B.length&&(E[y>>>2>>>0]=xn.toHandle(B)),X},ig={},nh=x=>{var y=ig[x];return y===void 0?Je(x):y},rg=function(x,y,L){y>>>=0;var B=8,[X,...te]=tg(x,y),se=X.toWireType.bind(X),ne=te.map(Oe=>Oe.readValueFromPointer.bind(Oe));x--;var ge=new Array(x),Ce=(Oe,$e,Qe,nt)=>{for(var ut=0,vt=0;vt<x;++vt)ge[vt]=ne[vt](nt+ut),ut+=B;var At;switch(L){case 0:At=xn.toValue(Oe).apply(null,ge);break;case 2:At=Reflect.construct(xn.toValue(Oe),ge);break;case 3:At=ge[0];break;case 1:At=xn.toValue(Oe)[nh($e)](...ge);break}return ng(se,Qe,At)},De=`methodCaller<(${te.map(Oe=>Oe.name)}) => ${X.name}>`;return eg(ft(De,Ce))};function sg(x,y){return x>>>=0,y>>>=0,x=xn.toValue(x),y=xn.toValue(y),x==y}function og(x,y){return x>>>=0,y>>>=0,x=xn.toValue(x),y=xn.toValue(y),xn.toHandle(x[y])}function ag(x){x>>>=0,x>9&&(jr[x+1]+=1)}function lg(x,y,L,B,X){return x>>>=0,y>>>=0,L>>>=0,B>>>=0,X>>>=0,jl[x](y,L,B,X)}function cg(x){return x>>>=0,xn.toHandle(nh(x))}function ug(){return xn.toHandle({})}function dg(x){x>>>=0;var y=xn.toValue(x);Ee(y),ql(x)}function hg(x,y,L){x>>>=0,y>>>=0,L>>>=0,x=xn.toValue(x),y=xn.toValue(y),L=xn.toValue(L),x[y]=L}var fg=()=>4294901760,pg=(x,y)=>Math.ceil(x/y)*y,mg=x=>{var y=ia.buffer.byteLength,L=(x-y+65535)/65536|0;try{return ia.grow(L),ie(),1}catch{}};function gg(x){x>>>=0;var y=G.length,L=fg();if(x>L)return!1;for(var B=1;B<=4;B*=2){var X=y*(1+.2/B);X=Math.min(X,x+100663296);var te=Math.min(L,pg(Math.max(x,X),65536)),se=mg(te);if(se)return!0}return!1}var vg=(x,y)=>{if(Yr)for(var L=x;L<x+y;L++){var B=Qt(L);B&&Yr.set(B,L)}},Yr,xg=x=>(Yr||(Yr=new WeakMap,vg(0,_o.length)),Yr.get(x)||0),Yl=[],yg=()=>Yl.length?Yl.pop():_o.grow(1),$l=(x,y)=>_o.set(x,y),ih=x=>{let y=x.length;return[y%128|128,y>>7,...x]},_g={i:127,p:127,j:126,f:125,d:124,e:111},rh=x=>ih(Array.from(x,y=>{var L=_g[y];return L})),bg=(x,y)=>{var L=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ih([1,96,...rh(y.slice(1)),...rh(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),B=new WebAssembly.Module(L),X=new WebAssembly.Instance(B,{e:{f:x}}),te=X.exports.f;return te},sh=(x,y)=>{var L=xg(x);if(L)return L;var B=yg();try{$l(B,x)}catch(te){if(!(te instanceof TypeError))throw te;var X=bg(x,y);$l(B,X)}return Yr.set(x,B),B},oh=x=>{Yr.delete(Qt(x)),$l(x,null),Yl.push(x)};if(Jn(),at(),t.noExitRuntime&&(ke=t.noExitRuntime),t.print&&(h=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(_=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=sh,t.removeFunction=oh;var ah,Zl,Ki,Mg,wg,ia,_o;function Sg(x){ah=x.L,Zl=x.N,Ki=x.O,Mg=ia=x.J,wg=_o=x.M}var Eg={q:Pe,C:_e,l:ot,x:Ue,F:Fe,i:xr,k:ai,a:Wl,I:na,D:Sm,A:Am,z:Tm,w:Rm,c:Pm,j:Im,n:Dm,d:Nm,o:km,E:Hm,s:$m,m:Zm,h:Jm,G:Km,r:Qm,g:rg,b:ql,p:sg,H:og,y:ag,f:lg,t:cg,u:ug,e:dg,v:hg,B:gg};function Ag(x){x=Object.assign({},x);var y=B=>X=>B(X)>>>0,L=B=>()=>B()>>>0;return x.L=y(x.L),x.N=y(x.N),x._emscripten_stack_alloc=y(x._emscripten_stack_alloc),x.emscripten_stack_get_current=L(x.emscripten_stack_get_current),x}function Tg(){ue();function x(){t.calledRun=!0,!A&&(le(),C?.(t),t.onRuntimeInitialized?.(),Z())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),x()},1)):x()}var $r;return $r=await Te(),Tg(),U?e=t:e=new Promise((x,y)=>{C=x,T=y}),e}var nm=Hb;function im(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new J,new J,new J],s=new J,o=new J,a=new J,c=new J;function l(v){let g=~~(v.x*i),h=~~(v.y*i),w=~~(v.z*i);return`${g},${h},${w}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,f={};for(let v=0,g=d.count/3;v<g;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),_=r[1].fromBufferAttribute(d,h+1),A=r[2].fromBufferAttribute(d,h+2);s.subVectors(A,_),o.subVectors(w,_);let I=new J().crossVectors(s,o).normalize();for(let C=0;C<3;C++){let T=r[C],k=l(T);k in f||(f[k]=[]),f[k].push(I)}}let p=new Float32Array(d.count*3),m=new Pn(p,3,!1);for(let v=0,g=d.count/3;v<g;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),_=r[1].fromBufferAttribute(d,h+1),A=r[2].fromBufferAttribute(d,h+2);s.subVectors(A,_),o.subVectors(w,_),a.crossVectors(s,o).normalize();for(let I=0;I<3;I++){let C=r[I],T=l(C),k=f[T];c.set(0,0,0);for(let G=0,b=k.length;G<b;G++){let M=k[G];a.dot(M)>t&&c.add(M)}c.normalize(),m.setXYZ(h+I,c.x,c.y,c.z)}}return u.setAttribute("normal",m),u}var Il=class extends io{constructor(){super();let e=new ms;e.deleteAttribute("uv");let t=new Or({side:Yn}),i=new Or,r=new wl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new $t(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new $t(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new $t(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new $t(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new $t(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new $t(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new $t(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let f=new $t(e,mo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new $t(e,mo(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let m=new $t(e,mo(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new $t(e,mo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new $t(e,mo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let h=new $t(e,mo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function mo(n){let e=new di;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarWheel=function(n){return n.ctrlKey||n.metaKey||document.documentElement?.dataset.wheel==="zoom"?!0:(n.deltaY&&n.currentTarget.dispatchEvent(new CustomEvent("solarwheel",{bubbles:!0})),!1)};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:c,begin:l,drag:u,finish:d,interrupt:f,pan:p=!0,anchor:m,direction:v=1}={}){let g=(Y,H,K)=>Math.max(H,Math.min(Y,K)),h=e.active,w=!1,_,A,I,C=0,T=0,k,G=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){C||(C=requestAnimationFrame(()=>{C=0,t()}))}function S(Y,H){if(!p)return;let K=n.clientWidth,re=n.clientHeight;e.panX=g(e.panX+Y,-K*.95,K*.95),e.panY=g(e.panY+H,-re*.95,re*.95)}function E(Y,H,K){let re=n.getBoundingClientRect(),de=g(Y,i,r),we=de/e.magnify,[Le,Re]=m?.()||[re.width/2,re.height/2];S((H-re.left-Le-e.panX)*(1-we),(K-re.top-Re-e.panY)*(1-we)),e.magnify=de}function R(){clearTimeout(k),cancelAnimationFrame(T),T=0,e.wheeling=!1}e.cancelCamera=R;function N(){let[Y,H]=h.values();return{x:(Y.x+H.x)/2,y:(Y.y+H.y)/2,d:Math.hypot(Y.x-H.x,Y.y-H.y)}}function F(){I!=null&&d?.(I),I=null}function $(){R(),F(),w=!1,h.clear(),A=_=null,n.style.cursor=G()?"move":"grab",M()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",Y=>{if(!(Y.button===2||h.size>=2)){if(R(),f?.(),Y.pointerType!=="touch"&&n.setPointerCapture(Y.pointerId),h.set(Y.pointerId,{x:Y.clientX,y:Y.clientY}),n.style.cursor="grabbing",h.size===2){w=!0,_=A=null,F(),n.dispatchEvent(new Event("panning"));return}_={x:Y.clientX,y:Y.clientY,t:Y.timeStamp,button:Y.button},!G()&&Y.button===0&&(I=l?.(Y))}}),n.addEventListener("pointermove",Y=>{let H=h.get(Y.pointerId);if(!H)return;let K=h.size===2?N():null,re=Y.clientX,de=Y.clientY,we=re-H.x,Le=de-H.y;if(h.set(Y.pointerId,{x:re,y:de}),w){if(!K)return;let Re=N();S(Re.x-K.x,Re.y-K.y),K.d>=10&&Re.d>=10&&E(e.magnify*Re.d/K.d,Re.x,Re.y)}else{if(!_)return;Math.hypot(re-_.x,de-_.y)>5&&(_.moved=!0,A=null);let Re=G()||_.button===1,Te=Re?null:a?.();if(I!=null&&!Re){u?.(I,we,Le,Y);return}if(Te&&Te!=="camera"){let We=document.querySelector('[data-joint="'+Te+'"]');We&&(We.value=String(+We.value+(we-Le)*.5),We.dispatchEvent(new Event("input",{bubbles:!0})))}else if(p&&(Re||Y.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),S(we,Le);else{let We=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*we*We,e.pitch=g(e.pitch+Le*We,s,o)}}M()});function U(Y){h.delete(Y.pointerId)&&(!w&&_&&!_.moved&&_.button===0&&Y.type==="pointerup"&&Y.timeStamp-_.t<260&&Math.hypot(Y.clientX-_.x,Y.clientY-_.y)<7?A&&Y.timeStamp-A.t<320&&Math.hypot(_.x-A.x,_.y-A.y)<24?(c?.(),A=null):A=_:A=null,_=null,F(),h.size||(w=!1,n.style.cursor=G()?"move":"grab"),M())}for(let Y of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(Y,U);window.addEventListener("blur",$);let ie,ue,le;function Z(){let Y=Math.log(ie/e.magnify),H=b()||Math.abs(Y)<.002;E(H?ie:e.magnify*Math.exp(.46*Y),ue,le),T=H?0:requestAnimationFrame(Z),t()}return n.addEventListener("wheel",Y=>{if(!solarWheel(Y)||(Y.preventDefault(),h.size))return;f?.();let H=Y.deltaY*(Y.deltaMode===1?16:Y.deltaMode===2?n.clientHeight:1);ie=g((T?ie:e.magnify)*Math.exp(-g(H,-300,300)*.0015),i,r),ue=Y.clientX,le=Y.clientY,T||(T=requestAnimationFrame(Z)),e.wheeling=!0,clearTimeout(k),k=setTimeout(()=>{e.wheeling=!1,M()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(M),e.observer.observe(n)):window.addEventListener("resize",M),e};function rm(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}function sm(n=1536,e,{at:t=92.7,letter:i=8.5}={}){let r=document.createElement("canvas");r.width=r.height=n;let s=r.getContext("2d");s.translate(n/2,n/2),s.scale(n/2,n/2);let o="#d5dccb",a="#f0c674";return s.strokeStyle="#b9c7b8",e&&e(s),s.lineWidth=.004,s.beginPath(),s.arc(0,0,.975,0,7),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.scale(1/100,1/100),s.font="600 "+i+'px Georgia,"DejaVu Serif",serif',["N","E","S","O"].forEach((c,l)=>{let u=l*Math.PI/2;s.fillStyle=l?o:a,s.fillText(c,t*Math.sin(u),-t*Math.cos(u)+.4)}),r}var bn=n=>new J(...n),dS=new J(0,1,0),om=2*Math.PI,Dl=(n,e,t)=>Math.max(e,Math.min(n,t));function am(n,e,t,i,r,s,o){let a=Jr(e,o),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,f,p]of a){if(f<=0){for(let m=0;m<c.length;m++)c[m]++;continue}l.fill(0);for(let{points:m,indices:v}of n){let g=new Float32Array(m.length);for(let h=0;h<m.length;h+=3)g[h]=(m[h]-m[h+1]*d/f-r)*u+t/2,g[h+1]=(m[h+2]-m[h+1]*p/f-s)*u+t/2;for(let h=0;h<v.length;h+=3){let w=3*v[h],_=3*v[h+1],A=3*v[h+2];g[w+1]>g[_+1]&&([w,_]=[_,w]),g[_+1]>g[A+1]&&([_,A]=[A,_]),g[w+1]>g[_+1]&&([w,_]=[_,w]);let I=g[w+1],C=g[_+1],T=g[A+1];if(!(T<=0||I>=t||I===T))for(let k=Math.max(0,Math.ceil(I-.5));k<Math.min(t,T-.5);k++){let G=k+.5,b=G<C?w:_,M=G<C?_:A,S=g[w]+(G-I)*(g[A]-g[w])/(T-I),E=g[b]+(G-g[b+1])*(g[M]-g[b])/(g[M+1]-g[b+1]),R=Math.max(0,Math.ceil(Math.min(S,E)-.5)),N=Math.min(t,Math.ceil(Math.max(S,E)-.5));R<N&&l.fill(1,k*t+R,k*t+N)}}}for(let m=0;m<c.length;m++)c[m]+=l[m]}return c}function $o(n,e=.34,t=.76){return new Or({color:n,roughness:e,metalness:t,side:Gn})}function Od(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function Vr(n,e,t,i){let r=new $t(e,t);return r.position.copy(bn(i)),n.add(r),r}function Wb(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var lm=$o(13145420,.28,.85),cm=(n=8369062)=>new yl({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Gn}),qb=n=>$o(new wt(n).multiplyScalar(.74),.82,0);function um(n){let e=new io,t=new to(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new fl({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let ve=new Il,Ee=new no(i);e.environment=Ee.fromScene(ve,.04).texture,ve.dispose(),Ee.dispose(),e.environmentIntensity=.75,i.toneMapping=vd,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new bl(16775404,9008482,.9),o=new Xo(16770747,3),a=new Xo(13891327,2.4);a.position.set(-1,1,-2);let c=new Bi,l=new Bi,u=new Bi;e.add(c,l,u,s,o,a);let d=document.createElement("canvas");d.width=d.height=1024;let f=new so(d);f.colorSpace=ei;let p=new di({map:f,side:Gn,toneMapped:!1});f.anisotropy=8;let m=$o(8873025),v=new di({map:f,side:Gn,toneMapped:!1,color:13816530}),g,h,w,_=0,A=!1,I=document.createElement("canvas"),C=I.getContext("2d"),T=n.clientWidth<500?1152:1536,k=T;I.width=I.height=k;let G=new so(I);G.colorSpace=ei,G.anisotropy=4;let b=Vr(e,new gs(1,1),new di({map:G,toneMapped:!1,side:Gn}),[0,0,0]);b.rotation.x=-Math.PI/2;let M=1.28,S=sm(1536,null,{at:87.5,letter:12}),E=new Bi,R=new gl(1,144),N=new so(S);N.colorSpace=ei,N.anisotropy=8;let F=ve=>new di({toneMapped:!1,...ve}),$=Vr(E,new vl(1,1.012,.05,144,1,!0).rotateX(Math.PI/2),F({color:2835015}),[0,0,-.05/2]);Vr(E,R,F({map:G}),[0,0,0]);let U=new wt().setRGB(...[16,8,0].map((ve,Ee)=>Math.max(0,(1912883>>ve&255)-gr.table[Ee])/255),ei);Vr(E,R,F({color:U,transparent:!0,depthWrite:!1,blending:Qa}),[0,0,4e-4]).renderOrder=1,Vr(E,new gs(2,2),F({map:N,transparent:!0,depthWrite:!1}),[0,0,8e-4]).renderOrder=2,E.quaternion.setFromRotationMatrix(new en().makeBasis(bn([0,0,1]),bn([1,0,0]),bn([0,1,0]))),e.add(E);let ie=1;e.background=new wt(1449504);let ue=rm(n,_e),le=new Sl(c,14920258);le.visible=!1,e.add(le);let Z=-1,Y=-1;function H(ve){if(ve===Y)return;Y=ve;let Ee=[c,h,l][ve];le.visible=!!Ee,Ee&&le.setFromObject(Ee),_e()}n.addEventListener("part",ve=>H(ve.detail<0?Z:ve.detail)),n.addEventListener("pick",ve=>{Z=ve.detail,H(Z)}),n.addEventListener("pointerleave",()=>H(Z)),n.addEventListener("pointermove",ve=>{if(ve.buttons||ve.pointerType!=="mouse")return;let Ee=n.getBoundingClientRect(),ye=new ys;ye.setFromCamera(new kt(2*(ve.clientX-Ee.left)/Ee.width-1,1-2*(ve.clientY-Ee.top)/Ee.height),t);let Ie=ye.intersectObjects([c,h,l].filter(xe=>xe?.visible),!0)[0]?.object;for(;Ie&&![c,h,l].includes(Ie);)Ie=Ie.parent;H(Ie?[c,h,l].indexOf(Ie):Z)});let K;n.addEventListener("pointerdown",ve=>K=ue.active.size>1?null:[ve.clientX,ve.clientY]),n.addEventListener("pointerup",ve=>{if(!K||Math.hypot(ve.clientX-K[0],ve.clientY-K[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Ee=n.getBoundingClientRect(),ye=new ys;ye.setFromCamera(new kt(2*(ve.clientX-Ee.left)/Ee.width-1,1-2*(ve.clientY-Ee.top)/Ee.height),t);let Ie=ye.intersectObjects([c,h,l].filter(xe=>xe?.visible),!0)[0];Ie&&n.dispatchEvent(new CustomEvent("pick",{detail:Ie.object===h?1:Ie.object.parent===c?0:2}))});let re,de,we,Le,Re,Te="scene",We=[],W=new J,lt=150,ct,pe,me,Ae,ke=!1,O,P=12683846,oe=1516327;function be(ve,Ee,ye){we=ve,Le=Ee,O=ye,Od(c);let Ie=new In;Ie.setAttribute("position",new Pn(Ee.points,3)),Ie.setIndex(new Pn(Ee.indices,1));let xe=Ie.toNonIndexed();xe.computeVertexNormals(),Ie.dispose();let ze=new wt(ye),Ze=[],Ke=xe.attributes.position;for(let ot=0;ot<Ke.count;ot+=3){let Je=ve.planar||[ot,ot+1,ot+2].every(q=>Math.hypot(Ke.getY(q),Ke.getZ(q))>ve.radius*.998)||[ot,ot+1,ot+2].every(q=>Math.abs(Ke.getX(q))>ve.length/2-.001)||[ot,ot+1,ot+2].every(q=>Ke.getY(q)<.001),St=ze.clone().multiplyScalar(Je?1.38:.055);for(let q=0;q<3;q++)Ze.push(St.r,St.g,St.b)}xe.setAttribute("color",new tn(Ze,3));let He=$o(16777215,.34,.54);He.vertexColors=!0,He.envMapIntensity=.48,Vr(c,xe,He,[0,0,0]),ve.planar&&(xe.userData.assembled=Ke.array.slice())}function Pe(ve,Ee,ye,Ie){(Ee!==Le||O!==Ie.finish)&&be(ve,Ee,Ie.finish),Re=ye,Re.references=Ie.references,Te=Ie.view,ue.fixed=Te==="shadow"||Te==="sun",ke=Ie.explode,Od(u);let xe=ve.radius,ze=ve.length,Ze=[[1,0,0],[0,1,0],[0,0,1]].map(Ve=>bn(ye.forward(Ve)));c.quaternion.setFromRotationMatrix(new en().makeBasis(...Ze));let Ke=Ze[0].y>=0?-1:1,He=Math.min(...[0,1].map(Ve=>Ve*Ze[1].y))-Math.abs(Ze[2].y),ot=JSON.stringify([Ie.receiver,Ze,ze]);if(A=Ie.follow,w!==ot&&(h&&e.remove(h),g?.dispose(),h=null,g=Pl(Ie.receiver,ve,ye),w=ot,g)){let Ve=dt=>ye.inverse(dt);(g.vertices.some(dt=>{let[bt,Vt,En]=Ve(dt);return Math.abs(bt)<ze/2&&Vt>=0&&Math.hypot(Vt,En)<xe})||Ie.receiver.r<=xe&&["coax","spiral"].includes(Ie.receiver.kind))&&(g.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),h=new $t(g.g,Ie.receiver.back?[p,v,Ie.receiver.material==="Cer\xE1mica"?lm:v]:Ie.receiver.material===zr?[p,v,v]:Ie.receiver.material==="Cer\xE1mica"?[p,cm(16183524),lm]:[p,m,m]),e.add(h),m.color.set({Cer\u00E1mica:16183524,[fo]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[zr]:1317146}[Ie.receiver.material]),m.transparent=p.transparent=Ie.receiver.finish==="Transl\xFAcido"&&!Ie.receiver.back,m.opacity=p.opacity=m.transparent?.65:1,m.roughness=Ie.receiver.finish==="Mate"?.84:.32,m.metalness=["Cer\xE1mica",fo].includes(Ie.receiver.material)?.05:.52}let Je=JSON.stringify([ve.planar,ve.separation,ve.curved,ve.arc,ve.bend,ve.edge,Ze,ze,xe,Ie.post,Ie.gap,Ie.lift,Ie.lat,Ie.polar.forward([1,0,0]),Ie.polar.forward([0,1,0]),Ie.receiver,Ie.mounts,Ie.indexAngle,ke]);if(Je!==de){Od(l);let Ve=Gp(Ie.polar),ft=(dt,bt)=>Wp(Ud(Ie.lib,ve,Ie.gap,Ie.post+Ie.lift+dt,0,Ve.lat,!1,Ve.index,bt),ve,ye,Ie.polar,Ve.lat,Ve.turn);re=qp(Ie.lib,ve,ye,g,Le,ft,Ie.mounts),g&&Ie.mounts&&(re.arms?re.mountError:re.mounts?.length!==2)&&(g.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let dt of re.parts){let bt=new In;bt.setAttribute("position",new tn(dt.mesh.vertices.flat(),3)),bt.setIndex(dt.mesh.faces.flat());let Vt=dt.smooth?im(bt,.7):bt.toNonIndexed();dt.smooth||Vt.computeVertexNormals(),Vt!==bt&&bt.dispose();let En={Lat\u00F3n:P,Aluminio:2372408,Nogal:6041621,"Resina opaca":2372408,[fo]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[dt.material]||oe;Vr(l,Vt,dt.material==="Cer\xE1mica"?cm():dt.material==="Nogal"?qb(En):$o(En),dt.dir.map(Un=>ke?Un*(dt.name==="16-soporte"?xe*1.5+30:9):0))}de=Je}let St=bn([0,re.H+8+(ke?9*Math.max(...re.parts.map(Ve=>-Ve.dir[1])):0),0]);l.position.copy(St),pe=St.clone().add(bn(re.center));let q=pe.y;if(c.position.copy(pe),h){h.position.copy(pe);let Ve=re.parts.find(ft=>ft.name==="16-soporte")?.dir;ke&&Ve?h.position.addScaledVector(bn(Ve),xe*1.5):ke&&(h.position.z+=xe*2)}if(ve.planar){let Ve=c.children[0].geometry,ft=Ve.attributes.position;if(Ve.userData.expanded!==ke){let dt=Ve.userData.assembled;for(let bt=1;bt<dt.length;bt+=3)ft.array[bt]=dt[bt]+(ke&&bt>=3*Le.split?xe*.7:0);ft.needsUpdate=!0,Ve.computeBoundingSphere(),Ve.userData.expanded=ke}}else ke&&c.position.addScaledVector(Ze[0],10);if(o.position.copy(bn(ye.world)).multiplyScalar(200),o.intensity=ye.alt>0?3.5:0,e.updateMatrixWorld(!0),We=[...c.children,...l.children].map(Wb),h){let Ve=h.geometry.attributes.position.clone().applyMatrix4(h.matrixWorld).array;We.push({points:Ve,indices:h.geometry.index.array,color:m.color,wall:!0}),Qp(g,We,ye,pe,d,Ie.fast,kd(ve,ye,pe)),f.needsUpdate=!0}if(h&&A&&ue.auto&&Te==="scene"&&ye.alt>0&&!ve.seasonal){let Ve=bn(ye.world).addScaledVector(Ze[0],-bn(ye.world).dot(Ze[0])).normalize(),ft=ye.world[2]>0?-1:1;_=Ie.fast&&_?Dl(ft,_-.12,_+.12):ft;let dt=Ve.applyAxisAngle(Ze[0],48*_*Math.PI/180);Ie.receiver.back?dt.copy(bn(ye.world)).addScaledVector(Ze[0],-bn(ye.world).dot(Ze[0])).normalize().negate():dt.y+=.35,dt.normalize(),ue.yaw=Math.atan2(dt.x,dt.z),ue.pitch=Dl(Math.asin(dt.y),Ie.receiver.back?.2:.3,1.3)}let qe=bn(ye.world),he=Ve=>Ve.clone().addScaledVector(qe,-Ve.y/qe.y);ct=ye.alt>.5?he(pe):new J;let Se=new Ri;for(let Ve of[pe,ct,new J,St])Se.expandByPoint(Ve);let Ue=new Ri;for(let Ve of[-ze/2,ze/2])for(let ft of[-xe,xe]){let dt=pe.clone().addScaledVector(Ze[0],Ve).addScaledVector(Ze[2],ft);Se.expandByPoint(dt),Se.expandByPoint(dt.clone().addScaledVector(Ze[1],xe)),ye.alt>2&&Ue.expandByPoint(he(dt))}ye.alt>2&&Se.union(Ue),W=Se.getCenter(new J);let Fe=Se.getSize(new J);if(lt=Math.max(Fe.x,Fe.z,Fe.y,ze)*1.09,Te==="detail"&&(W=pe.clone().addScaledVector(Ze[1],xe*.4),lt=ze*1.1),Te==="shadow"&&ye.alt>2){W=ct.clone();let Ve=Ue.getSize(new J);lt=Math.max(Ve.x,Ve.z,xe*2)*1.12}if(Ae=W.clone(),Ae.y=0,me=lt*2.45,Te==="scene"&&(W=pe.clone().multiplyScalar(.5),lt=Math.max(ze*2,q*2),Ae=W.clone(),Ae.y=0,me=Math.max(lt*3.2,...ye.references.filter(Ve=>Ve.alt>=12).map(Ve=>2.35*(q+ze/2+xe)/Ve.world[1]))),Te==="scene"&&A&&!h&&ye.alt>0&&(Ae.copy(ct).multiplyScalar(.5),Ae.y=0,me=Math.max(me,2.4*ct.length()+ze*2),lt=Math.max(lt,ct.length())),Te==="scene"&&h&&(me=Math.max(me,Math.max(...g.vertices.map(Ve=>bn(Ve).length()))*3)),Ie.rays&&ye.alt>0&&!ke){let Ve=0,ft=0;for(let dt of ve.cells){let bt=br(ve,dt,ye.local);if(bt.open?Ve>=16:ft>=5)continue;bt.open?Ve++:ft++;let Vt=pe.clone().add(bn(ye.forward([dt.x,dt.y||0,dt.z]))),En=bt.open&&g?.trace(Vt.clone().sub(pe),qe.clone().negate()),Un=En?En.point.clone().add(pe):bt.open?he(Vt):Vt,Bn=Vt.clone().addScaledVector(qe,bt.open?xe*2.35:bt.end/Math.max(.001,ye.local[1])),pi=new Wo(new In().setFromPoints([Bn,Un]),new ro({color:bt.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));pi.renderOrder=5,u.add(pi),bt.open&&Vr(u,new xl(.31,8,6),new di({color:16757557}),Un)}}ie=re.foot*M;let gt=h&&!re.arms?.004:.05;$.scale.z=gt/.05,$.position.z=-gt/2,me=Math.max(me,Te==="scene"?ie*2.6:0),E.scale.setScalar(ie);let Ot=R.attributes.uv,un=R.attributes.position;for(let Ve=0;Ve<Ot.count;Ve++)Ot.setXY(Ve,(un.getY(Ve)*ie-Ae.x)/me+.5,.5-(un.getX(Ve)*ie-Ae.z)/me);Ot.needsUpdate=!0;let Lt=Ie.fast;k=Lt?Math.round(T*2/3):T,I.width!==k&&(G.dispose(),I.width=I.height=k);let pn=Lt?1:7,Sn=ye.alt>0?am(We,ye.world,k,me,Ae.x,Ae.z,pn):null,oi=ye.alt>0&&!h?am([kd(ve,ye,pe)],ye.world,k,me,Ae.x,Ae.z,1):null,Dt=C.createImageData(k,k),Et=Dt.data,nn=327;for(let Ve=0;Ve<k*k;Ve++){let ft=Ve%k/k-.5,dt=Math.floor(Ve/k)/k-.5;nn=nn*16807%2147483647;let bt=(nn/2147483647*7-3.5)*Dl((.5-Math.max(Math.abs(ft),Math.abs(dt)))*22,0,1),Vt=Sn?1-Sn[Ve]/pn:0,En=(Sn?1:0)+Dl((.5-Math.max(Math.abs(ft),Math.abs(dt)))*22,0,1)*(Vt-(Sn?1:0)+.012*Math.sin(75*ft+12*dt)),Un=oi?.[Ve]?gr.signal:gr.table;for(let Bn=0;Bn<3;Bn++)Et[4*Ve+Bn]=gr.shadow[Bn]+(Un[Bn]-gr.shadow[Bn])*En+bt*.35;Et[4*Ve+3]=255}C.putImageData(Dt,0,0),G.wrapS=G.wrapT=cr;let Jn=ie*gt;if(b.position.copy(Ae),b.position.y=-Jn,ye.alt>0){let Ve=Jn/Math.max(ye.world[1],.09);b.position.x-=ye.world[0]*Ve,b.position.z-=ye.world[2]*Ve}return b.scale.set(me,me,1),e.background.set(ye.alt>0?1777697:790545),G.needsUpdate=!0,_e(),{receptor:g,height:q,check:g&&!Ie.fast?po(g,ve,ye):null}}function _e(){if(le.visible&&[c,h,l][Y]&&le.setFromObject([c,h,l][Y]),!we||!n.clientWidth||!n.clientHeight)return;if(Te==="flat"&&g){let Ue=document.getElementById("unfold");Ue.width=d.width,Ue.height=d.height;let Fe=Ue.getContext("2d");g.o.back&&Fe.setTransform(-1,0,0,1,d.width,0),Fe.drawImage(d,0,0),Ue.style.aspectRatio=g.width+"/"+g.height;return}let ve=n.clientWidth,Ee=n.clientHeight,ye=ve/Ee,{yaw:Ie,pitch:xe}=ue,ze=new J(Math.sin(Ie)*Math.cos(xe),Math.sin(xe),Math.cos(Ie)*Math.cos(xe));Te==="shadow"&&ze.set(0,1,1e-5),Te==="sun"&&(ze=bn(Re.world)),b.visible=E.visible=Te!=="sun",t.up.set(0,1,0),Te==="shadow"&&t.up.set(...we.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(W).addScaledVector(ze,lt*3),t.lookAt(W),t.updateMatrixWorld();let Ze=new Ri,Ke=new J,He=bn(Re.world),ot=Ue=>Ze.expandByPoint(Ue.clone().applyMatrix4(t.matrixWorldInverse));for(let Ue of We.slice(0,Te==="detail"||Te==="shadow"?1:We.length)){let Fe=Ue.points;for(let gt=0;gt<Fe.length;gt+=3)Ke.fromArray(Fe,gt),Te!=="shadow"&&ot(Ke),Te==="scene"&&A&&!h&&Re.alt>2&&ot(Ke.clone().addScaledVector(He,-Ke.y/He.y)),Te==="shadow"&&Re.alt>2&&ot(Ke.addScaledVector(He,-Ke.y/He.y))}if(Te==="scene"&&!h)for(let Ue of A?[Re]:Re.references.slice(0,1)){if(Ue.alt<=(A?0:12))continue;let Fe=bn(Ue.world),gt=We[0].points;for(let Ot=0;Ot<gt.length;Ot+=3)Ke.fromArray(gt,Ot),ot(Ke.addScaledVector(Fe,-Ke.y/Math.max(Fe.y,.045)))}if(Te==="scene")for(let Ue=0;Ue<24;Ue++){let Fe=Ue*om/24;ot(Ke.set(ie*Math.cos(Fe),0,ie*Math.sin(Fe)))}Ze.isEmpty()&&ot(W);let Je=Ze.getSize(new J),St=Ze.getCenter(new J),q=2*Math.min(48,ve*.15),qe=globalThis.solarFrame(ve-q,Ee,Je.x,Math.max(we.radius*1.6,Je.y),1.12)/ue.magnify,he=St.x-ue.panX*qe/Ee,Se=St.y+ue.panY*qe/Ee;if(Object.assign(t,{left:he-qe*ye/2,right:he+qe*ye/2,top:Se+qe/2,bottom:Se-qe/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),h&&(h.visible=Te!=="shadow"),c.visible=l.visible=Te!=="shadow",u.visible=Te==="scene",i)i.setPixelRatio(ue.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(ve,Ee,!1),i.render(e,t);else{n.width=ve,n.height=Ee;let Ue=Dt=>{let Et=Dt.project(t);return[(1+Et.x)*ve/2,(1-Et.y)*Ee/2,Et.z]},Fe=(Dt,Et)=>Ue(Ae.clone().add(new J(Dt,0,Et))),[gt,Ot]=Fe(-me/2,-me/2),[un,Lt]=Fe(me/2,-me/2),[pn,Sn]=Fe(-me/2,me/2);if(r.fillStyle=Re.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,ve,Ee),r.save(),r.setTransform(un-gt,Lt-Ot,pn-gt,Sn-Ot,gt,Ot),b.visible&&r.drawImage(I,0,0,1,1),E.visible){let[Dt,Et]=Fe(-Ae.x,-Ae.z),[nn,Jn]=Fe(-Ae.x,ie-Ae.z),[Ve,ft]=Fe(ie-Ae.x,-Ae.z);r.setTransform(nn-Dt,Jn-Et,Ve-Dt,ft-Et,Dt,Et),r.fillStyle=U.getStyle(),r.globalCompositeOperation="lighter",r.beginPath(),r.arc(0,0,1,0,om),r.fill(),r.globalCompositeOperation="source-over",r.scale(1,-1),r.drawImage(S,-1,-1,2,2)}if(r.restore(),Te==="shadow")return;let oi=[];for(let{points:Dt,indices:Et,color:nn,wall:Jn}of We){let Ve=[];for(let ft=0;ft<Dt.length;ft+=3)Ve.push(Ue(new J().fromArray(Dt,ft)));for(let ft=0;ft<Et.length;ft+=3){let[dt,bt,Vt]=[Ve[Et[ft]],Ve[Et[ft+1]],Ve[Et[ft+2]]];if((bt[0]-dt[0])*(Vt[1]-dt[1])>(Vt[0]-dt[0])*(bt[1]-dt[1]))continue;let En=new lr(...[0,1,2].map(Un=>new J().fromArray(Dt,Et[ft+Un]*3))).getNormal(new J);if(Jn&&ft<g.inner.length*3){let Un=g.g.attributes.uv,Bn=[Et[ft],Et[ft+1],Et[ft+2]].map(pi=>[Un.getX(pi)*d.width,(1-Un.getY(pi))*d.height]);oi.push([dt,bt,Vt,dt[2]+bt[2]+Vt[2],Bn]);continue}oi.push([dt,bt,Vt,dt[2]+bt[2]+Vt[2],(Dt===We[0].points?new wt(O):nn.clone()).multiplyScalar(.45+Math.max(0,En.dot(bn(Re.world)))).getStyle()])}}for(let[Dt,Et,nn,,Jn]of oi.sort((Ve,ft)=>ft[3]-Ve[3])){if(Array.isArray(Jn)){let Bn=function(ae){let ce=((Et[ae]-Dt[ae])*(En-ft)-(nn[ae]-Dt[ae])*(bt-ft))/Un,ee=((nn[ae]-Dt[ae])*(dt-Ve)-(Et[ae]-Dt[ae])*(Vt-Ve))/Un;return[ce,ee,Dt[ae]-ce*Ve-ee*ft]},[[Ve,ft],[dt,bt],[Vt,En]]=Jn,Un=(dt-Ve)*(En-ft)-(Vt-Ve)*(bt-ft),pi=Bn(0),D=Bn(1);r.save(),r.beginPath();let Q=Math.sign((Et[0]-Dt[0])*(nn[1]-Dt[1])-(nn[0]-Dt[0])*(Et[1]-Dt[1]));for(let[ae,ce]of[[Dt,Et],[Et,nn],[nn,Dt]]){let ee=.8*Q/(Math.hypot(ce[0]-ae[0],ce[1]-ae[1])||1),Be=(ce[1]-ae[1])*ee,Ye=(ae[0]-ce[0])*ee;r.lineTo(ae[0]+Be,ae[1]+Ye),r.lineTo(ce[0]+Be,ce[1]+Ye)}r.closePath(),r.clip(),r.setTransform(pi[0],D[0],pi[1],D[1],pi[2],D[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Jn,r.lineWidth=.55,r.beginPath(),r.moveTo(...Dt.slice(0,2)),r.lineTo(...Et.slice(0,2)),r.lineTo(...nn.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let Dt of u.children.filter(Et=>Et.isLine)){let Et=Dt.geometry.attributes.position;r.strokeStyle=Dt.material.color.getStyle(),r.beginPath();for(let nn=0;nn<2;nn++)r.lineTo(...Ue(new J().fromBufferAttribute(Et,nn)).slice(0,2));r.stroke()}}}return{update:Pe,state:ue,draw:_e,webgl:!!i,get kit(){return re},get receiver(){return g},surface:d}}var Nl,dm,z=n=>document.getElementById(n),pm=n=>document.querySelector(n),Mn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),hm=n=>Math.round(n*100)+" %",Xb=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function jb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=Xb[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function Yb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Ul(n,e,t,i){if(i?.startsWith("Micro"))return Kl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,c)=>Array.from({length:e},(l,u)=>+(o[4*(c*e+u)+3]>85)))}var Wd=n=>n.map(e=>z("font").value==="Digital"?jb(Mn(e)):z("font").value==="Typewriter"?Yb(Mn(e)):Ul(Mn(e),31,13,z("font").value)),ri=SunIdentity,kl=ri.route(),_t=kl.family==="ring"?ri.last("digital"):kl.mode,pt=kl.family==="planar",go=!1,rt=n=>Number(z(n).value),Gl=new URL(".",document.currentScript.src);ri.mount(_t,pt);z("date").value=new Date().toISOString().slice(0,10);Uh();Tp();Yp();Zh(z);xh(z);z("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...ca].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="6" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><label>Ancho de las l\xE1minas \xB7 mm<input id="wide" type="number" step="any" min="0" max="900" value="140" required></label><label>L\xEDneas por fila<select id="scanlines"><option value="1">Una</option><option value="2" selected>Dos</option><option value="3">Tres</option></select></label><small>Con m\xE1s ancho, las ranuras son m\xE1s largas y las cifras m\xE1s claras. Las celdas se ensanchan hasta ser cuadradas. Con 0, la abertura es un cuadrado m\xEDnimo.</small><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');z("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Fl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),ws=()=>Object.fromEntries(Fl.map(n=>[n.id,n.value])),fm=ws(),Ol,hi;function Zi(n){for(let e of Fl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var $b=["lat","lon","city","zone","date","locality","elev"],mm=()=>z("reading").value==="back"&&z("receiver").value!=="off",zd=()=>pt&&z("shape").value==="curved",gm=()=>(pt?"planar.":"")+_t;function vm(n){if(n){let{trim:i,offset:r,lift:s,tracking:o,...a}=n;n=a}if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),n&&!("reading"in n)&&(n={diam:"36",separation:"4",...n}),n&&!("wide"in n)&&(n={...n,wide:"0",scanlines:"1"}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===zr?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function Zb(n){if(!n||"reading"in n||_t==="poem"&&!pt)return n;let e=(i,r)=>!(i in n)||Math.abs(n[i]-r)<1e-6;return e("width",+(hi.width/1.5).toFixed(3))&&(pt?e("separation",4)&&e("foil",.1)&&n.shape!=="curved":e("diam",36))&&(!("screenSize"in n)||e("screenSize",4))&&(!n.receiver||["screen","off"].includes(n.receiver))?{...n,diam:hi.diam,width:hi.width,separation:hi.separation}:n}function Jb(n){if(!pt||!n||"wide"in n)return n;let[e,t]=n.shape==="curved"&&_t==="digital"?[7.5,.45]:[6,.36];return+n.separation===e&&+n.width===t?{...n,...n.shape==="curved"?{}:{separation:hi.separation,width:hi.width},wide:hi.wide,scanlines:hi.scanlines,...+n.screenSize==4?{screenSize:hi.screenSize}:{}}:n}function xm(){Ol=(pt?"sunmagic.planar.3.":"sunmagic.3.")+_t;let n=_t==="digital";Zi(fm),z("font").value=_t==="poem"?"MicroPlus":pt||_t==="custom"?"Micro":"Digital",z("count").value=n?19:_t==="video"?7:3,z("center").value=n?"13:00":"12:00";let e=_t==="poem"&&!pt;e&&(z("diam").value=36),z("width").value=pt?n?.36:.72:n?.99:_t==="calendar"?.96:e?.52:.78,z("webMin").value=n&&!pt?fm.webMin:.4,z("program").value="custom",z("scanlines").value=n&&pt?2:1,n&&pt&&(z("screenSize").value=3),pt&&!n&&(z("separation").value=12),hi=ws();try{let s=JSON.parse(localStorage.getItem(Ol));Zi(vm(Jb(Zb(s)))),Zi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}let t=pt&&hh(location.hash);t&&t!==z("shape").value&&(z("shape").value=t,Yd()),document.body.dataset.family=pt?"planar":"digital";let i={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},r=z("defaults");ri.refresh(document.body.dataset.family,_t,i[_t]),r.textContent="Restaurar modelo",z("variant").parentElement.after(r),document.title=(pt?"SunPlanar \xB7 ":"")+ri.program(_t)+" \xB7 Taller solar"}xm();function ym(){try{let n=JSON.parse(localStorage.getItem(Ol))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var wn=um(z("scene"));z("render").textContent=wn.webgl?"WebGL 2":"Canvas 3D";var Wt,Jo=0,qd=[],Ko,Me,Li,Mi,Hi,Ft,Ii,Wn,Bl,zl,vn=!1,cn=ym(),Vi="scene",hn=0,Vd="",gn,Qo,bs=n=>z(n).getAttribute("aria-pressed")==="true",ii=(n,e)=>z(n).setAttribute("aria-pressed",String(e));function Zn(){clearTimeout(Bl),Bl=null,z("play").textContent="\u25B6 Simular"}function xo(){cancelAnimationFrame(zl),zl=null,ii("spin",!1)}function ea(n){vn=!1,Jo++,Zn(),z("status").hidden=!1,z("status").textContent=n,z("scene").hidden=!Li,Li&&(z("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),z("fit").disabled=!0,z("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])z(e).disabled=!0}var Ji=()=>z("program")?.value==="dual",Wr=()=>({m:Me,mesh:Li,frames:Mi,times:Ji()&&Ft?[...Ft.slice(0,-1),...Ft.map(n=>n+360)]:Ft,position:si,target:vo,lib:Ko,sun:gn,viewer:wn,valid:vn,minute:Wn,mode:_t,center:Hi,step:Ii});Cp(Wr,Nn,Hr,po);var Kb=$p(Wr,Hr),Qb=kh(Wr,Nn),Ct,vr,Ms;function _s(){if(z("sequenceData").value)return JSON.parse(z("sequenceData").value);let n=z("date").value,e=n.slice(0,4),t=rt("count"),i=parseInt(z("interval").value),r=Array.from({length:t},(o,a)=>z("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=_t==="digital"?Wd(r):_t==="poem"?ha[0].split(`
`).map(o=>Ul(o,48,14,"MicroPlus")):_t==="calendar"?["-23","0","+23"].map(o=>Ul(o,17,5,"Micro")):_t==="custom"?[Kl("SOL",!1)]:r.map((o,a)=>fa(_t,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:z("center").value,kind:_t==="calendar"?"point":"series",type:_t==="digital"?"clock":"custom",preset:z("program").value,font:z("font").value,base:s,art:{},points:_t==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:z("center").value,duration:0}]}}function Hd(n,e=0){let t=er(n),i=z("font").value;z("font").value=n.font;let r=n.type==="clock"?Wd(t.map(u=>u.t+e)):n.base;z("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=z("resolution").value==="native",c=a?Math.max(...s.map(u=>u[0].length)):rt("mx"),l=a?Math.max(...s.map(u=>u.length)):rt("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?uh(u,c,l):Wh(u,c,l))}function Xd(n){let e=ba(n,rt("lat"));z("sequenceData").value=JSON.stringify(n),z("program").value=e.point?"custom":n.preset,z("font").value=n.font,z("center").value=Mn(e.center),z("count").value=e.slots.length,z("interval").value=n.step+" min",z("designDelta").value=e.slots[0].delta.toFixed(3)}function _m(n){vn&&(Zn(),n.date!==z("date").value?(z("date").value=n.date,Wn=n.t,Nn(!1)):fi(n.t))}var Gr=jh(gm(),Hd,async n=>{let e=ws(),t=cn;Xd(n),z("date").value=er(n)[0].date,cn=-1;let i=hn+1;if(await Nn(),hn!==i)return!1;if(!vn){let r=z("status").textContent;throw Zi(e),cn=t,await Nn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},_m,_s,(n,e)=>Ul(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function ta(n=!1){let e=_s();Xd(e),Gr.recover(e,n)}ta(!0);function jd(){vr?.terminate(),vr=null,Ms?.(Error("C\xE1lculo cancelado")),Ms=null}var Si=ac(_t,Gl,()=>{++hn,jd(),Nn(!1,!0)},()=>{vn&&fi(Wn)});function eM(n){return new Promise((e,t)=>{vr??(vr=new Worker(new URL("worker.js?v=0300",Gl))),Ms=t,vr.onmessage=({data:i})=>{Ms=null,i.error?t(Error(i.error)):e(i.mesh)},vr.onerror=i=>{Ms=null,vr.terminate(),vr=null,t(Error(i.message||"Motor no disponible"))},vr.postMessage(n)})}async function Nn(n=!0,e=!1){if(!Ko)return;z("fit").disabled=!1;let t=++hn;if(Ms&&jd(),Si.idle(),e){if(!Nl){ea("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),z("generate").disabled=!1;return}Zi(Nl),cn=dm}Zn(),clearTimeout(Qo),z("report").textContent="";try{for(let u of Fl)u.removeAttribute("aria-invalid");let i=Fl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=_s();Ct=ba(r,rt("lat")),Hi=Ct.center,go=Ct.calendar,Ii=+r.step,Ft=Ct.slots.map(u=>u.t);let s=Ft.length;if(!Ct.point&&(s-1)*Ii>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Ct.point&&Ct.slots.some((u,d)=>Ct.slots.slice(0,d).some(f=>Math.hypot(u.delta-f.delta,(u.t-f.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(z("tracking").value==="auto"&&(z("trim").value=(Ct.point?Ct.tilt:Qr(sn(z("date").value),(s-1)*Ii/2)).toFixed(2)),To(z("date").value,Hi,rt("lon"),z("zone").value),Mi=Hd(r),Ji()){let u=Hd(r,360);Mi=Mi.map((d,f)=>d.map((p,m)=>[...p,0,0,...u[f][m]]))}mm()&&(Mi=Mi.map(u=>u.map(d=>[...d].reverse()))),pt&&rt("scanlines")>1&&(Mi=Mi.map(u=>u.flatMap(d=>Array.from({length:rt("scanlines")},()=>[...d])))),Si.dimensions(Mi[0]);let o=rt("webMin"),a=z("lockD").value==="yes",c=pt?{d:rt("diam"),w:rt("width")}:Yh(Mi[0].length,rt("diam"),rt("width"),rt("ratio"),o,a,z("lockW").value==="yes");if(a&&c.d>rt("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");a||(z("diam").value=Math.ceil(c.d*1e4)/1e4),z("width").value=Math.max(.05,c.w),Si.dimensions(Mi[0]);let l=JSON.stringify([o,Mi,Ct.slots,Ct.point,pt,z("shape").value,z("arc").value,rt("separation"),rt("foil"),rt("wide"),rt("diam"),rt("width"),Ii,cn,rt("ratio"),rt("designDelta"),z("handover").value]);if(l!==Vd){let u=ic(Mi,rt("diam")/2,rt("width"),Ii,go,cn);if(pt)Dh(u,Ct,rt("separation"),rt("foil"),o,z("shape").value,z("arc").value,rt("wide"));else{Ct.point?Xh(u,Ct):lc(u,Ct.slots[0].delta,Ii),u.seasonal=go,u.handover=z("handover").value;let f=rt("ratio")/100;u.axial*=f,u.slot=Math.min(u.slot*f,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let p of u.columns)p.x*=f;for(let p of u.cells)p.x*=f;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((f,p)=>f+p.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");vn=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])z(f).disabled=!0;Si.busy(pt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((f,p)=>f+p.cuts.length,0)+" conductos");let d=await eM(u);if(t!==hn)return;Li=d,d.columns&&(u.columns=d.columns,u.removed=d.removed,u.partitions=d.partitions,u.slivers=d.slivers),Me=u,Vd=l}tM();for(let[u,d]of[["col",Me.cols],["row",Me.rows]])z(u).max=d,z(u).value=Math.max(1,Math.min(d,Math.round(rt(u))||1));Wt=vh(rt("lat"),sn(z("date").value)),z("minute").min=Wt.start,z("minute").max=Wt.end,z("rise").textContent=Wt.kind==="normal"?"\u2191 "+Mn(Wt.start):Wt.kind==="day"?"D\xEDa polar":"Noche polar",z("set").textContent=(Wt.kind==="normal"?"\u2193 ":"")+Mn(Wt.end),z("minute").disabled=z("play").disabled=!1,z("strip").replaceChildren();for(let[u,d]of Wr().times.entries()){let f=document.createElement("button");f.textContent=(Ct.point?Ct.slots[u].date.slice(5)+" \xB7 ":"")+Mn(d),f.disabled=!Ct.point&&(d<Wt.start||d>Wt.end||Wt.kind==="night"),f.onclick=()=>{Zn(),Ct.point?_m(Ct.slots[u]):fi(d)},z("strip").append(f)}z("span").textContent=Me.cols+" \xD7 "+Me.rows+" celdas \xB7 "+Mn(Ft[0])+" \u2013 "+Mn(Ft[s-1]+(Ji()?360:0)),z("size").textContent=z("dimensions").textContent=Me.length.toFixed(1)+" \xD7 "+(2*Me.radius).toFixed(1)+" \xD7 "+(Me.curved?Me.separation+Me.thickness+Me.bend*(1-Math.cos(Me.edge)):pt?Me.separation+Me.thickness:Me.radius).toFixed(2)+" mm \xB7 Tabique "+(pt?Me.web:Me.axial-Me.slot).toFixed(2)+(Me.curved?" mm \xB7 Arco "+Me.arc+"\xB0 \xB7 Radio interior "+Me.bend.toFixed(1):"")+" mm \xB7 "+(Li.volume/1e3).toFixed(1)+" cm\xB3",z("status").textContent="",z("status").hidden=!0,z("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])z(u).disabled=!1;if(vn=!0,Qb(),Gr.refresh(),Si.sync(Me),$d(),dM(),pt){let u=Me.curved?50*Me.thickness/Me.bend:0,d=[Me.missed?.length?Me.missed.length===1?"1 hora incompleta":Me.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",Me.web<rt("wallLimit")?"tabique fino":"",Me.width<rt("detailLimit")?"abertura peque\xF1a":"",Me.merged?Me.merged+" ventanas unidas":""].filter(Boolean);z("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",z("buildAdvice").textContent=z("exportAdvice").textContent="Dos l\xE1minas de "+Me.thickness+" mm. Hueco libre "+(Me.separation-Me.thickness).toFixed(3)+" mm. Abertura "+(Me.slot>Me.width?Me.slot.toFixed(2)+" \xD7 ":"")+Me.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Me.web.toFixed(3)+" mm. "+(Me.curved?"Radio interior "+Me.bend.toFixed(1)+" mm. Se cortan en plano, con "+Me.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+Me.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else yh(z,Me);Kb(),qd=[],aM(++Jo),fi(n?Ft[Ct.point?0:Math.floor(s/2)]:Wn??Hi),Nl=ws(),dm=cn;try{localStorage.setItem(Ol,JSON.stringify({...ws(),blocked:cn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries($b.map(u=>[u,z(u).value]))))}catch{}}catch(i){if(t!==hn)return;ea(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===hn&&(Si.idle(),z("generate").disabled=!1,z("fit").disabled=!vn)}}var si=(n,e)=>Zr(rt("lat"),e,n,Hi+(Ji()&&n>=720?360:0),rt("trim"),go,rt("offset"));function tM(){if(z("receiver").value!=="screen")return;let n=sn(z("date").value),e=[];if(Ct.point)for(let i of Ct.slots)e.push({s:si(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Ft)e.push({s:si(i,n),label:Mn(i),major:i%60===0||Ft.length<8,program:!0});for(let i=Math.ceil(Ft[0]/60)*60;i<=Ft.at(-1);i+=60)Ft.includes(i)||e.push({s:si(i,n),label:Mn(i),major:!0})}let t=Ap({m:Me,marks:e,back:mm(),scale:rt("screenSize"),color:z("surface").value===zr?"#e9d9b4":void 0,titles:[Ct.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+rt("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){z("radius").value=t.r,z("aperture").value=t.arc,z("envelope").value=JSON.stringify(t.profile),z("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])z(i).value=0}}var vo=(n,e)=>Ct.point?qh(Ct,n,e):go?e<-11.72?0:e>11.72?2:1:Math.round((n-(Ji()&&n>=720?360:0)-Ft[0])/Ii);function nM(n=!1){if(vn){Vi==="shadow"&&z("receiver").value!=="off"&&(Vi="flat",ii("shadow",!1),ii("flat",!0)),Vi==="flat"&&z("receiver").value==="off"&&(Vi="scene",ii("flat",!1),ii("sceneView",!0)),z("scene").hidden=!1;let e=wn.update(Me,Li,gn,{receiver:Fd(),indexAngle:-(Hi-720)/4+rt("offset"),mounts:z("mounts").value==="yes",lib:Ko,lat:rt("lat"),post:rt("post"),gap:rt("clearance"),polar:go?gn:Zr(rt("lat"),0,720,Hi+(Ji()&&Wn>=720?360:0),0,!1,rt("offset")),follow:bs("follow"),view:Vi,references:[720,Hi].map(t=>si(t,sn(z("date").value))),fast:n,rays:bs("rays"),explode:bs("explode"),lift:rt("lift"),finish:z("finish").value});em(e,Vi==="flat",Me)}}var Bd;function iM(n,e,t,i){let r=SunIdentity,[,s,o]=z("date").value.split("-"),a=Ft.length,c=JSON.parse(z("sequenceData").value||"{}").type==="clock"&&!Ct.point,l=c&&a>1?Ii/2:null;Bd||(Bd=r.corners(z("viewport"))),Bd({state:[r.day(o,s),Mn(n)+" solar","Sol "+r.figure(gn.alt)+"\xB0"],reading:l===null?[]:[["Precisi\xF3n ahora",r.margin(["clear","weak"].includes(i)?l:null)],["Precisi\xF3n t\xEDpica",r.margin(l)]],setup:[pt?["L\xE1mina",r.figure(Me.length)+" \xD7 "+r.figure(Me.height)+" mm"]:["Cilindro","\xD8 "+r.figure(rt("diam"))+" \xD7 "+r.figure(Me.length)+" mm"],["Latitud",r.latitude(rt("lat"))],Ct.point?["Instantes",a]:["Horario",Mn(Ft[0])+" a "+Mn(Ft[a-1])],!Ct.point&&a>1&&["Cambia cada",r.figure(Ii)+" min"],["Ranura",(pt&&Me.slot>Me.width*1.01?r.figure(Me.slot,1)+" \xD7 ":"")+r.figure(rt("width"),2)+" mm"],pt&&["Entre l\xE1minas",r.figure(rt("separation"))+" mm"]]})}function fi(n,e=!1){if(!vn)return;Wn=n=Math.min(Wt.end,Math.max(Wt.start,Math.round(n))),z("minute").value=n;let t=z("date").value,i=sn(t);gn=si(n,i);let r=bm(n,i),s=vi(Me,gn,r,!e);$h(Me,r,s,Gd),z("state").textContent=oM[Qi(gn,s,r>=0)],Hl(),pm("output").textContent=Mn(n),Ji()&&(z("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),z("civil").textContent=To(t,n,rt("lon"),z("zone").value),z("metrics").innerHTML=["Altura "+gn.alt.toFixed(1)+"\xB0","Se\xF1al "+hm(s.signal),"Fuga "+hm(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),iM(n,i,r,Qi(gn,s,r>=0)),z("notice").textContent=[Me.missed?.length?"Con este arco faltan puntos a las "+Me.missed.map(({k:a})=>(Ct.point?Ct.slots[a].date.slice(5)+" ":"")+Mn(Ct.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",wn.kit&&wn.receiver&&wn.kit.center[1]+wn.kit.H+8+wn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",gn.alt<=0?"Sol bajo el horizonte":gn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Me.axial-Me.slot<.35?"Tabiques menores de 0,35 mm":"",bs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",cn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(z("strip").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(Wr().times[c]===n&&(!Ct.point||c===r))));let o=z("strip").querySelector('[aria-pressed="true"]');if(o){let a=z("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}nM(e),Gd()}var Vl=()=>Me.cells[(rt("row")-1)*Me.cols+rt("col")-1];function rM(n,e,t){let[i,r,s]=gn.local,o=Math.floor(e.id/Me.cols),a=230/(Me.separation+2*Me.thickness),c=Me.bend+Me.separation,l=g=>300+a*(g-e.z),u=g=>285-a*(g-e.y),d=(g,h,w)=>{let _=(A,I)=>{n.beginPath();for(let C of[g,g+Me.thickness]){let T=Array.from({length:121},(k,G)=>A+(I-A)*(C===g?G:120-G)/120);for(let k of T)n.lineTo(l(C*Math.sin(k)),u(C*Math.cos(k)-Me.bend))}n.closePath(),n.fill()};n.fillStyle=w,_(-Me.edge,Me.edge),n.fillStyle="#efe5cd";for(let[A,I]of h)_(A,I)},f=Me.rowsAt.flatMap((g,h)=>Me.cells[h*Me.cols+e.col].windows.length?[[g.lo,g.hi]]:[]);d(Me.bend,f,"#223535"),d(c,Me.rowsAt.flatMap((g,h)=>Me.cells[h*Me.cols+e.col].windows.map(w=>[w.lo,w.hi])),"#223535");let p=t.open?Me.separation*1.35:t.end,m=s/Math.max(1e-4,r),v=t.open?-Me.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+m*v),u(e.y+v)),n.lineTo(l(e.z+m*p),u(e.y+p)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),z("probe").textContent=(gn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+Me.separation+" mm entre l\xE1minas",z("block").textContent=cn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Gd(){if(!vn||!Vl())return;let n=z("cut").getContext("2d"),e=Vl(),t=Me.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),pt){let o=br(Me,e,gn.local);if(Me.curved)return rM(n,e,o);n.fillStyle="#223535";let a=560/Me.pitch;for(let[c,l]of[[265,Me.front],[60,Me.back]]){n.fillRect(20,c,560,12),n.save(),n.fillStyle="#efe5cd";for(let u of l)e.x+Me.length/2>=u.x&&e.x+Me.length/2<=u.x+u.w&&Math.abs(u.y+u.h/2-Me.height/2-e.z)<Me.pitch/2&&n.fillRect(300+a*(u.y-Me.height/2-e.z),c,u.h*a,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+a*o.end*gn.local[2]/Math.max(1e-4,gn.local[1]),277-217*o.end/Me.separation),n.lineWidth=4,n.strokeStyle=o.open?"#168459":"#b65229",n.stroke(),z("probe").textContent=(gn.alt<=0?"Noche":o.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Me.separation+" mm",z("block").textContent=cn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";let r=Me.columns[e.col];if(r.walls){n.fillRect(-t,0,2*t,t),n.beginPath();for(let o of r.walls)o.forEach(([a,c],l)=>l?n.lineTo(a,c):n.moveTo(a,c)),n.closePath();n.fillStyle="#263437",n.fill()}else for(let{z:o,slope:a}of r.cuts)n.beginPath(),n.moveTo(o-Me.width/2,0),n.lineTo(o+Me.width/2,0),n.lineTo(o+Me.width/2+a*t,t),n.lineTo(o-Me.width/2+a*t,t),n.fill();n.restore();let s=br(Me,e,gn.local);n.lineWidth=3/i,n.strokeStyle=s.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+s.end*gn.local[2]/Math.max(gn.local[1],1e-8),s.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),z("probe").textContent=gn.alt<=0?"Noche":(s.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+s.end.toFixed(2)+" mm",z("block").textContent=cn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}z("block").onclick=()=>{Vl()&&(cn=cn>=0?-1:Vl().id,Nn(!1))};z("date").onchange=()=>Nn(!1);pm("main").onchange=n=>{if(n.target.closest("aside")){if(n.target.id==="shape"&&(Yd(),$d()),n.target.id==="reading"){let e=n.target.value==="back";if(z("sheen").value=e?"Transl\xFAcido":"Mate",+z("wall").value==(e?1.5:1)&&(z("wall").value=e?1:1.5),e&&!["Cer\xE1mica","Resina blanca",zr].includes(z("surface").value)&&(z("surface").value="Cer\xE1mica"),z("art").value){z("art").value="",Nn(!1).then(()=>{vn&&z("applyArt").click()});return}}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&_t==="digital"){let e=(rt("count")-1)*Ii/2;z("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(z("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(z("city").value="Personalizada"),["row","col"].includes(n.target.id))return Gd();["count","center","interval","font"].includes(n.target.id)&&(cn=-1),Nn(["count","center","interval","program"].includes(n.target.id))}}};z("align").onclick=()=>{z("tracking").value="auto",Nn(!1)};z("auto").onclick=async()=>{if(Zn(),z("lockW").value==="yes"){z("notice").textContent="Libera la ranura para optimizar.";return}let n=++hn,e=sn(z("date").value),t=Math.min(6,Me.pitch*.89,Me.pitch-rt("webMin"),Me.radius*Math.tan(Ii*Math.PI/720)*1.32),i=-1/0,r=Me.width;z("auto").disabled=!0,z("audit").disabled=!0,z("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ft[Ft.length-1]-Ft[0])*Me.cells.length*Ft.length/18e4));for(let o=4;o<=13;o++){if(z("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==hn)return;let a={...Me,width:Math.max(.05,o*t/13)},c=0,l=new Set(Wr().times);for(let d=Ft[0];d<=Ft[Ft.length-1];d+=s)l.add(d);let u=Ct.point?Ct.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:f}of u){let p=vi(a,si(d,f),vo(d,f),!0);c+=(Ft.includes(d)?3:1)*((Cs(p)?1:0)+p.signal*.1-p.leak*.25)}c>i&&(i=c,r=a.width)}z("width").value=r.toFixed(3),await Nn(!1),!(!vn||hn!==n+1)&&(z("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};z("minute").oninput=n=>{Zn(),fi(+n.target.value,!0),clearTimeout(Qo),Qo=setTimeout(()=>fi(Wn),160)};z("play").onclick=()=>{if(ii("explode",!1),clearTimeout(Qo),Bl){Zn(),fi(Wn);return}Wn>=Wt.end&&fi(Wt.start,!0),z("play").textContent="\u2161 Pausa";let n=performance.now(),e=Wn>=Wt.end?Wt.start:Wn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*rt("speed"),n=i,e>=Wt.end){Zn(),fi(Wt.end);return}Math.floor(e)!==Wn&&fi(Math.floor(e),!0),Bl=setTimeout(t,32)}t()};z("scene").addEventListener("pointerdown",xo);document.addEventListener("visibilitychange",()=>{document.hidden&&(Zn(),xo())});function qr(n){Vi=n;for(let e of["sceneView","shadow","sun","detail","flat"])ii(e,(e==="sceneView"?"scene":e)===Vi);n!=="scene"&&(xo(),ii("explode",!1),ii("rays",!1)),wn.state.home(),fi(Wn)}z("flat").onclick=()=>qr("flat");z("follow").onclick=()=>{ii("follow",!bs("follow")),wn.state.auto=!0,fi(Wn)};z("sceneView").onclick=()=>qr("scene");z("detail").onclick=()=>qr("detail");z("shadow").onclick=()=>qr("shadow");z("sun").onclick=()=>qr("sun");for(let n of["rays","explode"])z(n).onclick=()=>{Zn();let e=bs(n);Vi!=="scene"&&qr("scene"),ii(n,!e),ii(n==="rays"?"explode":"rays",!1),fi(Wn)};z("spin").onclick=()=>{if(zl)return xo();Vi!=="scene"&&qr("scene"),ii("spin",!0);function n(){wn.state.auto=!1,wn.state.yaw+=.009,wn.draw(),zl=requestAnimationFrame(n)}n()};z("reset").onclick=()=>{xo(),ii("explode",!1),ii("rays",!1),qr("scene")};for(let n of["minus","plus"])z(n).onclick=()=>{wn.state.cancelCamera(),wn.state.magnify=Math.max(.32,Math.min(8,wn.state.magnify*(n==="plus"?1.25:.8))),wn.draw()};z("audit").onclick=async()=>{if(Ct.point){let d=0,f=++hn;for(let[p,m]of Ct.slots.entries()){if(await new Promise(g=>setTimeout(g,0)),hn!==f)return;let v=si(m.t,m.delta);v.alt>0&&Cs(vi(Me,v,p,!0))&&d++}z("report").textContent=d+" de "+Ct.slots.length+" fechas con lectura clara";return}let n=++hn,e=+z("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=Cs,r=Wr().times,s=[],o=0,a=0,c=0;z("audit").disabled=!0,z("auto").disabled=!0,z("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(z("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==hn))return;let f=sn(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(vi(Me,si(Hi,f),vo(Hi,f),!1))&&o++}let u=sn(z("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(z("report").textContent="Comprobando "+Mn(d),await l(),n!==hn))return;let f=i(vi(Me,si(d,u),vo(d,u),!0));f||a++,r.includes(d)&&(f?c++:s.push(Mn(d)))}z("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",z("audit").disabled=!1,z("auto").disabled=!1,z("fit").disabled=!1};function Hr(n,e,t="gnomon"){if(!vn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:_t,planar:pt,releases:Wi})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(pt?"sunplanar-":"sun")+_t+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}z("help").onclick=()=>{Zn(),location.href=new URL("guia.html?instrument="+_t+(pt?"&family=planar":""),Gl)};z("export").onclick=()=>z("files").showModal();z("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!vn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return z("save").click();if(e==="png")return wn.draw(),(Vi==="flat"?wn.surface:z("scene")).toBlob(r=>Hr(e,r));if(pt&&["stl","step","svg"].includes(e)){let r=z("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Hr(e,da(Me,r),s);let o=ua(Me,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Hr(e,(e==="step"?es:Di)(o),s)}if(e==="step"&&Li.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<Li.points.length;r+=3)t.push(Array.from(Li.points.subarray(r,r+3)));for(let r=0;r<Li.indices.length;r+=3)i.push(Array.from(Li.indices.subarray(r,r+3)));if(e==="openscad")return Hr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Hr(e,(e==="step"?es:Di)({vertices:t,faces:i}))};var sM=ri.project({panel:z("project"),here:()=>({family:pt?"planar":"digital",mode:_t}),save:()=>({mode:_t,planar:pt,version:3,releases:Wi,values:ws(),blocked:cn}),restore:()=>z("defaults").click(),async open(n){let e=ws(),t=cn;try{if(n.mode!==_t||n.version!==2&&!!n.planar!==pt||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(Zi(hi),n.version===2&&(pt?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):n.values.width=String(_t==="poem"?hi.width:+(hi.width/1.5).toFixed(3))),n.values.designDelta||(z("designDelta").value=0),Zi(vm(n.values)),cn=Number.isInteger(n.blocked)?n.blocked:-1,ta(),await Nn(),!vn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw Zi(e),cn=t,ta(),await Nn(),i}}});z("defaults").onclick=()=>{Zn(),Gr.pause(),Si.profile(_t,pt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(t=>z(t)).map(t=>[t,z(t).value])),e=z("shape").value;Zi(hi),z("shape").value=e,pt&&Yd(),Zi(n),bs("pan")&&z("pan").click(),cn=-1,ta(),Nn(),z("reset").click()};z("tone").addEventListener("click",()=>{vn&&Hl()});var oM={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},bm=(n,e)=>Ct.point?vo(n,e):n<Ft[0]||n>Ft[Ft.length-1]+(Ji()?360:0)?-1:vo(n,e);function Hl(){let n=z("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Wt.start)/Math.max(1,Wt.end-Wt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Ft[0]),0,s(Ft[Ft.length-1]+(Ji()?360:0))-s(Ft[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,f]of qd)t.fillStyle=a[d],t.fillRect(s(c),109,Math.ceil(s(c+f)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+f)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+f)-s(c)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(Mn(c),s(c),145);Number.isFinite(Wn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Wn)),0,3,118))}async function aM(n){let e=sn(z("date").value),t=Math.max(1,Math.ceil((Wt.end-Wt.start)/350));z("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Wr().times.filter(a=>a>=Wt.start&&a<=Wt.end),Wt.end])];for(let a=Wt.start;a<Wt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,c)=>a-c),s=0,o=performance.now();for(let[a,c]of r.entries()){if(n!==Jo)return;let l=si(c,e),u=bm(c,e),d=vi(Me,l,u,!1),f=Qi(l,d,u>=0);qd.push([c,d.signal,d.leak,f,(r[a+1]??c+1)-c]),f==="clear"&&s++,performance.now()-o>14&&(Hl(),await new Promise(p=>setTimeout(p,10)),o=performance.now())}n===Jo&&(Hl(),z("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}z("curve").onclick=n=>{if(!vn)return;Zn();let e=n.target.getBoundingClientRect();fi(Wt.start+(Wt.end-Wt.start)*(n.clientX-e.left)/e.width)};z("six").hidden=_t!=="digital";z("six").onclick=()=>{z("program").value="custom",z("center").value="13:00",z("count").value=1+360/parseInt(z("interval").value),cn=-1,z("lockW").value!=="yes"&&(z("width").value=(.66*rt("diam")/30).toFixed(3)),z("designDelta").value=sn(z("date").value).toFixed(2),z("align").click()};z("fit").onclick=async()=>{if(!vn)return;if(Ct.point||_s().type!=="clock"||Object.keys(_s().art).length||z("lockW").value==="yes"){z("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Ji()||z("resolution").value!=="native"||rt("webMin")){z("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Zn();let n=++hn,e=sn(z("date").value),t=(Ft[Ft.length-1]-Ft[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];z("fit").disabled=!0,z("auto").disabled=z("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(l,u)=>Hi-t+u*o),c=Wd(a);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(z("lockD").value==="yes"?[rt("diam")]:[18,24,30,40,rt("diam")])]){let u=ic(c,l/2,.5,o,!1,cn);lc(u,rt("designDelta"),o);let d=rt("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let f of z("lockW").value==="yes"?[rt("width")]:[.32,.48,.66,.72,1.05]){if(f>=u.pitch*.9)continue;u.width=f;let p=0,m=0,v=Math.ceil(a.length/13),g=0;for(let h=0;h<a.length;h+=v){let w=vi(u,si(a[h],e),h,!1),_=Cs(w);if(_&&m++,p+=Number(_)+w.signal*.3-w.leak*.45,g++,h+1<a.length){let A=vi(u,si(a[h]+o*.35,e),h,!1);p+=.2*A.signal-.15*A.leak}}p=p/g-.003*l-.003*o,s.push({score:p,diameter:l,width:f,interval:o,count:a.length,clear:m,n:g,base:{...u},seq:a})}if(z("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+o+" min\u2026",await new Promise(f=>setTimeout(f,0)),n!==hn)return}}}for(let o of s.sort((a,c)=>c.score-a.score).slice(0,4)){let a=0;for(let[l,u]of o.seq.entries()){let d=vi(o.base,si(u,e),l,!0);if(Cs(d)&&a++,l%3===0&&(z("notice").textContent="Validando finalistas \xB7 "+Mn(u),await new Promise(f=>setTimeout(f,0)),n!==hn))return}let c=o.score+2*a/o.count;(!r||c>r.score)&&(r={...o,score:c,clear:a,n:o.count})}if(!r){z("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}z("diam").value=r.diameter,z("width").value=r.width,z("count").value=r.count,z("interval").value=r.interval+" min",Xd({..._s(),n:r.count,step:r.interval,preset:"custom"}),Gr.recover(_s()),await Nn(!1),z("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{vn&&(z("fit").disabled=z("audit").disabled=z("auto").disabled=!1)}};tm({refresh:()=>Nn(!1),save:Hr,viewer:wn,get:()=>({m:Me,times:Ft,position:n=>si(n,sn(z("date").value)),token:hn}),stop:Zn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=z(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=hn;Si.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===hn&&await t(i)}finally{r===hn&&Si.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=z(n).onclick;e&&(z(n).onclick=async t=>{Si.busy(z(n).title||z(n).textContent);try{await e(t)}finally{Ms||Si.idle()}})}z("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');z("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');z("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Yd(){let[n,e]=zd()?[["6","0.36"],["7.5","0.45"]]:[["7.5","0.45"],["6","0.36"]];_t==="digital"&&+z("separation").value==+n[0]&&+z("width").value==+n[1]&&([z("separation").value,z("width").value]=e)}function lM(){if(!pt||wi)return;let n=tc(z("shape").value),e="#planar/"+_t+"/"+n.id,t=document.querySelector("h1.instrument .modeOpen");location.hash!==e&&history.replaceState(null,"",e);let i=ri.program(_t)+" \xB7 "+n.id;if(!t||t.title===i)return;ri.face(t,_t,i),t.firstElementChild.outerHTML=ec(n);let r=document.createElement("small");r.textContent=n.id,t.children[1].replaceChildren(ri.program(_t),r),t.id="chooseSheets",t.title=i,t.setAttribute("aria-label","Modo \xB7 "+i)}var cM=fh({$:z,go:(n,e)=>location.hash=ri.hash("planar",n)+"/"+e});document.addEventListener("click",n=>{!pt||!n.target.closest?.("h1.instrument .modeOpen")||(n.preventDefault(),n.stopPropagation(),cM.show_())},!0);var uM={full:"Cada estado desaparece antes del siguiente.",partial:"La luz baja entre estados sin llegar a apagarse.",continuous:"Los puntos comunes siguen encendidos en el cambio."};function dM(){z("handoverBox").hidden=pt||!!Ct?.point,z("handoverNote").textContent=uM[z("handover").value]+(Me?.partitions?" "+Me.partitions+" paredes interiores, "+Me.slivers+" de menos de 0,4 mm.":"")}function $d(){setTimeout(lM),z("arcLabel").hidden=!zd(),z("sheetLabel").previousElementSibling.textContent=pt?zd()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Mm(){Si.profile(_t,pt),z("sheetLabel").hidden=z("laser").hidden=!pt,z("files").querySelector("h2").textContent=pt?"Exportar SunPlanar":"Exportar gnomon",$d(),z("formats").nextElementSibling.hidden=pt,z("transfer").textContent="Copiar a "+(pt?"SunDigital":"SunPlanar"),z("generate").textContent=pt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",z("width").closest("label").firstChild.textContent=pt?"Abertura \xB7 mm":"Ranura \xB7 mm",z("six").hidden=pt||_t!=="digital"}var Zo,wi;z("transfer").onclick=()=>{try{let n=pt?"digital":"planar",e=(pt?"":"planar.")+_t,t=Gr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Zo={dest:n,mode:_t,draft:t},location.hash=ri.hash(n,_t)}catch(n){z("pending").textContent=n.message}};function wm(){let n=ri.route();++hn,++Jo,Zn(),xo(),Gr.pause(),clearTimeout(Qo),jd(),Si.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(wi)return;wi=document.createElement("iframe"),wi.title="SunRing",wi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",wi.src="/sunring-design/?v="+encodeURIComponent(Wi.ring),document.body.append(wi);return}if(wi){wi.remove(),wi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(_t=n.mode,pt=n.family==="planar",cn=-1,Nl=null,Vd="",Li=null,Me=null,vn=!1,xm(),cn=ym(),Mm(),Gr.profile(gm()),ta(!0),Zo?.dest===n.family&&Zo.mode===_t)try{Gr.loadDraft(Zo.draft),z("sequence").open=!0,z("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){z("pending").textContent=e.message}Zo=null,z("reset").click(),ea("Preparando "+ri.label(n.family)+"\u2026"),Nn()}addEventListener("message",n=>{if(n.origin!==location.origin||!wi||n.source!==wi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=ri.hash(e,ri.last(e)))});addEventListener("hashchange",wm);Mm();kl.family==="ring"&&(history.replaceState(null,"","#ring"),wm());ea("Preparando geometr\xEDa\u2026");nm({locateFile:()=>new URL("geometry.wasm",Gl).href}).then(n=>{Ko=n,Ko.setup(),wi||Promise.resolve(Nn()).then(()=>sM.resume())}).catch(n=>{ea("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
