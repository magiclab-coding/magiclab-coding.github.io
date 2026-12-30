(()=>{var jg=Object.create;var sc=Object.defineProperty;var Yg=Object.getOwnPropertyDescriptor;var $g=Object.getOwnPropertyNames;var Zg=Object.getPrototypeOf,Jg=Object.prototype.hasOwnProperty;var Kg=(n,e,t)=>e in n?sc(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Qg=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Ps=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var e0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of $g(e))!Jg.call(n,r)&&r!==t&&sc(n,r,{get:()=>e[r],enumerable:!(i=Yg(e,r))||i.enumerable});return n};var yh=(n,e,t)=>(t=n!=null?jg(Zg(n)):{},e0(e||!n||!n.__esModule?sc(t,"default",{value:n,enumerable:!0}):t,n));var _h=(n,e,t)=>Kg(n,typeof e!="symbol"?e+"":e,t);var Ac=Ps(Ar=>{"use strict";Object.defineProperty(Ar,"__esModule",{value:!0});Ar.loop=Ar.conditional=Ar.parse=void 0;var N0=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};Ar.parse=N0;var U0=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};Ar.conditional=U0;var k0=function(e,t){return function(i,r,s,o){for(var a=[],c=i.pos;t(i,r,s);){var l={};if(o(i,e,r,l),i.pos===c)break;c=i.pos,a.push(l)}return a}};Ar.loop=k0});var Tc=Ps(bn=>{"use strict";Object.defineProperty(bn,"__esModule",{value:!0});bn.readBits=bn.readArray=bn.readUnsigned=bn.readString=bn.peekBytes=bn.readBytes=bn.peekByte=bn.readByte=bn.buildStream=void 0;var F0=function(e){return{data:e,pos:0}};bn.buildStream=F0;var tf=function(){return function(e){return e.data[e.pos++]}};bn.readByte=tf;var O0=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};bn.peekByte=O0;var wa=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};bn.readBytes=wa;var B0=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};bn.peekBytes=B0;var z0=function(e){return function(t){return Array.from(wa(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};bn.readString=z0;var V0=function(e){return function(t){var i=wa(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};bn.readUnsigned=V0;var H0=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=wa(e),c=new Array(o),l=0;l<o;l++)c[l]=a(i);return c}};bn.readArray=H0;var G0=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},W0=function(e){return function(t){for(var i=tf()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=G0(r,c.index,c.length):o[a]=r[c.index],o},{})}};bn.readBits=W0});var nf=Ps(Ea=>{"use strict";Object.defineProperty(Ea,"__esModule",{value:!0});Ea.default=void 0;var Tr=Ac(),Nt=Tc(),Sa={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Nt.readByte)()(e);o!==t&&o;o=(0,Nt.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Nt.readBytes)(a)(e)),s+=a;break}i.push((0,Nt.readBytes)(o)(e)),s+=o}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},q0=(0,Tr.conditional)({gce:[{codes:(0,Nt.readBytes)(2)},{byteSize:(0,Nt.readByte)()},{extras:(0,Nt.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Nt.readUnsigned)(!0)},{transparentColorIndex:(0,Nt.readByte)()},{terminator:(0,Nt.readByte)()}]},function(n){var e=(0,Nt.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),X0=(0,Tr.conditional)({image:[{code:(0,Nt.readByte)()},{descriptor:[{left:(0,Nt.readUnsigned)(!0)},{top:(0,Nt.readUnsigned)(!0)},{width:(0,Nt.readUnsigned)(!0)},{height:(0,Nt.readUnsigned)(!0)},{lct:(0,Nt.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,Tr.conditional)({lct:(0,Nt.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Nt.readByte)()},Sa]}]},function(n){return(0,Nt.peekByte)()(n)===44}),j0=(0,Tr.conditional)({text:[{codes:(0,Nt.readBytes)(2)},{blockSize:(0,Nt.readByte)()},{preData:function(e,t,i){return(0,Nt.readBytes)(i.text.blockSize)(e)}},Sa]},function(n){var e=(0,Nt.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Y0=(0,Tr.conditional)({application:[{codes:(0,Nt.readBytes)(2)},{blockSize:(0,Nt.readByte)()},{id:function(e,t,i){return(0,Nt.readString)(i.blockSize)(e)}},Sa]},function(n){var e=(0,Nt.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),$0=(0,Tr.conditional)({comment:[{codes:(0,Nt.readBytes)(2)},Sa]},function(n){var e=(0,Nt.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Z0=[{header:[{signature:(0,Nt.readString)(3)},{version:(0,Nt.readString)(3)}]},{lsd:[{width:(0,Nt.readUnsigned)(!0)},{height:(0,Nt.readUnsigned)(!0)},{gct:(0,Nt.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Nt.readByte)()},{pixelAspectRatio:(0,Nt.readByte)()}]},(0,Tr.conditional)({gct:(0,Nt.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,Tr.loop)([q0,Y0,$0,X0,j0],function(n){var e=(0,Nt.peekByte)()(n);return e===33||e===44})}],J0=Z0;Ea.default=J0});var rf=Ps(Aa=>{"use strict";Object.defineProperty(Aa,"__esModule",{value:!0});Aa.deinterlace=void 0;var K0=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(h,p){var m=e.slice(p*t,(p+1)*t);i.splice.apply(i,[h*t,t].concat(m))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<r;u+=a[l])s(u,c),c++;return i};Aa.deinterlace=K0});var sf=Ps(Ta=>{"use strict";Object.defineProperty(Ta,"__esModule",{value:!0});Ta.lzw=void 0;var Q0=function(e,t,i){var r=4096,s=-1,o=i,a,c,l,u,d,h,p,T,m,v,P,g,F,X,M,b,f=new Array(i),w=new Array(r),_=new Array(r),S=new Array(r+1);for(g=e,c=1<<g,d=c+1,a=c+2,p=s,u=g+1,l=(1<<u)-1,m=0;m<c;m++)w[m]=0,_[m]=m;var P,T,A,F,X,b,M;for(P=T=A=F=X=b=M=0,v=0;v<o;){if(X===0){if(T<u){P+=t[M]<<T,T+=8,M++;continue}if(m=P&l,P>>=u,T-=u,m>a||m==d)break;if(m==c){u=g+1,l=(1<<u)-1,a=c+2,p=s;continue}if(p==s){S[X++]=_[m],p=m,F=m;continue}for(h=m,m==a&&(S[X++]=F,m=p);m>c;)S[X++]=_[m],m=w[m];F=_[m]&255,S[X++]=F,a<r&&(w[a]=p,_[a]=F,a++,(a&l)===0&&a<r&&(u++,l+=a)),p=h}X--,f[b++]=S[X],v++}for(v=b;v<o;v++)f[v]=0;return f};Ta.lzw=Q0});var af=Ps(Cr=>{"use strict";Object.defineProperty(Cr,"__esModule",{value:!0});Cr.decompressFrames=Cr.decompressFrame=Cr.parseGIF=void 0;var ev=sv(nf()),tv=Ac(),nv=Tc(),iv=rf(),rv=sf();function sv(n){return n&&n.__esModule?n:{default:n}}var ov=function(e){var t=new Uint8Array(e);return(0,tv.parse)((0,nv.buildStream)(t),ev.default)};Cr.parseGIF=ov;var av=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},of=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,rv.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,iv.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=av(a)),a};Cr.decompressFrame=of;var lv=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return of(i,e.gct,t)})};Cr.decompressFrames=lv});var t0={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},n0={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function oc(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&n0[r],o=s?5:3,a=s||t0[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,c=>Array.from({length:o},(l,u)=>+c>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function bh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,c)=>n[o-r]?.[c-i]||0))}var ac=(n,e,t)=>'<svg aria-hidden="true" viewBox="0 0 '+n+'" fill="none" stroke="currentColor" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+e+'"/></svg>',lc=n=>ac("60 44",n.path,2.5);function Mh({title:n,items:e,selected:t,list:i,current:r,nameOf:s,choose:o}){let a=SunIdentity.chooser(n,e,v=>o(v)),c=a.querySelector(".menuBar strong"),l=a.querySelector(".menuGrid"),u=a.fill,d=v=>e().find(g=>g.key===v),h=document.createElement("button");h.type="button",h.className="menuBack",h.hidden=!0,h.setAttribute("aria-label","Volver al principio"),h.innerHTML=ac("24 24","M15 5l-7 7 7 7",2),c.before(h);function p(v){a.style.removeProperty("--cards"),c.textContent=n,h.hidden=!0,u(t());for(let g of l.children){let f=g.dataset.model,w=i(f),_=d(f);w.length&&(g.classList.add("family"),g.setAttribute("aria-label",_.name+". "+(_.text?_.text+". ":"")+w.length+" versiones"),g.querySelector("strong").insertAdjacentHTML("beforeend",ac("24 24","M9 5l7 7-7 7",2.2)),g.onclick=()=>m(f))}a.scrollTop=0,(v?l.querySelector('[data-model="'+v+'"]'):l.querySelector("[aria-pressed=true]"))?.focus()}function m(v){let g=t()===v?r(v):null;a.style.setProperty("--cards",i(v).length),c.textContent=d(v).name,h.hidden=!1,h.onclick=()=>p(v),l.replaceChildren(...i(v).map(f=>{let w=document.createElement("button"),_=document.createElement("i"),S=document.createElement("span"),P=document.createElement("strong"),T=document.createElement("small"),A=s(f);return w.type="button",w.dataset.version=f.id,w.setAttribute("aria-pressed",String(f===g)),_.innerHTML=lc(f),P.textContent=A[0].toUpperCase()+A.slice(1),T.textContent=f.text,S.append(P,T),w.append(_,S),w.onclick=()=>{a.close(),f!==g&&o(v,f.id)},w})),a.scrollTop=0,(l.querySelector("[aria-pressed=true]")||l.firstElementChild).focus()}return a.show_=()=>{a.showModal(),p()},a}var ha=[{id:"planas",value:"flat",text:"Dos chapas rectas. Las m\xE1s f\xE1ciles de cortar y montar.",path:"M14 6L34 14V40L14 32ZM28 2L48 10V36L34 30.4"},{id:"curvas",value:"curved",text:"Dos arcos con el mismo eje, abombados hacia el Sol.",path:"M10 8Q30 0 38 12V40Q30 28 10 36ZM22 3.6Q42 -3 50 9V37Q46 31 38 29"}],cc=n=>ha.find(e=>e.value===n)||ha[0],wh=n=>ha.find(e=>e.id===n.split("/")[2])?.value;function Sh({$:n,go:e}){let t=Mh({title:"SunPlanar \xB7 Elige modalidad",items:()=>[...n("variant").options].map(i=>({key:i.value,name:i.text})),selected:()=>n("variant").value,list:()=>ha,current:()=>cc(n("shape").value),nameOf:i=>i.id,choose:e});return t.id="sheetList",t}var Mr=Math.PI/180,{sin:Ro,cos:Po,tan:i0,sqrt:Eh,abs:uc,min:Is,max:wr}=Math;function fa(n,e,t){let i=t*Mr,r=Po(i),s=Ro(i),o=(e+1)%3,a=(e+2)%3,c=[...n];return c[o]=r*n[o]-s*n[a],c[a]=s*n[o]+r*n[a],c}function es(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,c=e*Mr,l=fa(fa([Ro(c),Po(c),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=p=>u.reduce((m,[v,g])=>fa(m,v,g),p),h=p=>u.reduceRight((m,[v,g])=>fa(m,v,-g),p);return{world:l,forward:d,inverse:h,local:h(l),alt:Math.asin(Is(1,wr(-1,l[1])))/Mr}}function dc(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(m=>m.length!==o||m.some(v=>v.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/o,l=c*.96,u=l*.85,d=a*l+e*.44,h=Array.from({length:a},(m,v)=>({x:(v-(a-1)/2)*l,cuts:[]})),p=[];for(let m=0;m<o;m++)for(let v=0;v<a;v++){let g=h[v],f=(m-(o-1)/2)*c,w=m*a+v;p.push({id:w,x:g.x,z:f,col:v}),w!==s&&n.forEach((_,S)=>{_[m][v]&&g.cuts.push({z:f,slope:i0((S-(n.length-1)/2)*(r?23.44:-i/4)*Mr),id:w,k:S})})}return{rows:o,cols:a,columns:h,cells:p,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function hc(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,c=(Eh((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return r0(n,e.x+i,a,s,o,c);let l=uc(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/uc(s),u=n.columns[e.col].walls;if(u){let[m]=fc(u,a,o),v=Is(c,l,m?wr(0,m[0]):1/0);return{open:v>=c-1e-6,end:v}}let d=0,h=[];for(let m of n.columns[e.col].cuts){let v=o-m.slope,g=m.z-a-n.width/2,f=g+n.width;if(uc(v)<1e-10){g<=0&&f>=0&&h.push([0,c]);continue}let w=Is(g/v,f/v),_=wr(g/v,f/v);_>=0&&w<=c&&h.push([w,_])}h.sort((m,v)=>m[0]-v[0]);for(let[m,v]of h)if(m>d+1e-8||(d=wr(d,v),d>=c))break;let p=Is(c,l,d);return{open:p>=c-1e-8,end:p}}function r0(n,e,t,i,r,s){let o=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,h=i-l.axialSlope,p=r-l.slope,m=c.x-e,v=l.z-t;if(Math.abs(h)<1e-10){if(Math.abs(m)>n.slot/2)continue}else{let g=m/h,f=n.slot/2/Math.abs(h);if(u=wr(u,g-f),d=Is(d,g+f),u>d)continue}if(Math.abs(p)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let g=v/p,f=n.width/2/Math.abs(p);if(u=wr(u,g-f),d=Is(d,g+f),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((c,l)=>c[0]-l[0]);let a=0;for(let[c,l]of o){if(c>a+1e-8)break;a=wr(a,l)}return{open:a>=s-1e-8,end:a}}function Ah(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function ts(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*Mr)*Eh(l/e);return n.map((h,p)=>h+d*(o[p]*Po(u)+a[p]*Ro(u)))})}function Th(n,e,t,i=!0){let r=ts(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(p=>{let m=0;if(e.alt>0)for(let g of r)for(let[f,w]of s)hc(n,p,g,f*n.slot,w*n.width).open&&m++;let v=m/(r.length*s.length);return d[p.id]?(o++,a+=v,v<.25&&l++):(c=wr(c,v),v>=.25&&u++),v}),signal:a/(o||1),leak:c,ghosts:u,lost:l}}function fc(n,e,t){let i=[];for(let s of n)for(let o=0,a=s.length;o<a;o++){let[c,l]=s[o],[u,d]=s[o+1===a?0:o+1],h=c-e-t*l,p=u-e-t*d;h>0!=p>0&&i.push(l+(d-l)*h/(h-p))}i.sort((s,o)=>s-o);let r=[];for(let s=0;s+1<i.length;s+=2)i[s+1]-i[s]>1e-6&&r.push([i[s],i[s+1]]);return r}function Ch(n,e){let t=n*Mr,i=e*Mr,r=Ro(t)*Ro(i),s=Po(t)*Po(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/Mr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function tr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}var s0=n=>n.map(e=>e.map(([t,i])=>[i,t])),o0=(n,e)=>fc(s0(n),e,0);function a0(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let h=n.radius*d/17,p=Math.sqrt(n.radius**2-h**2);if(u.walls){for(let[v,g]of o0(u.walls,h).slice(1,-1))l++,g-v<e-1e-8&&c++;continue}let m=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*h)<=n.slot/2).map(v=>v.z+h*v.slope).filter(v=>Math.abs(v)<p+n.width/2).sort((v,g)=>v-g);for(let v=1;v<m.length;v++){let g=m[v]-m[v-1]-n.width;g>1e-6&&(l++,g<e-1e-8&&c++)}}return c&&o.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:c,axial:i,transverse:r,detail:s}}function Rh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function Ph(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=a0(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=a+". "+c}var Wi={magic:"0.31.0",dial:"0.19.0",digital:"0.21.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.19.0",engine:"0.11.0",custom:"0.8.0",planar:"0.21.0",shadow:"0.11.0"};var Dt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',Pt=n=>'<path d="'+n+'"/>',Io=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',Tn={place:Pt("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+Io(146,34,5)+Dt("M214 14L156 31"),hours:Pt("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Dt("M74 50V33",!1)+Dt("M194 50L208 38"),file:Pt("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Dt("M148 50H196M184 38L196 50 184 62"),library:Pt("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Dt("M136 50H186M174 38L186 50 174 62")+Pt("M200 26V74"),matrix:Pt("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Dt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:Pt("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Dt("M66 10L122 50 178 90"),sequence:Pt("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Dt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:Pt("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Dt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:Pt("M38 80H230M38 80V16")+Dt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:Pt("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Dt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:Pt("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Dt("M84 66Q134 20 184 66")+Pt("M116 74H152"),mechanics:Pt("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Dt("M142 50H70M80 42L70 50 80 58"),channel:Pt("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Dt("M40 34L82 45 186 55 228 66"),warning:Pt("M88 14H122V86H88ZM132 14H166V86H132Z")+Dt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:Pt("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Dt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:Pt("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Dt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:Pt("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Dt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+Io(134,50,8),axis:Pt("M50 84H218M134 84L190 18M134 84V22")+Dt("M134 40A44 44 0 0 1 162 51"),balance:Pt("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Dt("M134 18V82"),grating:Pt("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Dt("M40 30L77 40 177 66 232 80"),hanging:Pt("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Dt("M104 62Q134 78 164 54"),spindle:Pt("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Dt("M60 26L128 50"),prism:Pt("M102 16H166L196 84H72Z")+Dt("M96 2L134 16 126 84"),ticks:Pt("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Dt("M112 14L120 48"),band:Pt("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Dt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:Pt("M60 10L208 90")+Io(134,50,12)+Dt("M92 34L112 44M156 56L176 66",!1),style:Pt("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Dt("M126 28L150 56"),dome:Pt("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Dt("M190 24L134 82 86 44"),height:Pt("M92 20H176V80H92Z")+Dt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:Pt("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Dt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:Pt("M56 12V88H216")+Dt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:Pt("M104 18H164V82H104Z")+Dt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:Pt("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Dt("M88 50H180"),silhouette:Pt("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Dt("M100 50H124M116 43L124 50 116 57"),lamp:Pt("M236 10V90M124 28Q88 56 132 72L146 36Z")+Io(20,50,8)+Dt("M32 48L232 14M32 52L232 86"),pieces:Pt("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Dt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:Pt("M40 8H236M88 8V42M186 8V42")+Pt("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Dt("M128 66H148"),about:Pt("M42 84H226M134 84V36")+Io(70,22,9)+Dt("M134 36L200 84")},c0=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),Ih=(n,e)=>{let t=c0(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},Lh={title:"Sol y ubicaci\xF3n",art:Tn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},u0=[[/^Secuenciador/,{art:Tn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:Tn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:Tn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:Tn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:Tn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:Tn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:Tn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:Tn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,Lh],[/^Inspección/,{art:Tn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:Tn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],d0={art:Tn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Paso entre horas","Qu\xE9 pasa entre una hora y la siguiente. Completo la apaga del todo y necesita m\xE1s paredes finas. Continuo deja encendidos los puntos comunes y vac\xEDa m\xE1s el interior."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},h0={art:Tn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando una ranura de la primera queda alineada con otra de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Alto de cada ranura. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Ancho de las l\xE1minas","Con m\xE1s ancho, las ranuras son m\xE1s largas y las cifras m\xE1s claras."],["L\xEDneas por fila","L\xEDneas de luz que dibujan cada fila de una cifra. Con m\xE1s, se lee mejor y la l\xE1mina es m\xE1s alta."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},f0=[[/^Sol y aro/,{art:Tn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:Tn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:Tn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,Lh]];function pc(n,e,t){return e==="ring"?f0.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?axes:/^Instrumento/.test(n)?t?h0:d0:u0.find(([i])=>i.test(n))?.[1]}var jM={title:"Simulaci\xF3n solar",art:Tn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},YM={title:"Equilibrio",art:Tn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},$M={title:"\xD3ptica y fabricaci\xF3n",art:Tn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var p0={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},pt=n=>document.getElementById(n),m0={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Dh=n=>m0[n]||"Sun"+n[0].toUpperCase()+n.slice(1),g0=`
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
`;function v0(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector(":scope>aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector(":scope>aside").offsetWidth:t.offsetHeight;s.setAttribute("aria-valuemin",r?310:240),s.setAttribute("aria-valuenow",Math.round(c()));function l(d,h=!0){let p=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",p+"px"):t.style.setProperty("height",p+"px","important"),s.setAttribute("aria-valuenow",p),h&&localStorage.setItem(a,p)}let u=()=>{+localStorage.getItem(a)&&l(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let h=c(),p=r?d.clientX:d.clientY;s.onpointermove=m=>l(h+(r?p-m.clientX:m.clientY-p)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function mc(n,e,t,i){let r=n==="ring",s=pt(r?"stage":"viewport"),o=pt(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:g0})),v0(document.querySelector(r?".workspace":"main"),s,r?s:o),pt("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){pt("follow")?.getAttribute("aria-pressed")==="true"&&pt("follow").click()}pt("pan").onclick=()=>{let D=pt("pan").getAttribute("aria-pressed")!=="true";pt("pan").setAttribute("aria-pressed",D),o.style.cursor=D?"move":"grab",pt("pan").title=D?"Volver a girar":"Desplazar vista",D&&(a(),r&&pt("turn")?.getAttribute("aria-pressed")==="true"&&pt("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=pt("infobox"),l=pt("working");l.querySelector("button").onclick=t;function u(D,I){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+I,c.querySelector("h2").textContent=D,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,h=D=>D.textContent.trim().replace(/^⚠\s*/,""),p=D=>D.parentNode.parentNode.closest("details");function m(){for(let D of document.querySelectorAll("aside summary,#orn summary")){if(D.querySelector(".infoBtn")||p(D))continue;let I=D.textContent.trim();D.append(SunIdentity.infoButton(I,()=>{let U=D.textContent.trim(),G=document.body.dataset.family==="planar",C=pc(U,n,G),z=[...D.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(O=>O!==D&&!O.parentNode.parentNode.closest("[hidden]")).map(O=>({title:h(O),...pc(O.textContent.trim(),n,G)})).filter(O=>O.lead);C&&SunIdentity.help({title:h(D),...C,rows:Ih(C.rows,D.parentNode),more:z,link:["Manual de "+(G?"SunPlanar":Dh(n)),d]})}))}}m(),document.addEventListener("sections",m),new MutationObserver(m).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",D=>D.target.classList.add("modified"));let v=document.createElement("div");v.id="history",(r?document.querySelector(".left"):pt("render").parentElement).append(v);function g(D){v.replaceChildren();for(let I of["magic",...D?["planar"]:[],n,...r?[]:["engine"]]){let U=document.createElement("button"),G="read."+I,C=Dh(I)+" "+Wi[I];U.textContent=C+(localStorage.getItem(G)===Wi[I]?"":" \u2022"),U.onclick=()=>{localStorage.setItem(G,Wi[I]),U.textContent=C,u(C,"<p>"+(Wi[I]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+p0[I]+"</p><a href='"+new URL("changelog.html#"+I,e)+"'>Historial completo</a>")},v.append(U)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(D=>D.json()).then(D=>{if(D[n]!==Wi[n]){let I=document.createElement("button");I.textContent="Actualizar a "+D[n],I.onclick=()=>location.reload(),v.append(I)}}).catch(()=>{});let f=document.createElement("a");if(f.textContent="Cuaderno de uso \xB7 PDF",f.href=d+"#pdf",r?pt("outputs").before(f):pt("files").append(f),r)return;let w=D=>pt(D).closest("label");for(let D of["finish","lockD","lockW","tracking","trim","offset","lift"])w(D).hidden=!0;pt("dial").hidden=pt("align").hidden=!0;let _=document.createElement("div");_.className="pair",pt("matrix").querySelector("summary").after(_),_.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),_.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let S=!1,P=!1,T=1;function A(D,I){let U=document.createElement("button");U.className="lock",U.type="button";function G(){let C=I?pt(I).value==="yes":D==="lengthMm"?S:P;U.title=(C?"Desbloquear ":"Bloquear ")+(D==="mx"?"proporciones":w(D).firstChild.textContent),U.setAttribute("aria-label",U.title),U.setAttribute("aria-pressed",C);let z=D==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(C?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):C?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";U.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+z+'"/></svg>'}return U.onclick=C=>{C.preventDefault(),I?pt(I).value=pt(I).value==="yes"?"no":"yes":D==="lengthMm"?S=!S:(P=!P,T=+pt("mx").value/+pt("my").value),G(),I&&pt(I).dispatchEvent(new Event("change",{bubbles:!0}))},pt(D).before(U),G(),G}let F=[A("diam","lockD"),A("width","lockW"),A("lengthMm"),A("mx")];for(let D of["mx","my"])pt(D).addEventListener("change",()=>{P&&(D==="mx"?pt("my").value=Math.round(pt("mx").value/T):pt("mx").value=Math.round(pt("my").value*T))},!0);pt("lengthMm").onchange=()=>{S=!0,F[2]()},pt("ratio").step="any";let X=pt("align").parentElement;pt("matrix").append(X);for(let[D,I]of[["auto","\u2194"],["fit","\u2699"]]){let U=pt(D);U.hidden=!1,U.title=U.textContent,U.setAttribute("aria-label",U.title),U.textContent=I}document.querySelector("aside").prepend(pt("matrix"),pt("sequence"));let b=[pt("matrix"),pt("panel"),document.querySelector("#matrix")];b[2]=[...document.querySelectorAll("aside details")].find(D=>/Mecánica/.test(D.querySelector("summary")?.textContent))||b[0],b.forEach((D,I)=>{for(let U of["pointerenter","pointerleave"])D.addEventListener(U,()=>o.dispatchEvent(new CustomEvent("part",{detail:U==="pointerenter"?I:-1})))}),o.addEventListener("pick",D=>{let I=b[D.detail];I.open=!0,I.scrollIntoView({block:"nearest"}),I.classList.add("lit"),setTimeout(()=>I.classList.remove("lit"),1300)});let M;return{profile(D,I){n=D,d=new URL("guia.html?instrument="+n+(I?"&family=planar":""),e).href,f.href=d+"#pdf",g(I),P=S=!1;for(let U of["diam","ratio","lengthMm"])w(U).hidden=I;w("width").querySelector("button").hidden=I;for(let U of["coupon","fit","auto","reviewLimits"])pt(U).hidden=I;pt("plates").hidden=!I},dimensions(D){if(S){let I=+pt("diam").value,U=(pt("lengthMm").value-.22*I)*100*D.length/(D[0].length*I*.68*.96);if(U<45||U>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");pt("ratio").value=U}},sync(D){F.forEach(I=>I()),pt("resolution").value==="native"&&(pt("mx").value=D.cols,pt("my").value=D.rows),pt("lengthMm").value=D.length.toFixed(5),pt("dimensions").textContent+=" \xB7 Paso "+D.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(D.pitch-D.width).toFixed(3)+" mm \xB7 Inclinaci\xF3n para la fecha "+(+pt("trim").value).toFixed(1).replace(".",",")+"\xB0"},busy(D,I=!0){l.querySelector("button").hidden=!I,clearInterval(M);let U=performance.now();l.hidden=!1;function G(){l.firstChild.textContent=D+" \xB7 "+((performance.now()-U)/1e3).toFixed(1)+" s"}G(),M=setInterval(G,200)},idle(){clearInterval(M),l.hidden=!0}}}if(pt("stage")&&pt("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0310",document.head.append(n);let e=pt("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}mc("ring",new URL("/sunmagic/",location.href))}var Lo=Math.PI/180,{sin:ns,cos:pa,tan:ew,atan2:x0,asin:y0,max:tw,min:nw,abs:iw}=Math;function _0(n){let e=n/864e5-10957.5,t=280.46+.9856474*e,i=(357.528+.9856003*e)*Lo,r=(t+1.915*ns(i)+.02*ns(2*i))*Lo,s=(23.439-4e-7*e)*Lo,o=x0(pa(s)*ns(r),pa(r))/Lo;return{dec:y0(ns(s)*ns(r))/Lo,equation:4*(((t-o+180)%360+360)%360-180)}}var b0=n=>_0(Date.parse(n+"T12:00Z")),on=n=>b0(n).dec;function Do(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*pa(a)-.032077*ns(a)-.014615*pa(2*a)-.040849*ns(2*a)),l=new Date(o+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}function is(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function gc(n,e,t){let i=(n.frames.length-1)/2,r=is(e,i*t),s=n.frames.map((o,a)=>{let[c,l,u]=es(0,e,720+(a-i)*t,720,r).local;return u/l});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var M0={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function w0(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||M0[e]||""}var Nh=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],Uh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function kh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,h=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",h),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function p([v,g,f,w]){if(f<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=v,e.value=(+f).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,l.replaceChildren();let _=w0(v,g,+w);_&&(s.value=_),u.textContent=_?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",h(),a()}if(!o.options.length)for(let v of[...Nh.map(g=>g[0]),"Personalizada"])o.add(new Option(v,v));o.value="Personalizada",o.onchange=v=>{v.stopPropagation();let g=Nh[o.selectedIndex];g&&p(g)};function m(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=c.firstChild;d=v.lastChild,h(),v.onclick=g=>{let f=new DOMPoint(g.clientX,g.clientY).matrixTransform(v.getScreenCTM().inverse());p(["","",Math.max(-90,Math.min(90,90-f.y)),Math.max(-180,Math.min(180,f.x-180))])},i.oninput=()=>{let g=Uh(i.value.trim());if(l.replaceChildren(),g.length<2)return;let f={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(_=>Uh(_[0]).startsWith(g)||f[_[0]]?.startsWith(g)).slice(0,6)){let _=document.createElement("button");_.type="button",_.textContent=w[0]+" \xB7 "+w[1],_.onclick=()=>p(w),l.append(_)}}}if(typeof coast<"u"&&typeof cities<"u")m();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{m(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return h}function vc(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function c(p,m){let v=p+","+m;return o.has(v)||(o.set(v,r.length),r.push([p,m,0],[p,m,t])),o.get(v)}let l=n[e],u=(p,m)=>p-m,d=[...new Set([0,n.height,...l.flatMap(p=>[p.y,p.y+p.h]),...i])].sort(u),h=d.map(p=>[0,...l.filter(m=>m.y<=p&&m.y+m.h>=p).flatMap(m=>[m.x,m.x+m.w]),n.length].sort(u));for(let p=1;p<d.length;p++){let m=d[p-1],v=d[p],g=[0,...l.filter(f=>f.y<=m&&f.y+f.h>=v).flatMap(f=>[f.x,f.x+f.w]),n.length].sort(u);for(let f=0;f<g.length;f+=2){let w=g[f],_=g[f+1],S=A=>h[A].filter(F=>F>=w&&F<=_).map(F=>c(F,d[A])),P=[...S(p-1),...S(p).reverse()],T=c((w+_)/2,(m+v)/2);P.forEach((A,F)=>{let X=P[(F+1)%P.length];s.push([X,A,T],[A+1,X+1,T+1]),a.delete(X+","+A)||a.set(A+","+X,[A,X])})}}for(let[p,m]of a.values())s.push([p,m,m+1],[p,m+1,p+1]);return{vertices:r,faces:s}}function Di({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,c]=s.map(p=>n[p]),l=a.map((p,m)=>p-o[m]),u=c.map((p,m)=>p-o[m]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],h=Math.hypot(...d);if(!h)throw Error("Tri\xE1ngulo degenerado");for(let p of[...d.map(m=>m/h),...o,...a,...c])i.setFloat32(r,p,!0),r+=4;r+=2}return t}function rs({vertices:n,faces:e}){let t=[];function i(S){let P="#"+(t.length+1);return t.push(P+"="+S+";"),P}let r=n.map(S=>i("CARTESIAN_POINT('',("+S.map(P=>P.toFixed(8)).join(",")+"))")),s=e.map(S=>{let P=i("POLY_LOOP('',("+S.map(C=>r[C]).join(",")+"))"),T=i("FACE_OUTER_BOUND('',"+P+",.T.)"),[A,F,X]=S.map(C=>n[C]),b=F.map((C,z)=>C-A[z]),M=X.map((C,z)=>C-A[z]),D=[b[1]*M[2]-b[2]*M[1],b[2]*M[0]-b[0]*M[2],b[0]*M[1]-b[1]*M[0]],I=C=>i("DIRECTION('',("+C.map(z=>(z/Math.hypot(...C)).toFixed(10)).join(",")+"))"),U=i("AXIS2_PLACEMENT_3D('',"+r[S[0]]+","+I(D)+","+I(b)+")"),G=i("PLANE('',"+U+")");return i("FACE_SURFACE('',("+T+"),"+G+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),h=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),p=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+p+")");let m=i("PRODUCT_CONTEXT('',"+p+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+m+"))"),g=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),f=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+p+",'design')"),w=i("PRODUCT_DEFINITION('','',"+g+","+f+")"),_=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+_+","+h+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var Fh=[2,4,6,9];function nr(n){let e=n.planar?Math.max(2*n.radius,n.length/2):2*n.radius,t=n.planar?200:100;return e<=t+1e-6?1:Fh.find(i=>e/i<=t+1e-6)||Fh.at(-1)}var S0=["radius","length","width","slot","pitch","axial","separation","thickness","height","bend"];function Ls(n,e){let{cols:t,rows:i,planar:r,curved:s,edge:o,arc:a}=n,c={cols:t,rows:i,planar:r,curved:s,edge:o,arc:a};for(let l of S0)Number.isFinite(n[l])&&(c[l]=n[l]/e);return c}function Bh(n,e){let t=n.profile&&{...n.profile,width:n.profile.width/e,rows:n.profile.rows.map(i=>i.map(r=>r/e))};return{...n,r:n.r/e,thick:n.thick/e,x:n.x/e,y:n.y/e,z:n.z/e,profile:t}}function zh(n,e){if(!n||e===1)return n;let t=s=>+(s*e).toFixed(3),i=n.art,r={};for(let[s,o]of Object.entries(i.layers))r[s]=o.map(a=>Array.isArray(a)?a.map(c=>c.map(t)):{...a,x:t(a.x),y:t(a.y),f:a.f*e});return{...n,r:n.r*e,profile:{...n.profile,width:t(n.profile.width),rows:n.profile.rows.map(s=>s.map(t))},art:{...i,layers:r,w:t(i.w),h:i.h*e,stroke:i.stroke*e,font:i.font*e}}}function Vh(n,e){let t=i=>i.map(r=>r*e);return{...n,by:e,B:n.B*e,H:n.H*e,y:n.y*e,foot:n.foot*e,gap:n.gap*e,center:t(n.center),...n.mounts&&{mounts:n.mounts.map(t)},...n.arms&&{arms:n.arms.map(t)},parts:n.parts.map(i=>({...i,volume:i.volume*e**3,note:Sr(i.note,e),mesh:{...i.mesh,vertices:i.mesh.vertices.map(t)}}))}}var E0={4:"0,7",3:"0,5",8:"1,25",6:"1",16:"2",12:"1,75",24:"3",18:"2,5",36:"4",27:"3"},A0={2:13,4:24,6:36,9:55};function Sr(n,e){return e===1||!n?n:String(n).replace(/entre caras 7\b/,"entre caras ").replace(/M([34]) × 0,[57]/g,(t,i)=>""+i*e+"").replace(/(?<![\d.,\u0002])\d+(?:[.,]\d+)?(?![\d]|[.,]\d|\s?°|\sy\s90|\sgrados)/g,(t,i)=>{if(!i&&/^\d+\.\s/.test(n))return t;let r=Math.min(2,(t.split(/[.,]/)[1]||"").length),s=(t.replace(",",".")*e).toFixed(r),o=s.includes(".")?s.replace(/\.?0+$/,""):s;return t.includes(",")?o.replace(".",","):o}).replace(/\u0002(\d+)\u0003/g,(t,i)=>"M"+i+" \xD7 "+E0[i]).replace("",A0[e])}var T0={post:200,clearance:.5,wall:8,lift:120,radius:400,maxSpan:600,margin:25};function xc(n,e){for(let[t,i]of Object.entries(T0))n(t)&&(n(t).max=i*e);for(let t of["rx","ry","rz"])n(t)&&([n(t).min,n(t).max]=[-120*e,120*e])}function Hh(n,e){for(let t of["post","clearance","wall","lift"])n(t)&&(n(t).value=+(n(t).value*e).toFixed(4))}var Oh=250,C0=n=>n<10?n.toFixed(1).replace(".",","):String(Math.round(n));function Gh(n,e){let t=e.filter(([,s])=>Math.max(...s)>Oh).length,[i,r]=e.reduce((s,o)=>Math.max(...o[1])>Math.max(...s[1])?o:s);return"Pesa unos "+C0(n/1e3)+" kg con los materiales propuestos. "+(t?(t===1?"Una pieza pasa":t+" piezas pasan")+" de "+Oh+" mm de lado. ":"")+"La mayor es "+i+": "+r.map(s=>Math.round(s)).join(" \xD7 ")+" mm. El kit la da entera."}var{sin:os,cos:as,asin:ma,atan2:R0,hypot:yc,sqrt:ss,abs:qi,min:Ti,max:Cn,PI:_c}=Math,bc=_c/180,qh=80*bc,Ds={wall:1.2,cover:.8,lip:1},Xh=([,n,e])=>R0(e,n),ga=n=>ma(Cn(-1,Ti(1,n)));function Wh(n,e,t,i,r){let s=Xh(e),o=e[0]/yc(e[1],e[2]),a=[t,t+r].map(m=>[m*os(n.lo-s),m*os(n.hi-s)]),c=Cn(...a.map(m=>m[0])),l=Ti(...a.map(m=>m[1])),u=l-c;if(as(n.phi-s)<as(qh)||Cn(qi(c),qi(l))>=t)return{clear:0};let d=(m,v)=>.0047*(ss(v*v-m*m)-ss(t*t-m*m))/ss(v*v-m*m),h=[],p=[];for(let m of[c,l])for(let v of[t+i,t+i+r]){h.push(s+ga(m/v)-d(m,v),s+ga(m/v)+d(m,v));for(let g of[t,t+r])p.push(o*(ss(v*v-m*m)-ss(g*g-m*m)))}for(let m of[c,l])for(let v of[t-Ds.cover,t+i+r+Ds.cover])h.push(s+ga(m/v));return{rail:Cn(...h.map(qi)),clear:Cn(0,u)/Ti(...a.map(m=>m[1]-m[0])),lo:Ti(...h.slice(0,8)),hi:Cn(...h.slice(0,8)),l:Ti(...p),r:Cn(...p)}}function P0(n,e,t,i,r,s,o){let a=n.width/2,c=n.rows*o/2,l=c/os(s/2*bc),u=Array.from({length:n.rows},(m,v)=>{let g=(v-(n.rows-1)/2)*o,f={z:g,phi:ma(g/l)},w=a;for(let _=0;_<4;_++){f.lo=ma((g-w)/l),f.hi=ma((g+w)/l);let S=e.vectors.map(T=>Wh(f,T.local,l,t,i)).filter(T=>T.clear>0).sort((T,A)=>T.lo-A.lo),P=0;for(let T=1;T<S.length;T++){let[A,F]=[S[T-1],S[T]];(F.lo-A.lo)*(l+t)>n.width/2&&(P=Cn(P,n.width/3-(F.lo-A.hi)*(l+t)))}if(P<1e-4||w<=a*.6)break;w=Cn(a*.6,w-P/2*as(f.phi))}return f}),d=1/0,h=0,p=0;for(let[m,v]of u.entries()){v.beams=e.vectors.map((f,w)=>{let _=Wh(v,f.local,l,t,i);return _.lost=_.clear<.5,_.lit=n.frames[w][m].some(Boolean),_});let g=v.beams.filter(f=>f.clear>0);if(v.from=Ti(v.phi,...g.map(f=>f.lo)),v.to=Cn(v.phi,...g.map(f=>f.hi)),p=Cn(p,...g.map(f=>Cn(qi(f.l),qi(f.r)))),h=Cn(h,qi(v.lo),qi(v.hi),...g.map(f=>f.rail)),m){let f=u[m-1];d=Ti(d,(v.from-f.to)*(l+t),(v.lo-f.hi)*l)}}return{R:l,rows:u,room:d,side:p,edge:h+(Ds.lip+r)/l}}var va=[90,80,70,60,50,40,30,20];function I0(n,e,t,i,r,s){let o;for(let a of va)try{let c=Mc({...n,columns:n.columns.map(l=>({...l})),cells:n.cells.map(l=>({...l}))},e,t,i,r,a,s);if(a===va.at(-1)||!c.missed.length)return Object.assign(n,c)}catch(c){o=c}throw o}function Mc(n,e,t,i,r,s,o=0){if(s==="auto")return I0(n,e,t,i,r,o);let a=+s,c=Cn(.4*xa(t),r),l=n.width/2;if(!(a>=10&&a<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,U]}of e.vectors)if(U<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let U of e.slots)if(Math.tan((U.duration||0)*_c/1440)*t>l)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let u=U=>P0(n,e,t,i,c,a,U),d=n.width+c,h=d;for(;u(h).room<c;)if(d=h,h*=1.3,h*n.rows>1e3)throw Error("Las l\xE1minas superar\xEDan 1 m. Reduce separaci\xF3n, matriz, arco o intervalo.");if(h>d)for(let U=0;U<24;U++){let G=(d+h)/2;u(G).room<c?d=G:h=G}let p=h,{R:m,rows:v,side:g,edge:f}=u(p);if(f>qh)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let w=2*g+c,_=wc(n,o,w,p),S=_+w,P=n.cols*S+4,T={front:m+i/2,back:m+t+i/2},A={front:2*f*T.front,back:2*f*T.back},F=2*(m+t+i)*os(f);if(Cn(P,...Object.values(A))>1e3)throw Error("Las l\xE1minas superar\xEDan 1 m. Reduce separaci\xF3n, matriz, arco o intervalo.");let X=[],b=[],M=new Map;Object.assign(n,{planar:!0,curved:!0,arc:a,bend:m,edge:f,rowsAt:v,fold:T,spans:A,axial:S,pitch:p,length:P,height:F,radius:F/2,slot:_,separation:t,thickness:i,front:X,back:b,merged:0,web:c});let D=Sc(n,Ec(n)),I=(U,G,C,z,O)=>({x:G+P/2,y:(C+f)*T[U],w:z,h:(O-C)*T[U]});for(let U of n.cells){let G=Math.floor(U.id/n.cols),C=v[G],z=U.x=(U.col-(n.cols-1)/2)*S;if(U.z=C.z,U.phi=C.phi,U.y=m*(as(C.phi)-1),n.columns[U.col].x=z,U.windows=[],n.block!==U.id){for(let[O,se]of C.beams.entries())if(n.frames[O][G][U.col]){if(se.lost){M.set(O,(M.get(O)||0)+1);continue}for(let[fe,[ce,H]]of D.entries()){let j=z+se.l+ce,W=z+se.r+H,{lo:K,hi:te}=se;for(let ae=0;ae<U.windows.length;){let le=U.windows[ae];if(le.l>W+1e-6||j>le.r+1e-6||le.lo>te+1e-8||K>le.hi+1e-8){ae++;continue}j=Ti(j,le.l),W=Cn(W,le.r),K=Ti(K,le.lo),te=Cn(te,le.hi),U.windows.splice(ae,1),fe||n.merged++,ae=0}U.windows.push({l:j,r:W,lo:K,hi:te})}}if(U.windows.length){X.push(I("front",z-_/2,C.lo,_,C.hi));for(let O of U.windows){b.push(I("back",O.l,O.lo,O.r-O.l,O.hi));for(let se of U.windows)O!==se&&(n.web=Ti(n.web,yc(Cn(0,O.l-se.r,se.l-O.r),Cn(0,O.lo-se.hi,se.lo-O.hi)*(m+t))))}}}}if(n.reach=Ti(...v.flatMap(U=>U.beams.filter(G=>G.lit).map(G=>G.clear))),n.missed=[...M].map(([U,G])=>({k:U,cells:G})).sort((U,G)=>U.k-G.k),!X.length)throw Error(M.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(b.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function jh(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(qi(i)>n.slot/2||qi(r)>c)return{open:!1,end:0};let u=Xh(t),d=yc(t[1],t[2]),h=(l.lo+l.hi)/2,p=h+(l.hi-l.lo)/2*r/c;if(as(p-u)<=0)return{open:!1,end:0};let m=s*os(p-u),v=ss(s*s-m*m),g=P=>{let T=ss(P*P-m*m)-v;return{phi:u+ga(m/P),x:e.x+i+T*t[0]/d,end:T*t[1]/d}},f=g(s+a);if(f.phi<l.lo-1e-12||f.phi>l.hi+1e-12||qi(f.x-e.x)>n.slot/2)return{open:!1,end:0};let w=g(s+o),_=g(s+o+a),S=Math.round(w.x/n.axial+(n.cols-1)/2);if(S>=0&&S<n.cols){for(let P=0;P<n.rows;P++)if(!(w.phi<n.rowsAt[P].from-.2||w.phi>n.rowsAt[P].to+.2)){for(let T of n.cells[P*n.cols+S].windows)if([w,_].every(A=>A.x>=T.l-1e-9&&A.x<=T.r+1e-9&&A.phi>=T.lo-1e-12&&A.phi<=T.hi+1e-12))return{open:!0,end:_.end}}}return{open:!1,end:w.end}}var Yh=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*bc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function $h(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*as(s)-n.bend,o*os(s)]}function Zh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=Ti(_c/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*as(o)-n.bend,hi:s-n.bend,half:s*os(o)}}var L0=.4,D0=2.4,xa=n=>Math.max(1,n/40);function wc(n,e,t,i){return e?Math.max(n.width,Math.min(i,(e-4)/n.cols)-t):n.width}function Sc(n,e){let t=xa(n.separation),i=L0*t,r=2*Math.floor(n.slot/(D0*t)/2)+1;for(;r>1&&r*e>4500;)r-=2;let s=(n.slot-(r-1)*i)/r;return n.sample=r>1?(r-1)/2*(s+i):n.slot*.32,Array.from({length:r},(o,a)=>{let c=-n.slot/2+a*(s+i);return[c,c+s]})}var Ec=n=>n.frames.reduce((e,t)=>e+t.flat().filter(Boolean).length,0);function Jh(n,e,t,i,r,s="flat",o="auto",a=0){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return Mc(n,e,t,i,r,o,a);let c=e.vectors.map(({local:[P,T,A]},F)=>{if(T<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[F].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[P/T,A/T]}),l=n.width/2,u=Math.max(.4*xa(t),r),d=P=>2*(l+Math.max(...c.map(T=>Math.abs(T[P])))*(t+i))+u,h=d(1),p=wc(n,a,d(0)-n.width,h),m=d(0)-n.width+p,v=n.rows*h+4,g=n.cols*m+4;if(Math.max(g,v)>1e3)throw Error("Las l\xE1minas superar\xEDan 1 m. Reduce separaci\xF3n, matriz o intervalo.");let f=[],w=[];Object.assign(n,{planar:!0,axial:m,pitch:h,length:g,height:v,radius:v/2,slot:p,separation:t,thickness:i,front:f,back:w,merged:0,web:u});let _=Sc(n,Ec(n)),S=(P,T,A,F)=>({x:P+g/2,y:T+v/2,w:A,h:F});for(let P of n.cells){let T=P.x=(P.col-(n.cols-1)/2)*m,A=P.z=(Math.floor(P.id/n.cols)-(n.rows-1)/2)*h;if(n.columns[P.col].x=T,P.windows=[],n.block===P.id)continue;let F=Math.floor(P.id/n.cols);for(let[X,[b,M]]of c.entries()){if(!n.frames[X][F][P.col])continue;let D=t+i/2;for(let[I,[U,G]]of _.entries()){let C=T+D*b+U-Math.abs(b)*i/2,z=T+D*b+G+Math.abs(b)*i/2,O=A+D*M-l-Math.abs(M)*i/2,se=A+D*M+l+Math.abs(M)*i/2;for(let fe=0;fe<P.windows.length;){let ce=P.windows[fe];if(ce.l>z+1e-6||C>ce.r+1e-6||ce.lo>se+1e-6||O>ce.hi+1e-6){fe++;continue}C=Math.min(C,ce.l),z=Math.max(z,ce.r),O=Math.min(O,ce.lo),se=Math.max(se,ce.hi),P.windows.splice(fe,1),I||n.merged++,fe=0}P.windows.push({l:C,r:z,lo:O,hi:se})}}if(P.windows.length){f.push(S(T-p/2,A-l,p,n.width));for(let X of P.windows){w.push(S(X.l,X.lo,X.r-X.l,X.hi-X.lo));for(let b of P.windows)X!==b&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,X.l-b.r,b.l-X.r),Math.max(0,X.lo-b.hi,b.lo-X.hi))))}}}if(!f.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(w.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function Er(n,e,t,i=0,r=0){if(!n.planar)return hc(n,e,t,i,r);if(n.curved)return jh(n,e,t,i,r);let[s,o,a]=t,c=n.thickness,l=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(i+u*c))>n.slot/2||Math.max(Math.abs(r),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let h=e.x+i+u*l,p=e.z+r+d*l,m=Math.round(h/n.axial+(n.cols-1)/2),v=Math.round(p/n.pitch+(n.rows-1)/2),g=m<0||m>=n.cols?[]:n.cells[v*n.cols+m]?.windows||[];for(let f of g)if(h>=f.l&&h<=f.r&&p>=f.lo&&p<=f.hi&&h+c*u>=f.l&&h+c*u<=f.r&&p+c*d>=f.lo&&p+c*d<=f.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function xi(n,e,t,i=!0){if(!n.planar)return Th(n,e,t,i);let r=ts(e.local,i?7:1),s=n.width*.32,o=n.sample,a=i?[[0,0],[o,s],[-o,s],[o,-s],[-o,-s]]:[[0,0]],c=n.frames[t]?.flat()||[],l=0,u=0,d=0,h=0,p=0;return{flux:n.cells.map(v=>{let g=0;if(e.alt>0)for(let w of r)for(let[_,S]of a)Er(n,v,w,_,S).open&&g++;let f=g/(r.length*a.length);return c[v.id]?(l++,u+=f,f<.25&&p++):(d=Math.max(d,f),f>=.25&&h++),f}),signal:u/(l||1),leak:d,ghosts:h,lost:p}}var Kh=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function ya(n,e){if(!n.curved)return vc(n,e,n.thickness);let t=vc(Kh(n,e),e,n.thickness,Yh(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=$h(n,e,i);return[o,s,r+n.length/2]})}}function _a(n,e){let t=Kh(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g data-capa="corte" fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var Ge=n=>document.getElementById(n),wt=n=>Ge(n).value,vn=n=>+wt(n),No=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",Ci=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',ba=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function Ma(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let c=(a-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([h,p])=>Math.hypot(c-h,l-p)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function Qh(){let n=(e,t)=>Ge(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+Ci("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+No("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+Ci("mx","Columnas",24,2,128,1)+Ci("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",No("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ge("trim").closest("label").insertAdjacentHTML("afterend",No("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details data-section="comparar"><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function ef(n,e){Ge("resolution").onchange=()=>{wt("resolution").includes("\xD7")&&([Ge("mx").value,Ge("my").value]=wt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||wt("lockW")==="yes"||wt("resolution")!=="native"&&(Ge("width").value=Math.max(.05,Math.min(vn("width"),vn("diam")*.42/vn("my"))).toFixed(3))}for(let i of["mx","my"])Ge(i).onchange=()=>{Ge("resolution").value="Personalizada",t()};return Ge("trim").onchange=()=>Ge("tracking").value="manual",Ge("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=Ge("yearMap").getContext("2d"),c=wt("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=on(c+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),l.forEach((h,p)=>{let m=s(h,d),v=o(h,d),g=tr(m,xi(i,m,v,!1),!0);a.fillStyle=m.alt<=0?"#445255":g==="clear"?"#56be94":g==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*p/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},Ge("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let c=0,l=0,u=on(wt("date")),d=i.seasonal?[720]:o;for(let p of d){let m=s(p,u),v=xi(i,m,a(p,u),!1);l+=v.signal-v.leak,c+=tr(m,v,!0)==="clear"}let h=document.createElement("p");h.textContent=wt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",Ge("compareRows").prepend(h),Ge("compareRows").children.length>2&&Ge("compareRows").lastChild.remove()},kh({root:Ge("city").closest("details"),lat:Ge("lat"),lon:Ge("lon"),name:Ge("locality"),elev:Ge("elev"),zone:Ge("zone"),select:Ge("city"),commit:()=>e(!1)}),()=>{Ge("lat").dispatchEvent(new Event("input")),Ge("programHint").textContent=wt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Ra=yh(af(),1),xt=n=>document.getElementById(n),ji=n=>JSON.parse(JSON.stringify(n)),Uo=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Ca=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},cf=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function ir(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:Ca(r.hour),delta:on(r.date)}})}let e=+n.n,t=Ca(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:on(n.date)}))}function Pa(n,e){let t=ir(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):Ca(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),o=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:is(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:c,delta:l})=>es(e,l,c,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function uf(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function df(n,e){Ah(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var lf=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function hf(n,e,t,i,r,s){let o=xt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${lf([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${lf([5,10,15,20,30,60].map(H=>[H,H+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label class="stack">Tipograf\xEDa<select id="seqFont">${xt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((H,j)=>'<button data-pen="'+j+'">'+H+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((H,j)=>'<option value="'+j+'">'+H+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json" aria-label="Abrir secuencia JSON"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,h=[],p=new Set,m=60,v,g=[],f=[],w=1,_=!1,S="sunmagic.sequences",P=0,T="sunmagic.draft."+n;function A(H){xt("pending").textContent=H}function F(){_=!0;try{sessionStorage.setItem(T,JSON.stringify(l))}catch{}A("Cambios pendientes de aplicar")}function X(){for(let[j,W]of Object.entries(c))xt(j).value=l[W];let H=l.kind==="point";xt("seriesFields").hidden=H,xt("points").hidden=xt("addPoint").hidden=!H,xt("contentKind").closest("label").hidden=H,xt("preset").closest("label").hidden=l.type!=="clock",xt("points").replaceChildren(),H&&l.points.forEach((j,W)=>{let K=document.createElement("div");K.className="eventRow",K.innerHTML='<button title="Seleccionar">'+(W+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[te,ae,le]=K.querySelectorAll("button");te.onclick=()=>D(W),K.querySelectorAll("input").forEach((Se,Re)=>{let Ie=["date","hour","duration"][Re];Se.value=j[Ie],Se.onchange=()=>{j[Ie]=Re===2?+Se.value:Se.value,u=W,F(),I()}});function Ee(Se){if(!Se&&l.points.length===1||Se===2&&l.points.length>=97)return;let Re=l.points.map((V,at)=>l.texts?.[at]);Re.splice(W,1,...Array(Se).fill(Re[W])),l.texts=Object.fromEntries(Re.map((V,at)=>[at,V]).filter(V=>V[1]));let Ie=l.points.map((V,at)=>l.art[at]||h[at]);Ie.splice(W,1,...Array(Se).fill(Ie[W])),l.points.splice(W,1,...Array.from({length:Se},()=>ji(j))),l.art=Object.fromEntries(Ie.map((V,at)=>[at,V]).filter(V=>V[1])),F(),X(),I()}ae.onclick=()=>Ee(2),le.onclick=()=>Ee(0),xt("points").append(K)}),H&&xt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b(H,j){let W=H.getContext("2d");W.fillStyle="#101b20",W.fillRect(0,0,H.width,H.height),W.fillStyle="#f1c783";let K=H.width/j[0].length,te=H.height/j.length;j.forEach((ae,le)=>ae.forEach((Ee,Se)=>{W.fillStyle=Ee?"#f1c783":"#213537",W.fillRect(K*Se,te*le,K*.92,te*.92)}))}function M(){if(!h.length)return;let H=h[u],j=ir(l)[u];b(xt("frame"),H),xt("frameLabel").textContent=u+1+" / "+h.length+" \xB7 "+j.date+" \xB7 "+Uo(j.t)+" \xB7 "+H[0].length+" \xD7 "+H.length+" \xB7 Declinaci\xF3n de dise\xF1o "+j.delta.toFixed(2)+"\xB0",[...xt("timeline").children].forEach((W,K)=>{if(W.setAttribute("aria-pressed",K===u||p.has(K)),K===u){b(W.firstChild,H);let te=xt("timeline");te.scrollLeft+=W.getBoundingClientRect().left-te.getBoundingClientRect().left-(te.clientWidth-W.offsetWidth)/2}})}function D(H,j=!0){h.length&&(u=(H+h.length)%h.length,M(),j&&i(ir(l)[u]))}function I(){try{let{slots:H,vectors:j}=Pa(l,+xt("lat").value);h=e(l),u=Math.min(u,h.length-1),xt("rangeInfo").textContent=Uo(H[0].t)+" \u2013 "+Uo(H[H.length-1].t)+" \xB7 "+H.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),j.some(W=>W.alt<=0)&&(xt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&H.some((W,K)=>H.slice(0,K).some(te=>Math.hypot(W.delta-te.delta,(W.t-te.t)/4)<.53))&&(xt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),xt("timeline").replaceChildren(),h.forEach((W,K)=>{let te=document.createElement("button"),ae=document.createElement("canvas");ae.width=100,ae.height=64,b(ae,W),te.append(ae,Uo(H[K].t)),te.onclick=le=>{le.ctrlKey||le.shiftKey||le.metaKey?p.has(K)?p.delete(K):p.add(K):p.clear(),D(K)},xt("timeline").append(te)}),M()}catch(H){h=[],A(H.message)}}function U(H,j=!1){if(G(),l=ji(H),_=!1,g=[],f=[],p.clear(),u=0,j||sessionStorage.removeItem(T),j)try{let W=sessionStorage.getItem(T);W&&(l=JSON.parse(W),_=!0)}catch{}X(),A(_?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),I()}a.addEventListener("change",H=>H.stopPropagation());for(let[H,j]of Object.entries(c))xt(H).onchange=()=>{if(l[j]=["step","n"].includes(j)?+xt(H).value:xt(H).value,j==="font")try{let W={...l.art};for(let[K,te]of Object.entries(l.texts||{}))W[K]=s(te,l.font);l.art=W}catch(W){A(W.message);return}["step","center","n","kind","type"].includes(j)&&(l.preset="custom"),j==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),j==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=ji(h)),l.type="custom"),F(),X(),I()};xt("addPoint").onclick=()=>{if(l.points.length>=97)return;let H=l.points[l.points.length-1];l.points.push({...H,hour:Uo((Ca(H.hour)+20)%1440)}),u=l.points.length-1,F(),X(),I()},xt("prev").onclick=()=>D(u-1),xt("next").onclick=()=>D(u+1);function G(){clearInterval(d),d=null,xt("previewPlay").textContent="\u25B6 Vista previa"}xt("previewPlay").onclick=()=>{if(d)return G();d=setInterval(()=>D(u+1,!1),420),xt("previewPlay").textContent="\u2161 Pausa"};for(let H of["grow","shrink"])xt(H).onclick=()=>{xt("timeline").style.setProperty("--thumb",(m=Math.min(150,Math.max(46,m+(H==="grow"?14:-14))))+"px")};function C(){g.push(ji([l.art,l.texts||{}])),g.length>24&&g.shift(),f=[]}let z=xt("frame"),O=xt("paintTools");z.onkeydown=H=>{H.key==="Enter"&&(O.hidden=!1)},z.onpointerdown=H=>{if(!h.length)return;if(G(),O.hidden){O.hidden=!1;return}z.setPointerCapture(H.pointerId),C(),l.texts&&delete l.texts[u];let j=l.art[u]=ji(h[u]);h[u]=j;let W=K=>{let te=z.getBoundingClientRect(),ae=Math.floor(j[0].length*(K.clientX-te.left)/te.width),le=Math.floor(j.length*(K.clientY-te.top)/te.height);j[le]?.[ae]!=null&&(j[le][ae]=w,M(),F())};z.onpointermove=W,z.onlostpointercapture=()=>z.onpointermove=null,W(H)},O.onclick=H=>{if(!H.target.dataset.pen||!h.length)return;let j=+H.target.dataset.pen;if(j<2){w=1-j;for(let W of O.children)W.setAttribute("aria-pressed",W===H.target);return}if(j===8){O.hidden=!0;return}if(j===4){v=ji(h[u]);return}if(j===6||j===7){let W=j===6?g:f,K=j===6?f:g;if(!W.length)return;K.push(ji([l.art,l.texts||{}])),[l.art,l.texts]=W.pop()}else{C();for(let W of new Set([u,...p]))h[W]&&(l.texts&&delete l.texts[W],l.art[W]=j===5&&v?ji(v):h[W].map(K=>K.map(te=>j===2?1-te:j===3?0:te)))}F(),I()};function se(H,j){!h.length||!H.length||(C(),H.slice(0,h.length-u).forEach((W,K)=>{l.art[u+K]=W,l.texts??(l.texts={}),j?l.texts[u+K]=j[K]:delete l.texts[u+K]}),F(),I(),H.length>h.length-u&&A("Se insertaron "+(h.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}xt("putText").onclick=()=>{try{let H=xt("caption").value.split(`
`);se(H.map(j=>s(j,l.font)),H)}catch(H){A(H.message)}},xt("examples").onchange=H=>{if(!H.target.value)return;let j=+H.target.value;j>=10?(xt("caption").value=ba[j-10],xt("putText").click()):se(Array.from({length:j<5?h.length-u:1},(W,K)=>Ma(j<5?"video":"picture",j%5,K/Math.max(1,h.length-u-1)))),H.target.value=""},xt("importMedia").onchange=async H=>{let j=P,W=[...H.target.files];H.target.value="";let K=document.createElement("canvas"),te=K.getContext("2d",{willReadFrequently:!0}),ae=[];if(!h.length)return;K.width=h[0][0].length,K.height=h[0].length;function le(Se){if(j!==P)throw Error();te.fillStyle="#000",te.fillRect(0,0,K.width,K.height),te.drawImage(Se,0,0,K.width,K.height);let Re=te.getImageData(0,0,K.width,K.height).data;ae.push(h[0].map((Ie,V)=>Ie.map((at,ot)=>{let ke=4*(ot+V*K.width);return+(Re[ke]*.3+Re[ke+1]*.59+Re[ke+2]*.11>127)})))}let Ee=h.length-u;try{A("Leyendo archivos\u2026");for(let Se of W){if(ae.length>=Ee)break;if(Se.type==="image/gif"){let Re=(0,Ra.parseGIF)(await Se.arrayBuffer()),Ie=document.createElement("canvas"),V=Ie.getContext("2d");if(Ie.width=Re.lsd.width,Ie.height=Re.lsd.height,Ie.width*Ie.height*Re.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let at of(0,Ra.decompressFrames)(Re,!0)){let{left:ot,top:ke,width:Fe,height:Ve}=at.dims,Ue=document.createElement("canvas");Ue.width=Fe,Ue.height=Ve,Ue.getContext("2d").putImageData(new ImageData(at.patch,Fe,Ve),0,0);let L=at.disposalType===3?V.getImageData(0,0,Ie.width,Ie.height):null;if(V.drawImage(Ue,ot,ke),le(Ie),ae.length>=Ee)break;at.disposalType===2&&V.clearRect(ot,ke,Fe,Ve),L&&V.putImageData(L,0,0)}}else if(Se.type.startsWith("video")){let Re=document.createElement("video"),Ie=URL.createObjectURL(Se);try{await new Promise((at,ot)=>{Re.onloadeddata=at,Re.onerror=ot,Re.src=Ie});let V=Ee-ae.length;for(let at=0;at<V;at++)await new Promise((ot,ke)=>{Re.onseeked=ot,Re.onerror=ke,Re.currentTime=Re.duration*(at+.5)/V}),le(Re)}finally{URL.revokeObjectURL(Ie)}}else{let Re=await createImageBitmap(Se);le(Re),Re.close()}}j===P&&se(ae)}catch(Se){j===P&&A(Se.message||"No se pudo leer el archivo.")}};function fe(H){if(ir(H),!["series","point"].includes(H.kind)||!["clock","custom"].includes(H.type)||!Array.isArray(H.points)||!H.points.length||H.points.length>97)throw Error();if(e(H),!Array.isArray(H.points)||!H.art||!Array.isArray(H.base)||!H.base.length)throw Error("Formato incompatible");U(H),F()}function ce(){let H=JSON.parse(localStorage.getItem(S)||"[]");return xt("stored").replaceChildren(),H.forEach((j,W)=>{let K=document.createElement("button");K.textContent=j.name,K.onclick=()=>fe(j.data),xt("stored").append(K)}),H}xt("storeSeq").onclick=()=>{let H=prompt("Nombre de la secuencia");if(H)try{localStorage.setItem(S,JSON.stringify([{name:H,data:l},...ce().filter(j=>j.name!==H)])),ce()}catch{A("Sin espacio. Exporta el JSON.")}},xt("downloadSeq").onclick=()=>{let H=document.createElement("a");H.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),H.download="secuencia-solar.json",H.click(),setTimeout(()=>URL.revokeObjectURL(H.href),3e3)},xt("loadSeq").onchange=async H=>{try{fe(JSON.parse(await H.target.files[0].text()))}catch{A("Secuencia incompatible.")}H.target.value=""};try{ce()}catch{}return xt("discard").onclick=()=>{G(),sessionStorage.removeItem(T),U(r())},xt("generate").onclick=async()=>{G();let H=P;try{ir(l);let j=JSON.stringify(l);A("Calculando geometr\xEDa\u2026");let W=await t(ji(l));if(H!==P)return;W&&JSON.stringify(l)===j?(_=!1,sessionStorage.removeItem(T),A("Modelo actualizado.")):A("Revisa los cambios pendientes.")}catch(j){A(j.message)}},{recover:U,refresh:I,pause:G,loadDraft:fe,snapshot(){return ir(l),e(l),ji(l)},profile(H){P++,G(),T="sunmagic.draft."+H,v=null,O.hidden=!0}}}var Ns=n=>tr({alt:1},n,!0)==="clear";function ff(n,e,t,i,r,s,o){let a=.68/n,c=a*.96*i/100;if(r>0){let l=Math.max((r+.05)/a,(r+.05)/c);if(e=Math.max(e,o?(t+r)/a:0,l),e>1e3)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function pf(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*o,h=40+Math.floor(u/n.cols)*a;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,h,o*.92,a*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,h,o*.92,a*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/o),h=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/a);if(d<0||h<0||d>=n.cols||h>=n.rows)return;let p=document.getElementById("col");p.value=d+1,document.getElementById("row").value=h+1,p.closest("details").open=!0,i(),p.scrollIntoView({block:"center"})}}function mf(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small><div id="handoverBox"><label>Paso entre horas<select id="handover"><option value="full">Apagado completo</option><option value="partial">Apagado parcial</option><option value="continuous">Continuo</option></select></label><small id="handoverNote"></small></div>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div></div>'),n("viewport").prepend(n("scene"),n("unfold"));for(let o of["plus","minus","reset"])n("lens").append(n(o));SunIdentity.dock(n("views"),n("viewport")),n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var cv=0,gf=1,uv=2;var _p=1,dv=2,cr=3,Or=0,$n=1,Gn=2,kr=0,Zs=1,ll=2,vf=3,xf=4,hv=5,ms=100,fv=101,pv=102,mv=103,gv=104,vv=200,xv=201,yv=202,_v=203,lu=204,cu=205,bv=206,Mv=207,wv=208,Sv=209,Ev=210,Av=211,Tv=212,Cv=213,Rv=214,uu=0,du=1,hu=2,eo=3,fu=4,pu=5,mu=6,gu=7,bp=0,Pv=1,Iv=2,Fr=0,Lv=1,Dv=2,Nv=3,Ed=4,Uv=5,kv=6,Fv=7;var Mp=300,to=301,no=302,vu=303,xu=304,Nl=306,yu=1e3,hr=1001,_u=1002,Pi=1003,Ov=1004;var Ia=1005;var Fi=1006,Cc=1007;var vs=1008;var mr=1009,wp=1010,Sp=1011,Xo=1012,Ad=1013,xs=1014,fr=1015,Qo=1016,Td=1017,Cd=1018,io=1020,Ep=35902,Ap=1021,Tp=1022,Oi=1023,Cp=1024,Rp=1025,Js=1026,ro=1027,Pp=1028,Rd=1029,Ip=1030,Pd=1031;var Id=1033,nl=33776,il=33777,rl=33778,sl=33779,bu=35840,Mu=35841,wu=35842,Su=35843,Eu=36196,Au=37492,Tu=37496,Cu=37808,Ru=37809,Pu=37810,Iu=37811,Lu=37812,Du=37813,Nu=37814,Uu=37815,ku=37816,Fu=37817,Ou=37818,Bu=37819,zu=37820,Vu=37821,ol=36492,Hu=36494,Gu=36495,Lp=36283,Wu=36284,qu=36285,Xu=36286;var cl=2300,ju=2301,Rc=2302,yf=2400,_f=2401,bf=2402;var Bv=3200,zv=3201;var Dp=0,Vv=1,Ur="",ti="srgb",Gr="srgb-linear",Ld="display-p3",Ul="display-p3-linear",ul="linear",an="srgb",dl="rec709",hl="p3";var Us=7680;var Mf=519,Hv=512,Gv=513,Wv=514,Np=515,qv=516,Xv=517,jv=518,Yv=519,wf=35044;var Sf="300 es",pr=2e3,fl=2001,Br=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,Yu=180/Math.PI;function ea(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function ni(n,e,t){return Math.max(e,Math.min(t,n))}function $v(n,e){return(n%e+e)%e}function Ic(n,e,t){return(1-t)*n+t*e}function ko(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ui(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ni(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],m=i[8],v=r[0],g=r[3],f=r[6],w=r[1],_=r[4],S=r[7],P=r[2],T=r[5],A=r[8];return s[0]=o*v+a*w+c*P,s[3]=o*g+a*_+c*T,s[6]=o*f+a*S+c*A,s[1]=l*v+u*w+d*P,s[4]=l*g+u*_+d*T,s[7]=l*f+u*S+d*A,s[2]=h*v+p*w+m*P,s[5]=h*g+p*_+m*T,s[8]=h*f+p*S+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,p=l*s-o*c,m=t*d+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(r*l-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new Lt;function Up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zv(){let n=pl("canvas");return n.style.display="block",n}var Ef={};function al(n){n in Ef||(Ef[n]=!0,console.warn(n))}function Jv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Kv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Af=new Lt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Tf=new Lt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fo={[Gr]:{transfer:ul,primaries:dl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ti]:{transfer:an,primaries:dl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ul]:{transfer:ul,primaries:hl,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Tf),fromReference:n=>n.applyMatrix3(Af)},[Ld]:{transfer:an,primaries:hl,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Tf),fromReference:n=>n.applyMatrix3(Af).convertLinearToSRGB()}},ex=new Set([Gr,Ul]),Zt={enabled:!0,_workingColorSpace:Gr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ex.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Fo[e].toReference,r=Fo[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Fo[n].primaries},getTransfer:function(n){return n===Ur?ul:Fo[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Fo[e].luminanceCoefficients)}};function Ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,$u=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=pl("canvas")),ks.width=e.width,ks.height=e.height;let i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ks(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ks(t[i]/255)*255):t[i]=Ks(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tx=0,ml=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nc(r[o].image)):s.push(Nc(r[o]))}else s=Nc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$u.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nx=0,bi=class n extends Br{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hr,r=hr,s=Fi,o=vs,a=Oi,c=mr,l=n.DEFAULT_ANISOTROPY,u=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=ea(),this.name="",this.source=new ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yu:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case _u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yu:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case _u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=Mp;bi.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],m=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,S=(p+1)/2,P=(f+1)/2,T=(u+h)/4,A=(d+v)/4,F=(m+g)/4;return _>S&&_>P?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=T/i,s=A/i):S>P?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=F/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=A/s,r=F/s),this.set(i,r,s,t),this}let w=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(d-v)/w,this.z=(h-u)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zu=class extends Br{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new bi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gr=class extends Zu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gl=class extends bi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ju=class extends bi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==h||l!==p||u!==m){let g=1-a,f=c*h+l*p+u*m+d*v,w=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let P=Math.sqrt(_),T=Math.atan2(P,f*w);g=Math.sin(g*T)/P,a=Math.sin(a*T)/P}let S=a*w;if(c=c*g+h*S,l=l*g+p*S,u=u*g+m*S,d=d*g+v*S,g===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=P,l*=P,u*=P,d*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*d+c*p-l*h,e[t+1]=c*m+u*h+l*d-a*p,e[t+2]=l*m+u*p+a*h-c*d,e[t+3]=u*m-a*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),h=c(i/2),p=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*p*m,this._y=l*p*d-h*u*m,this._z=l*u*m+h*p*d,this._w=l*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+l*p*m,this._y=l*p*d-h*u*m,this._z=l*u*m-h*p*d,this._w=l*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-l*p*m,this._y=l*p*d+h*u*m,this._z=l*u*m+h*p*d,this._w=l*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-l*p*m,this._y=l*p*d+h*u*m,this._z=l*u*m-h*p*d,this._w=l*u*d+h*p*m;break;case"YZX":this._x=h*u*d+l*p*m,this._y=l*p*d+h*u*m,this._z=l*u*m-h*p*d,this._w=l*u*d-h*p*m;break;case"XZY":this._x=h*u*d-l*p*m,this._y=l*p*d-h*u*m,this._z=l*u*m+h*p*d,this._w=l*u*d+h*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ni(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uc.copy(this).projectOnVector(e),this.sub(Uc)}reflect(e){return this.sub(Uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ni(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new Q,Cf=new zr,Ii=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),Da.subVectors(this.max,Oo),Fs.subVectors(e.a,Oo),Os.subVectors(e.b,Oo),Bs.subVectors(e.c,Oo),Rr.subVectors(Os,Fs),Pr.subVectors(Bs,Os),ls.subVectors(Fs,Bs);let t=[0,-Rr.z,Rr.y,0,-Pr.z,Pr.y,0,-ls.z,ls.y,Rr.z,0,-Rr.x,Pr.z,0,-Pr.x,ls.z,0,-ls.x,-Rr.y,Rr.x,0,-Pr.y,Pr.x,0,-ls.y,ls.x,0];return!kc(t,Fs,Os,Bs,Da)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,Fs,Os,Bs,Da))?!1:(Na.crossVectors(Rr,Pr),t=[Na.x,Na.y,Na.z],kc(t,Fs,Os,Bs,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},rr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ni=new Q,La=new Ii,Fs=new Q,Os=new Q,Bs=new Q,Rr=new Q,Pr=new Q,ls=new Q,Oo=new Q,Da=new Q,Na=new Q,cs=new Q;function kc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){cs.fromArray(n,s);let a=r.x*Math.abs(cs.x)+r.y*Math.abs(cs.y)+r.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),u=i.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ix=new Ii,Bo=new Q,Fc=new Q,so=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ix.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Bo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Fc)),this.expandByPoint(Bo.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},sr=new Q,Oc=new Q,Ua=new Q,Ir=new Q,Bc=new Q,ka=new Q,zc=new Q,jo=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Oc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(Oc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ua),a=Ir.dot(this.direction),c=-Ir.dot(Ua),l=Ir.lengthSq(),u=Math.abs(1-o*o),d,h,p,m;if(u>0)if(d=o*c-a,h=o*a-c,m=s*u,d>=0)if(h>=-m)if(h<=m){let v=1/u;d*=v,h*=v,p=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Oc).addScaledVector(Ua,h),p}intersectSphere(e,t){sr.subVectors(e.center,this.origin);let i=sr.dot(this.direction),r=sr.dot(sr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,s){Bc.subVectors(t,e),ka.subVectors(i,e),zc.crossVectors(Bc,ka);let o=this.direction.dot(zc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ir.subVectors(this.origin,e);let c=a*this.direction.dot(ka.crossVectors(Ir,ka));if(c<0)return null;let l=a*this.direction.dot(Bc.cross(Ir));if(l<0||c+l>o)return null;let u=-a*Ir.dot(zc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,h,p,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,h,p,m,v,g)}set(e,t,i,r,s,o,a,c,l,u,d,h,p,m,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*d,m=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,p=c*d,m=l*u,v=l*d;t[0]=h+v*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,p=c*d,m=l*u,v=l*d;t[0]=h-v*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,p=o*d,m=a*u,v=a*d;t[0]=c*u,t[4]=m*l-p,t[8]=h*l+v,t[1]=c*d,t[5]=v*l+h,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,p=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-h*d,t[8]=m*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*d+m,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*c,p=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=o*u,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,sx)}lookAt(e,t,i){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Lr.crossVectors(i,yi),Lr.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Lr.crossVectors(i,yi)),Lr.normalize(),Fa.crossVectors(yi,Lr),r[0]=Lr.x,r[4]=Fa.x,r[8]=yi.x,r[1]=Lr.y,r[5]=Fa.y,r[9]=yi.y,r[2]=Lr.z,r[6]=Fa.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],m=i[2],v=i[6],g=i[10],f=i[14],w=i[3],_=i[7],S=i[11],P=i[15],T=r[0],A=r[4],F=r[8],X=r[12],b=r[1],M=r[5],D=r[9],I=r[13],U=r[2],G=r[6],C=r[10],z=r[14],O=r[3],se=r[7],fe=r[11],ce=r[15];return s[0]=o*T+a*b+c*U+l*O,s[4]=o*A+a*M+c*G+l*se,s[8]=o*F+a*D+c*C+l*fe,s[12]=o*X+a*I+c*z+l*ce,s[1]=u*T+d*b+h*U+p*O,s[5]=u*A+d*M+h*G+p*se,s[9]=u*F+d*D+h*C+p*fe,s[13]=u*X+d*I+h*z+p*ce,s[2]=m*T+v*b+g*U+f*O,s[6]=m*A+v*M+g*G+f*se,s[10]=m*F+v*D+g*C+f*fe,s[14]=m*X+v*I+g*z+f*ce,s[3]=w*T+_*b+S*U+P*O,s[7]=w*A+_*M+S*G+P*se,s[11]=w*F+_*D+S*C+P*fe,s[15]=w*X+_*I+S*z+P*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],m=e[3],v=e[7],g=e[11],f=e[15];return m*(+s*c*d-r*l*d-s*a*h+i*l*h+r*a*p-i*c*p)+v*(+t*c*p-t*l*h+s*o*h-r*o*p+r*l*u-s*c*u)+g*(+t*l*d-t*a*p-s*o*d+i*o*p+s*a*u-i*l*u)+f*(-r*a*u-t*c*d+t*a*h+r*o*d-i*o*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],m=e[12],v=e[13],g=e[14],f=e[15],w=d*g*l-v*h*l+v*c*p-a*g*p-d*c*f+a*h*f,_=m*h*l-u*g*l-m*c*p+o*g*p+u*c*f-o*h*f,S=u*v*l-m*d*l+m*a*p-o*v*p-u*a*f+o*d*f,P=m*d*c-u*v*c-m*a*h+o*v*h+u*a*g-o*d*g,T=t*w+i*_+r*S+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=w*A,e[1]=(v*h*s-d*g*s-v*r*p+i*g*p+d*r*f-i*h*f)*A,e[2]=(a*g*s-v*c*s+v*r*l-i*g*l-a*r*f+i*c*f)*A,e[3]=(d*c*s-a*h*s-d*r*l+i*h*l+a*r*p-i*c*p)*A,e[4]=_*A,e[5]=(u*g*s-m*h*s+m*r*p-t*g*p-u*r*f+t*h*f)*A,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*f-t*c*f)*A,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*p+t*c*p)*A,e[8]=S*A,e[9]=(m*d*s-u*v*s-m*i*p+t*v*p+u*i*f-t*d*f)*A,e[10]=(o*v*s-m*a*s+m*i*l-t*v*l-o*i*f+t*a*f)*A,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*p-t*a*p)*A,e[12]=P*A,e[13]=(u*v*r-m*d*r+m*i*h-t*v*h-u*i*g+t*d*g)*A,e[14]=(m*a*r-o*v*r-m*i*c+t*v*c+o*i*g-t*a*g)*A,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*h+t*a*h)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,p=s*u,m=s*d,v=o*u,g=o*d,f=a*d,w=c*l,_=c*u,S=c*d,P=i.x,T=i.y,A=i.z;return r[0]=(1-(v+f))*P,r[1]=(p+S)*P,r[2]=(m-_)*P,r[3]=0,r[4]=(p-S)*T,r[5]=(1-(h+f))*T,r[6]=(g+w)*T,r[7]=0,r[8]=(m+_)*A,r[9]=(g-w)*A,r[10]=(1-(h+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=zs.set(r[0],r[1],r[2]).length(),o=zs.set(r[4],r[5],r[6]).length(),a=zs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ui.copy(this);let l=1/s,u=1/o,d=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=pr){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),p,m;if(a===pr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===fl)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=pr){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(o-s),h=(t+e)*l,p=(i+r)*u,m,v;if(a===pr)m=(o+s)*d,v=-2*d;else if(a===fl)m=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zs=new Q,Ui=new tn,rx=new Q(0,0,0),sx=new Q(1,1,1),Lr=new Q,Fa=new Q,yi=new Q,Rf=new tn,Pf=new zr,$i=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ni(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ni(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ni(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ni(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ni(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ni(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ox=0,If=new Q,Vs=new zr,or=new tn,Oa=new Q,zo=new Q,ax=new Q,lx=new zr,Lf=new Q(1,0,0),Df=new Q(0,1,0),Nf=new Q(0,0,1),Uf={type:"added"},cx={type:"removed"},Hs={type:"childadded",child:null},Vc={type:"childremoved",child:null},Zn=class n extends Br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Q,t=new $i,i=new zr,r=new Q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tn},normalMatrix:{value:new Lt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(Df,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(Df,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(zo,Oa,this.up):or.lookAt(Oa,zo,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(or),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Zn.DEFAULT_UP=new Q(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new Q,ar=new Q,Hc=new Q,lr=new Q,Gs=new Q,Ws=new Q,kf=new Q,Gc=new Q,Wc=new Q,qc=new Q,Xc=new Qt,jc=new Qt,Yc=new Qt,dr=class n{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ki.subVectors(e,t),r.cross(ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ki.subVectors(r,t),ar.subVectors(i,t),Hc.subVectors(e,t);let o=ki.dot(ki),a=ki.dot(ar),c=ki.dot(Hc),l=ar.dot(ar),u=ar.dot(Hc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(l*c-a*u)*h,m=(o*u-a*c)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,lr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,lr.x),c.addScaledVector(o,lr.y),c.addScaledVector(a,lr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Xc.setScalar(0),jc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,i),Yc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Xc,s.x),o.addScaledVector(jc,s.y),o.addScaledVector(Yc,s.z),o}static isFrontFacing(e,t,i,r){return ki.subVectors(i,t),ar.subVectors(e,t),ki.cross(ar).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),ki.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Gs.subVectors(r,i),Ws.subVectors(s,i),Gc.subVectors(e,i);let c=Gs.dot(Gc),l=Ws.dot(Gc);if(c<=0&&l<=0)return t.copy(i);Wc.subVectors(e,r);let u=Gs.dot(Wc),d=Ws.dot(Wc);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Gs,o);qc.subVectors(e,s);let p=Gs.dot(qc),m=Ws.dot(qc);if(m>=0&&p<=m)return t.copy(s);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Ws,a);let g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return kf.subVectors(s,r),a=(d-u)/(d-u+(p-m)),t.copy(r).addScaledVector(kf,a);let f=1/(g+v+h);return o=v*f,a=h*f,t.copy(i).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function $c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Zt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Zt.workingColorSpace){if(e=$v(e,1),t=ni(t,0,1),i=ni(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=$c(o,s,e+1/3),this.g=$c(o,s,e),this.b=$c(o,s,e-1/3)}return Zt.toWorkingColorSpace(this,r),this}setStyle(e,t=ti){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){let i=kp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=Dc(e.r),this.g=Dc(e.g),this.b=Dc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Zt.fromWorkingColorSpace(jn.copy(this),e),Math.round(ni(jn.r*255,0,255))*65536+Math.round(ni(jn.g*255,0,255))*256+Math.round(ni(jn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.fromWorkingColorSpace(jn.copy(this),t);let i=jn.r,r=jn.g,s=jn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=ti){Zt.fromWorkingColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,r=jn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Ba);let i=Ic(Dr.h,Ba.h,t),r=Ic(Dr.s,Ba.s,t),s=Ic(Dr.l,Ba.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Et;Et.NAMES=kp;var ux=0,Vr=class extends Br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=Zs,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==Or&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lu&&(i.blendSrc=this.blendSrc),this.blendDst!==cu&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},di=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mn=new Q,za=new kt,Rn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=fr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ko(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ui(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ko(t,this.array)),t}setX(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ko(t,this.array)),t}setY(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ko(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ko(t,this.array)),t}setW(e,t){return this.normalized&&(t=ui(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),i=ui(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),i=ui(i,this.array),r=ui(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ui(t,this.array),i=ui(i,this.array),r=ui(r,this.array),s=ui(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wf&&(e.usage=this.usage),e}};var vl=class extends Rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xl=class extends Rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nn=class extends Rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},dx=0,Ri=new tn,Zc=new Zn,qs=new Q,_i=new Ii,Vo=new Ii,On=new Q,Pn=class n extends Br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?xl:vl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new nn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(_i.min,Vo.min),_i.expandByPoint(On),On.addVectors(_i.max,Vo.max),_i.expandByPoint(On)):(_i.expandByPoint(Vo.min),_i.expandByPoint(Vo.max))}_i.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)On.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(On));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)On.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(e,l),On.add(qs)),r=Math.max(r,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<i.count;F++)a[F]=new Q,c[F]=new Q;let l=new Q,u=new Q,d=new Q,h=new kt,p=new kt,m=new kt,v=new Q,g=new Q;function f(F,X,b){l.fromBufferAttribute(i,F),u.fromBufferAttribute(i,X),d.fromBufferAttribute(i,b),h.fromBufferAttribute(s,F),p.fromBufferAttribute(s,X),m.fromBufferAttribute(s,b),u.sub(l),d.sub(l),p.sub(h),m.sub(h);let M=1/(p.x*m.y-m.x*p.y);isFinite(M)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(M),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(M),a[F].add(v),a[X].add(v),a[b].add(v),c[F].add(g),c[X].add(g),c[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,X=w.length;F<X;++F){let b=w[F],M=b.start,D=b.count;for(let I=M,U=M+D;I<U;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new Q,S=new Q,P=new Q,T=new Q;function A(F){P.fromBufferAttribute(r,F),T.copy(P);let X=a[F];_.copy(X),_.sub(P.multiplyScalar(P.dot(X))).normalize(),S.crossVectors(T,X);let M=S.dot(c[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,M)}for(let F=0,X=w.length;F<X;++F){let b=w[F],M=b.start,D=b.count;for(let I=M,U=M+D;I<U;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new Q,s=new Q,o=new Q,a=new Q,c=new Q,l=new Q,u=new Q,d=new Q;if(e)for(let h=0,p=e.count;h<p;h+=3){let m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),p=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let f=0;f<u;f++)h[m++]=l[p++]}return new Rn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=e(h,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ff=new tn,us=new jo,Va=new so,Of=new Q,Ha=new Q,Ga=new Q,Wa=new Q,Jc=new Q,qa=new Q,Bf=new Q,Xa=new Q,Jt=class extends Zn{constructor(e=new Pn,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){qa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Jc.fromBufferAttribute(d,e),o?qa.addScaledVector(Jc,u):qa.addScaledVector(Jc.sub(t),u))}t.add(qa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(Va.containsPoint(us.origin)===!1&&(us.intersectSphere(Va,Of)===null||us.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(Ff.copy(s).invert(),us.copy(e.ray).applyMatrix4(Ff),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let g=h[m],f=o[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let S=w,P=_;S<P;S+=3){let T=a.getX(S),A=a.getX(S+1),F=a.getX(S+2);r=ja(this,f,e,i,l,u,d,T,A,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let w=a.getX(g),_=a.getX(g+1),S=a.getX(g+2);r=ja(this,o,e,i,l,u,d,w,_,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let g=h[m],f=o[g.materialIndex],w=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let S=w,P=_;S<P;S+=3){let T=S,A=S+1,F=S+2;r=ja(this,f,e,i,l,u,d,T,A,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let w=g,_=g+1,S=g+2;r=ja(this,o,e,i,l,u,d,w,_,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function hx(n,e,t,i,r,s,o,a){let c;if(e.side===$n?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Or,a),c===null)return null;Xa.copy(a),Xa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:n}}function ja(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Ha),n.getVertexPosition(c,Ga),n.getVertexPosition(l,Wa);let u=hx(n,e,t,i,Ha,Ga,Wa,Bf);if(u){let d=new Q;dr.getBarycoord(Bf,Ha,Ga,Wa,d),r&&(u.uv=dr.getInterpolatedAttribute(r,a,c,l,d,new kt)),s&&(u.uv1=dr.getInterpolatedAttribute(s,a,c,l,d,new kt)),o&&(u.normal=dr.getInterpolatedAttribute(o,a,c,l,d,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new Q,materialIndex:0};dr.getNormal(Ha,Ga,Wa,h.normal),u.face=h,u.barycoord=d}return u}var ys=class n extends Pn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(u,3)),this.setAttribute("uv",new nn(d,2));function m(v,g,f,w,_,S,P,T,A,F,X){let b=S/A,M=P/F,D=S/2,I=P/2,U=T/2,G=A+1,C=F+1,z=0,O=0,se=new Q;for(let fe=0;fe<C;fe++){let ce=fe*M-I;for(let H=0;H<G;H++){let j=H*b-D;se[v]=j*w,se[g]=ce*_,se[f]=U,l.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[f]=T>0?1:-1,u.push(se.x,se.y,se.z),d.push(H/A),d.push(1-fe/F),z+=1}}for(let fe=0;fe<F;fe++)for(let ce=0;ce<A;ce++){let H=h+ce+G*fe,j=h+ce+G*(fe+1),W=h+(ce+1)+G*(fe+1),K=h+(ce+1)+G*fe;c.push(H,j,K),c.push(j,W,K),O+=6}a.addGroup(p,O,X),p+=O,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=oo(n[t]);for(let r in i)e[r]=i[r]}return e}function fx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}var px={clone:oo,merge:ei},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yl=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=pr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nr=new Q,zf=new kt,Vf=new kt,Yn=class extends yl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yu*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,zf,Vf),t.subVectors(Vf,zf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,js=1,Ku=class extends Zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yn(Xs,js,e,t);r.layers=this.layers,this.add(r);let s=new Yn(Xs,js,e,t);s.layers=this.layers,this.add(s);let o=new Yn(Xs,js,e,t);o.layers=this.layers,this.add(o);let a=new Yn(Xs,js,e,t);a.layers=this.layers,this.add(a);let c=new Yn(Xs,js,e,t);c.layers=this.layers,this.add(c);let l=new Yn(Xs,js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===pr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},_l=class extends bi{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:to,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qu=class extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _l(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ys(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:kr});s.uniforms.tEquirect.value=t;let o=new Jt(r,s),a=t.minFilter;return t.minFilter===vs&&(t.minFilter=Fi),new Ku(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Kc=new Q,vx=new Q,xx=new Lt,ur=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Kc.subVectors(i,t).cross(vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Kc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xx.getNormalMatrix(e),r=this.coplanarPoint(Kc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new so,Ya=new Q,$o=class{constructor(e=new ur,t=new ur,i=new ur,r=new ur,s=new ur,o=new ur){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],h=r[7],p=r[8],m=r[9],v=r[10],g=r[11],f=r[12],w=r[13],_=r[14],S=r[15];if(i[0].setComponents(c-s,h-l,g-p,S-f).normalize(),i[1].setComponents(c+s,h+l,g+p,S+f).normalize(),i[2].setComponents(c+o,h+u,g+m,S+w).normalize(),i[3].setComponents(c-o,h-u,g-m,S-w).normalize(),i[4].setComponents(c-a,h-d,g-v,S-_).normalize(),t===pr)i[5].setComponents(c+a,h+d,g+v,S+_).normalize();else if(t===fl)i[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ya.x=r.normal.x>0?e.max.x:e.min.x,Ya.y=r.normal.y>0?e.max.y:e.min.y,Ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Op(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function yx(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<d.length;p++){let m=d[h],v=d[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,m=d.length;p<m;p++){let v=d[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var _s=class n extends Pn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,p=[],m=[],v=[],g=[];for(let f=0;f<u;f++){let w=f*h-o;for(let _=0;_<l;_++){let S=_*d-s;m.push(S,-w,0),v.push(0,0,1),g.push(_/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let _=w+l*f,S=w+l*(f+1),P=w+1+l*(f+1),T=w+1+l*f;p.push(_,S,T),p.push(S,P,T)}this.setIndex(p),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(v,3)),this.setAttribute("uv",new nn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},_x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qx=`vec3 transformedNormal = objectNormal;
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
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`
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
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dy=`uniform bool receiveShadow;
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
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,xy=`struct PhysicalMaterial {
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
}`,yy=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,My=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ry=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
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
#endif`,ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hy=`#ifdef USE_NORMALMAP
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
#endif`,Gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,a1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,T1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,B1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,V1=`#define PHONG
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
}`,H1=`#define PHONG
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
}`,G1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,X1=`#define TOON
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
}`,j1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,Z1=`uniform vec3 color;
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
}`,J1=`uniform float rotation;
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
}`,K1=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:_x,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:wx,alphatest_fragment:Sx,alphatest_pars_fragment:Ex,aomap_fragment:Ax,aomap_pars_fragment:Tx,batching_pars_vertex:Cx,batching_vertex:Rx,begin_vertex:Px,beginnormal_vertex:Ix,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:kx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:Vx,color_vertex:Hx,common:Gx,cube_uv_reflection_fragment:Wx,defaultnormal_vertex:qx,displacementmap_pars_vertex:Xx,displacementmap_vertex:jx,emissivemap_fragment:Yx,emissivemap_pars_fragment:$x,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:Kx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:hy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:ry,fog_fragment:sy,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:uy,lights_pars_begin:dy,lights_toon_fragment:fy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:vy,lights_physical_pars_fragment:xy,lights_fragment_begin:yy,lights_fragment_maps:_y,lights_fragment_end:by,logdepthbuf_fragment:My,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Sy,logdepthbuf_vertex:Ey,map_fragment:Ay,map_pars_fragment:Ty,map_particle_fragment:Cy,map_particle_pars_fragment:Ry,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Iy,morphinstance_vertex:Ly,morphcolor_vertex:Dy,morphnormal_vertex:Ny,morphtarget_pars_vertex:Uy,morphtarget_vertex:ky,normal_fragment_begin:Fy,normal_fragment_maps:Oy,normal_pars_fragment:By,normal_pars_vertex:zy,normal_vertex:Vy,normalmap_pars_fragment:Hy,clearcoat_normal_fragment_begin:Gy,clearcoat_normal_fragment_maps:Wy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Xy,opaque_fragment:jy,packing:Yy,premultiplied_alpha_fragment:$y,project_vertex:Zy,dithering_fragment:Jy,dithering_pars_fragment:Ky,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:r1,skinbase_vertex:s1,skinning_pars_vertex:o1,skinning_vertex:a1,skinnormal_vertex:l1,specularmap_fragment:c1,specularmap_pars_fragment:u1,tonemapping_fragment:d1,tonemapping_pars_fragment:h1,transmission_fragment:f1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:v1,worldpos_vertex:x1,background_vert:y1,background_frag:_1,backgroundCube_vert:b1,backgroundCube_frag:M1,cube_vert:w1,cube_frag:S1,depth_vert:E1,depth_frag:A1,distanceRGBA_vert:T1,distanceRGBA_frag:C1,equirect_vert:R1,equirect_frag:P1,linedashed_vert:I1,linedashed_frag:L1,meshbasic_vert:D1,meshbasic_frag:N1,meshlambert_vert:U1,meshlambert_frag:k1,meshmatcap_vert:F1,meshmatcap_frag:O1,meshnormal_vert:B1,meshnormal_frag:z1,meshphong_vert:V1,meshphong_frag:H1,meshphysical_vert:G1,meshphysical_frag:W1,meshtoon_vert:q1,meshtoon_frag:X1,points_vert:j1,points_frag:Y1,shadow_vert:$1,shadow_frag:Z1,sprite_vert:J1,sprite_frag:K1},$e={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Yi={basic:{uniforms:ei([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ei([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Et(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ei([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ei([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ei([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Et(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ei([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ei([$e.points,$e.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ei([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ei([$e.common,$e.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ei([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ei([$e.sprite,$e.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:ei([$e.common,$e.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:ei([$e.lights,$e.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Yi.physical={uniforms:ei([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var $a={r:0,b:0,g:0},hs=new $i,Q1=new tn;function e_(n,e,t,i,r,s,o){let a=new Et(0),c=s===!0?0:1,l,u,d=null,h=0,p=null;function m(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function v(w){let _=!1,S=m(w);S===null?f(a,c):S&&S.isColor&&(f(S,1),_=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===Nl)?(u===void 0&&(u=new Jt(new ys(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:oo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hs.copy(_.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(hs)),u.material.toneMapped=Zt.getTransfer(S.colorSpace)!==an,(d!==S||h!==S.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=S,h=S.version,p=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Jt(new _s(2,2),new Zi({name:"BackgroundMaterial",uniforms:oo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(S.colorSpace)!==an,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||h!==S.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,h=S.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,_){w.getRGB($a,Fp(n)),i.buffers.color.setClear($a.r,$a.g,$a.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:v,addToRenderList:g}}function t_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(b,M,D,I,U){let G=!1,C=d(I,D,M);s!==C&&(s=C,l(s.object)),G=p(b,I,D,U),G&&m(b,I,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(b,M,D,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,M,D){let I=D.wireframe===!0,U=i[b.id];U===void 0&&(U={},i[b.id]=U);let G=U[M.id];G===void 0&&(G={},U[M.id]=G);let C=G[I];return C===void 0&&(C=h(c()),G[I]=C),C}function h(b){let M=[],D=[],I=[];for(let U=0;U<t;U++)M[U]=0,D[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:D,attributeDivisors:I,object:b,attributes:{},index:null}}function p(b,M,D,I){let U=s.attributes,G=M.attributes,C=0,z=D.getAttributes();for(let O in z)if(z[O].location>=0){let fe=U[O],ce=G[O];if(ce===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),fe===void 0||fe.attribute!==ce||ce&&fe.data!==ce.data)return!0;C++}return s.attributesNum!==C||s.index!==I}function m(b,M,D,I){let U={},G=M.attributes,C=0,z=D.getAttributes();for(let O in z)if(z[O].location>=0){let fe=G[O];fe===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));let ce={};ce.attribute=fe,fe&&fe.data&&(ce.data=fe.data),U[O]=ce,C++}s.attributes=U,s.attributesNum=C,s.index=I}function v(){let b=s.newAttributes;for(let M=0,D=b.length;M<D;M++)b[M]=0}function g(b){f(b,0)}function f(b,M){let D=s.newAttributes,I=s.enabledAttributes,U=s.attributeDivisors;D[b]=1,I[b]===0&&(n.enableVertexAttribArray(b),I[b]=1),U[b]!==M&&(n.vertexAttribDivisor(b,M),U[b]=M)}function w(){let b=s.newAttributes,M=s.enabledAttributes;for(let D=0,I=M.length;D<I;D++)M[D]!==b[D]&&(n.disableVertexAttribArray(D),M[D]=0)}function _(b,M,D,I,U,G,C){C===!0?n.vertexAttribIPointer(b,M,D,U,G):n.vertexAttribPointer(b,M,D,I,U,G)}function S(b,M,D,I){v();let U=I.attributes,G=D.getAttributes(),C=M.defaultAttributeValues;for(let z in G){let O=G[z];if(O.location>=0){let se=U[z];if(se===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){let fe=se.normalized,ce=se.itemSize,H=e.get(se);if(H===void 0)continue;let j=H.buffer,W=H.type,K=H.bytesPerElement,te=W===n.INT||W===n.UNSIGNED_INT||se.gpuType===Ad;if(se.isInterleavedBufferAttribute){let ae=se.data,le=ae.stride,Ee=se.offset;if(ae.isInstancedInterleavedBuffer){for(let Se=0;Se<O.locationSize;Se++)f(O.location+Se,ae.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<O.locationSize;Se++)g(O.location+Se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Se=0;Se<O.locationSize;Se++)_(O.location+Se,ce/O.locationSize,W,fe,le*K,(Ee+ce/O.locationSize*Se)*K,te)}else{if(se.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)f(O.location+ae,se.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ae=0;ae<O.locationSize;ae++)g(O.location+ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ae=0;ae<O.locationSize;ae++)_(O.location+ae,ce/O.locationSize,W,fe,ce*K,ce/O.locationSize*ae*K,te)}}else if(C!==void 0){let fe=C[z];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(O.location,fe);break;case 3:n.vertexAttrib3fv(O.location,fe);break;case 4:n.vertexAttrib4fv(O.location,fe);break;default:n.vertexAttrib1fv(O.location,fe)}}}}w()}function P(){F();for(let b in i){let M=i[b];for(let D in M){let I=M[D];for(let U in I)u(I[U].object),delete I[U];delete M[D]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let M=i[b.id];for(let D in M){let I=M[D];for(let U in I)u(I[U].object),delete I[U];delete M[D]}delete i[b.id]}function A(b){for(let M in i){let D=i[M];if(D[b.id]===void 0)continue;let I=D[b.id];for(let U in I)u(I[U].object),delete I[U];delete D[b.id]}}function F(){X(),o=!0,s!==r&&(s=r,l(s.object))}function X(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:X,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function n_(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];t.update(p,i,1)}function c(l,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],u[m],h[m]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v];for(let v=0;v<h.length;v++)t.update(m,i,h[v])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Oi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let F=A===Qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==mr&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fr&&!F)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){let A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:P,maxSamples:T}}function r_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ur,a=new Lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let w=s?0:i,_=w*4,S=f.clippingState||null;c.value=S,S=u(m,h,_,p);for(let P=0;P!==_;++P)S[P]=t[P];f.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let f=p+v*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,S=p;_!==v;++_,S+=4)o.copy(d[_]).applyMatrix4(w,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function s_(n){let e=new WeakMap;function t(o,a){return a===vu?o.mapping=to:a===xu&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vu||a===xu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ao=class extends yl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$s=4,Hf=[.125,.215,.35,.446,.526,.582],gs=20,Qc=new ao,Gf=new Et,eu=null,tu=0,nu=0,iu=!1,ps=(1+Math.sqrt(5))/2,Ys=1/ps,Wf=[new Q(-ps,Ys,0),new Q(ps,Ys,0),new Q(-Ys,0,ps),new Q(Ys,0,ps),new Q(0,ps,-Ys),new Q(0,ps,Ys),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],lo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eu,tu,nu),this._renderer.xr.enabled=iu,e.scissorTest=!1,Za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:Qo,format:Oi,colorSpace:Gr,depthBuffer:!1},r=qf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o_(s)),this._blurMaterial=a_(s,e,t)}return r}_compileMaterial(e){let t=new Jt(this._lodPlanes[0],e);this._renderer.compile(t,Qc)}_sceneToCubeUV(e,t,i,r){let a=new Yn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Gf),u.toneMapping=Fr,u.autoClear=!1;let p=new di({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),m=new Jt(new ys,p),v=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(Gf),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;Za(r,w*_,f>2?_:0,_,_),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===to||e.mapping===no;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Za(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wf[(r-s-1)%Wf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Jt(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*gs-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):gs;g>gs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let f=[],w=0;for(let A=0;A<gs;++A){let F=A/v,X=Math.exp(-F*F/2);f.push(X),A===0?w+=X:A<g&&(w+=2*X)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=m,h.mipInt.value=_-i;let S=this._sizeLods[r],P=3*S*(r>_-$s?r-_+$s:0),T=4*(this._cubeSize-S);Za(t,P,T,3*S,2*S),c.setRenderTarget(t),c.render(d,Qc)}};function o_(n){let e=[],t=[],i=[],r=n,s=n-$s+1+Hf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-$s?c=Hf[o-n+$s-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,m=6,v=3,g=2,f=1,w=new Float32Array(v*m*p),_=new Float32Array(g*m*p),S=new Float32Array(f*m*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,F=T>2?0:-1,X=[A,F,0,A+2/3,F,0,A+2/3,F+1,0,A,F,0,A+2/3,F+1,0,A,F+1,0];w.set(X,v*m*T),_.set(h,g*m*T);let b=[T,T,T,T,T,T];S.set(b,f*m*T)}let P=new Pn;P.setAttribute("position",new Rn(w,v)),P.setAttribute("uv",new Rn(_,g)),P.setAttribute("faceIndex",new Rn(S,f)),e.push(P),r>$s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qf(n,e,t){let i=new gr(n,e,t);return i.texture.mapping=Nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Za(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function a_(n,e,t){let i=new Float32Array(gs),r=new Q(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function Xf(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function jf(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function l_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===vu||c===xu,u=c===to||c===no;if(l||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new lo(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new lo(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function c_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&al("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function u_(n,e,t,i){let r={},s=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);for(let m in h.morphAttributes){let v=h.morphAttributes[m];for(let g=0,f=v.length;g<f;g++)e.remove(v[g])}h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let m in h)e.update(h[m],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let m in p){let v=p[m];for(let g=0,f=v.length;g<f;g++)e.update(v[g],n.ARRAY_BUFFER)}}function l(d){let h=[],p=d.index,m=d.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let _=0,S=w.length;_<S;_+=3){let P=w[_+0],T=w[_+1],A=w[_+2];h.push(P,T,T,A,A,P)}}else if(m!==void 0){let w=m.array;v=m.version;for(let _=0,S=w.length/3-1;_<S;_+=3){let P=_+0,T=_+1,A=_+2;h.push(P,T,T,A,A,P)}}else return;let g=new(Up(h)?xl:vl)(h,1);g.version=v;let f=s.get(d);f&&e.remove(f),s.set(d,g)}function u(d){let h=s.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function d_(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,p){n.drawElements(i,p,s,h*o),t.update(p,i,1)}function l(h,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,h*o,m),t.update(p,i,m))}function u(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,i,1)}function d(h,p,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<h.length;f++)l(h[f]/o,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,v,0,m);let f=0;for(let w=0;w<m;w++)f+=p[w];for(let w=0;w<v.length;w++)t.update(f,i,v[w])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function h_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function f_(n,e,t){let i=new WeakMap,r=new Qt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let X=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",X)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let S=a.attributes.position.count*_,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*P*4*d),A=new gl(T,S,P,d);A.type=fr,A.needsUpdate=!0;let F=_*4;for(let b=0;b<d;b++){let M=g[b],D=f[b],I=w[b],U=S*P*4*b;for(let G=0;G<M.count;G++){let C=G*F;p===!0&&(r.fromBufferAttribute(M,G),T[U+C+0]=r.x,T[U+C+1]=r.y,T[U+C+2]=r.z,T[U+C+3]=0),m===!0&&(r.fromBufferAttribute(D,G),T[U+C+4]=r.x,T[U+C+5]=r.y,T[U+C+6]=r.z,T[U+C+7]=0),v===!0&&(r.fromBufferAttribute(I,G),T[U+C+8]=r.x,T[U+C+9]=r.y,T[U+C+10]=r.z,T[U+C+11]=I.itemSize===4?r.w:1)}}h={count:d,texture:A,size:new kt(S,P)},i.set(a,h),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function p_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var bl=class extends bi{constructor(e,t,i,r,s,o,a,c,l,u=Js){if(u!==Js&&u!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Js&&(i=xs),i===void 0&&u===ro&&(i=io),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Pi,this.minFilter=c!==void 0?c:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bp=new bi,Yf=new bl(1,1),zp=new gl,Vp=new Ju,Hp=new _l,$f=[],Zf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),Qf=new Float32Array(4);function po(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=$f[r];if(s===void 0&&(s=new Float32Array(r),$f[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Ln(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Kf.set(i),n.uniformMatrix3fv(this.addr,!1,Kf),Ln(t,i)}}function b_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),Ln(t,i)}}function M_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function P_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Yf.compareFunction=Np,s=Yf):s=Bp,t.setTexture2D(e||s,r)}function I_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vp,r)}function L_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Hp,r)}function D_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||zp,r)}function N_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return v_;case 35666:return x_;case 35674:return y_;case 35675:return __;case 35676:return b_;case 5124:case 35670:return M_;case 35667:case 35671:return w_;case 35668:case 35672:return S_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return T_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(n,e){n.uniform1fv(this.addr,e)}function k_(n,e){let t=po(e,this.size,2);n.uniform2fv(this.addr,t)}function F_(n,e){let t=po(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){let t=po(e,this.size,4);n.uniform4fv(this.addr,t)}function B_(n,e){let t=po(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z_(n,e){let t=po(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function V_(n,e){let t=po(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H_(n,e){n.uniform1iv(this.addr,e)}function G_(n,e){n.uniform2iv(this.addr,e)}function W_(n,e){n.uniform3iv(this.addr,e)}function q_(n,e){n.uniform4iv(this.addr,e)}function X_(n,e){n.uniform1uiv(this.addr,e)}function j_(n,e){n.uniform2uiv(this.addr,e)}function Y_(n,e){n.uniform3uiv(this.addr,e)}function $_(n,e){n.uniform4uiv(this.addr,e)}function Z_(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Bp,s[o])}function J_(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vp,s[o])}function K_(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Hp,s[o])}function Q_(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);In(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||zp,s[o])}function eb(n){switch(n){case 5126:return U_;case 35664:return k_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return z_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return W_;case 35669:case 35673:return q_;case 5125:return X_;case 36294:return j_;case 36295:return Y_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Q_}}var ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=N_(t.type)}},td=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eb(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ru=/(\w+)(\])?(\[|\.)?/g;function ep(n,e){n.seq.push(e),n.map[e.id]=e}function tb(n,e,t){let i=n.name,r=i.length;for(ru.lastIndex=0;;){let s=ru.exec(i),o=ru.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ep(t,l===void 0?new ed(a,n,e):new td(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new nd(a),ep(t,d)),t=d}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);tb(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function tp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var nb=37297,ib=0;function rb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function sb(n){let e=Zt.getPrimaries(Zt.workingColorSpace),t=Zt.getPrimaries(n),i;switch(e===t?i="":e===hl&&t===dl?i="LinearDisplayP3ToLinearSRGB":e===dl&&t===hl&&(i="LinearSRGBToLinearDisplayP3"),n){case Gr:case Ul:return[i,"LinearTransferOETF"];case ti:case Ld:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function np(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+rb(n.getShaderSource(e),o)}else return r}function ob(n,e){let t=sb(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ab(n,e){let t;switch(e){case Lv:t="Linear";break;case Dv:t="Reinhard";break;case Nv:t="Cineon";break;case Ed:t="ACESFilmic";break;case kv:t="AgX";break;case Fv:t="Neutral";break;case Uv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ja=new Q;function lb(){Zt.getLuminanceCoefficients(Ja);let n=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function ub(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Wo(n){return n!==""}function ip(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(n){return n.replace(hb,pb)}var fb=new Map;function pb(n,e){let t=It[e];if(t===void 0){let i=fb.get(e);if(i!==void 0)t=It[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return id(t)}var mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(mb,gb)}function gb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function op(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function vb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===dv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function xb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case Nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yb(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function _b(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bp:e="ENVMAP_BLENDING_MULTIPLY";break;case Pv:e="ENVMAP_BLENDING_MIX";break;case Iv:e="ENVMAP_BLENDING_ADD";break}return e}function bb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Mb(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=vb(t),l=xb(t),u=yb(t),d=_b(t),h=bb(t),p=cb(t),m=ub(s),v=r.createProgram(),g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wo).join(`
`),f.length>0&&(f+=`
`)):(g=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),f=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?It.tonemapping_pars_fragment:"",t.toneMapping!==Fr?ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),lb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=id(o),o=ip(o,t),o=rp(o,t),a=id(a),a=ip(a,t),a=rp(a,t),o=sp(o),a=sp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=w+g+o,S=w+f+a,P=tp(r,r.VERTEX_SHADER,_),T=tp(r,r.FRAGMENT_SHADER,S);r.attachShader(v,P),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(M){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(v).trim(),I=r.getShaderInfoLog(P).trim(),U=r.getShaderInfoLog(T).trim(),G=!0,C=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,P,T);else{let z=np(r,P,"vertex"),O=np(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+z+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||U==="")&&(C=!1);C&&(M.diagnostics={runnable:G,programLog:D,vertexShader:{log:I,prefix:g},fragmentShader:{log:U,prefix:f}})}r.deleteShader(P),r.deleteShader(T),F=new Qs(r,v),X=db(r,v)}let F;this.getUniforms=function(){return F===void 0&&A(this),F};let X;this.getAttributes=function(){return X===void 0&&A(this),X};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,nb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ib++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}var wb=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sd(e),t.set(e,i)),i}},sd=class{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}};function Sb(n,e,t,i,r,s,o){let a=new Yo,c=new rd,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.reverseDepthBuffer,p=r.vertexTextures,m=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,M,D,I,U){let G=I.fog,C=U.geometry,z=b.isMeshStandardMaterial?I.environment:null,O=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),se=O&&O.mapping===Nl?O.image.height:null,fe=v[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ce=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,H=ce!==void 0?ce.length:0,j=0;C.morphAttributes.position!==void 0&&(j=1),C.morphAttributes.normal!==void 0&&(j=2),C.morphAttributes.color!==void 0&&(j=3);let W,K,te,ae;if(fe){let pn=Yi[fe];W=pn.vertexShader,K=pn.fragmentShader}else W=b.vertexShader,K=b.fragmentShader,c.update(b),te=c.getVertexShaderID(b),ae=c.getFragmentShaderID(b);let le=n.getRenderTarget(),Ee=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,Re=!!b.map,Ie=!!b.matcap,V=!!O,at=!!b.aoMap,ot=!!b.lightMap,ke=!!b.bumpMap,Fe=!!b.normalMap,Ve=!!b.displacementMap,Ue=!!b.emissiveMap,L=!!b.metalnessMap,E=!!b.roughnessMap,ee=b.anisotropy>0,ge=b.clearcoat>0,we=b.dispersion>0,_e=b.iridescence>0,Je=b.sheen>0,Ne=b.transmission>0,me=ee&&!!b.anisotropyMap,qe=ge&&!!b.clearcoatMap,pe=ge&&!!b.clearcoatNormalMap,ve=ge&&!!b.clearcoatRoughnessMap,Xe=_e&&!!b.iridescenceMap,et=_e&&!!b.iridescenceThicknessMap,Pe=Je&&!!b.sheenColorMap,vt=Je&&!!b.sheenRoughnessMap,je=!!b.specularMap,ut=!!b.specularColorMap,Y=!!b.specularIntensityMap,ze=Ne&&!!b.transmissionMap,de=Ne&&!!b.thicknessMap,Me=!!b.gradientMap,He=!!b.alphaMap,Oe=b.alphaTest>0,Tt=!!b.alphaHash,qt=!!b.extensions,ln=Fr;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ln=n.toneMapping);let bt={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:K,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Gr,alphaToCoverage:!!b.alphaToCoverage,map:Re,matcap:Ie,envMap:V,envMapMode:V&&O.mapping,envMapCubeUVHeight:se,aoMap:at,lightMap:ot,bumpMap:ke,normalMap:Fe,displacementMap:p&&Ve,emissiveMap:Ue,normalMapObjectSpace:Fe&&b.normalMapType===Vv,normalMapTangentSpace:Fe&&b.normalMapType===Dp,metalnessMap:L,roughnessMap:E,anisotropy:ee,anisotropyMap:me,clearcoat:ge,clearcoatMap:qe,clearcoatNormalMap:pe,clearcoatRoughnessMap:ve,dispersion:we,iridescence:_e,iridescenceMap:Xe,iridescenceThicknessMap:et,sheen:Je,sheenColorMap:Pe,sheenRoughnessMap:vt,specularMap:je,specularColorMap:ut,specularIntensityMap:Y,transmission:Ne,transmissionMap:ze,thicknessMap:de,gradientMap:Me,opaque:b.transparent===!1&&b.blending===Zs&&b.alphaToCoverage===!1,alphaMap:He,alphaTest:Oe,alphaHash:Tt,combine:b.combine,mapUv:Re&&g(b.map.channel),aoMapUv:at&&g(b.aoMap.channel),lightMapUv:ot&&g(b.lightMap.channel),bumpMapUv:ke&&g(b.bumpMap.channel),normalMapUv:Fe&&g(b.normalMap.channel),displacementMapUv:Ve&&g(b.displacementMap.channel),emissiveMapUv:Ue&&g(b.emissiveMap.channel),metalnessMapUv:L&&g(b.metalnessMap.channel),roughnessMapUv:E&&g(b.roughnessMap.channel),anisotropyMapUv:me&&g(b.anisotropyMap.channel),clearcoatMapUv:qe&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&g(b.sheenRoughnessMap.channel),specularMapUv:je&&g(b.specularMap.channel),specularColorMapUv:ut&&g(b.specularColorMap.channel),specularIntensityMapUv:Y&&g(b.specularIntensityMap.channel),transmissionMapUv:ze&&g(b.transmissionMap.channel),thicknessMapUv:de&&g(b.thicknessMap.channel),alphaMapUv:He&&g(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Fe||ee),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(Re||He),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:U.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ln,decodeVideoTexture:Re&&b.map.isVideoTexture===!0&&Zt.getTransfer(b.map.colorSpace)===an,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===$n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function w(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(_(M,b),S(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),b.push(a.mask)}function P(b){let M=v[b.type],D;if(M){let I=Yi[M];D=px.clone(I.uniforms)}else D=b.uniforms;return D}function T(b,M){let D;for(let I=0,U=u.length;I<U;I++){let G=u[I];if(G.cacheKey===M){D=G,++D.usedTimes;break}}return D===void 0&&(D=new Mb(n,M,b,s),u.push(D)),D}function A(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function F(b){c.remove(b)}function X(){c.dispose()}return{getParameters:f,getProgramCacheKey:w,getUniforms:P,acquireProgram:T,releaseProgram:A,releaseShaderCache:F,programs:u,dispose:X}}function Eb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ab(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ap(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,h,p,m,v,g){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=v,f.group=g),e++,f}function a(d,h,p,m,v,g){let f=o(d,h,p,m,v,g);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(d,h,p,m,v,g){let f=o(d,h,p,m,v,g);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||Ab),i.length>1&&i.sort(h||ap),r.length>1&&r.sort(h||ap)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Tb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new lp,n.set(i,[o])):r>=s.length?(o=new lp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new Et};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function Rb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Pb=0;function Ib(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Lb(n){let e=new Cb,t=Rb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);let r=new Q,s=new tn,o=new tn;function a(l){let u=0,d=0,h=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,w=0,_=0,S=0,P=0,T=0,A=0;l.sort(Ib);for(let X=0,b=l.length;X<b;X++){let M=l[X],D=M.color,I=M.intensity,U=M.distance,G=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=D.r*I,d+=D.g*I,h+=D.b*I;else if(M.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(M.sh.coefficients[C],I);A++}else if(M.isDirectionalLight){let C=e.get(M);if(C.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let z=M.shadow,O=t.get(M);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=M.shadow.matrix,w++}i.directional[p]=C,p++}else if(M.isSpotLight){let C=e.get(M);C.position.setFromMatrixPosition(M.matrixWorld),C.color.copy(D).multiplyScalar(I),C.distance=U,C.coneCos=Math.cos(M.angle),C.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),C.decay=M.decay,i.spot[v]=C;let z=M.shadow;if(M.map&&(i.spotLightMap[P]=M.map,P++,z.updateMatrices(M),M.castShadow&&T++),i.spotLightMatrix[v]=z.matrix,M.castShadow){let O=t.get(M);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=G,S++}v++}else if(M.isRectAreaLight){let C=e.get(M);C.color.copy(D).multiplyScalar(I),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=C,g++}else if(M.isPointLight){let C=e.get(M);if(C.color.copy(M.color).multiplyScalar(M.intensity),C.distance=M.distance,C.decay=M.decay,M.castShadow){let z=M.shadow,O=t.get(M);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=M.shadow.matrix,_++}i.point[m]=C,m++}else if(M.isHemisphereLight){let C=e.get(M);C.skyColor.copy(M.color).multiplyScalar(I),C.groundColor.copy(M.groundColor).multiplyScalar(I),i.hemi[f]=C,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$e.LTC_FLOAT_1,i.rectAreaLTC2=$e.LTC_FLOAT_2):(i.rectAreaLTC1=$e.LTC_HALF_1,i.rectAreaLTC2=$e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let F=i.hash;(F.directionalLength!==p||F.pointLength!==m||F.spotLength!==v||F.rectAreaLength!==g||F.hemiLength!==f||F.numDirectionalShadows!==w||F.numPointShadows!==_||F.numSpotShadows!==S||F.numSpotMaps!==P||F.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=S+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,F.directionalLength=p,F.pointLength=m,F.spotLength=v,F.rectAreaLength=g,F.hemiLength=f,F.numDirectionalShadows=w,F.numPointShadows=_,F.numSpotShadows=S,F.numSpotMaps=P,F.numLightProbes=A,i.version=Pb++)}function c(l,u){let d=0,h=0,p=0,m=0,v=0,g=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let _=l[f];if(_.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),d++}else if(_.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let S=i.rectArea[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let S=i.hemi[v];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function cp(n){let e=new Lb(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Db(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new cp(n),e.set(r,[a])):s>=o.length?(a=new cp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var od=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ad=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ub=`uniform sampler2D shadow_pass;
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
}`;function kb(n,e,t){let i=new $o,r=new kt,s=new kt,o=new Qt,a=new od({depthPacking:zv}),c=new ad,l={},u=t.maxTextureSize,d={[Or]:$n,[$n]:Or,[Gn]:Gn},h=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Nb,fragmentShader:Ub}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new Pn;m.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_p;let f=this.type;this.render=function(T,A,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let X=n.getRenderTarget(),b=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),D=n.state;D.setBlending(kr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=f!==cr&&this.type===cr,U=f===cr&&this.type!==cr;for(let G=0,C=T.length;G<C;G++){let z=T[G],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let se=O.getFrameExtents();if(r.multiply(se),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,O.mapSize.y=s.y)),O.map===null||I===!0||U===!0){let ce=this.type!==cr?{minFilter:Pi,magFilter:Pi}:{};O.map!==null&&O.map.dispose(),O.map=new gr(r.x,r.y,ce),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let fe=O.getViewportCount();for(let ce=0;ce<fe;ce++){let H=O.getViewport(ce);o.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),D.viewport(o),O.updateMatrices(z,ce),i=O.getFrustum(),S(A,F,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===cr&&w(O,F),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(X,b,M)};function w(T,A){let F=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gr(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,F,h,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,F,p,v,null)}function _(T,A,F,X){let b=null,M=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(M!==void 0)b=M;else if(b=F.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let D=b.uuid,I=A.uuid,U=l[D];U===void 0&&(U={},l[D]=U);let G=U[I];G===void 0&&(G=b.clone(),U[I]=G,A.addEventListener("dispose",P)),b=G}if(b.visible=A.visible,b.wireframe=A.wireframe,X===cr?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=n.properties.get(b);D.light=F}return b}function S(T,A,F,X,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===cr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let I=e.update(T),U=T.material;if(Array.isArray(U)){let G=I.groups;for(let C=0,z=G.length;C<z;C++){let O=G[C],se=U[O.materialIndex];if(se&&se.visible){let fe=_(T,se,X,b);T.onBeforeShadow(n,T,A,F,I,fe,O),n.renderBufferDirect(F,null,I,fe,T,O),T.onAfterShadow(n,T,A,F,I,fe,O)}}}else if(U.visible){let G=_(T,U,X,b);T.onBeforeShadow(n,T,A,F,I,G,null),n.renderBufferDirect(F,null,I,G,T,null),T.onAfterShadow(n,T,A,F,I,G,null)}}let D=T.children;for(let I=0,U=D.length;I<U;I++)S(D[I],A,F,X,b)}function P(T){T.target.removeEventListener("dispose",P);for(let F in l){let X=l[F],b=T.target.uuid;b in X&&(X[b].dispose(),delete X[b])}}}var Fb={[uu]:du,[hu]:mu,[fu]:gu,[eo]:pu,[du]:uu,[mu]:hu,[gu]:fu,[pu]:eo};function Ob(n){function e(){let Y=!1,ze=new Qt,de=null,Me=new Qt(0,0,0,0);return{setMask:function(He){de!==He&&!Y&&(n.colorMask(He,He,He,He),de=He)},setLocked:function(He){Y=He},setClear:function(He,Oe,Tt,qt,ln){ln===!0&&(He*=qt,Oe*=qt,Tt*=qt),ze.set(He,Oe,Tt,qt),Me.equals(ze)===!1&&(n.clearColor(He,Oe,Tt,qt),Me.copy(ze))},reset:function(){Y=!1,de=null,Me.set(-1,0,0,0)}}}function t(){let Y=!1,ze=!1,de=null,Me=null,He=null;return{setReversed:function(Oe){ze=Oe},setTest:function(Oe){Oe?te(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!Y&&(n.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(ze&&(Oe=Fb[Oe]),Me!==Oe){switch(Oe){case uu:n.depthFunc(n.NEVER);break;case du:n.depthFunc(n.ALWAYS);break;case hu:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case fu:n.depthFunc(n.EQUAL);break;case pu:n.depthFunc(n.GEQUAL);break;case mu:n.depthFunc(n.GREATER);break;case gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Oe}},setLocked:function(Oe){Y=Oe},setClear:function(Oe){He!==Oe&&(n.clearDepth(Oe),He=Oe)},reset:function(){Y=!1,de=null,Me=null,He=null}}}function i(){let Y=!1,ze=null,de=null,Me=null,He=null,Oe=null,Tt=null,qt=null,ln=null;return{setTest:function(bt){Y||(bt?te(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(bt){ze!==bt&&!Y&&(n.stencilMask(bt),ze=bt)},setFunc:function(bt,pn,Nn){(de!==bt||Me!==pn||He!==Nn)&&(n.stencilFunc(bt,pn,Nn),de=bt,Me=pn,He=Nn)},setOp:function(bt,pn,Nn){(Oe!==bt||Tt!==pn||qt!==Nn)&&(n.stencilOp(bt,pn,Nn),Oe=bt,Tt=pn,qt=Nn)},setLocked:function(bt){Y=bt},setClear:function(bt){ln!==bt&&(n.clearStencil(bt),ln=bt)},reset:function(){Y=!1,ze=null,de=null,Me=null,He=null,Oe=null,Tt=null,qt=null,ln=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,h=[],p=null,m=!1,v=null,g=null,f=null,w=null,_=null,S=null,P=null,T=new Et(0,0,0),A=0,F=!1,X=null,b=null,M=null,D=null,I=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,C=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=C>=1):z.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=C>=2);let O=null,se={},fe=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),H=new Qt().fromArray(fe),j=new Qt().fromArray(ce);function W(Y,ze,de,Me){let He=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(Y,Oe),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<de;Tt++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(ze,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,He):n.texImage2D(ze+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,He);return Oe}let K={};K[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),te(n.DEPTH_TEST),s.setFunc(eo),ot(!1),ke(gf),te(n.CULL_FACE),V(kr);function te(Y){l[Y]!==!0&&(n.enable(Y),l[Y]=!0)}function ae(Y){l[Y]!==!1&&(n.disable(Y),l[Y]=!1)}function le(Y,ze){return u[Y]!==ze?(n.bindFramebuffer(Y,ze),u[Y]=ze,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ze),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ze),!0):!1}function Ee(Y,ze){let de=h,Me=!1;if(Y){de=d.get(ze),de===void 0&&(de=[],d.set(ze,de));let He=Y.textures;if(de.length!==He.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,Tt=He.length;Oe<Tt;Oe++)de[Oe]=n.COLOR_ATTACHMENT0+Oe;de.length=He.length,Me=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Me=!0);Me&&n.drawBuffers(de)}function Se(Y){return p!==Y?(n.useProgram(Y),p=Y,!0):!1}let Re={[ms]:n.FUNC_ADD,[fv]:n.FUNC_SUBTRACT,[pv]:n.FUNC_REVERSE_SUBTRACT};Re[mv]=n.MIN,Re[gv]=n.MAX;let Ie={[vv]:n.ZERO,[xv]:n.ONE,[yv]:n.SRC_COLOR,[lu]:n.SRC_ALPHA,[Ev]:n.SRC_ALPHA_SATURATE,[wv]:n.DST_COLOR,[bv]:n.DST_ALPHA,[_v]:n.ONE_MINUS_SRC_COLOR,[cu]:n.ONE_MINUS_SRC_ALPHA,[Sv]:n.ONE_MINUS_DST_COLOR,[Mv]:n.ONE_MINUS_DST_ALPHA,[Av]:n.CONSTANT_COLOR,[Tv]:n.ONE_MINUS_CONSTANT_COLOR,[Cv]:n.CONSTANT_ALPHA,[Rv]:n.ONE_MINUS_CONSTANT_ALPHA};function V(Y,ze,de,Me,He,Oe,Tt,qt,ln,bt){if(Y===kr){m===!0&&(ae(n.BLEND),m=!1);return}if(m===!1&&(te(n.BLEND),m=!0),Y!==hv){if(Y!==v||bt!==F){if((g!==ms||_!==ms)&&(n.blendEquation(n.FUNC_ADD),g=ms,_=ms),bt)switch(Y){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ll:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ll:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}f=null,w=null,S=null,P=null,T.set(0,0,0),A=0,v=Y,F=bt}return}He=He||ze,Oe=Oe||de,Tt=Tt||Me,(ze!==g||He!==_)&&(n.blendEquationSeparate(Re[ze],Re[He]),g=ze,_=He),(de!==f||Me!==w||Oe!==S||Tt!==P)&&(n.blendFuncSeparate(Ie[de],Ie[Me],Ie[Oe],Ie[Tt]),f=de,w=Me,S=Oe,P=Tt),(qt.equals(T)===!1||ln!==A)&&(n.blendColor(qt.r,qt.g,qt.b,ln),T.copy(qt),A=ln),v=Y,F=!1}function at(Y,ze){Y.side===Gn?ae(n.CULL_FACE):te(n.CULL_FACE);let de=Y.side===$n;ze&&(de=!de),ot(de),Y.blending===Zs&&Y.transparent===!1?V(kr):V(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),s.setFunc(Y.depthFunc),s.setTest(Y.depthTest),s.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Me=Y.stencilWrite;o.setTest(Me),Me&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ve(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(Y){X!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),X=Y)}function ke(Y){Y!==cv?(te(n.CULL_FACE),Y!==b&&(Y===gf?n.cullFace(n.BACK):Y===uv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),b=Y}function Fe(Y){Y!==M&&(G&&n.lineWidth(Y),M=Y)}function Ve(Y,ze,de){Y?(te(n.POLYGON_OFFSET_FILL),(D!==ze||I!==de)&&(n.polygonOffset(ze,de),D=ze,I=de)):ae(n.POLYGON_OFFSET_FILL)}function Ue(Y){Y?te(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=n.TEXTURE0+U-1),O!==Y&&(n.activeTexture(Y),O=Y)}function E(Y,ze,de){de===void 0&&(O===null?de=n.TEXTURE0+U-1:de=O);let Me=se[de];Me===void 0&&(Me={type:void 0,texture:void 0},se[de]=Me),(Me.type!==Y||Me.texture!==ze)&&(O!==de&&(n.activeTexture(de),O=de),n.bindTexture(Y,ze||K[Y]),Me.type=Y,Me.texture=ze)}function ee(){let Y=se[O];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ge(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Je(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xe(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(Y){H.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),H.copy(Y))}function Pe(Y){j.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function vt(Y,ze){let de=c.get(ze);de===void 0&&(de=new WeakMap,c.set(ze,de));let Me=de.get(Y);Me===void 0&&(Me=n.getUniformBlockIndex(ze,Y.name),de.set(Y,Me))}function je(Y,ze){let Me=c.get(ze).get(Y);a.get(ze)!==Me&&(n.uniformBlockBinding(ze,Me,Y.__bindingPointIndex),a.set(ze,Me))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},O=null,se={},u={},d=new WeakMap,h=[],p=null,m=!1,v=null,g=null,f=null,w=null,_=null,S=null,P=null,T=new Et(0,0,0),A=0,F=!1,X=null,b=null,M=null,D=null,I=null,H.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:te,disable:ae,bindFramebuffer:le,drawBuffers:Ee,useProgram:Se,setBlending:V,setMaterial:at,setFlipSided:ot,setCullFace:ke,setLineWidth:Fe,setPolygonOffset:Ve,setScissorTest:Ue,activeTexture:L,bindTexture:E,unbindTexture:ee,compressedTexImage2D:ge,compressedTexImage3D:we,texImage2D:ve,texImage3D:Xe,updateUBOMapping:vt,uniformBlockBinding:je,texStorage2D:qe,texStorage3D:pe,texSubImage2D:_e,texSubImage3D:Je,compressedTexSubImage2D:Ne,compressedTexSubImage3D:me,scissor:et,viewport:Pe,reset:ut}}function up(n,e,t,i){let r=Bb(i);switch(t){case Ap:return n*e;case Cp:return n*e;case Rp:return n*e*2;case Pp:return n*e/r.components*r.byteLength;case Rd:return n*e/r.components*r.byteLength;case Ip:return n*e*2/r.components*r.byteLength;case Pd:return n*e*2/r.components*r.byteLength;case Tp:return n*e*3/r.components*r.byteLength;case Oi:return n*e*4/r.components*r.byteLength;case Id:return n*e*4/r.components*r.byteLength;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rl:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:case Su:return Math.max(n,16)*Math.max(e,8)/4;case bu:case wu:return Math.max(n,8)*Math.max(e,8)/2;case Eu:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ol:case Hu:case Gu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lp:case Wu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bb(n){switch(n){case mr:case wp:return{byteLength:1,components:1};case Xo:case Sp:case Qo:return{byteLength:2,components:1};case Td:case Cd:return{byteLength:2,components:4};case xs:case Ad:case fr:return{byteLength:4,components:1};case Ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function zb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return p?new OffscreenCanvas(L,E):pl("canvas")}function v(L,E,ee){let ge=1,we=Ue(L);if((we.width>ee||we.height>ee)&&(ge=ee/Math.max(we.width,we.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _e=Math.floor(ge*we.width),Je=Math.floor(ge*we.height);d===void 0&&(d=m(_e,Je));let Ne=E?m(_e,Je):d;return Ne.width=_e,Ne.height=Je,Ne.getContext("2d").drawImage(L,0,0,_e,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+_e+"x"+Je+")."),Ne}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),L;return L}function g(L){return L.generateMipmaps&&L.minFilter!==Pi&&L.minFilter!==Fi}function f(L){n.generateMipmap(L)}function w(L,E,ee,ge,we=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e=E;if(E===n.RED&&(ee===n.FLOAT&&(_e=n.R32F),ee===n.HALF_FLOAT&&(_e=n.R16F),ee===n.UNSIGNED_BYTE&&(_e=n.R8)),E===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(_e=n.R8UI),ee===n.UNSIGNED_SHORT&&(_e=n.R16UI),ee===n.UNSIGNED_INT&&(_e=n.R32UI),ee===n.BYTE&&(_e=n.R8I),ee===n.SHORT&&(_e=n.R16I),ee===n.INT&&(_e=n.R32I)),E===n.RG&&(ee===n.FLOAT&&(_e=n.RG32F),ee===n.HALF_FLOAT&&(_e=n.RG16F),ee===n.UNSIGNED_BYTE&&(_e=n.RG8)),E===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(_e=n.RG8UI),ee===n.UNSIGNED_SHORT&&(_e=n.RG16UI),ee===n.UNSIGNED_INT&&(_e=n.RG32UI),ee===n.BYTE&&(_e=n.RG8I),ee===n.SHORT&&(_e=n.RG16I),ee===n.INT&&(_e=n.RG32I)),E===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(_e=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(_e=n.RGB16UI),ee===n.UNSIGNED_INT&&(_e=n.RGB32UI),ee===n.BYTE&&(_e=n.RGB8I),ee===n.SHORT&&(_e=n.RGB16I),ee===n.INT&&(_e=n.RGB32I)),E===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(_e=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(_e=n.RGBA16UI),ee===n.UNSIGNED_INT&&(_e=n.RGBA32UI),ee===n.BYTE&&(_e=n.RGBA8I),ee===n.SHORT&&(_e=n.RGBA16I),ee===n.INT&&(_e=n.RGBA32I)),E===n.RGB&&ee===n.UNSIGNED_INT_5_9_9_9_REV&&(_e=n.RGB9_E5),E===n.RGBA){let Je=we?ul:Zt.getTransfer(ge);ee===n.FLOAT&&(_e=n.RGBA32F),ee===n.HALF_FLOAT&&(_e=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(_e=Je===an?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT_4_4_4_4&&(_e=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(_e=n.RGB5_A1)}return(_e===n.R16F||_e===n.R32F||_e===n.RG16F||_e===n.RG32F||_e===n.RGBA16F||_e===n.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function _(L,E){let ee;return L?E===null||E===xs||E===io?ee=n.DEPTH24_STENCIL8:E===fr?ee=n.DEPTH32F_STENCIL8:E===Xo&&(ee=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xs||E===io?ee=n.DEPTH_COMPONENT24:E===fr?ee=n.DEPTH_COMPONENT32F:E===Xo&&(ee=n.DEPTH_COMPONENT16),ee}function S(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pi&&L.minFilter!==Fi?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function P(L){let E=L.target;E.removeEventListener("dispose",P),A(E),E.isVideoTexture&&u.delete(E)}function T(L){let E=L.target;E.removeEventListener("dispose",T),X(E)}function A(L){let E=i.get(L);if(E.__webglInit===void 0)return;let ee=L.source,ge=h.get(ee);if(ge){let we=ge[E.__cacheKey];we.usedTimes--,we.usedTimes===0&&F(L),Object.keys(ge).length===0&&h.delete(ee)}i.remove(L)}function F(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let ee=L.source,ge=h.get(ee);delete ge[E.__cacheKey],o.memory.textures--}function X(L){let E=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(E.__webglFramebuffer[ge]))for(let we=0;we<E.__webglFramebuffer[ge].length;we++)n.deleteFramebuffer(E.__webglFramebuffer[ge][we]);else n.deleteFramebuffer(E.__webglFramebuffer[ge]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ge])}else{if(Array.isArray(E.__webglFramebuffer))for(let ge=0;ge<E.__webglFramebuffer.length;ge++)n.deleteFramebuffer(E.__webglFramebuffer[ge]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ge=0;ge<E.__webglColorRenderbuffer.length;ge++)E.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ge]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=L.textures;for(let ge=0,we=ee.length;ge<we;ge++){let _e=i.get(ee[ge]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(ee[ge])}i.remove(L)}let b=0;function M(){b=0}function D(){let L=b;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),b+=1,L}function I(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function U(L,E){let ee=i.get(L);if(L.isVideoTexture&&Fe(L),L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){let ge=L.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(ee,L,E);return}}t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+E)}function G(L,E){let ee=i.get(L);if(L.version>0&&ee.__version!==L.version){j(ee,L,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+E)}function C(L,E){let ee=i.get(L);if(L.version>0&&ee.__version!==L.version){j(ee,L,E);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+E)}function z(L,E){let ee=i.get(L);if(L.version>0&&ee.__version!==L.version){W(ee,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+E)}let O={[yu]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[_u]:n.MIRRORED_REPEAT},se={[Pi]:n.NEAREST,[Ov]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[Fi]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},fe={[Hv]:n.NEVER,[Yv]:n.ALWAYS,[Gv]:n.LESS,[Np]:n.LEQUAL,[Wv]:n.EQUAL,[jv]:n.GEQUAL,[qv]:n.GREATER,[Xv]:n.NOTEQUAL};function ce(L,E){if(E.type===fr&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Fi||E.magFilter===Cc||E.magFilter===Ia||E.magFilter===vs||E.minFilter===Fi||E.minFilter===Cc||E.minFilter===Ia||E.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,O[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,O[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,O[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,se[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pi||E.minFilter!==Ia&&E.minFilter!==vs||E.type===fr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function H(L,E){let ee=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",P));let ge=E.source,we=h.get(ge);we===void 0&&(we={},h.set(ge,we));let _e=I(E);if(_e!==L.__cacheKey){we[_e]===void 0&&(we[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),we[_e].usedTimes++;let Je=we[L.__cacheKey];Je!==void 0&&(we[L.__cacheKey].usedTimes--,Je.usedTimes===0&&F(E)),L.__cacheKey=_e,L.__webglTexture=we[_e].texture}return ee}function j(L,E,ee){let ge=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ge=n.TEXTURE_3D);let we=H(L,E),_e=E.source;t.bindTexture(ge,L.__webglTexture,n.TEXTURE0+ee);let Je=i.get(_e);if(_e.version!==Je.__version||we===!0){t.activeTexture(n.TEXTURE0+ee);let Ne=Zt.getPrimaries(Zt.workingColorSpace),me=E.colorSpace===Ur?null:Zt.getPrimaries(E.colorSpace),qe=E.colorSpace===Ur||Ne===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let pe=v(E.image,!1,r.maxTextureSize);pe=Ve(E,pe);let ve=s.convert(E.format,E.colorSpace),Xe=s.convert(E.type),et=w(E.internalFormat,ve,Xe,E.colorSpace,E.isVideoTexture);ce(ge,E);let Pe,vt=E.mipmaps,je=E.isVideoTexture!==!0,ut=Je.__version===void 0||we===!0,Y=_e.dataReady,ze=S(E,pe);if(E.isDepthTexture)et=_(E.format===ro,E.type),ut&&(je?t.texStorage2D(n.TEXTURE_2D,1,et,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,et,pe.width,pe.height,0,ve,Xe,null));else if(E.isDataTexture)if(vt.length>0){je&&ut&&t.texStorage2D(n.TEXTURE_2D,ze,et,vt[0].width,vt[0].height);for(let de=0,Me=vt.length;de<Me;de++)Pe=vt[de],je?Y&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Pe.width,Pe.height,ve,Xe,Pe.data):t.texImage2D(n.TEXTURE_2D,de,et,Pe.width,Pe.height,0,ve,Xe,Pe.data);E.generateMipmaps=!1}else je?(ut&&t.texStorage2D(n.TEXTURE_2D,ze,et,pe.width,pe.height),Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,ve,Xe,pe.data)):t.texImage2D(n.TEXTURE_2D,0,et,pe.width,pe.height,0,ve,Xe,pe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){je&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,et,vt[0].width,vt[0].height,pe.depth);for(let de=0,Me=vt.length;de<Me;de++)if(Pe=vt[de],E.format!==Oi)if(ve!==null)if(je){if(Y)if(E.layerUpdates.size>0){let He=up(Pe.width,Pe.height,E.format,E.type);for(let Oe of E.layerUpdates){let Tt=Pe.data.subarray(Oe*He/Pe.data.BYTES_PER_ELEMENT,(Oe+1)*He/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Oe,Pe.width,Pe.height,1,ve,Tt,0,0)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Pe.width,Pe.height,pe.depth,ve,Pe.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,et,Pe.width,Pe.height,pe.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Pe.width,Pe.height,pe.depth,ve,Xe,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,et,Pe.width,Pe.height,pe.depth,0,ve,Xe,Pe.data)}else{je&&ut&&t.texStorage2D(n.TEXTURE_2D,ze,et,vt[0].width,vt[0].height);for(let de=0,Me=vt.length;de<Me;de++)Pe=vt[de],E.format!==Oi?ve!==null?je?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Pe.width,Pe.height,ve,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,de,et,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?Y&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Pe.width,Pe.height,ve,Xe,Pe.data):t.texImage2D(n.TEXTURE_2D,de,et,Pe.width,Pe.height,0,ve,Xe,Pe.data)}else if(E.isDataArrayTexture)if(je){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,et,pe.width,pe.height,pe.depth),Y)if(E.layerUpdates.size>0){let de=up(pe.width,pe.height,E.format,E.type);for(let Me of E.layerUpdates){let He=pe.data.subarray(Me*de/pe.data.BYTES_PER_ELEMENT,(Me+1)*de/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,pe.width,pe.height,1,ve,Xe,He)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ve,Xe,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,et,pe.width,pe.height,pe.depth,0,ve,Xe,pe.data);else if(E.isData3DTexture)je?(ut&&t.texStorage3D(n.TEXTURE_3D,ze,et,pe.width,pe.height,pe.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ve,Xe,pe.data)):t.texImage3D(n.TEXTURE_3D,0,et,pe.width,pe.height,pe.depth,0,ve,Xe,pe.data);else if(E.isFramebufferTexture){if(ut)if(je)t.texStorage2D(n.TEXTURE_2D,ze,et,pe.width,pe.height);else{let de=pe.width,Me=pe.height;for(let He=0;He<ze;He++)t.texImage2D(n.TEXTURE_2D,He,et,de,Me,0,ve,Xe,null),de>>=1,Me>>=1}}else if(vt.length>0){if(je&&ut){let de=Ue(vt[0]);t.texStorage2D(n.TEXTURE_2D,ze,et,de.width,de.height)}for(let de=0,Me=vt.length;de<Me;de++)Pe=vt[de],je?Y&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ve,Xe,Pe):t.texImage2D(n.TEXTURE_2D,de,et,ve,Xe,Pe);E.generateMipmaps=!1}else if(je){if(ut){let de=Ue(pe);t.texStorage2D(n.TEXTURE_2D,ze,et,de.width,de.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Xe,pe)}else t.texImage2D(n.TEXTURE_2D,0,et,ve,Xe,pe);g(E)&&f(ge),Je.__version=_e.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function W(L,E,ee){if(E.image.length!==6)return;let ge=H(L,E),we=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+ee);let _e=i.get(we);if(we.version!==_e.__version||ge===!0){t.activeTexture(n.TEXTURE0+ee);let Je=Zt.getPrimaries(Zt.workingColorSpace),Ne=E.colorSpace===Ur?null:Zt.getPrimaries(E.colorSpace),me=E.colorSpace===Ur||Je===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let qe=E.isCompressedTexture||E.image[0].isCompressedTexture,pe=E.image[0]&&E.image[0].isDataTexture,ve=[];for(let Me=0;Me<6;Me++)!qe&&!pe?ve[Me]=v(E.image[Me],!0,r.maxCubemapSize):ve[Me]=pe?E.image[Me].image:E.image[Me],ve[Me]=Ve(E,ve[Me]);let Xe=ve[0],et=s.convert(E.format,E.colorSpace),Pe=s.convert(E.type),vt=w(E.internalFormat,et,Pe,E.colorSpace),je=E.isVideoTexture!==!0,ut=_e.__version===void 0||ge===!0,Y=we.dataReady,ze=S(E,Xe);ce(n.TEXTURE_CUBE_MAP,E);let de;if(qe){je&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,vt,Xe.width,Xe.height);for(let Me=0;Me<6;Me++){de=ve[Me].mipmaps;for(let He=0;He<de.length;He++){let Oe=de[He];E.format!==Oi?et!==null?je?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,0,0,Oe.width,Oe.height,et,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,vt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,0,0,Oe.width,Oe.height,et,Pe,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He,vt,Oe.width,Oe.height,0,et,Pe,Oe.data)}}}else{if(de=E.mipmaps,je&&ut){de.length>0&&ze++;let Me=Ue(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,vt,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(pe){je?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ve[Me].width,ve[Me].height,et,Pe,ve[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,vt,ve[Me].width,ve[Me].height,0,et,Pe,ve[Me].data);for(let He=0;He<de.length;He++){let Tt=de[He].image[Me].image;je?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,0,0,Tt.width,Tt.height,et,Pe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,vt,Tt.width,Tt.height,0,et,Pe,Tt.data)}}else{je?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,et,Pe,ve[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,vt,et,Pe,ve[Me]);for(let He=0;He<de.length;He++){let Oe=de[He];je?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,0,0,et,Pe,Oe.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,He+1,vt,et,Pe,Oe.image[Me])}}}g(E)&&f(n.TEXTURE_CUBE_MAP),_e.__version=we.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function K(L,E,ee,ge,we,_e){let Je=s.convert(ee.format,ee.colorSpace),Ne=s.convert(ee.type),me=w(ee.internalFormat,Je,Ne,ee.colorSpace);if(!i.get(E).__hasExternalTextures){let pe=Math.max(1,E.width>>_e),ve=Math.max(1,E.height>>_e);we===n.TEXTURE_3D||we===n.TEXTURE_2D_ARRAY?t.texImage3D(we,_e,me,pe,ve,E.depth,0,Je,Ne,null):t.texImage2D(we,_e,me,pe,ve,0,Je,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ke(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,we,i.get(ee).__webglTexture,0,ot(E)):(we===n.TEXTURE_2D||we>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,we,i.get(ee).__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(L,E,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let ge=E.depthTexture,we=ge&&ge.isDepthTexture?ge.type:null,_e=_(E.stencilBuffer,we),Je=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=ot(E);ke(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,_e,E.width,E.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,_e,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_e,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Je,n.RENDERBUFFER,L)}else{let ge=E.textures;for(let we=0;we<ge.length;we++){let _e=ge[we],Je=s.convert(_e.format,_e.colorSpace),Ne=s.convert(_e.type),me=w(_e.internalFormat,Je,Ne,_e.colorSpace),qe=ot(E);ee&&ke(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,me,E.width,E.height):ke(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe,me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let ge=i.get(E.depthTexture).__webglTexture,we=ot(E);if(E.depthTexture.format===Js)ke(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ge,0);else if(E.depthTexture.format===ro)ke(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function le(L){let E=i.get(L),ee=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ge=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ge){let we=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ge.removeEventListener("dispose",we)};ge.addEventListener("dispose",we),E.__depthDisposeCallback=we}E.__boundDepthTexture=ge}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");ae(E.__webglFramebuffer,L)}else if(ee){E.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ge]),E.__webglDepthbuffer[ge]===void 0)E.__webglDepthbuffer[ge]=n.createRenderbuffer(),te(E.__webglDepthbuffer[ge],L,!1);else{let we=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),te(E.__webglDepthbuffer,L,!1);else{let ge=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(L,E,ee){let ge=i.get(L);E!==void 0&&K(ge.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&le(L)}function Se(L){let E=L.texture,ee=i.get(L),ge=i.get(E);L.addEventListener("dispose",T);let we=L.textures,_e=L.isWebGLCubeRenderTarget===!0,Je=we.length>1;if(Je||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=E.version,o.memory.textures++),_e){ee.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[Ne]=[];for(let me=0;me<E.mipmaps.length;me++)ee.__webglFramebuffer[Ne][me]=n.createFramebuffer()}else ee.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)ee.__webglFramebuffer[Ne]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Je)for(let Ne=0,me=we.length;Ne<me;Ne++){let qe=i.get(we[Ne]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ke(L)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ne=0;Ne<we.length;Ne++){let me=we[Ne];ee.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[Ne]);let qe=s.convert(me.format,me.colorSpace),pe=s.convert(me.type),ve=w(me.internalFormat,qe,pe,me.colorSpace,L.isXRRenderTarget===!0),Xe=ot(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,ve,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,ee.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),te(ee.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),ce(n.TEXTURE_CUBE_MAP,E);for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let me=0;me<E.mipmaps.length;me++)K(ee.__webglFramebuffer[Ne][me],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,me);else K(ee.__webglFramebuffer[Ne],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);g(E)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Ne=0,me=we.length;Ne<me;Ne++){let qe=we[Ne],pe=i.get(qe);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),ce(n.TEXTURE_2D,qe),K(ee.__webglFramebuffer,L,qe,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,0),g(qe)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ne=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,ge.__webglTexture),ce(Ne,E),E.mipmaps&&E.mipmaps.length>0)for(let me=0;me<E.mipmaps.length;me++)K(ee.__webglFramebuffer[me],L,E,n.COLOR_ATTACHMENT0,Ne,me);else K(ee.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,Ne,0);g(E)&&f(Ne),t.unbindTexture()}L.depthBuffer&&le(L)}function Re(L){let E=L.textures;for(let ee=0,ge=E.length;ee<ge;ee++){let we=E[ee];if(g(we)){let _e=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Je=i.get(we).__webglTexture;t.bindTexture(_e,Je),f(_e),t.unbindTexture()}}}let Ie=[],V=[];function at(L){if(L.samples>0){if(ke(L)===!1){let E=L.textures,ee=L.width,ge=L.height,we=n.COLOR_BUFFER_BIT,_e=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Je=i.get(L),Ne=E.length>1;if(Ne)for(let me=0;me<E.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let me=0;me<E.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(we|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(we|=n.STENCIL_BUFFER_BIT)),Ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Je.__webglColorRenderbuffer[me]);let qe=i.get(E[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,ee,ge,0,0,ee,ge,we,n.NEAREST),c===!0&&(Ie.length=0,V.length=0,Ie.push(n.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ie.push(_e),V.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let me=0;me<E.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,Je.__webglColorRenderbuffer[me]);let qe=i.get(E[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ot(L){return Math.min(r.maxSamples,L.samples)}function ke(L){let E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Ve(L,E){let ee=L.colorSpace,ge=L.format,we=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ee!==Gr&&ee!==Ur&&(Zt.getTransfer(ee)===an?(ge!==Oi||we!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}function Ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=M,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=C,this.setTextureCube=z,this.rebindTextures=Ee,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ke}function Vb(n,e){function t(i,r=Ur){let s,o=Zt.getTransfer(r);if(i===mr)return n.UNSIGNED_BYTE;if(i===Td)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ep)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wp)return n.BYTE;if(i===Sp)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===Ad)return n.INT;if(i===xs)return n.UNSIGNED_INT;if(i===fr)return n.FLOAT;if(i===Qo)return n.HALF_FLOAT;if(i===Ap)return n.ALPHA;if(i===Tp)return n.RGB;if(i===Oi)return n.RGBA;if(i===Cp)return n.LUMINANCE;if(i===Rp)return n.LUMINANCE_ALPHA;if(i===Js)return n.DEPTH_COMPONENT;if(i===ro)return n.DEPTH_STENCIL;if(i===Pp)return n.RED;if(i===Rd)return n.RED_INTEGER;if(i===Ip)return n.RG;if(i===Pd)return n.RG_INTEGER;if(i===Id)return n.RGBA_INTEGER;if(i===nl||i===il||i===rl||i===sl)if(o===an)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===il)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bu||i===Mu||i===wu||i===Su)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Su)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eu||i===Au||i===Tu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Eu||i===Au)return o===an?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Tu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cu||i===Ru||i===Pu||i===Iu||i===Lu||i===Du||i===Nu||i===Uu||i===ku||i===Fu||i===Ou||i===Bu||i===zu||i===Vu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ru)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Iu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Du)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ou)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===Hu||i===Gu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ol)return o===an?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lp||i===Wu||i===qu||i===Xu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ol)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ld=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bi=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hb={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),f=this._getHandJoint(l,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&h>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hb)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wb=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new bi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zi({vertexShader:Gb,fragmentShader:Wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new _s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Br{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,m=null,v=new cd,g=t.getContextAttributes(),f=null,w=null,_=[],S=[],P=new kt,T=null,A=new Yn;A.layers.enable(1),A.viewport=new Qt;let F=new Yn;F.layers.enable(2),F.viewport=new Qt;let X=[A,F],b=new ld;b.layers.enable(1),b.layers.enable(2);let M=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=_[W];return K===void 0&&(K=new qo,_[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=_[W];return K===void 0&&(K=new qo,_[W]=K),K.getGripSpace()},this.getHand=function(W){let K=_[W];return K===void 0&&(K=new qo,_[W]=K),K.getHandSpace()};function I(W){let K=S.indexOf(W.inputSource);if(K===-1)return;let te=_[K];te!==void 0&&(te.update(W.inputSource,W.frame,l||o),te.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let W=0;W<_.length;W++){let K=S[W];K!==null&&(S[W]=null,_[W].disconnect(K))}M=null,D=null,v.reset(),e.setRenderTarget(f),p=null,h=null,d=null,r=null,w=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new gr(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,te=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?ro:Js,te=g.stencil?io:xs);let le={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new gr(h.textureWidth,h.textureHeight,{format:Oi,type:mr,depthTexture:new bl(h.textureWidth,h.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(W){for(let K=0;K<W.removed.length;K++){let te=W.removed[K],ae=S.indexOf(te);ae>=0&&(S[ae]=null,_[ae].disconnect(te))}for(let K=0;K<W.added.length;K++){let te=W.added[K],ae=S.indexOf(te);if(ae===-1){for(let Ee=0;Ee<_.length;Ee++)if(Ee>=S.length){S.push(te),ae=Ee;break}else if(S[Ee]===null){S[Ee]=te,ae=Ee;break}if(ae===-1)break}let le=_[ae];le&&le.connect(te)}}let C=new Q,z=new Q;function O(W,K,te){C.setFromMatrixPosition(K.matrixWorld),z.setFromMatrixPosition(te.matrixWorld);let ae=C.distanceTo(z),le=K.projectionMatrix.elements,Ee=te.projectionMatrix.elements,Se=le[14]/(le[10]-1),Re=le[14]/(le[10]+1),Ie=(le[9]+1)/le[5],V=(le[9]-1)/le[5],at=(le[8]-1)/le[0],ot=(Ee[8]+1)/Ee[0],ke=Se*at,Fe=Se*ot,Ve=ae/(-at+ot),Ue=Ve*-at;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ue),W.translateZ(Ve),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),le[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let L=Se+Ve,E=Re+Ve,ee=ke-Ue,ge=Fe+(ae-Ue),we=Ie*Re/E*L,_e=V*Re/E*L;W.projectionMatrix.makePerspective(ee,ge,we,_e,L,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function se(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let K=W.near,te=W.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(te=v.depthFar)),b.near=F.near=A.near=K,b.far=F.far=A.far=te,(M!==b.near||D!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),M=b.near,D=b.far);let ae=W.parent,le=b.cameras;se(b,ae);for(let Ee=0;Ee<le.length;Ee++)se(le[Ee],ae);le.length===2?O(b,A,F):b.projectionMatrix.copy(A.projectionMatrix),fe(W,b,ae)};function fe(W,K,te){te===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(te.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Yu*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(W){c=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ce=null;function H(W,K){if(u=K.getViewerPose(l||o),m=K,u!==null){let te=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ae=!1;te.length!==b.cameras.length&&(b.cameras.length=0,ae=!0);for(let Ee=0;Ee<te.length;Ee++){let Se=te[Ee],Re=null;if(p!==null)Re=p.getViewport(Se);else{let V=d.getViewSubImage(h,Se);Re=V.viewport,Ee===0&&(e.setRenderTargetTextures(w,V.colorTexture,h.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(w))}let Ie=X[Ee];Ie===void 0&&(Ie=new Yn,Ie.layers.enable(Ee),Ie.viewport=new Qt,X[Ee]=Ie),Ie.matrix.fromArray(Se.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Se.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Re.x,Re.y,Re.width,Re.height),Ee===0&&(b.matrix.copy(Ie.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ae===!0&&b.cameras.push(Ie)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")){let Ee=d.getDepthInformation(te[0]);Ee&&Ee.isValid&&Ee.texture&&v.init(e,Ee,r.renderState)}}for(let te=0;te<_.length;te++){let ae=S[te],le=_[te];ae!==null&&le!==void 0&&le.update(ae,K,l||o)}ce&&ce(W,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let j=new Op;j.setAnimationLoop(H),this.setAnimationLoop=function(W){ce=W},this.dispose=function(){}}},fs=new $i,qb=new tn;function Xb(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Fp(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,w,_,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,S)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,w,_):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===$n&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===$n&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let w=e.get(f),_=w.envMap,S=w.envMapRotation;_&&(g.envMap.value=_,fs.copy(S),fs.x*=-1,fs.y*=-1,fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(fs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,w,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$n&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,_){let S=_.program;i.uniformBlockBinding(w,S)}function l(w,_){let S=r[w.id];S===void 0&&(m(w),S=u(w),r[w.id]=S,w.addEventListener("dispose",g));let P=_.program;i.updateUBOMapping(w,P);let T=e.render.frame;s[w.id]!==T&&(h(w),s[w.id]=T)}function u(w){let _=d();w.__bindingPointIndex=_;let S=n.createBuffer(),P=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,S),S}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let _=r[w.id],S=w.uniforms,P=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,A=S.length;T<A;T++){let F=Array.isArray(S[T])?S[T]:[S[T]];for(let X=0,b=F.length;X<b;X++){let M=F[X];if(p(M,T,X,P)===!0){let D=M.__offset,I=Array.isArray(M.value)?M.value:[M.value],U=0;for(let G=0;G<I.length;G++){let C=I[G],z=v(C);typeof C=="number"||typeof C=="boolean"?(M.__data[0]=C,n.bufferSubData(n.UNIFORM_BUFFER,D+U,M.__data)):C.isMatrix3?(M.__data[0]=C.elements[0],M.__data[1]=C.elements[1],M.__data[2]=C.elements[2],M.__data[3]=0,M.__data[4]=C.elements[3],M.__data[5]=C.elements[4],M.__data[6]=C.elements[5],M.__data[7]=0,M.__data[8]=C.elements[6],M.__data[9]=C.elements[7],M.__data[10]=C.elements[8],M.__data[11]=0):(C.toArray(M.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,_,S,P){let T=w.value,A=_+"_"+S;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{let F=P[A];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return P[A]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function m(w){let _=w.uniforms,S=0,P=16;for(let A=0,F=_.length;A<F;A++){let X=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,M=X.length;b<M;b++){let D=X[b],I=Array.isArray(D.value)?D.value:[D.value];for(let U=0,G=I.length;U<G;U++){let C=I[U],z=v(C),O=S%P,se=O%z.boundary,fe=O+se;S+=se,fe!==0&&P-fe<z.storage&&(S+=P-fe),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=z.storage}}}let T=S%P;return T>0&&(S+=P-T),w.__size=S,w.__cache={},this}function v(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function g(w){let _=w.target;_.removeEventListener("dispose",g);let S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Ml=class{constructor(e={}){let{canvas:t=Zv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let p=new Uint32Array(4),m=new Int32Array(4),v=null,g=null,f=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=Fr,this.toneMappingExposure=1;let _=this,S=!1,P=0,T=0,A=null,F=-1,X=null,b=new Qt,M=new Qt,D=null,I=new Et(0),U=0,G=t.width,C=t.height,z=1,O=null,se=null,fe=new Qt(0,0,G,C),ce=new Qt(0,0,G,C),H=!1,j=new $o,W=!1,K=!1,te=new tn,ae=new tn,le=new Q,Ee=new Qt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ie(){return A===null?z:1}let V=i;function at(R,Z){return t.getContext(R,Z)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),V===null){let Z="webgl2";if(V=at(Z,R),V===null)throw at(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ot,ke,Fe,Ve,Ue,L,E,ee,ge,we,_e,Je,Ne,me,qe,pe,ve,Xe,et,Pe,vt,je,ut,Y;function ze(){ot=new c_(V),ot.init(),je=new Vb(V,ot),ke=new i_(V,ot,e,je),Fe=new Ob(V),ke.reverseDepthBuffer&&Fe.buffers.depth.setReversed(!0),Ve=new h_(V),Ue=new Eb,L=new zb(V,ot,Fe,Ue,ke,je,Ve),E=new s_(_),ee=new l_(_),ge=new yx(V),ut=new t_(V,ge),we=new u_(V,ge,Ve,ut),_e=new p_(V,we,ge,Ve),et=new f_(V,ke,L),pe=new r_(Ue),Je=new Sb(_,E,ee,ot,ke,ut,pe),Ne=new Xb(_,Ue),me=new Tb,qe=new Db(ot),Xe=new e_(_,E,ee,Fe,_e,h,c),ve=new kb(_,_e,ke),Y=new jb(V,Ve,ke,Fe),Pe=new n_(V,ot,Ve),vt=new d_(V,ot,Ve),Ve.programs=Je.programs,_.capabilities=ke,_.extensions=ot,_.properties=Ue,_.renderLists=me,_.shadowMap=ve,_.state=Fe,_.info=Ve}ze();let de=new ud(_,V);this.xr=de,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(G,C,!1))},this.getSize=function(R){return R.set(G,C)},this.setSize=function(R,Z,ue=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,C=Z,t.width=Math.floor(R*z),t.height=Math.floor(Z*z),ue===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(G*z,C*z).floor()},this.setDrawingBufferSize=function(R,Z,ue){G=R,C=Z,z=ue,t.width=Math.floor(R*ue),t.height=Math.floor(Z*ue),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,Z,ue,he){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,Z,ue,he),Fe.viewport(b.copy(fe).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,Z,ue,he){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,Z,ue,he),Fe.scissor(M.copy(ce).multiplyScalar(z).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(R){Fe.setScissorTest(H=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(R=!0,Z=!0,ue=!0){let he=0;if(R){let ne=!1;if(A!==null){let Le=A.texture.format;ne=Le===Id||Le===Pd||Le===Rd}if(ne){let Le=A.texture.type,We=Le===mr||Le===xs||Le===Xo||Le===io||Le===Td||Le===Cd,tt=Xe.getClearColor(),nt=Xe.getClearAlpha(),ft=tt.r,mt=tt.g,Ye=tt.b;We?(p[0]=ft,p[1]=mt,p[2]=Ye,p[3]=nt,V.clearBufferuiv(V.COLOR,0,p)):(m[0]=ft,m[1]=mt,m[2]=Ye,m[3]=nt,V.clearBufferiv(V.COLOR,0,m))}else he|=V.COLOR_BUFFER_BIT}Z&&(he|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ue&&(he|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),me.dispose(),qe.dispose(),Ue.dispose(),E.dispose(),ee.dispose(),_e.dispose(),ut.dispose(),Y.dispose(),Je.dispose(),de.dispose(),de.removeEventListener("sessionstart",Kn),de.removeEventListener("sessionend",Ut),Vt.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=Ve.autoReset,Z=ve.enabled,ue=ve.autoUpdate,he=ve.needsUpdate,ne=ve.type;ze(),Ve.autoReset=R,ve.enabled=Z,ve.autoUpdate=ue,ve.needsUpdate=he,ve.type=ne}function Oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tt(R){let Z=R.target;Z.removeEventListener("dispose",Tt),qt(Z)}function qt(R){ln(R),Ue.remove(R)}function ln(R){let Z=Ue.get(R).programs;Z!==void 0&&(Z.forEach(function(ue){Je.releaseProgram(ue)}),R.isShaderMaterial&&Je.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ue,he,ne,Le){Z===null&&(Z=Se);let We=ne.isMesh&&ne.matrixWorld.determinant()<0,tt=yt(R,Z,ue,he,ne);Fe.setMaterial(he,We);let nt=ue.index,ft=1;if(he.wireframe===!0){if(nt=we.getWireframeAttribute(ue),nt===void 0)return;ft=2}let mt=ue.drawRange,Ye=ue.attributes.position,St=mt.start*ft,zt=(mt.start+mt.count)*ft;Le!==null&&(St=Math.max(St,Le.start*ft),zt=Math.min(zt,(Le.start+Le.count)*ft)),nt!==null?(St=Math.max(St,0),zt=Math.min(zt,nt.count)):Ye!=null&&(St=Math.max(St,0),zt=Math.min(zt,Ye.count));let jt=zt-St;if(jt<0||jt===1/0)return;ut.setup(ne,he,tt,ue,nt);let kn,Gt=Pe;if(nt!==null&&(kn=ge.get(nt),Gt=vt,Gt.setIndex(kn)),ne.isMesh)he.wireframe===!0?(Fe.setLineWidth(he.wireframeLinewidth*Ie()),Gt.setMode(V.LINES)):Gt.setMode(V.TRIANGLES);else if(ne.isLine){let rt=he.linewidth;rt===void 0&&(rt=1),Fe.setLineWidth(rt*Ie()),ne.isLineSegments?Gt.setMode(V.LINES):ne.isLineLoop?Gt.setMode(V.LINE_LOOP):Gt.setMode(V.LINE_STRIP)}else ne.isPoints?Gt.setMode(V.POINTS):ne.isSprite&&Gt.setMode(V.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Gt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let rt=ne._multiDrawStarts,En=ne._multiDrawCounts,Ht=ne._multiDrawCount,qn=nt?ge.get(nt).bytesPerElement:1,br=Ue.get(he).currentProgram.getUniforms();for(let zn=0;zn<Ht;zn++)br.setValue(V,"_gl_DrawID",zn),Gt.render(rt[zn]/qn,En[zn])}else if(ne.isInstancedMesh)Gt.renderInstances(St,jt,ne.count);else if(ue.isInstancedBufferGeometry){let rt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,En=Math.min(ue.instanceCount,rt);Gt.renderInstances(St,jt,En)}else Gt.render(St,jt)};function bt(R,Z,ue){R.transparent===!0&&R.side===Gn&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,Ot(R,Z,ue),R.side=Or,R.needsUpdate=!0,Ot(R,Z,ue),R.side=Gn):Ot(R,Z,ue)}this.compile=function(R,Z,ue=null){ue===null&&(ue=R),g=qe.get(ue),g.init(Z),w.push(g),ue.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(g.pushLight(ne),ne.castShadow&&g.pushShadow(ne))}),R!==ue&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(g.pushLight(ne),ne.castShadow&&g.pushShadow(ne))}),g.setupLights();let he=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Le=ne.material;if(Le)if(Array.isArray(Le))for(let We=0;We<Le.length;We++){let tt=Le[We];bt(tt,ue,ne),he.add(tt)}else bt(Le,ue,ne),he.add(Le)}),w.pop(),g=null,he},this.compileAsync=function(R,Z,ue=null){let he=this.compile(R,Z,ue);return new Promise(ne=>{function Le(){if(he.forEach(function(We){Ue.get(We).currentProgram.isReady()&&he.delete(We)}),he.size===0){ne(R);return}setTimeout(Le,10)}ot.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let pn=null;function Nn(R){pn&&pn(R)}function Kn(){Vt.stop()}function Ut(){Vt.start()}let Vt=new Op;Vt.setAnimationLoop(Nn),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(R){pn=R,de.setAnimationLoop(R),R===null?Vt.stop():Vt.start()},de.addEventListener("sessionstart",Kn),de.addEventListener("sessionend",Ut),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Z),Z=de.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Z,A),g=qe.get(R,w.length),g.init(Z),w.push(g),ae.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(ae),K=this.localClippingEnabled,W=pe.init(this.clippingPlanes,K),v=me.get(R,f.length),v.init(),f.push(v),de.enabled===!0&&de.isPresenting===!0){let Le=_.xr.getDepthSensingMesh();Le!==null&&yn(Le,Z,-1/0,_.sortObjects)}yn(R,Z,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(O,se),Re=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Re&&Xe.addToRenderList(v,R),this.info.render.frame++,W===!0&&pe.beginShadows();let ue=g.state.shadowsArray;ve.render(ue,R,Z),W===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=v.opaque,ne=v.transmissive;if(g.setupLights(),Z.isArrayCamera){let Le=Z.cameras;if(ne.length>0)for(let We=0,tt=Le.length;We<tt;We++){let nt=Le[We];mi(he,ne,R,nt)}Re&&Xe.render(R);for(let We=0,tt=Le.length;We<tt;We++){let nt=Le[We];Qn(v,R,nt,nt.viewport)}}else ne.length>0&&mi(he,ne,R,Z),Re&&Xe.render(R),Qn(v,R,Z);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,Z),ut.resetDefaultState(),F=-1,X=null,w.pop(),w.length>0?(g=w[w.length-1],W===!0&&pe.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function yn(R,Z,ue,he){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ue=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){he&&Ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ae);let We=_e.update(R),tt=R.material;tt.visible&&v.push(R,We,tt,ue,Ee.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){let We=_e.update(R),tt=R.material;if(he&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ee.copy(R.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Ee.copy(We.boundingSphere.center)),Ee.applyMatrix4(R.matrixWorld).applyMatrix4(ae)),Array.isArray(tt)){let nt=We.groups;for(let ft=0,mt=nt.length;ft<mt;ft++){let Ye=nt[ft],St=tt[Ye.materialIndex];St&&St.visible&&v.push(R,We,St,ue,Ee.z,Ye)}}else tt.visible&&v.push(R,We,tt,ue,Ee.z,null)}}let Le=R.children;for(let We=0,tt=Le.length;We<tt;We++)yn(Le[We],Z,ue,he)}function Qn(R,Z,ue,he){let ne=R.opaque,Le=R.transmissive,We=R.transparent;g.setupLightsView(ue),W===!0&&pe.setGlobalState(_.clippingPlanes,ue),he&&Fe.viewport(b.copy(he)),ne.length>0&&ai(ne,Z,ue),Le.length>0&&ai(Le,Z,ue),We.length>0&&ai(We,Z,ue),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function mi(R,Z,ue,he){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[he.id]===void 0&&(g.state.transmissionRenderTarget[he.id]=new gr(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Qo:mr,minFilter:vs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let Le=g.state.transmissionRenderTarget[he.id],We=he.viewport||b;Le.setSize(We.z,We.w);let tt=_.getRenderTarget();_.setRenderTarget(Le),_.getClearColor(I),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),Re&&Xe.render(ue);let nt=_.toneMapping;_.toneMapping=Fr;let ft=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),g.setupLightsView(he),W===!0&&pe.setGlobalState(_.clippingPlanes,he),ai(R,ue,he),L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le),ot.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Ye=0,St=Z.length;Ye<St;Ye++){let zt=Z[Ye],jt=zt.object,kn=zt.geometry,Gt=zt.material,rt=zt.group;if(Gt.side===Gn&&jt.layers.test(he.layers)){let En=Gt.side;Gt.side=$n,Gt.needsUpdate=!0,Ke(jt,ue,he,kn,Gt,rt),Gt.side=En,Gt.needsUpdate=!0,mt=!0}}mt===!0&&(L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le))}_.setRenderTarget(tt),_.setClearColor(I,U),ft!==void 0&&(he.viewport=ft),_.toneMapping=nt}function ai(R,Z,ue){let he=Z.isScene===!0?Z.overrideMaterial:null;for(let ne=0,Le=R.length;ne<Le;ne++){let We=R[ne],tt=We.object,nt=We.geometry,ft=he===null?We.material:he,mt=We.group;tt.layers.test(ue.layers)&&Ke(tt,Z,ue,nt,ft,mt)}}function Ke(R,Z,ue,he,ne,Le){R.onBeforeRender(_,Z,ue,he,ne,Le),R.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(_,Z,ue,he,R,Le),ne.transparent===!0&&ne.side===Gn&&ne.forceSinglePass===!1?(ne.side=$n,ne.needsUpdate=!0,_.renderBufferDirect(ue,Z,he,ne,R,Le),ne.side=Or,ne.needsUpdate=!0,_.renderBufferDirect(ue,Z,he,ne,R,Le),ne.side=Gn):_.renderBufferDirect(ue,Z,he,ne,R,Le),R.onAfterRender(_,Z,ue,he,ne,Le)}function Ot(R,Z,ue){Z.isScene!==!0&&(Z=Se);let he=Ue.get(R),ne=g.state.lights,Le=g.state.shadowsArray,We=ne.state.version,tt=Je.getParameters(R,ne.state,Le,Z,ue),nt=Je.getProgramCacheKey(tt),ft=he.programs;he.environment=R.isMeshStandardMaterial?Z.environment:null,he.fog=Z.fog,he.envMap=(R.isMeshStandardMaterial?ee:E).get(R.envMap||he.environment),he.envMapRotation=he.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,ft===void 0&&(R.addEventListener("dispose",Tt),ft=new Map,he.programs=ft);let mt=ft.get(nt);if(mt!==void 0){if(he.currentProgram===mt&&he.lightsStateVersion===We)return dt(R,tt),mt}else tt.uniforms=Je.getUniforms(R),R.onBeforeCompile(tt,_),mt=Je.acquireProgram(tt,nt),ft.set(nt,mt),he.uniforms=tt.uniforms;let Ye=he.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=pe.uniform),dt(R,tt),he.needsLights=Un(R),he.lightsStateVersion=We,he.needsLights&&(Ye.ambientLightColor.value=ne.state.ambient,Ye.lightProbe.value=ne.state.probe,Ye.directionalLights.value=ne.state.directional,Ye.directionalLightShadows.value=ne.state.directionalShadow,Ye.spotLights.value=ne.state.spot,Ye.spotLightShadows.value=ne.state.spotShadow,Ye.rectAreaLights.value=ne.state.rectArea,Ye.ltc_1.value=ne.state.rectAreaLTC1,Ye.ltc_2.value=ne.state.rectAreaLTC2,Ye.pointLights.value=ne.state.point,Ye.pointLightShadows.value=ne.state.pointShadow,Ye.hemisphereLights.value=ne.state.hemi,Ye.directionalShadowMap.value=ne.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ye.spotShadowMap.value=ne.state.spotShadowMap,Ye.spotLightMatrix.value=ne.state.spotLightMatrix,Ye.spotLightMap.value=ne.state.spotLightMap,Ye.pointShadowMap.value=ne.state.pointShadowMap,Ye.pointShadowMatrix.value=ne.state.pointShadowMatrix),he.currentProgram=mt,he.uniformsList=null,mt}function Mt(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=Qs.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function dt(R,Z){let ue=Ue.get(R);ue.outputColorSpace=Z.outputColorSpace,ue.batching=Z.batching,ue.batchingColor=Z.batchingColor,ue.instancing=Z.instancing,ue.instancingColor=Z.instancingColor,ue.instancingMorph=Z.instancingMorph,ue.skinning=Z.skinning,ue.morphTargets=Z.morphTargets,ue.morphNormals=Z.morphNormals,ue.morphColors=Z.morphColors,ue.morphTargetsCount=Z.morphTargetsCount,ue.numClippingPlanes=Z.numClippingPlanes,ue.numIntersection=Z.numClipIntersection,ue.vertexAlphas=Z.vertexAlphas,ue.vertexTangents=Z.vertexTangents,ue.toneMapping=Z.toneMapping}function yt(R,Z,ue,he,ne){Z.isScene!==!0&&(Z=Se),L.resetTextureUnits();let Le=Z.fog,We=he.isMeshStandardMaterial?Z.environment:null,tt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gr,nt=(he.isMeshStandardMaterial?ee:E).get(he.envMap||We),ft=he.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,mt=!!ue.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ye=!!ue.morphAttributes.position,St=!!ue.morphAttributes.normal,zt=!!ue.morphAttributes.color,jt=Fr;he.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(jt=_.toneMapping);let kn=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Gt=kn!==void 0?kn.length:0,rt=Ue.get(he),En=g.state.lights;if(W===!0&&(K===!0||R!==X)){let li=R===X&&he.id===F;pe.setState(he,R,li)}let Ht=!1;he.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==En.state.version||rt.outputColorSpace!==tt||ne.isBatchedMesh&&rt.batching===!1||!ne.isBatchedMesh&&rt.batching===!0||ne.isBatchedMesh&&rt.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&rt.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&rt.instancing===!1||!ne.isInstancedMesh&&rt.instancing===!0||ne.isSkinnedMesh&&rt.skinning===!1||!ne.isSkinnedMesh&&rt.skinning===!0||ne.isInstancedMesh&&rt.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&rt.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&rt.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&rt.instancingMorph===!1&&ne.morphTexture!==null||rt.envMap!==nt||he.fog===!0&&rt.fog!==Le||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==pe.numPlanes||rt.numIntersection!==pe.numIntersection)||rt.vertexAlphas!==ft||rt.vertexTangents!==mt||rt.morphTargets!==Ye||rt.morphNormals!==St||rt.morphColors!==zt||rt.toneMapping!==jt||rt.morphTargetsCount!==Gt)&&(Ht=!0):(Ht=!0,rt.__version=he.version);let qn=rt.currentProgram;Ht===!0&&(qn=Ot(he,Z,ne));let br=!1,zn=!1,Eo=!1,hn=qn.getUniforms(),Gi=rt.uniforms;if(Fe.useProgram(qn.program)&&(br=!0,zn=!0,Eo=!0),he.id!==F&&(F=he.id,zn=!0),br||X!==R){ke.reverseDepthBuffer?(te.copy(R.projectionMatrix),Kv(te),Qv(te),hn.setValue(V,"projectionMatrix",te)):hn.setValue(V,"projectionMatrix",R.projectionMatrix),hn.setValue(V,"viewMatrix",R.matrixWorldInverse);let li=hn.map.cameraPosition;li!==void 0&&li.setValue(V,le.setFromMatrixPosition(R.matrixWorld)),ke.logarithmicDepthBuffer&&hn.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&hn.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,zn=!0,Eo=!0)}if(ne.isSkinnedMesh){hn.setOptional(V,ne,"bindMatrix"),hn.setOptional(V,ne,"bindMatrixInverse");let li=ne.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),hn.setValue(V,"boneTexture",li.boneTexture,L))}ne.isBatchedMesh&&(hn.setOptional(V,ne,"batchingTexture"),hn.setValue(V,"batchingTexture",ne._matricesTexture,L),hn.setOptional(V,ne,"batchingIdTexture"),hn.setValue(V,"batchingIdTexture",ne._indirectTexture,L),hn.setOptional(V,ne,"batchingColorTexture"),ne._colorsTexture!==null&&hn.setValue(V,"batchingColorTexture",ne._colorsTexture,L));let Zr=ue.morphAttributes;if((Zr.position!==void 0||Zr.normal!==void 0||Zr.color!==void 0)&&et.update(ne,ue,qn),(zn||rt.receiveShadow!==ne.receiveShadow)&&(rt.receiveShadow=ne.receiveShadow,hn.setValue(V,"receiveShadow",ne.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Gi.envMap.value=nt,Gi.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&Z.environment!==null&&(Gi.envMapIntensity.value=Z.environmentIntensity),zn&&(hn.setValue(V,"toneMappingExposure",_.toneMappingExposure),rt.needsLights&&Kt(Gi,Eo),Le&&he.fog===!0&&Ne.refreshFogUniforms(Gi,Le),Ne.refreshMaterialUniforms(Gi,he,z,C,g.state.transmissionRenderTarget[R.id]),Qs.upload(V,Mt(rt),Gi,L)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Qs.upload(V,Mt(rt),Gi,L),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&hn.setValue(V,"center",ne.center),hn.setValue(V,"modelViewMatrix",ne.modelViewMatrix),hn.setValue(V,"normalMatrix",ne.normalMatrix),hn.setValue(V,"modelMatrix",ne.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let li=he.uniformsGroups;for(let Rs=0,Kl=li.length;Rs<Kl;Rs++){let ua=li[Rs];Y.update(ua,qn),Y.bind(ua,qn)}}return qn}function Kt(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Un(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,Z,ue){Ue.get(R.texture).__webglTexture=Z,Ue.get(R.depthTexture).__webglTexture=ue;let he=Ue.get(R);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=ue===void 0,he.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){let ue=Ue.get(R);ue.__webglFramebuffer=Z,ue.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,ue=0){A=R,P=Z,T=ue;let he=!0,ne=null,Le=!1,We=!1;if(R){let nt=Ue.get(R);if(nt.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(V.FRAMEBUFFER,null),he=!1;else if(nt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(nt.__hasExternalTextures)L.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(nt.__boundDepthTexture!==Ye){if(Ye!==null&&Ue.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let ft=R.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(We=!0);let mt=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(mt[Z])?ne=mt[Z][ue]:ne=mt[Z],Le=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?ne=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(mt)?ne=mt[ue]:ne=mt,b.copy(R.viewport),M.copy(R.scissor),D=R.scissorTest}else b.copy(fe).multiplyScalar(z).floor(),M.copy(ce).multiplyScalar(z).floor(),D=H;if(Fe.bindFramebuffer(V.FRAMEBUFFER,ne)&&he&&Fe.drawBuffers(R,ne),Fe.viewport(b),Fe.scissor(M),Fe.setScissorTest(D),Le){let nt=Ue.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,nt.__webglTexture,ue)}else if(We){let nt=Ue.get(R.texture),ft=Z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,nt.__webglTexture,ue||0,ft)}F=-1},this.readRenderTargetPixels=function(R,Z,ue,he,ne,Le,We){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(tt=tt[We]),tt){Fe.bindFramebuffer(V.FRAMEBUFFER,tt);try{let nt=R.texture,ft=nt.format,mt=nt.type;if(!ke.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-he&&ue>=0&&ue<=R.height-ne&&V.readPixels(Z,ue,he,ne,je.convert(ft),je.convert(mt),Le)}finally{let nt=A!==null?Ue.get(A).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,Z,ue,he,ne,Le,We){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(tt=tt[We]),tt){let nt=R.texture,ft=nt.format,mt=nt.type;if(!ke.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=R.width-he&&ue>=0&&ue<=R.height-ne){Fe.bindFramebuffer(V.FRAMEBUFFER,tt);let Ye=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ye),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(Z,ue,he,ne,je.convert(ft),je.convert(mt),0);let St=A!==null?Ue.get(A).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,St);let zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Jv(V,zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ye),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.deleteBuffer(Ye),V.deleteSync(zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Z=null,ue=0){R.isTexture!==!0&&(al("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1]);let he=Math.pow(2,-ue),ne=Math.floor(R.image.width*he),Le=Math.floor(R.image.height*he),We=Z!==null?Z.x:0,tt=Z!==null?Z.y:0;L.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,ue,0,0,We,tt,ne,Le),Fe.unbindTexture()},this.copyTextureToTexture=function(R,Z,ue=null,he=null,ne=0){R.isTexture!==!0&&(al("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,R=arguments[1],Z=arguments[2],ne=arguments[3]||0,ue=null);let Le,We,tt,nt,ft,mt;ue!==null?(Le=ue.max.x-ue.min.x,We=ue.max.y-ue.min.y,tt=ue.min.x,nt=ue.min.y):(Le=R.image.width,We=R.image.height,tt=0,nt=0),he!==null?(ft=he.x,mt=he.y):(ft=0,mt=0);let Ye=je.convert(Z.format),St=je.convert(Z.type);L.setTexture2D(Z,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let zt=V.getParameter(V.UNPACK_ROW_LENGTH),jt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),kn=V.getParameter(V.UNPACK_SKIP_PIXELS),Gt=V.getParameter(V.UNPACK_SKIP_ROWS),rt=V.getParameter(V.UNPACK_SKIP_IMAGES),En=R.isCompressedTexture?R.mipmaps[ne]:R.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,En.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,En.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,tt),V.pixelStorei(V.UNPACK_SKIP_ROWS,nt),R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ne,ft,mt,Le,We,Ye,St,En.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ne,ft,mt,En.width,En.height,Ye,En.data):V.texSubImage2D(V.TEXTURE_2D,ne,ft,mt,Le,We,Ye,St,En),V.pixelStorei(V.UNPACK_ROW_LENGTH,zt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,jt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,kn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Gt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,rt),ne===0&&Z.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Fe.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,ue=null,he=null,ne=0){R.isTexture!==!0&&(al("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ue=arguments[0]||null,he=arguments[1]||null,R=arguments[2],Z=arguments[3],ne=arguments[4]||0);let Le,We,tt,nt,ft,mt,Ye,St,zt,jt=R.isCompressedTexture?R.mipmaps[ne]:R.image;ue!==null?(Le=ue.max.x-ue.min.x,We=ue.max.y-ue.min.y,tt=ue.max.z-ue.min.z,nt=ue.min.x,ft=ue.min.y,mt=ue.min.z):(Le=jt.width,We=jt.height,tt=jt.depth,nt=0,ft=0,mt=0),he!==null?(Ye=he.x,St=he.y,zt=he.z):(Ye=0,St=0,zt=0);let kn=je.convert(Z.format),Gt=je.convert(Z.type),rt;if(Z.isData3DTexture)L.setTexture3D(Z,0),rt=V.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)L.setTexture2DArray(Z,0),rt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let En=V.getParameter(V.UNPACK_ROW_LENGTH),Ht=V.getParameter(V.UNPACK_IMAGE_HEIGHT),qn=V.getParameter(V.UNPACK_SKIP_PIXELS),br=V.getParameter(V.UNPACK_SKIP_ROWS),zn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,jt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,jt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ft),V.pixelStorei(V.UNPACK_SKIP_IMAGES,mt),R.isDataTexture||R.isData3DTexture?V.texSubImage3D(rt,ne,Ye,St,zt,Le,We,tt,kn,Gt,jt.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(rt,ne,Ye,St,zt,Le,We,tt,kn,jt.data):V.texSubImage3D(rt,ne,Ye,St,zt,Le,We,tt,kn,Gt,jt),V.pixelStorei(V.UNPACK_ROW_LENGTH,En),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ht),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qn),V.pixelStorei(V.UNPACK_SKIP_ROWS,br),V.pixelStorei(V.UNPACK_SKIP_IMAGES,zn),ne===0&&Z.generateMipmaps&&V.generateMipmap(rt),Fe.unbindTexture()},this.initRenderTarget=function(R){Ue.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Fe.unbindTexture()},this.resetState=function(){P=0,T=0,A=null,Fe.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ld?"display-p3":"srgb",t.unpackColorSpace=Zt.workingColorSpace===Ul?"display-p3":"srgb"}};var co=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var uo=class extends Vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new Q,Sl=new Q,dp=new tn,Ho=new jo,Ka=new so,su=new Q,hp=new Q,Zo=class extends Zn{constructor(e=new Pn,t=new uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)wl.fromBufferAttribute(t,r-1),Sl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=wl.distanceTo(Sl);e.setAttribute("lineDistance",new nn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),Ka.radius+=s,e.ray.intersectsSphere(Ka)===!1)return;dp.copy(r).invert(),Ho.copy(e.ray).applyMatrix4(dp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=l){let f=u.getX(v),w=u.getX(v+1),_=Qa(this,e,Ho,c,f,w);_&&t.push(_)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(p),f=Qa(this,e,Ho,c,v,g);f&&t.push(f)}}else{let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=p,g=m-1;v<g;v+=l){let f=Qa(this,e,Ho,c,v,v+1);f&&t.push(f)}if(this.isLineLoop){let v=Qa(this,e,Ho,c,m-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Qa(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(wl.fromBufferAttribute(o,r),Sl.fromBufferAttribute(o,s),t.distanceSqToSegment(wl,Sl,su,hp)>i)return;su.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(su);if(!(c<e.near||c>e.far))return{distance:c,point:hp.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var fp=new Q,pp=new Q,dd=class extends Zo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)fp.fromBufferAttribute(t,r),pp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+fp.distanceTo(pp);e.setAttribute("lineDistance",new nn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ho=class extends bi{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var El=class n extends Pn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new Q,u=new kt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let p=i+d/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(a,3)),this.setAttribute("uv",new nn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Al=class n extends Pn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],p=[],m=0,v=[],g=i/2,f=0;w(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new nn(d,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(p,2));function w(){let S=new Q,P=new Q,T=0,A=(t-e)/i;for(let F=0;F<=s;F++){let X=[],b=F/s,M=b*(t-e)+e;for(let D=0;D<=r;D++){let I=D/r,U=I*c+a,G=Math.sin(U),C=Math.cos(U);P.x=M*G,P.y=-b*i+g,P.z=M*C,d.push(P.x,P.y,P.z),S.set(G,A,C).normalize(),h.push(S.x,S.y,S.z),p.push(I,1-b),X.push(m++)}v.push(X)}for(let F=0;F<r;F++)for(let X=0;X<s;X++){let b=v[X][F],M=v[X+1][F],D=v[X+1][F+1],I=v[X][F+1];e>0&&(u.push(b,M,I),T+=3),t>0&&(u.push(M,D,I),T+=3)}l.addGroup(f,T,0),f+=T}function _(S){let P=m,T=new kt,A=new Q,F=0,X=S===!0?e:t,b=S===!0?1:-1;for(let D=1;D<=r;D++)d.push(0,g*b,0),h.push(0,b,0),p.push(.5,.5),m++;let M=m;for(let D=0;D<=r;D++){let U=D/r*c+a,G=Math.cos(U),C=Math.sin(U);A.x=X*C,A.y=g*b,A.z=X*G,d.push(A.x,A.y,A.z),h.push(0,b,0),T.x=G*.5+.5,T.y=C*.5*b+.5,p.push(T.x,T.y),m++}for(let D=0;D<r;D++){let I=P+D,U=M+D;S===!0?u.push(U,U+1,I):u.push(U+1,U,I),F+=3}l.addGroup(f,F,S===!0?1:2),f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tl=class n extends Pn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new Q,h=new Q,p=[],m=[],v=[],g=[];for(let f=0;f<=i;f++){let w=[],_=f/i,S=0;f===0&&o===0?S=.5/t:f===i&&c===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){let T=P/t;d.x=-e*Math.cos(r+T*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+T*s)*Math.sin(o+_*a),m.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),g.push(T+S,1-_),w.push(l++)}u.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){let _=u[f][w+1],S=u[f][w],P=u[f+1][w],T=u[f+1][w+1];(f!==0||o>0)&&p.push(_,S,T),(f!==i-1||c<Math.PI)&&p.push(S,P,T)}this.setIndex(p),this.setAttribute("position",new nn(m,3)),this.setAttribute("normal",new nn(v,3)),this.setAttribute("uv",new nn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dp,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends Hr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ni(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function el(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hd=class extends fo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case _f:s=e,a=2*t-i;break;case bf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _f:o=e,c=2*i-t;break;case bf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),v=m*m,g=v*m,f=-h*g+2*h*v-h*m,w=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,_=(-1-p)*g+(1.5+p)*v+.5*m,S=p*g-p*v;for(let P=0;P!==a;++P)s[P]=f*o[u+P]+w*o[l+P]+_*o[c+P]+S*o[d+P];return s}},fd=class extends fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},pd=class extends fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cl:t=this.InterpolantFactoryMethodDiscrete;break;case ju:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cl;case this.InterpolantFactoryMethodLinear:return ju;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Yb(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Rc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,h=d-i,p=d+i;for(let m=0;m!==i;++m){let v=t[d+m];if(v!==t[h+m]||v!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=ju;var bs=class extends zi{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=cl;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends zi{};md.prototype.ValueTypeName="color";var gd=class extends zi{};gd.prototype.ValueTypeName="number";var vd=class extends fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)zr.slerpFlat(s,0,o,l-a,o,l,c);return s}},Rl=class extends zi{InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}};Rl.prototype.ValueTypeName="quaternion";Rl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends zi{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=cl;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends zi{};xd.prototype.ValueTypeName="vector";var yd=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},$b=new yd,_d=class{constructor(e){this.manager=e!==void 0?e:$b,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_d.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends Zn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pl=class extends Jo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ou=new tn,mp=new Q,gp=new Q,Il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(mp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var vp=new tn,Go=new Q,au=new Q,bd=class extends Il{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Go.setFromMatrixPosition(e.matrixWorld),i.position.copy(Go),au.copy(i.position),au.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(au),i.updateMatrixWorld(),r.makeTranslation(-Go.x,-Go.y,-Go.z),vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vp)}},Ll=class extends Jo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Md=class extends Il{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ko=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new Md}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nd="\\[\\]\\.:\\/",Zb=new RegExp("["+Nd+"]","g"),Ud="[^"+Nd+"]",Jb="[^"+Nd.replace("\\.","")+"]",Kb=/((?:WC+[\/:])*)/.source.replace("WC",Ud),Qb=/(WCOD+)?/.source.replace("WCOD",Jb),eM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ud),tM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ud),nM=new RegExp("^"+Kb+Qb+eM+tM+"$"),iM=["material","materials","bones","map"],wd=class{constructor(e,t,i){let r=i||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},un=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zb,"")}static parseTrackName(e){let t=nM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);iM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=wd;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fw=new Float32Array(1);var xp=new tn,ws=class{constructor(e,t,i=0,r=1/0){this.ray=new jo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(e,t=!0,i=[]){return Sd(e,this,i,t),i.sort(yp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Sd(e[r],this,i,t);return i.sort(yp),i}};function yp(n,e){return n.distance-e.distance}function Sd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Sd(s[o],e,t,!0)}}var tl=new Ii,Dl=class extends dd{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Pn;s.setIndex(new Rn(i,1)),s.setAttribute("position",new Rn(r,3)),super(s,new uo({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&tl.setFromObject(this.object),tl.isEmpty())return;let t=tl.min,i=tl.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var mo=(n,e,t)=>No(n,e,Object.entries(t)),vr=Math.PI/180,ii=n=>+n.toFixed(3),rM=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),xr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function kd(){let n=wt("date"),e=Date.parse(wt("fromDay")),t=Date.parse(wt("toDay"));if(wt("period")==="day")return[n];if(wt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function Fd(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let c=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*c,Math.atan2(i-o*c,s*c)/vr]}function sM({m:n,times:e,position:t,mode:i}){let r=Math.max(vn("radius"),Math.ceil(n.radius+3)),s=vn("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of kd())for(let h of a){let p=t(h,on(d));for(let m of[-1,1])for(let v=-6;v<=6;v++){let g=Fd(p,r,m*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);g&&o.push(g)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(o.reduce((d,h)=>Math.max(d,Math.abs(h[1])*2),15)+2*s/r/vr)),l=Array.from({length:41},(d,h)=>{let p=(h/40-.5)*c,m=o.filter(f=>Math.abs(p-f[1])<c/40+8+s/r/vr);m.length||(m=[o.reduce((f,w)=>Math.abs(f[1]-p)<Math.abs(w[1]-p)?f:w)]);let v=m.reduce((f,w)=>Math.min(f,w[0]),1/0)-s,g=m.reduce((f,w)=>Math.max(f,w[0]),-1/0)+s;return[ii((v+g)/2),ii(Math.max(n.length*.55,g-v))]}),u=Math.max(...l.map(([d,h])=>2*Math.abs(d)+h));if(u>vn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ge("radius").value=r,Ge("aperture").value=c;for(let d of["rx","ry","rz","tilt"])Ge(d).value=0;return["orbit","sella","petal","double"].includes(wt("receiver"))||(Ge("receiver").value="orbit"),Ge("envelope").value=JSON.stringify({rows:l,width:u}),o.length+" puntos \xB7 "+kd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Wp({m:n,marks:e,scale:t,titles:i,back:r=!1,color:s="#26363a"}){let o=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),a=14,c=r?Math.ceil(5*Math.sqrt(Math.max(30,Math.min(260,Math.max(n.radius*t,n.length*.14*t)))/60)):0,l=n.planar?n.height/2:n.radius,u=[];for(let{s:_}of e.filter(S=>S.program))for(let S of[-1,1])for(let P of[-1,1]){let T=Fd(_,o,S*n.length/2,P*l);T&&Math.abs(T[1])<150&&u.push(T)}if(!u.length)return null;let d=Math.min(300,Math.ceil(2*Math.max(...u.map(_=>Math.abs(_[1])))+22/o/vr)),h=Math.min(...u.map(_=>_[0]))-a-c,p=Math.max(...u.map(_=>_[0]))+a,m=ii(p-h),v=o*d*vr,g={hours:[],frame:[],signature:[]},f=3.6;g.frame.push([[1,1],[m-1,1],[m-1,v-1],[1,v-1],[1,1]]);let w=[];for(let{s:_,label:S,major:P}of e){let T=Fd(_,o,0,0);if(!T)continue;let A=ii((T[1]/d+.5)*v);if(A<9||A>v-9)continue;let F=P?3.4:1.7;g.hours.push([[1,A],[1+F,A]],[[m-1-c-F,A],[m-1-c,A]]),P&&S&&w.every(X=>Math.abs(X-A)>f*1.25)&&w.push(A)&&g.signature.push({x:5.4,y:A+f*.35,t:S,f},{x:m-c-5.4,y:A+f*.35,t:S,f,a:"end"})}return g.signature.push({x:m/2,y:6,t:i[0],f:f*.86,a:"middle"},{x:m/2,y:v-4,t:i[1],f:f*.86,a:"middle"}),{r:o,arc:d,profile:{rows:[[ii((h+p)/2),m],[ii((h+p)/2),m]],width:m},art:{layers:g,w:m,h:v,stroke:.3,font:f,exclusion:0,color:s}}}function Od(n,{position:e}){let t=n.o.back,i=t&&n.o.r?1+n.o.thick/n.o.r:1,r=n.width,s=n.height,o=wt("date").slice(0,4),a=wt("date"),c={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},l=(f,w,_)=>c.signature.push({x:f,y:w,t:_}),u=(f,w)=>{w.length>1&&c[f].push(w)};function d(f,w){let _=e(f,on(w));if(_.alt<=0)return null;let S=n.trace(new Q,new Q(..._.world).negate());return S?.face.materialIndex===0?[ii((t?1-S.uv.x:S.uv.x)*r),ii((1-S.uv.y)*s)]:null}function h(f,w){let _=[];for(let S of w)(!S||_.length&&Math.abs(_.at(-1)[1]-S[1])>s*.55)&&(u(f,_),_=[]),S&&_.push(S);u(f,_)}let p=Math.max(1,vn("spacing"));if(wt("grid")==="polar"){for(let f=0;f<360;f+=30)u("grid",[[r/2,s/2],[r/2+Math.min(r,s)*.47*Math.cos(f*vr),s/2+Math.min(r,s)*.47*Math.sin(f*vr)]]);for(let f=p;f<Math.min(r,s)/2;f+=p)u("grid",Array.from({length:73},(w,_)=>[r/2+f*Math.cos(_*5*vr),s/2+f*Math.sin(_*5*vr)]))}else if(wt("grid")!=="off"){for(let f=p;f<r;f+=p)u("grid",[[f,0],[f,s]]);for(let f=p;f<s;f+=p)u("grid",[[0,f],[r,f]])}let m=Array.from({length:12},(f,w)=>o+"-"+String(w+1).padStart(2,"0")+"-21"),v=[o+"-12-21",o+"-03-20",o+"-06-21"];if(wt("lines")!=="off"){for(let f of wt("lines")==="monthly"?m:[a,...v])h("tracks",Array.from({length:73},(w,_)=>d(360+_*10,f)));for(let f=360;f<=1080;f+=Math.max(1,vn("hourStep")))h("hours",Array.from({length:13},(w,_)=>d(f,new Date(Date.UTC(+o,5,21+_*15)).toISOString().slice(0,10)))),f%60===0&&wt("lines")==="monthly"&&h("analemmas",[...m,m[0]].map(w=>{let _=Do(w,f,vn("lon"),wt("zone")).match(/(\d\d):(\d\d)/);if(!_)return null;let S=60*+_[1]+ +_[2]-f;return S-=1440*Math.round(S/1440),d(f-S,w)}))}if(wt("border")!=="off")for(let f of wt("border")==="two"?[.6,1.2]:[.6])u("frame",[[f,f],[r-f,f],[r-f,s-f],[f,s-f],[f,f]]);let g=n.o.kind==="screen"&&wt("marks")?JSON.parse(wt("marks")):null;if(g&&(c.hours.push(...g.layers.hours),c.signature.push(...g.layers.signature),wt("border")==="off"&&c.frame.push(...g.layers.frame)),wt("importArt")&&(c.external=JSON.parse(wt("importArt")).map(f=>f.map(([w,_])=>[w*r,_*s]))),wt("legendText")&&!g&&l(vn("tx"),vn("ty"),wt("legendText")),wt("coords")==="yes"&&l(2,s-2,wt("lat")+"\xB0  "+wt("lon")+"\xB0  "+wt("elev")+" m"),i!==1)for(let f in c)c[f]=c[f].map(w=>Array.isArray(w)?w.map(([_,S])=>[_,ii(S*i)]):{...w,y:ii(w.y*i)});return{layers:c,w:r,h:ii(s*i),stroke:vn("stroke"),font:vn("letterSize"),exclusion:vn("reserve"),color:g&&wt("inkColor")==="#885627"?g.color:wt("inkColor")}}function go(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,c,a,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=c,e.font=a+"px Georgia");for(let[d,h]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+c+'" fill="none">';for(let p of h){if(p.t!=null){if(![p.x,p.y].every(Number.isFinite))continue;let v=Number.isFinite(p.f)?p.f:a,g=["middle","end"].includes(p.a)?p.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=g==="middle"?"center":g,e.fillText(p.t,p.x,p.y)),u+='<text x="'+p.x+'" y="'+p.y+'" font-size="'+v+'" text-anchor="'+g+'" font-family="Georgia" stroke="none" fill="'+o+'">'+rM(p.t)+"</text>";continue}let m="M"+p.map(v=>v.map(ii).join(" ")).join("L");e&&e.stroke(new Path2D(m)),u+='<path d="'+m+'"/>'}u+="</g>"}return e&&e.restore(),xr(i,r,u)}function qp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ge("receiver").add(new Option(e,n));Ge("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+mo("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+Ci("margin","Margen \xB7 mm",3,0,25)+Ci("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ge("panel").insertAdjacentHTML("afterend",'<details data-section="inscripciones"><summary>Inscripciones \xB7 receptor</summary>'+mo("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+mo("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+mo("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+mo("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+mo("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+Ci("spacing","Paso \xB7 mm",5,1,50)+Ci("stroke","Trazo \xB7 mm",.12,.02,1)+Ci("letterSize","Texto \xB7 mm",2,.5,8)+Ci("reserve","Franja libre \xB7 mm",0,0,100)+Ci("tx","X \xB7 mm",2,0,600)+Ci("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function Xp(n,e,t,i){Ge("emptyLines").onclick=()=>{Ge("importArt").value="",Ge("applyArt").click()},Ge("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),c=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(h=>u.getAttribute(h)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let h of d.split("M").filter(Boolean)){let p=h.trim().split(/[ ,L\s]+/).map(Number);if(p.length<4||p.length%2||!p.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:p.length/2},(m,v)=>[(p[2*v]-c[0])/c[2],(p[2*v+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");Ge("importArt").value=JSON.stringify(l),Ge("applyArt").click()}catch(o){Ge("artInfo").textContent=o.message}finally{s.target.value=""}},Ge("adapt").onclick=async()=>{let s=Ge("adaptInfo");try{let o=sM(n());Ge("art").value="",e(!1);let{m:a,viewer:c,times:l,position:u,mode:d}=n(),h=c.receiver,p=d==="calendar"?[720]:l,m=kd(),v=Ge("cover"),g=v.getContext("2d");v.hidden=!1,g.clearRect(0,0,480,180);let f=0,w=0;for(let[_,S]of m.entries()){if(c.receiver!==h)return;for(let[P,T]of p.entries()){let A=i(h,a,u(T,on(S)));g.fillStyle=A.open?A.hits===A.open?"#479f83":A.hits?"#d19a41":"#c55043":"#566465",g.fillRect(480*P/p.length,180*_/m.length,480/p.length-1,180/m.length-1),f+=A.open,w+=A.hits}s.textContent=o+" "+w+"/"+f+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ge("artInfo").textContent="Activa primero un receptor.";return}return Od(s,n())}Ge("applyArt").onclick=()=>{let s=r();s&&(Ge("art").value=JSON.stringify(s),e(!1),Ge("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ge("clearArt").onclick=()=>{Ge("art").value="",e(!1)},Ge("svgArt").onclick=()=>{let s=r();s&&t("svg",go(s),"inscripciones")}}function jp(n,e){let t=ii,{o:i,width:r}=n,s=e.h,o=["screen","orbit","petal","double"].includes(i.kind),a=Array.from({length:121},(h,p)=>o?n.section(p/120):[0,r]),c=Math.min(...a.map(([h,p])=>h-p/2)),l=Math.max(...a.map(([h,p])=>h+p/2));function u([h,p]){let[m,v]=o?n.section(Math.max(0,Math.min(1,p/s))):[0,r];return[t(i.back?l-m+(h/r-.5)*v:m-c+(h/r-.5)*v),t(p)]}let d=[...a.map((h,p)=>u([0,s*p/120])),...a.map((h,p)=>u([r,s*p/120])).reverse()];return d.push(d[0]),{map:u,loop:d,sections:a,approx:["sphere","sella","spiral"].includes(i.kind),wide:t(l-c),h:s,w:r}}function Bd(n,e){let{o:t,width:i}=n;return t.engrave==="Ninguno"?"":'<g data-capa="grabado" fill="none" stroke="black" stroke-width=".08">'+Array.from({length:21},(r,s)=>'<path d="M0 '+s*e/20+"h"+(s%5?7:15)*i/512+'"/>').join("")+"</g>"+(t.engrave==="Escala y nombre"?'<text x="'+20*i/512+'" y="'+18*e/512+'" font-size="'+14*e/512+'" font-family="Georgia">SunMagic</text>':"")}var oM=n=>String(Math.round(n*10)/10).replace(".",",");function Yp(n,e){let t=ii,{map:i,loop:r,approx:s,wide:o,h:a}=jp(n,e),{o:c}=n,l='<path data-capa="'+(s?"referencia":"corte")+'" fill="none" stroke="black" d="M'+r.slice(0,-1).map(h=>h.join(" ")).join("L")+'Z"/>',u=["flat","axial"].includes(c.kind),d=c.back?"exterior":"interior";return{name:"receptor",title:"Receptor \xB7 cara "+d,w:o,h:t(a),note:s?"AVISO: esta superficie no se puede aplanar sin deformarla. El dibujo es un mapa orientativo: no lo cortes ni lo pegues.":u?"Pieza plana.":"Cara "+d+" de un cilindro de \xD8 "+oM(2*(c.r+(c.back?c.thick:0)))+" mm. "+(c.back?"Sirve con eje rotatorio, con el arco en vertical, o en plano sobre una l\xE1mina fina.":"El haz no entra bien: graba en plano una l\xE1mina fina y p\xE9gala."),sources:[{svg:xr(o,t(a),l)},{svg:go(e),map:i},{svg:xr(n.width,a,Bd(n,a)),map:i}]}}function $p(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,c=i.radius+25,l=ii,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(D,I,U,G)=>u+='<rect x="'+D+'" y="'+I+'" width="'+U+'" height="'+G+'"/>';d(a+t.B,c-i.radius*.58,i.length,i.radius),d(a-5,c+18,10,r),d(a-t.foot,c+t.H-2.5,2*t.foot,9.5),d(a-6,c-6,12,24),d(a+4,c-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let h=(D,I,U)=>'<text x="'+D+'" y="'+I+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+U+"</text>";u+=h(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+h(a+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+h(a+8,c+18,"Eje \xD84 \xB7 Z")+h(a+8,c+20+r/2,"\xD810 \xD7 "+r)+h(a-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 9,5 \xB7 altura del eje "+(t.H+8));let p={"planos/alzado.svg":xr(s,o,u)};if(!n)return p;p["receptor/completo.svg"]=go(e);for(let D of Object.keys(e.layers))p["receptor/"+D+".svg"]=go(e,null,D);let{map:m,loop:v,sections:g,approx:f,wide:w,h:_,w:S}=jp(n,e),{o:P}=n,T=f?"receptor/mapa-uv":"receptor/desarrollo-"+(P.back?"exterior":"interior"),A=[[f?"UV":"CUT",v]];for(let[D,I]of Object.entries(e.layers))for(let U of I)if(Array.isArray(U)){let G=[];for(let C=1;C<U.length;C++){let[z,O]=U[C-1],[se,fe]=U[C],ce=Math.min(240,Math.max(1,Math.ceil(Math.hypot(se-z,fe-O))));for(let H=0;H<=ce;H++){let j=[z+(se-z)*H/ce,O+(fe-O)*H/ce];e.exclusion>0&&Math.abs(j[0]-S/2)<e.exclusion/2?(G.length>1&&A.push([D,G]),G=[]):G.push(m(j))}}G.length>1&&A.push([D,G])}let F=A.map(([D,I])=>'<polyline data-layer="'+D+'" stroke="'+(D==="CUT"?"#d02824":"#175791")+'" points="'+I.map(U=>U.join(",")).join(" ")+'"/>'),X=D=>xr(w,l(_),'<g fill="none" stroke-width="'+e.stroke+'">'+D+"</g>");p[T+".svg"]=X(F.join("")),p[T+"-contorno.svg"]=X(F[0]);let b=["0","SECTION","2","ENTITIES"];for(let[D,I]of A)for(let U=1;U<I.length;U++){let[G,C]=I[U-1],[z,O]=I[U];(G!==z||C!==O)&&b.push(0,"LINE",8,D,10,l(G),20,l(_-C),30,0,11,l(z),21,l(_-O),31,0)}p[T+".dxf"]=b.concat(0,"ENDSEC",0,"EOF","").join(`
`);let M=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let D=0;D<=12;D++){let I=0;for(let G=0;G<80;G++)I+=n.point(G/80,D/12).distanceTo(n.point((G+1)/80,D/12));let U=g[D*10][1];M.push([l(D/12),l(U),l(I),l(I-U)].join(";"))}return p["receptor/deformacion.csv"]=M.join(`
`),p}var Zp={magic:"0.31.0",dial:"0.19.0",digital:"0.21.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.19.0",engine:"0.11.0",custom:"0.8.0",planar:"0.21.0",shadow:"0.11.0"};var vo=n=>!["off","flat","cylinder"].includes(n),zd=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),Jp=(n,e,t)=>n+(e-n)*t,Qp=(n,e,t)=>Math.max(e,Math.min(t,n)),Vd=n=>Math.sqrt(Qp(n,30,260)/60),em=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2,e.o.back?e.width/2-e.section(.5)[0]-n.length/2:0),clear:3.4*Vd(e.o.r)+2.5});function tm(n,e){let{rim:t,clear:i}=em(n,e),r=Vd(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function Kp(n,e){let t=r=>n[Qp(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,c,l,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(c.map((d,h)=>.5*(2*c[h]+(l[h]-a[h])*o+(2*a[h]-5*c[h]+4*l[h]-u[h])*o*o+(3*c[h]-a[h]-3*l[h]+u[h])*o**3)))}return[...i,n.at(-1)]}function nm({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=P=>(o.push(P),P),c={mounts:[],error:"",parts:[]},{r:l,thick:u,arc:d}=r.o,h=r.width,p=r.height,m=Vd(l),{rim:v,clear:g}=em(e,r),f=(P,T,A)=>t.inverse(r.point(P/h,.5+T/p,A).toArray()),w=(P,T)=>{let A=X=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(P.flat()),triVerts:new Uint32Array(X.flat())}))),F=A(T);if(F.status()!=="NoError"||Math.abs(F.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return F.volume()<0?A(T.map(X=>[X[0],X[2],X[1]])):F},_=P=>{let T=a(s.sphere(1,28)),A=P.map(([F,X,b,M])=>a(a(T.scale(M)).translate([F,X,b])));return a(s.union(A.slice(1).map((F,X)=>a(s.hull([A[X],F])))))};function S(P){let T=Math.max(24,Math.ceil(d/3)),A=12,F=(T+1)*(A+1),X=[],b=[];for(let I of[-P,u])for(let U=0;U<=T;U++)for(let G=0;G<=A;G++)X.push(t.inverse(r.point(G/A,U/T,I).toArray()));let M=(I,U,G)=>I*F+U*(A+1)+G,D=(I,U,G,C)=>b.push([I,U,G],[I,G,C]);for(let I=0;I<T;I++){for(let U=0;U<A;U++)D(M(0,I,U),M(0,I+1,U),M(0,I+1,U+1),M(0,I,U+1)),D(M(1,I,U),M(1,I,U+1),M(1,I+1,U+1),M(1,I+1,U));D(M(0,I,0),M(1,I,0),M(1,I+1,0),M(0,I+1,0)),D(M(0,I,A),M(0,I+1,A),M(1,I+1,A),M(1,I,A))}for(let I=0;I<A;I++)D(M(0,0,I),M(0,0,I+1),M(1,0,I+1),M(1,0,I)),D(M(0,T,I),M(1,T,I),M(1,T,I+1),M(0,T,I+1));return w(X,b)}try{let P=w(r.mesh.vertices.map(O=>t.inverse(O)),r.mesh.faces),T=w(i.parts[0].mesh.vertices.map(O=>t.inverse(zd(O,i.center,-1))),i.parts[0].mesh.faces),A=f(-g*.55,0,u+2.6*m),F=[-(e.length/2+v+g+1.5),-i.y-3.2],X=A[1]-F[1],b=Kp([[F[0]+1,F[1]+1,0,3.7],[F[0],F[1]-4,0,4.2],[F[0]-2.2*m,F[1]+X*.42,Jp(0,A[2],.42),3.2*m],[F[0]-1.2*m,F[1]+X*.78,Jp(0,A[2],.78),3.5*m],[...A,4.4*m],[...f(r.o.back?0:h*.16,0,u+2*m),4.5*m]],9),M=Math.min(p*.43,l*1.35),D=O=>Kp(r.o.back?[[0,0,3.9*m],[0,O*M*.3,3.4*m],[0,O*M*.65,2.8*m],[0,O*M,2*m]]:[[h*.05,0,3.9*m],[h*.3,O*M*.07,3.6*m],[h*.47,O*M*.3,3.2*m],[h*.52,O*M*.65,2.6*m],[h*.5,O*M,1.9*m]],7).map(([se,fe,ce])=>[...f(se,fe,u+ce*.35),ce]),U=a(s.difference([a(s.union([_(b),_(D(-1)),_(D(1))])),S(Math.min(12,l*.3)),P,T])).decompose().map(a).sort((O,se)=>se.volume()-O.volume())[0];if(!U||U.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let G=U.getMesh(),C=[],z=[];for(let O=0;O<G.vertProperties.length;O+=G.numProp)C.push(zd(t.forward(Array.from(G.vertProperties.slice(O,O+3))),i.center));for(let O=0;O<G.triVerts.length;O+=3)z.push(Array.from(G.triVerts.slice(O,O+3)));c.mounts=[-1,1].map(O=>zd(t.forward(f(r.o.back?1:h*.5,O*M*.9,u)),i.center)),c.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+U.volume().toFixed(3),mesh:{vertices:C,faces:z},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(P){c.error=P.message}finally{o.reverse().forEach(P=>P.delete())}return c}function im(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let c=new Uint8Array(a.reduce((d,h)=>d+(Array.isArray(h)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of a)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,o=0;for(let[a,c]of Object.entries(n)){let l=e.encode(a),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let v of u){d^=v;for(let g=0;g<8;g++)d=d>>>1^(d&1?3988292384:0)}let h=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],p=r([67324752],...h),m=r([33639248],20,...h,0,0,0,[0],[s]);t.push(p,l,u),i.push(m,l),s+=p.length+l.length+u.length,o+=m.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Hd,rm=(n=new URL(".",document.querySelector('script[src*="studio.js"]').src).href)=>Hd??(Hd=new Promise((e,t)=>{let i=document.createElement("script");i.src=n+"laser.js?v=0310",i.onload=()=>e(globalThis.sunLaser),i.onerror=()=>{Hd=null,t(Error("Archivos para l\xE1ser no disponibles"))},document.head.append(i)}));var Bt=n=>+n.toFixed(3),Mi=Math.PI/180;function hi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function Gd(n,e,t,i,r,s=0,o=!0,a=0,c=0){let l=n.Manifold,u=[],d=b=>(u.push(b),b),h=(b,M,D,I)=>d(b.translate([M,D,I])),p=(b,M,D,I,U,G)=>h(d(l.cube([I,U,G],!0)),b,M,D),m=(b,M,D=0,I=0,U=0,G=2,C=72)=>{let z=d(l.cylinder(M,b,b,C,!0));return G!==2&&(z=d(z.rotate(G===0?[0,90,0]:[-90,0,0]))),h(z,D,I,U)},v=(...b)=>d(l.difference(b)),g=(...b)=>d(l.union(b)),f=e.radius,w=e.length,_=19+f*.67+(e.reach||0),S=i+18,P=Math.max(32,f*1.54+6)+c,T=Math.min(3.2,f*.185),A=[],F=[];function X(b,M,D,I,U,G=!1){if(D.status()!=="NoError"||D.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let C=G?d(D.rotate([0,0,r])):D,z=C.getMesh(),O={vertices:hi(z.vertProperties),faces:hi(z.triVerts)};return A.push({name:b,material:M,mesh:O,note:I,dir:U,volume:Bt(C.volume())}),D}try{let z=function(ke,Fe,Ve,Ue,L){let E=Math.max(8,Math.ceil(Ve/Mi)),ee=[];for(let[we,_e]of[[ke,1],[Fe,-1]])for(let Je=0;Je<=E;Je++){let Ne=_e*Ve*(2*Je/E-1);ee.push([we*Math.sin(Ne),we*Math.cos(Ne)-e.bend])}let ge=d(new n.CrossSection([ee]));return h(d(d(ge.extrude(L-Ue)).rotate([0,90,0])),Ue,D,0)},O=function(ke,Fe){let{inner:Ve,outer:Ue,angle:L}=M,E=Math.min(t,.1);return v(z(Ve,Ue,L,ke,Fe),z(Math.max(.1,Ve-9),Ue+9,e.edge-G/e.bend,_+G,_+w-G),...[0,e.separation].map(ee=>z(e.bend+ee-E,e.bend+ee+e.thickness+E,e.edge+t/e.bend,_-t,_+w+t)))},se=function(ke,Fe){if(M)return O(ke,Fe);let Ve=(ke+Fe)/2,Ue=Fe-ke;return v(p(Ve,D+b/2,0,Ue,b+2*U,2*(f+t+I)),p(_+w/2,D+b/2,0,w-2*G,b+20,2*(f-G)),...C())},fe=function(ke,Fe){let Ve=ke+Fe*(T-2)/2,Ue=v(m(f+t+1,T+2,Ve,D,0,0),p(Ve,D-f-2,0,T+4,2*f+2,2*f+8)),L=m(f+t,T+1,ke+Fe*(T+1)/2,D,0,0);return v(Ue,L,p(ke+Fe*(T+1)/2,D-f,0,T+1,2*f,2*f+6))},b=e.planar?e.separation+e.thickness:0,M=e.curved?Zh(e,t,Ds):null,D=M?-(M.lo+M.hi)/2:e.planar?-b/2:-f*.42,{wall:I,cover:U,lip:G}=Ds,C=()=>[0,e.separation].map(ke=>p(_+w/2,D+ke+e.thickness/2,0,w+2*t,e.thickness+2*Math.min(t,.1),2*(f+t))),ce=e.planar?g(m(3,_-26,(_+2)/2,0,0,0),d(l.hull([m(3,1,_-12,0,0,0),M?z(M.inner,M.outer,Math.min(M.angle,7/e.bend),_-1.2,_-.2):p(_-.7,0,0,1,b+2*U,14)]))):d(l.hull([p(14,0,0,1,6,9),p(_-1.6,0,0,1.3,Math.max(3,f*.65),f*1.35)])),H=v(g(m(5.8,11.8),p(8,0,0,13,6,9),ce,e.planar?se(_-1.2,_+w-1.4):fe(_,1)),m(3.025,14)),j=e.planar?null:h(d(d(l.sphere(f,64)).scale([.68,1,1])),_+w+1,D,0),W=e.planar?null:d(l.intersection([j,p(_+w+1+f/2,D+f/2,0,f,f,2*f+2)])),K=e.planar?se(_+w-1.4,_+w+1.2):g(fe(_+w,-1),W);X("01-portacartucho","Aluminio",H,(e.planar?(M?"Marco curvo de radio interior "+Bt(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Bt(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Bt(f+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),X(e.planar?"02-cierre":"02-nariz","Resina opaca",K,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Bt(f+t)+" \xB7 fondo 2 \xB7 labio "+Bt(T),[2,0,0],!0);let te=v(g(p(-9,-15.9,0,9,4.2,12),p(-13,-7,0,5,17,12),m(4,27,-24.5,0,0,0),...[-1,1].map(ke=>g(p(0,-7,ke*7.8,12,14,3.6),m(6,3.6,0,0,ke*7.8))),p(0,-15.9,0,12,4.2,19.2)),m(2.15,24),m(1.05,12,-27,0,0,2),m(1.05,12,-27,0,0,1));X("03-horquilla","Aluminio",te,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let ae=v(m(3,11.7),m(2.05,14));X("04-casquillo","Bronce",ae,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let le=(ke,Fe,Ve,Ue)=>h(d(d(l.cylinder(Ve,ke,Fe,96,!0)).rotate([-90,0,0])),0,Ue+Ve/2,0),Ee=v(g(le(8,5,3,-S),m(5,i,0,-S+i/2,0,1)),m(1.65,14,0,-24,0,1),m(1.65,14,0,-S+6,0,1));X("05-pedestal","Lat\xF3n",Ee,"Columna \xD810 \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let Se=v(g(m(P,8.5,0,-S-2.75,0,1),le(P,P-1,1,-S+1.5)),m(P-2.9,9,0,-S-4.5,0,1),m(8.15,8,0,-S+2,0,1));X("06-base","Nogal",Se,"\xD8"+Bt(2*P)+" \xD7 9,5 \xB7 nogal o PETG \xB7 cajeado inferior \xD8"+Bt(2*P-5.8)+" \xD7 7 \xB7 paso \xD816,3 \xB7 pegada al lastre",[0,-3,0]),X("06-lastre","Acero",v(m(P-3,7,0,-S-3.5,0,1),m(2.2,10,0,-S-3,0,1),m(4,5,0,-S-5.3,0,1)),"\xD8"+Bt(2*P-6)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-4,0]),X("07-apoyo","Elast\xF3mero",v(m(P-1,1,0,-S-7.5,0,1),m(5,3,0,-S-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-5,0]);let Re=v(m(13,.8,0,0,-10),m(2.25,2,0,0,-10));X("08-limbo","Lat\xF3n",Re,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),X("09-eje","Acero",g(m(2,25,0,0,2.1),m(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),X("10-tuerca","Acero",v(m(4.04,3.2,0,0,11.2,2,6),m(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let Ie=(ke,Fe,Ve)=>g(m(3.5,Ve,0,ke+Fe*Ve/2,0,1),m(1.63,12.1,0,ke-Fe*5.95,0,1));X("11-fijacion-superior","Acero",m(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),X("12-fijacion-inferior","Acero",Ie(-S-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-6,0]);let V=d(m(4.075,65,0,0,0,0).rotate([0,0,s])),at=(ke,Fe)=>d(d(m(ke,Fe).rotate([a,0,0])).rotate([0,0,s])),ot=v(g(d(m(9,18,0,0,0,0).rotate([0,0,s])),m(5,15,0,-10.5,0,1)),V,at(1.1,28),m(1.65,10,0,-14,0,1));X("14-cojinete-polar","Bronce",ot,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),X("15-pasador","Acero",at(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Bt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let ke of o?[...new Set([...Array.from({length:61},(Fe,Ve)=>Ve-30),r])]:[]){let Fe=d(H.rotate([0,0,ke])),Ve=d(l.intersection([Fe,te])).volume();F.push([ke,Bt(Ve)])}return{parts:A,tests:F,B:_,H:S,y:D,angle:r,foot:P,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function am(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/Mi,s=Math.atan2(-i,e)/Mi,o=d=>{let h=Math.cos(s*Mi),p=Math.sin(s*Mi);return[d[0]*h-d[2]*p,d[1],d[0]*p+d[2]*h]},[a,c,l]=o(n.forward([0,1,0])),u=-a*Math.sin(r*Mi)+c*Math.cos(r*Mi);return{lat:Bt(r),turn:s,index:Bt(Math.atan2(l,u)/Mi)}}function lm(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(l=>-l),c=(l,u)=>l.map((d,h)=>d+u[h]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),a);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let h=Math.cos(s*Mi),p=Math.sin(s*Mi);l.mesh.vertices=l.mesh.vertices.map(([m,v,g])=>[m*h+g*p,v,-m*p+g*h])}d&&(l.mesh.vertices=l.mesh.vertices.map(h=>c(d(h),a)),l.dir=d(l.dir))}return n.lat=r,n}function Fl(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function cm(n,e,t,i,r,s,o){let a=i&&vo(i.o.kind);e.reach=a?Math.max(0,tm(e,i)-19-e.radius*.67):0;let c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(m=>m.map((v,g)=>v+u.center[g])),faces:i.mesh.faces}});if(a){let m=12-(u.center[1]+u.H+8+i.minY);m>0&&(u=s(c=Math.ceil(m),0));let v=()=>um(n,[...u.parts.filter(g=>/^(05|06|07|14)-/.test(g.name)),d()]).some(g=>g.includes("13-receptor"));for(let g=0;g<10&&v();g++)u=s(c+=15,l)}let h=()=>{if(i&&o)try{lM(n,e,t,u,i)}catch(m){u.mountError=m.message}};h();let p={name:"00",material:"Resina opaca",mesh:{vertices:hi(r.points).map(m=>t.forward(m).map((v,g)=>v+u.center[g])),faces:hi(r.indices)}};for(let m=0;m<16;m++){let{weight:v,X:g,Z:f}=Wd([p,...u.parts,...a?[d()]:[]]),w=u.foot-1-Math.hypot(g,f)/v;if(w>=10)break;u=s(c,l+=Math.ceil((13-w)/2.4)),h()}return u}function lM(n,e,t,i,r){if(!vo(r.o.kind))return cM(n,i,r);let s=nm({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function cM(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(Fl(n,t.mesh)),c=s(a.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(h=>Array.from({length:15},(p,m)=>t.point(h,.15+.05*m,t.o.thick).toArray().map((v,g)=>v+e.center[g]))).sort((h,p)=>h[1]-p[1]),u=[],d=0;for(let[h,p,m]of l){if(p-o<12||Math.hypot(h,m)<e.foot+8||u.some(A=>Math.hypot(A[0]-h,A[1]-m)<18))continue;if(++d>24)break;let v=(A,F,X)=>s(s(i.cylinder(F,A,A,32)).rotate([-90,0,0])).translate([h,X,m]),g=s(v(2.5,p-o+10,o)),f=s(v(7,3,o)),w=s(v(1.25,10,o-1)),P=s(i.difference([s(i.union([g,f])),w,c])).decompose().map(s).find(A=>A.boundingBox().min[1]<o+.01);if(!P||P.boundingBox().max[1]>p+9.99)continue;let T=P.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:P.volume(),mesh:{vertices:hi(T.vertProperties),faces:hi(T.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Bt(h)+" Z "+Bt(m)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([h,m]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function um(n,e,t=1){let i=[],r=["A;B;Volumen com\xFAn mm3"];try{for(let s of e){let o=Fl(n,s.mesh);i.push(o);let{min:a,max:c}=o.boundingBox();for(let l=0;l<i.length-1;l++){let u=i[l],d=u.boundingBox();if(a.some((p,m)=>p>=d.max[m]-1e-5*t||c[m]<=d.min[m]+1e-5*t))continue;let h=n.Manifold.intersection([o,u]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let p=h.volume();p>(t>1?.001:1e-4)*t**3&&r.push([e[l].name,s.name,p.toFixed(5)].join(";"))}finally{h.delete()}}}return r}finally{i.forEach(s=>s.delete())}}function sm(n,e,t,i,r=wt("date"),s=1){let o=(d,h)=>[Bt(s*(13+h*Math.sin(d*Mi))),Bt(s*(13-h*Math.cos(d*Mi)))],a='<g data-capa="referencia">'+[12.95,2.25].map(d=>'<circle cx="'+13*s+'" cy="'+13*s+'" r="'+Bt(d*s)+'"/>').join("")+"</g>",c="";function l(d,h,p){let[m,v]=o(d,12-h),[g,f]=o(d,12);a+='<path d="M'+m+" "+v+"L"+g+" "+f+'"/>',p!=null&&u(d,9.3,p)}function u(d,h,p){let[m,v]=o(d,h);c+='<text x="'+m+'" y="'+v+'" text-anchor="middle" dominant-baseline="middle">'+p+"</text>"}if(n==="calendar"){let d=m=>{let v=on(r.slice(0,4)+"-"+String(m).padStart(2,"0")+"-21");return t==="digital"?is(v,Math.min(330,i)):v},h=[[9.6,[12,1,2,3,4,5,6]],[8,[11,10,9,8,7]]],p=[];for(let[m,v]of h){let g=v.map(d),f=v.length>>1,w=[...g],_=Math.sign(g.at(-1)-g[0])||1,S=1/m/Mi;for(let P=f+1;P<g.length;P++)w[P]=_*Math.max(_*g[P],_*w[P-1]+S);for(let P=f-1;P>=0;P--)w[P]=_*Math.min(_*g[P],_*w[P+1]-S);v.forEach((P,T)=>{p.some(A=>Math.abs(A-g[T])<1)||(p.push(g[T]),l(g[T],1.4)),u(w[T],m,P)})}}else if(n==="vernier")for(let d=0;d<=10;d++)l(d*.9,d%5?1:2),d%5===0&&u(d*.9+(d===10?1.8:0),9.3,d);else for(let d=-90;d<=90;d+=e)l(d,d%10===0?2:d%5===0?1.4:.75,d%10?null:d);return xr(26*s,26*s,'<g fill="none" stroke="#181818" stroke-width="'+String(Bt(.055*s)).replace(/^0/,"")+'">'+a+'</g><g font-family="sans-serif" font-size="'+String(Bt(.83*s)).replace(/^0/,"")+'">'+c+"</g>")}function om({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let h=e.columns.slice(d,d+i).reduce((p,m)=>p+m.cuts.length,0);h>s&&(s=h,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=Fl(n,{vertices:hi(t.points),faces:hi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([o,0,0]),u=n.Manifold.intersection([a,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:hi(d.vertProperties).map(([h,p,m])=>[h-o,-m,p]),faces:hi(d.triVerts)}}}finally{for(let d of[u,l,c,a])d.delete()}}var uM={Cer\u00E1mica:2.35,Madera:.65,Nogal:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function Wd(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:c}}of n){let l=0,u=0,d=0;for(let[g,f,w]of c){let[_,S,P]=a[g],[T,A,F]=a[f],[X,b,M]=a[w],D=_*(A*M-F*b)-S*(T*M-F*X)+P*(T*b-A*X);l+=D,u+=D*(_+T+X),d+=D*(P+F+M)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let h=uM[o]||1,p=h*Math.abs(l)/6e3,m=u/(4*l),v=d/(4*l);r.push([s,h,Bt(p),Bt(m),Bt(v)].join(";")),e+=p,t+=p*m,i+=p*v}return{weight:e,X:t,Z:i,rows:r}}function dm({kit:n,mesh:e,m:t,receiver:i,sun:r}){if(n.by===1)return"";let s=(u,d)=>{let h=[1e9,1e9,1e9],p=[-1e9,-1e9,-1e9];for(let m of u)(d?r.inverse(m):m).forEach((v,g)=>{h[g]=Math.min(h[g],v),p[g]=Math.max(p[g],v)});return p.map((m,v)=>m-h[v]).sort((m,v)=>v-m)},o={"02-nariz":"la nariz","02-cierre":"el cierre del marco","01-portacartucho":"el portacartucho","05-pedestal":"el pedestal","06-base":"la base","06-lastre":"el lastre","16-soporte":"el soporte de la pantalla"},a={name:t.planar?"las l\xE1minas":"el gnomon",material:"Resina opaca",mesh:{vertices:hi(e.points),faces:hi(e.indices)}},c=i&&{name:"la pantalla",material:wt("surface"),mesh:i.mesh},l=[a,...n.parts,...c?[c]:[]];return Gh(Wd(l).weight,l.map(u=>[o[u.name]||u.name,s(u.mesh.vertices,/^(01|02|16)-|pantalla/.test(u.name))]))}function hm(){Ge("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ge("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function fm(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]},d=u.by;u.tests=Gd(a,d===1?s:Ls(s,d),u.gap/d,u.H/d-18,-vn("trim"),vn("lat")).tests.map(([T,A])=>[T,A*d**3]);let h={vertices:hi(o.points).map(([T,A,F])=>n().sun.forward([T,A,F]).map((X,b)=>X+u.center[b])),faces:hi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:h,volume:o.volume,material:wt("process")==="filament"?"Filamento opaco":wt("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(T=>T.map((A,F)=>A+u.center[F])),faces:l.receiver.mesh.faces},material:wt("surface"),note:l.receiver.o.back?"Pantalla transl\xFAcida de "+String(l.receiver.o.thick).replace(".",",")+" mm, en porcelana fina o resina blanca. Prueba antes una muestra a contraluz. La escala va en la cara exterior":"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=um(a,t,d);let p=u.tests.some(T=>T[1]>1e-4*d**3),m=s.axial-s.slot,v=h.vertices.reduce((T,A)=>Math.min(T,A[1]),1/0)+u.H+8*d;Ge("measures").textContent="Barrido terminal / horquilla \xB7 "+(p?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+Sr(" \xB7 juego axial 0,20 mm",d)+" \xB7 pared axial "+Bt(m)+" mm"+(m<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Bt(v)+" mm"+(v<0?" \xB7 COLISI\xD3N CON MESA":"")+Sr(" \xB7 casquillo \xD86 / alojamiento \xD86,05",d)+". Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:g,X:f,Z:w,rows:_}=Wd(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",..._];let S=u.foot-d-Math.hypot(f,w)/g;u.balance="Masa estimada "+(d===1?Bt(g)+" g":(g/1e3).toFixed(1).replace(".",",")+" kg")+" \xB7 margen est\xE1tico "+Bt(S)+" mm sobre el apoyo. "+(S<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ge("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let P=Ge("parts");P.replaceChildren();for(let T of t){let A=document.createElement("button");A.textContent=T.name+" \xB7 STL",A.onclick=()=>e("stl",Di(T.mesh),T.name);let F=document.createElement("p");F.textContent=T.note,P.append(A,F)}return u}function r(s){try{s()}catch(o){Ge("measures").textContent=o.message,console.error(o)}}return Ge("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=om(s);e("stl",Di(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ge("inspect").onclick=()=>r(i),Ge("collection").onchange=()=>{let[s,o,a,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ge("collection").selectedIndex];Ge("finish").value=s,Ge("surface").value=o,Ge("sheen").value=a,Ge("inkColor").value=c},Ge("scale").onclick=()=>e("svg",sm("angular",vn("tick"),void 0,void 0,void 0,n().viewer.kit?.by),"limbo"),Ge("exportKit").onclick=()=>{Ge("files").close(),Ge("machine").open=!0,Ge("machine").scrollIntoView(),Ge("package").click()},Ge("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:Zp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[p,m]of t.entries()){let v=(p===0||m.name.startsWith("02-")||o.m.planar&&p===1?"aditiva/":parseInt(m.name)===7?"corte/":[9,10,11,12].includes(parseInt(m.name))?"comerciales/":m.name.startsWith("13-")?"receptor/":m.name.startsWith("15-")?"comerciales/":"cnc/")+m.name;c[v+".stl"]=Di(m.mesh),m.mesh.faces.length<=35e3&&(c[v+".step"]=rs(m.mesh)),l.push([m.name,1,m.material,m.note].join(";")),u.push('color("'+(p===0?"DimGray":p%2?"Goldenrod":"Silver")+'") import("'+v+'.stl");')}if(a&&!s.arms?.length){let p=(s.mounts||[]).map(([m,v])=>'<circle cx="'+Bt(m+300*s.by)+'" cy="'+Bt(v+300*s.by)+'" r="'+Bt(1.7*s.by)+'"/>').join("");c["planos/anclajes.svg"]=xr(600*s.by,600*s.by,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="'+300*s.by+'" cy="'+300*s.by+'" r="'+s.foot+'"/><path d="'+(s.by===1?"M296 300h8M300 296v8":"M"+296*s.by+" "+300*s.by+"h"+8*s.by+"M"+300*s.by+" "+296*s.by+"v"+8*s.by)+'"/>'+p+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[p,m]of[["front","salida"],["back","entrada"]])c["laminas/"+m+".svg"]=_a(o.m,p),o.m.curved&&(c["laminas/"+m+"-curva.stl"]=Di(ya(o.m,p)));else try{let p=om(o);c["control/probeta.stl"]=Di(p.mesh),c["control/probeta.txt"]="Columnas "+p.first+" a "+(p.first+p.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(p){c["control/probeta.txt"]=p.message}c["solapes.csv"]=s.clashes.join(`
`),c["ajustes.csv"]=Sr(`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,s.by),c["masas.csv"]=s.mass.join(`
`),c["equilibrio.txt"]=s.balance,c["limites-de-fabricacion.txt"]=Ge("buildAdvice").textContent+`
`+Ge("measures").textContent,c["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",c["bom.csv"]=l.join(`
`),c["montaje.scad"]=u.join(`
`),c["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(p=>p.join(";")).join(`
`),c["montaje.txt"]=[o.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",o.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":o.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.",Sr("2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.",s.by),Sr("3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla el lastre de acero desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pasa la tapa de nogal por la columna antes de montar el cojinete, p\xE9gala sobre el lastre y pega el apoyo al final.",s.by),"4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Presenta el soporte bajo el portacartucho y apoya la pantalla en sus dos ramas, con el borde inferior junto al codo. Comprueba que las cifras caen dentro. Pega las dos uniones con epoxi y sujeta el conjunto hasta que cure.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.",...a?.o.back?["","LECTURA POR DETR\xC1S. Las cifras de esta pieza van invertidas. La hora se lee por la cara exterior de la pantalla y por delante se ve en espejo. No sirve para una pantalla opaca."]:[],"",Sr("Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.",s.by),"","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF de la carpeta receptor no llevan texto. Los de la carpeta laser, s\xED.","laser contiene los grabados en SVG y DXF, con las letras como contornos. Empieza por laser/leeme.txt.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let p of["angular","calendar","vernier"])c["escalas/"+p+".svg"]=sm(p,vn("tick"),o.mode,(vn("count")-1)*o.step/2,void 0,s.by);let d=a?Od(a,o):null;Object.assign(c,$p(a,d,s,o.m,s.H-18*s.by)),c["planos/alzado.svg"]=dM(o.lib,t,s.by);let h=[["angular","Limbo de inclinaci\xF3n"],["calendar","Calendario"],["vernier","Nonio"]].map(([p,m])=>({name:p,title:m,note:"Pieza plana. El contorno azul es el borde de la pieza ya hecha.",sources:c["escalas/"+p+".svg"]}));if(a&&h.push(Yp(a,d)),o.m.planar)for(let[p,m]of[["salida","L\xE1mina de salida"],["entrada","L\xE1mina de entrada"]])h.push({name:"lamina-"+p,title:m,note:o.m.curved?"Se corta en plano y se curva despu\xE9s.":"Pieza plana.",sources:c["laminas/"+p+".svg"]});rm().then(p=>Object.assign(c,p(h))).catch(p=>{console.warn(p),Ge("measures").textContent+=" Falta la carpeta laser: vuelve a intentarlo con conexi\xF3n."}).finally(()=>e("zip",im(c),"fabricacion"))}),()=>{Ge("parts").replaceChildren(),Ge("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function dM(n,e,t=1){let i=1/0,r=-1/0,s=1/0,o=-1/0,a=[];for(let u of e){let d=Fl(n,u.mesh);try{let h=d.project();try{let p="";for(let m of h.toPolygons()){for(let[v,[g,f]]of m.entries())i=Math.min(i,g),r=Math.max(r,g),s=Math.min(s,f),o=Math.max(o,f),p+=(v?"L":"M")+Bt(g)+" "+Bt(-f);p+="Z"}a.push('<path id="p-'+u.name+'" d="'+p+'"/>')}finally{h.delete()}}finally{d.delete()}}let c=Bt(r-i),l=Bt(o-s);return xr(Math.max(110*t,c+16),l+18+8*t,'<g transform="translate('+Bt(8-i)+" "+Bt(8+o)+')" fill="none" stroke="#154745" stroke-width=".15">'+a.join("")+'</g><text x="5" y="'+(l+13+4*t)+'" font-size="'+3*t+'">Alzado XY \xB7 '+c+" \xD7 "+l+" mm \xB7 1:1</text>")}var Ol=Math.PI/180,Bn=(...n)=>new Q(...n),Wr="Negro de proyecci\xF3n",yo="Resina blanca",yr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function mm(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),back:n("reading")==="back",engrave:n("marking")}}function ta(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,h=s*Ol,p=d?.width||e.length+6,m=Math.min(2.6,p/r),[v,g,f]=i==="cylinder"||i==="flat"?[Bn(0,1,0),Bn(-1,0,0),Bn(0,0,1)]:[Bn(...t.forward([1,0,0])),Bn(...t.forward([0,1,0])),Bn(...t.forward([0,0,1]))];g.applyAxisAngle(v,n.tilt*Ol),f.applyAxisAngle(v,n.tilt*Ol);let w=Bn(n.x,n.y,n.z),_=s===360&&!a&&!l,S=c?32:i==="sella"?12:1,P=a?1:Math.max(8,Math.ceil(s/3)),T=c?r*m:p,A=a?p:r*h*(l?1.2:1);function F(te){let ae=d?.rows.length-1,le=Math.floor(te*ae),Ee=te*ae-le,[Se,Re]=d?d.rows[le].map((V,at)=>V*(1-Ee)+d.rows[Math.min(le+1,ae)][at]*Ee):[0,p],Ie=i==="double"?1+.15*Math.sin(2*Math.PI*te)**2:i==="petal"?1+.12*Math.sin(Math.PI*te):1;return[Se,Re*Ie]}function X(te,ae,le=0){let Ee=(ae-.5)*h,Se=(te-.5)*m,Re=r*(l?1+.4*ae:i==="sella"?1+.12*((2*te-1)**2-Math.sin(Math.PI*ae)**2):1)+le,Ie=Re*(c?Math.cos(Se):1),[V,at]=F(ae);return w.clone().addScaledVector(v,c?Re*Math.sin(Se):V+(te-.5)*at).addScaledVector(g,a?-Re:-Ie*Math.cos(Ee)).addScaledVector(f,a?(ae-.5)*p:Ie*Math.sin(Ee))}let b=[],M=[],D=[],I=[],U=[],G=[];for(let te=0;te<2;te++)for(let ae=0;ae<=P;ae++)for(let le=0;le<=S;le++)b.push(X(le/S,ae/P,te*o).toArray()),D.push(le/S,1-ae/P);let C=(S+1)*(P+1);function z(te,ae,le,Ee,Se){te.push([ae,le,Ee],[ae,Ee,Se])}for(let te=0;te<P;te++)for(let ae=0;ae<S;ae++){let le=te*(S+1)+ae,Ee=le+1,Se=Ee+S+1,Re=Se-1;z(I,le,Re,Se,Ee),z(U,le+C,Ee+C,Se+C,Re+C),ae===0&&z(G,le,le+C,Re+C,Re),ae===S-1&&z(G,Ee,Se,Se+C,Ee+C),!_&&te===0&&z(G,le,Ee,Ee+C,le+C),!_&&te===P-1&&z(G,Re,Re+C,Se+C,Se)}let O=new Map,se=[],fe=b.map((te,ae)=>{let le=_&&ae%C>=C-(S+1)?ae-P*(S+1):ae;return O.has(le)||(O.set(le,se.length),se.push(b[le])),O.get(le)});for(let te of[...I,...U,...G])M.push(te.map(ae=>fe[ae]));let ce=new Pn;ce.setAttribute("position",new nn(b.flat(),3)),ce.setAttribute("uv",new nn(D,2)),ce.setIndex([...I,...U,...G].flat()),ce.addGroup(0,I.length*3,0),ce.addGroup(I.length*3,U.length*3,1),ce.addGroup(3*(I.length+U.length),G.length*3,2),ce.computeVertexNormals();let H=new di({side:Gn}),j=new Jt(ce,[H,H,H]),W=Math.min(...b.map(te=>te[1]));function K(te,ae){return new ws(te,ae,.001).intersectObject(j,!1)[0]}return{point:X,section:F,width:T,height:A,minY:W,g:ce,trace:K,inner:I,vertices:b,mesh:{vertices:se,faces:M},o:n,dispose(){ce.dispose(),H.dispose()}}}var hM=.533*Ol;function gm(n,e){let t=n*hM,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function pm(n,e,t,i,r){let s=Bn(...e).normalize(),o=Bn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),c=r/2-t.dot(o),l=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:h}of n){let p=new Float32Array(d.length),m=Bn();for(let v=0;v<d.length;v+=3)m.fromArray(d,v),p[v]=m.dot(o)+c,p[v+1]=m.dot(a)+l,p[v+2]=m.dot(s);for(let v=0;v<h.length;v+=3){let g=3*h[v],f=3*h[v+1],w=3*h[v+2];p[g+1]>p[f+1]&&([g,f]=[f,g]),p[f+1]>p[w+1]&&([f,w]=[w,f]),p[g+1]>p[f+1]&&([g,f]=[f,g]);let _=p[g+1],S=p[f+1],P=p[w+1];for(let T=Math.max(0,Math.ceil(_-.5));T<Math.min(r,P-.5);T++){let A=T+.5,F=A<S?g:f,X=A<S?f:w,b=(A-_)/(P-_),M=(A-p[F+1])/(p[X+1]-p[F+1]),D=p[g]+(p[w]-p[g])*b,I=p[F]+(p[X]-p[F])*M,U=p[g+2]+(p[w+2]-p[g+2])*b,G=p[F+2]+(p[X+2]-p[F+2])*M;D>I&&([D,I]=[I,D],[U,G]=[G,U]);let C=(G-U)/(I-D);for(let z=Math.max(0,Math.ceil(D-.5));z<Math.min(r,I-.5);z++){let O=T*r+z;u[O]=Math.max(u[O],U+(z+.5-D)*C)}}}}return(d,h)=>{let p=Math.floor(d.dot(o)+c),m=Math.floor(d.dot(a)+l);return p>=0&&p<r&&m>=0&&m<r&&u[m*r+p]>d.dot(s)+h}}function qd(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],c=[];for(let l=0;l<=o;l++){let u=n.edge*(2*l/o-1);for(let d of[-i,i])a.push(...Bn(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(a),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>Bn(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var xo;function vm(n,e,t,i,r,s,o){let a=r,c=a.getContext("2d");xo??(xo=document.createElement("canvas"));let l=xo.width=s?a.width/2:a.width,u=xo.height=s?a.height/2:a.height,d=xo.getContext("2d"),h=d.createImageData(l,u),p=h.data,m=2.1*Math.max(...n.vertices.map(M=>Bn(...M).length())),v=o?.fine&&!s?4096:1024,g=ts(t.world,s?1:7),f=new Uint8Array(l*u),w=new Uint8Array(l*u),_=Bn();if(n.coords?.length!==l*u*3){let M=n.coords=new Float32Array(l*u*3);for(let D=0;D<u;D++)for(let I=0;I<l;I++)n.point((I+.5)/l,(D+.5)/u).toArray(M,3*(D*l+I))}if(n.facing?.length!==l*u*3){let M=n.facing=new Float32Array(l*u*3),D=Bn();for(let I=0;I<u;I++)for(let U=0;U<l;U++){let G=(U+.5)/l,C=(I+.5)/u;D.copy(n.point(G,C,0)).sub(n.point(G,C,1)).normalize().toArray(M,3*(I*l+U))}}let S=Bn(...t.world).normalize(),P=new Float32Array(l*u),T=m/v;for(let M=0;M<P.length;M++){let D=Math.max(.05,_.fromArray(n.facing,3*M).dot(S));P[M]=T*Math.min(8,1.6+Math.sqrt(1-Math.min(1,D*D))/D)}if(t.alt>0)for(let M of g){if(M[1]<=0)continue;let D=pm(e,M,i,m,v),I=o&&pm([o],M,i,m,v);for(let U=0;U<f.length;U++)D(_.fromArray(n.coords,3*U).add(i),P[U])||(f[U]++,I?.(_,T*1.6)&&w[U]++)}let A={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[yo]:[250,249,245]}[n.o.material],F=n.o.material===Wr,X=g.length,b=M=>Math.max(0,Math.min(1,_.fromArray(n.facing,3*M).dot(S)*1.6));for(let M=0;M<f.length;M++){if(F){let I=b(M),U=I*(f[M]-w[M])/X,G=I*(w[M]/X)**(o?.fine?.5:.8);for(let C=0;C<3;C++)p[4*M+C]=yr.shadow[C]*Math.max(0,1-U-G)+yr.direct[C]*U+yr.signal[C]*G;p[4*M+3]=255;continue}let D=.17+.83*b(M)*((f[M]-w[M])/X+(w[M]/X)**(o?.fine?.5:.8));for(let I=0;I<3;I++)p[4*M+I]=A[I]*D;p[4*M+3]=255}if(d.putImageData(h,0,0),c.imageSmoothingEnabled=!0,c.drawImage(xo,0,0,a.width,a.height),c.save(),n.o.back&&(c.translate(a.width,0),c.scale(-1,1)),n.o.art&&go(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:M,height:D}=a;c.fillStyle=F?"#e9d9b4":[yo,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let I=0;I<=20;I++)c.fillRect(0,I*(D-2)/20,I%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}c.restore()}function _o(n,e,t,i=!1){let r=0,s=0,o=0,a=0,c=Bn(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!Er(e,u,t.local).open)continue;r++;let d=Bn(...t.forward([u.x,u.y||0,u.z])),h=n.trace(d,l);if(!(!h||h.face.materialIndex!==0)){if(n.trace(d,c)){o++;continue}s++,a+=1-Math.abs(h.face.normal.dot(c))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=m=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[m]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=m=>m==="custom"?n[m]:"Sun"+n[m],a=m=>m==="digital"?"SunClock":o(m);function c(m){try{return localStorage.getItem("solar.nav."+m)}catch{}}function l(m,v){try{localStorage.setItem("solar.nav."+m,v)}catch{}}function u(m){let v=c(m);return r.includes(v)?v:"digital"}function d(m,v){return"#"+(m==="ring"?"ring":(m==="planar"?"planar/":"")+v)}function h(){let m=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[v,g]=m.split("/"),f=v==="planar"||v==="lab"?"planar":v==="ring"?"ring":"digital",w=f==="planar"||g&&v==="digital"?g:v;return{family:f,mode:r.includes(w)?w:u(f)}}function p(m,v=!1,g=!1){let f=G=>document.querySelector(G),w=v?"lab":m,_=document.createElement("style");_.textContent=`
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
`,document.head.append(_);let S=document.createElement("button"),P=matchMedia("(prefers-color-scheme: light)");S.id="tone",f("#help").before(S);let T="auto";try{T=localStorage.getItem("solar.theme")||T}catch{}function A(){document.documentElement.dataset.theme=T==="auto"?P.matches?"light":"dark":T;let G=z=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+z+"</svg>";S.innerHTML=G({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[T]);let C=f("button#reset[aria-label*=Restablecer]");C&&(C.innerHTML=G('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),S.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[T]+" \xB7 Cambiar",S.setAttribute("aria-label",S.title)}S.onclick=()=>{T={auto:"light",light:"dark",dark:"auto"}[T];try{localStorage.setItem("solar.theme",T)}catch{}A()},P.addListener(A),A(),document.addEventListener("DOMContentLoaded",A),addEventListener("storage",G=>{G.key==="solar.theme"&&(T=G.newValue||"auto",A())}),f("header").id="bar",f("#brand").href="/sunmagic/",f("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",f("#help").textContent=g?"Taller":"Manual";let F=f("nav");F.id="tools",F.setAttribute("aria-label","Instrumentos");let X=f("h1");X.className=g?"guideTitle":"instrument",_.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,M={};for(let G of i){let C=M[G]=document.createElement("a");C.innerHTML=t(G)+"<span>"+o(G)+"</span>",C.onclick=z=>{z.ctrlKey||z.metaKey||z.shiftKey||z.altKey||(G==="shadow"||G==="dial")&&m!==G||(b&&G!=="ring"?(z.preventDefault(),parent.postMessage({sunFamily:G},location.origin)):!g&&C.hasAttribute("aria-current")&&z.preventDefault())},F.append(C)}let D=f("link[rel=icon]")||document.createElement("link");D.rel="icon",document.head.append(D);function I(G,C,z=""){let O=G==="ring";!g&&G!=="shadow"&&G!=="dial"&&(l("last",d(G,C).slice(1)),O||l(G,C));for(let fe of i){let ce=M[fe];ce.removeAttribute("aria-current"),fe===G&&ce.setAttribute("aria-current","page"),ce.href=fe==="dial"||fe==="shadow"?"/sunmagic/"+fe+"/":(g||O||m==="shadow"||m==="dial"?"/sunmagic/":"")+d(fe,u(fe)),b&&(ce.target="_top")}X.innerHTML="";let se=O?"ring":C;if(g)X.innerHTML=t(se)+"Manual \xB7 "+(G==="planar"?"SunPlanar \xB7 ":"")+a(se);else if(G==="dial"){X.innerHTML="";let fe=document.createElement("span");fe.className="caption",fe.textContent=z,X.append(fe)}else{let fe=document.createElement("label"),ce=document.createElement("select");fe.innerHTML=t(se),ce.id="variant",ce.setAttribute("aria-label","Modo de "+o(G));for(let j of O?Object.keys(s):r)ce.add(new Option(O?s[j]:a(j),j));ce.value=C,ce.onchange=()=>{O?f('#forms [data-mode="'+ce.value+'"]')?.click():location.hash=d(G,ce.value)},fe.append(ce),X.append(fe);let H=document.createElement("span");H.className="caption",H.textContent=z,X.append(H)}D.href="data:image/svg+xml,"+encodeURIComponent(t(G).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=I,I(m==="dial"?"dial":m==="shadow"?"shadow":m==="ring"?"ring":v?"planar":"digital",m==="ring"?"movil1":m),f("#brand").href="/sunmagic/changelog.html#magic",f("#brand").title="Versiones e historial de SunMagic",g&&b&&(f("#help").href="./")}globalThis.SunIdentity={mount:p,icon:t,route:h,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
html[data-theme] body #perspective:disabled{opacity:.38;filter:grayscale(1);cursor:default;box-shadow:none!important}
#perspective svg{display:block}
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
`,document.head.append(e);let t='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',i='<path d="M12 2.5l7 3-7 3-7-3zM5 12l7 3 7-3M5 18l7 3 7-3"/>',r='<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5"/>',s='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',o='<path d="M3 4l12 12M9 3l9 9M3 10l9 9M18 21h-6M21 18v-6"/>',c={sceneView:t,scene:t,detail:s,piece:s,shadow:'<circle cx="8" cy="7" r="4"/><path d="M11 11l9 9M4 20h16M7 11.5V20"/>',rays:o,beamView:o,explode:i,splitView:i,spin:r,turn:r,readView:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',mounted:'<circle cx="12" cy="8" r="5"/><path d="M12 13v5M5 21h14M8 18h8"/>',fold:'<path d="M12 5v15M12 5C9 3 5 3 3 4v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 1"/>',flat:'<path d="M3 6h18v12H3zM8 6v12M13 6v12M18 6v12"/>',follow:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',aim:'<circle cx="12" cy="17" r="4"/><circle cx="12" cy="17" r=".8"/><path d="M20 3l-6.5 10M13 9.5v4l4-1"/>',source:'<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v1.5h-7z"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="12" cy="12" r="2.5"/>'},l=/Mac/.test(navigator.platform)?"\u2318":"Ctrl",u,d;document.addEventListener("solarwheel",C=>{u||(u=document.createElement("div"),u.className="wheelTip",u.setAttribute("aria-hidden","true"),u.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19zM12 10v4.5M12 17.2v.1"/></svg>',u.append("Usa "+l+" + ruleta para ampliar"));let z=C.target.offsetParent||document.body,O=C.target.getBoundingClientRect(),se=z.getBoundingClientRect();u.parentElement!==z&&z.append(u);let fe=C.target.closest("article,dialog")?.getBoundingClientRect().bottom??innerHeight,ce=u.offsetWidth,H=u.offsetHeight,j=Math.min(O.bottom,fe,innerHeight)-H-12,W=O.right-ce-12;for(let K of z.querySelectorAll("button")){let te=K.getBoundingClientRect();te.width&&te.left>O.left+O.width/2&&te.bottom>j-6&&te.top<j+H+6&&(W=Math.min(W,te.left-ce-12))}u.style.left=Math.max(W,O.left+6)-se.left+z.scrollLeft+"px",u.style.top=j-se.top+z.scrollTop+"px",u.classList.add("on"),clearTimeout(d),d=setTimeout(()=>u.classList.remove("on"),1400)});function h(){let C=document.documentElement,z=!!document.querySelector("dialog:modal");z!==C.classList.contains("pageHeld")&&(z&&C.style.setProperty("--bar",Math.max(0,innerWidth-C.clientWidth)+"px"),C.classList.toggle("pageHeld",z))}new MutationObserver(h).observe(document.documentElement,{subtree:!0,attributes:!0,attributeFilter:["open"]});let p="Arrastra para girar. Pellizca o usa "+l+" + ruleta para ampliar.";function m(C){let z=C.closest(".visorCard");if(z){let j=z.querySelector(".visorHint");j&&(j.textContent=p);return}let O=C.parentElement,se=document.createElement("div"),fe=document.createElement("div"),ce=document.createElement("p");se.className="visorCard",fe.className="underCard",ce.className="visorHint",ce.textContent=p;let H=C.nextElementSibling;for(C.before(se),se.append(C);H;){let j=H;H=j.nextElementSibling,(j.matches(".sizer")?se:fe).append(j)}se.append(ce),se.after(fe),O.classList.add("splitCards")}SunIdentity.dock=function(C,z){let O=document.createElement("span"),se;O.className="dockTip",O.hidden=!0,O.setAttribute("aria-hidden","true"),C.className="dock";let fe=()=>{clearTimeout(se),O.hidden=!0},ce=(H,j)=>{fe(),O.textContent=H.textContent.trim(),O.hidden=!1;let W=H.getBoundingClientRect(),K=z.getBoundingClientRect();O.style.top=W.top-K.top+W.height/2+"px",j&&(se=setTimeout(fe,j))};for(let H of C.querySelectorAll("button")){let j=c[H.dataset.view||H.id];if(!j)throw Error("Falta el icono de "+H.textContent);H.style.setProperty("--icon",'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+j+"</svg>")+'")'),H.title&&(H.setAttribute("aria-description",H.title),H.removeAttribute("title")),H.addEventListener("pointerenter",W=>{W.pointerType==="mouse"&&ce(H)}),H.addEventListener("pointerleave",W=>{W.pointerType==="mouse"&&fe()}),H.addEventListener("focus",()=>{H.matches(":focus-visible")&&ce(H)}),H.addEventListener("blur",fe),H.addEventListener("click",()=>setTimeout(()=>ce(H,1400)))}z.append(C,O),m(z),S(z),f(z),v(z)};function v(C){let z=C.querySelector("#maximize").parentElement,O=42,se=(H,j,W)=>W===null?H.style.removeProperty(j):H.style.setProperty(j,W,"important"),fe=()=>{let H=[...z.children],j=C.clientHeight,W=(Ee,Se,Re)=>{for(let[Ie,V]of[["top",Ee],["transform",Ee&&"none"],["margin",Ee&&"0"],["gap",Se]])se(z,Ie,V);for(let Ie of H)se(Ie,"height",Re),se(Ie,"min-height",Re)};W(null,null,null);let K=H.filter(Ee=>Ee.offsetHeight),te=K.length,ae=z.offsetHeight;if(!j||te<2||K[1].offsetTop<=K[0].offsetTop||z.offsetParent===C&&z.getBoundingClientRect().top-C.getBoundingClientRect().top>=O)return;let le=j-O-6;ae<=le?W(O+"px",null,null):W(O+"px","2px",Math.min(40,Math.floor((le-2*(te-1))/te))+"px")},ce=new ResizeObserver(()=>requestAnimationFrame(fe));ce.observe(C),ce.observe(z)}let g={max:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",min:"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"};function f(C){let z=C.querySelector("#lens,#tools3d,.toolbar,.row"),O=document.createElement("button"),se=document.documentElement,fe=null;O.id="maximize",O.type="button",C.classList.add("maxView"),z.append(O);let ce=()=>{let j=fe?"Salir de la vista maximizada":"Maximizar la vista 3D";O.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+g[fe?"min":"max"]+'"/></svg>',O.title=j,O.setAttribute("aria-label",j),O.setAttribute("aria-pressed",!!fe)},H=()=>{let j=C.closest(".visorCard"),W=j.closest(".left")||j.parentElement,K=[],te=[];for(let ae=W;ae!==document.body;ae=ae.parentElement){te.push([ae.parentElement,ae.parentElement.scrollTop]);for(let le of ae.parentElement.children)le!==ae&&!le.inert&&!le.matches("dialog,script,style,#working")&&(le.inert=!0,K.push(le))}te.push([se,se.scrollTop]),W.classList.add("maxBox"),se.classList.add("maxed"),se.dataset.wheel="zoom",fe=()=>{W.classList.remove("maxBox"),se.classList.remove("maxed"),delete se.dataset.wheel;for(let ae of K)ae.inert=!1;for(let[ae,le]of te)ae.scrollTop=le}};O.onclick=()=>{fe?(fe(),fe=null):H(),ce()},addEventListener("keydown",j=>{j.key==="Escape"&&fe&&!j.defaultPrevented&&!document.querySelector("dialog[open]")&&(O.click(),O.focus({preventScroll:!0}))}),ce()}let w="solar.viewer.perspective",_=!0;try{_=(localStorage.getItem(w)??localStorage.getItem("sunring.perspective"))!=="no"}catch{}SunIdentity.perspective={get on(){return _},distance:C=>_?3.2*C:0,lock(C){let z=document.getElementById("perspective");z&&(z.disabled=C)}};function S(C){let z=document.createElement("button");z.id="perspective",z.type="button",z.title="Perspectiva",z.setAttribute("aria-label","Perspectiva"),z.setAttribute("aria-pressed",_),z.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M3 3.5h18v17H3ZM9 9h6v6H9ZM3 3.5 9 9M21 3.5 15 9M21 20.5 15 15M3 20.5 9 15"/></svg>',z.onclick=()=>{_=!_,z.setAttribute("aria-pressed",_);try{localStorage.setItem(w,_?"s\xED":"no")}catch{}dispatchEvent(new Event("perspective"))},C.querySelector("#lens,#tools3d,.toolbar,.row").append(z)}SunIdentity.corners=function(C){let z=(K,te)=>{let ae=document.createElement(K);return ae.className=te,ae},O="solar.viewer.info",se=z("p","corner cornerState"),fe=z("button","cornerInfo"),ce=z("div","cornerPanel");fe.type="button",fe.setAttribute("aria-label","Datos del instrumento"),fe.title="Datos del instrumento",fe.textContent="i",ce.setAttribute("role","region"),ce.setAttribute("aria-label","Datos del instrumento"),C.append(se,fe,ce);let H=(K,te=!0)=>{if(ce.hidden=!K,fe.setAttribute("aria-expanded",K),te)try{localStorage.setItem(O,K?"1":"")}catch{}},j="";try{j=localStorage.getItem(O)}catch{}H(!!j&&innerWidth>700,!1),fe.onclick=()=>H(ce.hidden);for(let K of["pointerdown","wheel","touchstart","dblclick"])for(let te of[fe,ce])te.addEventListener(K,ae=>ae.stopPropagation(),{passive:!0});C.addEventListener("keydown",K=>{K.key==="Escape"&&!ce.hidden&&(K.stopPropagation(),H(!1),fe.focus())});let W;return K=>{let te=K.state.filter(Boolean).join(" \xB7 ");se.textContent!==te&&(se.textContent=te);let ae=[["Lectura",K.reading],["Dise\xF1o",K.setup]].map(([Ee,Se])=>[Ee,(Se||[]).filter(Boolean)]).filter(Ee=>Ee[1].length),le=JSON.stringify(ae);le!==W&&(W=le,ce.replaceChildren(...ae.flatMap(([Ee,Se])=>{let Re=z("b","");return Re.textContent=Ee,[Re,...Se.map(Ie=>{let V=z("p","");return V.append(...Ie.map(at=>{let ot=z("span","");return ot.textContent=at,ot})),V})]})))}},SunIdentity.figure=(C,z=1)=>String(+(+C).toFixed(z)).replace(".",",").replace("-","\u2212"),SunIdentity.margin=C=>C===null||!Number.isFinite(C)?"sin luz":C<.95?"\xB1"+Math.round(C*60)+" s":"\xB1"+SunIdentity.figure(C,C<10?1:0)+" min",SunIdentity.latitude=C=>SunIdentity.figure(Math.abs(C))+"\xB0 "+(C<0?"S":"N"),SunIdentity.day=(C,z)=>+C+" "+"ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC".split(" ")[z-1];let P=C=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[C][1]+'"/></svg>';SunIdentity.glyph=P,SunIdentity.about=C=>n[C]?.[0]||"",SunIdentity.help=function({title:C,art:z,lead:O,rows:se=[],more:fe=[],link:ce}){let H=document.getElementById("helpBox"),j=(le,Ee)=>{let Se=document.createElement(le);return Ee&&(Se.textContent=Ee),Se};H||(H=j("dialog"),H.id="helpBox",H.onclick=le=>{le.target===H&&H.close()},document.body.append(H));let W=j("div"),K=j("button","\xD7"),te=j("div");if(W.className="helpBar",K.type="button",K.setAttribute("aria-label","Cerrar"),K.onclick=()=>H.close(),W.append(j("h2",C),K),te.className="helpText",z){let le=j("figure");le.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+z+"</svg>",te.append(le)}for(let le of[O].flat().filter(Boolean))te.append(j("p",le));let ae=le=>{let Ee=j("dl");for(let[Se,Re]of le)Ee.append(j("dt",Se),j("dd",Re));te.append(Ee)};se.length&&ae(se);for(let le of fe)te.append(j("h3",le.title),j("p",le.lead)),le.rows?.length&&ae(le.rows);if(ce){let le=j("a",ce[0]);le.href=ce[1],te.append(le)}H.setAttribute("aria-label",C),H.replaceChildren(W,te),H.showModal(),H.scrollTop=0},SunIdentity.infoButton=function(C,z){let O=document.createElement("button");return O.type="button",O.className="infoBtn",O.setAttribute("aria-label","Informaci\xF3n \xB7 "+C),O.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',O.onclick=se=>{se.preventDefault(),se.stopPropagation(),z()},O};let T="solar.open",A="solar.before",F="/sunmagic/abrir/",X=16e3,b=3e7,M=C=>{let z="";for(let O=0;O<C.length;O+=8192)z+=String.fromCharCode(...C.subarray(O,O+8192));return btoa(z).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},D=C=>Uint8Array.from(atob(C.replaceAll("-","+").replaceAll("_","/")),z=>z.charCodeAt(0));async function I(C){let z=[],O=C.getReader(),se=0;for(;;){let{done:fe,value:ce}=await O.read();if(fe)break;if(se+=ce.length,se>b)throw O.cancel(),Error("tama\xF1o");z.push(ce)}return new Uint8Array(await new Blob(z).arrayBuffer())}SunIdentity.pack=async function(C){let z=new TextEncoder().encode(JSON.stringify(C));return globalThis.CompressionStream?"z"+M(await I(new Blob([z]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+M(z)},SunIdentity.unpack=async function(C){let z=D(C.slice(1));if(C[0]==="z")z=await I(new Blob([z]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(C[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(z))},SunIdentity.receive=async function(C){try{let z=await SunIdentity.unpack(location.hash.slice(1)),O=SunIdentity.owner(z);if(!O)throw Error("tipo");sessionStorage.setItem(T,JSON.stringify(z)),sessionStorage.setItem(T+".shared","1"),location.replace(O.url)}catch(z){console.warn(z),C()}},SunIdentity.owner=function(C){if(!C||typeof C!="object")return null;if(typeof C.type=="string"&&C.type.startsWith("sundial-")){let z=C.model||"libra";return/^[a-z]+$/.test(z)?{family:"dial",mode:z,url:"/sunmagic/dial/#"+z}:null}if(C.type==="sunshadow-1"||C.state?.parts&&Array.isArray(C.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(C.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof C.mode=="string"&&C.values&&typeof C.values=="object"){let z=C.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(C.mode)?{family:z,mode:C.mode,url:"/sunmagic/"+SunIdentity.hash(z,C.mode)}:null}return null},SunIdentity.project=function({panel:C,here:z,save:O,open:se,restore:fe,inset:ce=!1}){let H=(L,E,ee)=>{let ge=document.createElement(L);return E&&!document.getElementById(E)&&(ge.id=E),ee&&(ge.textContent=ee),ge},j=H("summary","","Proyecto"),W=H("div"),K=H("p","projectNote"),te=H("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),ae=H("button","save","Guardar archivo"),le=H("button","open","Abrir archivo"),Ee=H("button","","Restaurar modelo"),Se=H("button","share","Copiar enlace"),Re=H("input","load");for(let L of[ae,le,Se,Ee])L.type="button";W.className="projectActions",K.setAttribute("role","status"),Re.type="file",Re.accept=".json,application/json",Re.hidden=!0,Re.setAttribute("aria-label","Archivo de proyecto");let Ie=H("div");Ie.className=ce?"projectInset":"",W.append(ae,le,Se,Ee),Ie.append(W,Re,K,te),C.append(j,Ie);let V=L=>K.textContent=L;j.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),ae.onclick=()=>{try{let L=z(),E=O(),ee=document.createElement("a"),ge=new Date,we=_e=>String(_e).padStart(2,"0");ee.href=URL.createObjectURL(new Blob([JSON.stringify(E,null,1)],{type:"application/json"})),ee.download="sun"+L.family+(L.mode===L.family?"":"-"+L.mode)+"-"+ge.getFullYear()+we(ge.getMonth()+1)+we(ge.getDate())+".json",ee.click(),setTimeout(()=>URL.revokeObjectURL(ee.href),3e4),V("Proyecto guardado en "+ee.download+".")}catch(L){V("No se pudo guardar el proyecto."),console.error(L)}},le.onclick=()=>Re.click(),Ee.onclick=()=>{fe(),V("Modelo restaurado.")};async function at(L){try{return await se(L),V("Proyecto abierto."),!0}catch(E){V("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(E)}}Re.onchange=async()=>{let L=Re.files[0];if(L)try{if(L.size>3e7)throw Error("tama\xF1o");let E=JSON.parse(await L.text()),ee=SunIdentity.owner(E),ge=z();if(!ee)throw Error("tipo");if(ee.family===ge.family&&(ee.mode===ge.mode||!["digital","planar"].includes(ee.family)))return await at(E);try{sessionStorage.setItem(T,JSON.stringify(E))}catch{return V("Este proyecto es de Sun"+ee.family[0].toUpperCase()+ee.family.slice(1)+". \xC1brelo desde ese taller.")}let we=window.top,_e=new URL(ee.url,location.origin).pathname===we.location.pathname;we.location.href=ee.url,_e&&we.location.reload()}catch(E){V("El archivo no es un proyecto de SunMagic."),console.warn(E)}finally{Re.value=""}};async function ot(){let L=await SunIdentity.pack(O());if(L.length>X)throw RangeError("largo");return location.origin+F+"#"+L}Se.onclick=async()=>{Se.disabled=!0;try{let L=ot(),E=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":L.then(ee=>new Blob([ee],{type:"text/plain"}))})])}catch{let ee=await L;try{await navigator.clipboard.writeText(ee)}catch{E=!1,ke(ee)}}await L,E&&V("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(L){V(L instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),L instanceof RangeError||console.error(L)}finally{Se.disabled=!1}};function ke(L){let E=H("input");E.readOnly=!0,E.value=L,E.setAttribute("aria-label","Enlace del dise\xF1o"),K.replaceChildren("Copia este enlace:",E),E.focus(),E.select()}let Fe=()=>{let{family:L,mode:E}=z();return A+"."+(["ring","shadow"].includes(L)?L:L+"."+E)};function Ve(){let L=Fe(),E;try{E=JSON.parse(localStorage.getItem(L))}catch{}SunIdentity.owner(E)&&Ue("Est\xE1s viendo un dise\xF1o compartido.",E,L)}function Ue(L,E,ee){document.querySelector(".shareNote")?.remove();let ge=H("div"),we=H("span","",L),_e=H("button","","Volver al m\xEDo"),Je=H("button","","\xD7");ge.className="shareNote",ge.setAttribute("role","status"),Je.setAttribute("aria-label",E?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let me of[_e,Je])me.type="button";let Ne=()=>{ge.remove(),ee&&localStorage.removeItem(ee)};_e.onclick=async()=>{_e.disabled=!0,await at(E),Ne()},Je.onclick=Ne,ge.append(...E?[we,_e,Je]:[we,Je]),document.body.append(ge)}return{say:V,resume(){let L;try{L=JSON.parse(sessionStorage.getItem(T))}catch{}let E=SunIdentity.owner(L),ee=z();if(!E||E.family!==ee.family||["digital","planar"].includes(E.family)&&E.mode!==ee.mode)return Ve(),!1;let ge=sessionStorage.getItem(T+".shared");if(sessionStorage.removeItem(T),sessionStorage.removeItem(T+".shared"),C.open=!0,ge){let we=Fe();try{localStorage.getItem(we)||localStorage.setItem(we,JSON.stringify(O()))}catch{}at(L).then(_e=>{_e?Ve():(localStorage.removeItem(we),Ue("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else at(L);return!0}}},SunIdentity.chooser=function(C,z,O){let se=document.createElement("dialog");se.className="modeMenu",se.setAttribute("aria-label",C);let fe=document.createElement("div"),ce=document.createElement("strong"),H=document.createElement("button"),j=document.createElement("div");return fe.className="menuBar",ce.textContent=C,H.type="button",H.textContent="\xD7",H.setAttribute("aria-label","Cerrar"),H.onclick=()=>se.close(),fe.append(ce,H),j.className="menuGrid",se.append(fe,j),document.body.append(se),se.onclick=W=>{W.target===se&&se.close()},se.fill=W=>{j.replaceChildren();for(let K of z()){let te=document.createElement("button"),ae=document.createElement("span"),le=document.createElement("strong"),Ee=document.createElement("small"),Se=document.createElement("i");te.type="button",te.dataset.model=K.key,Se.innerHTML=P(K.key),le.textContent=K.name,Ee.textContent=K.text||n[K.key][0],ae.append(le,Ee),te.append(Se,ae),te.setAttribute("aria-pressed",String(K.key===W)),te.onclick=()=>{se.close(),K.key!==W&&O(K.key)},j.append(te)}},se.show_=W=>{se.fill(W),se.showModal(),se.querySelector("[aria-pressed=true]")?.focus()},se},SunIdentity.face=(C,z,O)=>{C.innerHTML=P(z)+'<span></span><em aria-hidden="true">\u25BE</em>',C.children[1].textContent=O};function U(C){let z=document.createElement("button");z.type="button",z.className="modeOpen",z.setAttribute("aria-haspopup","dialog");let O=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",se=SunIdentity.chooser(O+" \xB7 Elige modalidad",()=>[...C.options].map(H=>({key:H.value,name:H.text})),H=>{C.value=H,C.dispatchEvent(new Event("change",{bubbles:!0}))});C.after(z),C.classList.add("enhanced"),C.tabIndex=-1,C.setAttribute("aria-hidden","true");function fe(){let H=C.selectedOptions[0];!H||!n[H.value]||(SunIdentity.face(z,H.value,H.text),z.setAttribute("aria-label","Modo \xB7 "+H.text))}C.addEventListener("change",()=>queueMicrotask(fe)),C.syncMenu=fe,fe(),z.onclick=H=>{H.preventDefault(),se.show_(C.value)};let ce=new MutationObserver(()=>{C.isConnected||(se.remove(),ce.disconnect())});ce.observe(C.closest("h1")||C.parentNode,{childList:!0,subtree:!0})}function G(){for(let C of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))C.options.length&&[...C.options].every(z=>n[z.value])&&U(C)}addEventListener("DOMContentLoaded",()=>{G(),new MutationObserver(G).observe(document.body,{childList:!0,subtree:!0})})})();var en=n=>document.getElementById(n),Xd=()=>mm(n=>en(n).value);function xm({receptor:n,height:e,check:t},i,r){en("scene").hidden=i,en("unfold").hidden=!i,en("surfaceInfo").hidden=!n,en("controls").hidden=en("flat").hidden=en("wallFormats").hidden=!n,en("shadow").hidden=!!n,en("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])en(o).closest("label").hidden=s;if(en("screenSize").closest("label").hidden=!s,en("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?"":" Elige la geometr\xEDa del receptor."),!!n){if(r&&vo(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=gm(n.o.r,r);en("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),en("wallInfo").classList.toggle("warn",a<.6)}else en("wallInfo").classList.remove("warn");n.o.back&&(en("wallInfo").textContent+=" La hora se lee por detr\xE1s. Las cifras del "+(document.body.dataset.family==="planar"?"par de l\xE1minas":"gnomon")+" van invertidas y por delante se ven en espejo."),en("mounts").options[0].text=vo(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",en("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",en("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.back?"Vista desde atr\xE1s":n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function ym({refresh:n,save:e,viewer:t,get:i,stop:r}){en("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),c=o.width,l=o.height*(o.o.back?1+o.o.thick/o.o.r:1),u='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><rect id="contorno" fill="none" stroke="black" stroke-width=".08" width="'+c+'" height="'+l+'"/>'+Bd(o,l)+"</svg>";e(a,a==="svg"?u:a==="step"?rs(o.mesh):Di(o.mesh),"receptor")},en("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:c}=i();if(!s)return;r();let l,u=en("searchResult");en("searchWall").disabled=!0;try{let d=o.filter((h,p)=>p%Math.ceil(o.length/7)===0);for(let h of["coax","cylinder","sphere","spiral","flat"])for(let p of[1.6,2.1,2.7].map(m=>Math.ceil(m*s.radius))){let m={...Xd(),kind:h,r:p,arc:h==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(p<10||p>180*nr(s))continue;let v=ta(m,s,a(o[0])),g=0,f=0,w=0;for(let _ of d){let S=_o(v,s,a(_));f+=S.hits,w+=S.open,g+=(S.hits*(1-.35*S.stretch)-S.blocked)/(S.open||1)}if(g=g/d.length-8e-4*(2*p+Math.max(0,-v.minY)),v.dispose(),w&&f&&(!l||l.score<g)&&(l={o:m,score:g,hits:f,total:w}),u.textContent="Comparando "+h+" \xB7 "+p+" mm\u2026",await new Promise(_=>setTimeout(_,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}en("receiver").value=l.o.kind,en("radius").value=l.o.r,en("aperture").value=l.o.arc;for(let h of["rx","ry","rz","tilt"])en(h).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{en("searchWall").disabled=!1}}}async function fM(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:x}=await import("node:module");var o=x(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function x(q,J,xe=(Ce=>Ce)){if(J)for(let Ce of J)q.push_back(xe(Ce));return q}function y(q=0){return typeof q!="object"&&(q={segments:q}),{...t._DefaultCircularQuality(),...q}}t.segmentsFor=function(q,J){return t._SegmentsFor(y(J),q)},t.forDivisions=function(q,J){return t._ForDivisions(q,J)};function N(q,J=(xe=>xe)){let xe=[],Ce=q.size();for(let Be=0;Be<Ce;Be++)xe.push(J(q.get(Be)));return xe}function B(q,J,xe){let Ce={failed:!1,failure:void 0},Be=gh(q(Ce),J),ct;try{ct=xe(Be)}finally{vh(Be)}if(Ce.failed)throw ct.delete(),Ce.failure;return ct}function $(q){return q._IsEmpty()?q.status():"NoError"}function ie(q){let J=$(q);if(J!=="NoError")throw new t.ManifoldError(J)}function oe(q){for(let J of q){let xe=$(J);if(xe!=="NoError"){for(let Ce of q)Ce.delete();throw new t.ManifoldError(xe)}}return q}function re(q){return oe([q])[0]}function ye(q){return typeof q?.[0]=="number"||typeof q?.x=="number"}function Ae(q){let J=Array.isArray(q)?q:[...q];if(J.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};ye(J[0])&&(J=[J]);let xe=J.length,Ce=0,Be=J!==q;for(let mn=0;mn<xe;mn++){let vi=J[mn];Array.isArray(vi)||(Be||(J=J.slice(),Be=!0),vi=[...vi],J[mn]=vi),Ce+=vi.length}let ct=new Float64Array(Ce*2),Xt=new Uint32Array(xe+1),Ct=0,sn=0;for(let mn=0;mn<xe;mn++){let vi=J[mn],cn=vi.length;for(let To=0;To<cn;To++){let Co=vi[To];Array.isArray(Co)?(ct[Ct++]=Co[0],ct[Ct++]=Co[1]):(ct[Ct++]=Co.x,ct[Ct++]=Co.y)}sn+=cn,Xt[mn+1]=sn}return{points:ct,offsets:Xt}}function Te(q){return q[0]instanceof Array?{x:q[0][0],y:q[0][1]}:typeof q[0]=="number"?{x:q[0],y:q[1]??0}:q[0]}function De(q){return q[0]instanceof Array?{x:q[0][0],y:q[0][1],z:q[0][2]}:typeof q[0]=="number"?{x:q[0],y:q[1]??0,z:q[2]??0}:q[0]}function Ze(q){if(q==="Square")return 0;if(q==="Round")return 1;if(q==="Miter")return 2;if(q==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function it(q,J){if(q.length!==J)throw new TypeError(`Expected matrix with ${J} elements`)}let st=t.CrossSection;function ht(q,J){if(q instanceof st)return J(q);let xe=new t.CrossSection(q);try{return J(xe)}finally{xe.delete()}}t.CrossSection.prototype.translate=function(...q){return this._Translate(Te(q))},t.CrossSection.prototype.scale=function(q){return typeof q=="number"?this._Scale({x:q,y:q}):this._Scale(Te([q]))},t.CrossSection.prototype.transform=function(q){return it(q,9),this._Transform(q)},t.CrossSection.prototype.mirror=function(q){return this._Mirror(Te([q]))},t.CrossSection.prototype.warp=function(q){return B(J=>function(xe){if(!J.failed)try{let Ce=Ve(xe,"double"),Be=Ve(xe+8,"double"),ct=[Ce,Be];q(ct),L(xe,ct[0],"double"),L(xe+8,ct[1],"double")}catch(Ce){J.failed=!0,J.failure=Ce}},"vi",J=>this._Warp(J))},t.CrossSection.prototype.warpBatch=function(q){return B(J=>function(xe,Ce){if(!J.failed)try{let Be=t.HEAPF64??G;if(!Be)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let ct=new Float64Array(Be.buffer,xe,Ce*2).slice();q(ct,Ce);let Xt=t.HEAPF64??G;new Float64Array(Xt.buffer,xe,Ce*2).set(ct)}catch(Be){J.failed=!0,J.failure=Be}},"vii",J=>this._WarpBatch(J))},t.CrossSection.prototype.decompose=function(){let q=this._Decompose(),J=N(q);return q.delete(),J},t.CrossSection.prototype.bounds=function(){let q=this._Bounds();return{min:["x","y"].map(J=>q.min[J]),max:["x","y"].map(J=>q.max[J])}},t.CrossSection.prototype.windingNumber=function(q){let J=new t.Vector_vec2;for(let Be of q)J.push_back(Te([Be]));let xe=this._WindingNumber(J);J.delete();let Ce=N(xe);return xe.delete(),Ce},t.CrossSection.prototype.offset=function(q,J="Round",xe=2,Ce=0){return this._Offset(q,Ze(J),xe,y(Ce))},t.CrossSection.prototype.simplify=function(q=0){return this._Simplify(q)},t.CrossSection.prototype.extrude=function(q,J=0,xe=0,Ce=[1,1],Be=!1){typeof Ce=="number"&&(Ce=[Ce,Ce]),Ce=Te([Ce]);let ct=this._ToPolygons(),Xt=t._Extrude(ct,q,J,xe,Ce);ct.delete();let Ct=re(Xt);if(!Be)return Ct;let sn=Ct._Translate({x:0,y:0,z:-q/2});return Ct.delete(),sn},t.CrossSection.prototype.revolve=function(q=0,J=360){let xe=this._ToPolygons(),Ce=t._Revolve(xe,y(q),J);return xe.delete(),re(Ce)},t.CrossSection.prototype.add=function(q){return ht(q,J=>this._add(J))},t.CrossSection.prototype.subtract=function(q){return ht(q,J=>this._subtract(J))},t.CrossSection.prototype.intersect=function(q){return ht(q,J=>this._intersect(J))},t.CrossSection.prototype.toPolygons=function(){let{points:q,offsets:J}=this._ToPolygonsPacked(),xe=J.length-1,Ce=new Array(xe);for(let Be=0;Be<xe;Be++){let ct=J[Be],Xt=J[Be+1],Ct=new Array(Xt-ct);for(let sn=ct,mn=0;sn<Xt;sn++,mn++)Ct[mn]=[q[sn*2],q[sn*2+1]];Ce[Be]=Ct}return Ce},t.Manifold.prototype.warp=function(q){let J=B(xe=>function(Ce){if(!xe.failed)try{let Be=Ve(Ce,"double"),ct=Ve(Ce+8,"double"),Xt=Ve(Ce+16,"double"),Ct=[Be,ct,Xt];q(Ct),L(Ce,Ct[0],"double"),L(Ce+8,Ct[1],"double"),L(Ce+16,Ct[2],"double")}catch(Be){xe.failed=!0,xe.failure=Be}},"vi",xe=>this._Warp(xe));return re(J)},t.Manifold.prototype.warpBatch=function(q){let J=B(xe=>function(Ce,Be){if(!xe.failed)try{let ct=t.HEAPF64??G;if(!ct)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Xt=new Float64Array(ct.buffer,Ce,Be*3).slice();q(Xt,Be);let Ct=t.HEAPF64??G;new Float64Array(Ct.buffer,Ce,Be*3).set(Xt)}catch(ct){xe.failed=!0,xe.failure=ct}},"vii",xe=>this._WarpBatch(xe));return re(J)};for(let q of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let J=t.Manifold.prototype["_"+q[0].toUpperCase()+q.slice(1)];t.Manifold.prototype[q]=function(...xe){return re(J.apply(this,xe))}}t.Manifold.prototype.asOriginal=function(q=-1){return re(this._AsOriginal(q))};for(let q of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let J=t.Manifold.prototype["_"+q[0].toUpperCase()+q.slice(1)];t.Manifold.prototype[q]=function(...xe){return ie(this),J.apply(this,xe)}}t.Manifold.prototype.getPrecision=function(){let q=this._GetPrecision();return ie(this),q},t.Manifold.prototype.minGap=function(q,J){return ie(this),ie(q),this._MinGap(q,J)},t.Manifold.prototype.calculateNormals=function(q=52.5){return re(this._CalculateNormals(q))},t.Manifold.prototype.smoothByNormals=function(){return re(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(q,J){let xe=this._NumProp(),Ce=B(Be=>function(ct,Xt,Ct){if(!Be.failed)try{let sn=[];for(let cn=0;cn<q;++cn)sn[cn]=Ve(ct+8*cn,"double");let mn=[];for(let cn=0;cn<3;++cn)mn[cn]=Ve(Xt+8*cn,"double");let vi=[];for(let cn=0;cn<xe;++cn)vi[cn]=Ve(Ct+8*cn,"double");J(sn,mn,vi);for(let cn=0;cn<q;++cn)L(ct+8*cn,sn[cn],"double")}catch(sn){Be.failed=!0,Be.failure=sn}},"viii",Be=>this._SetProperties(q,Be));return re(Ce)},t.Manifold.prototype.translate=function(...q){return this._Translate(De(q))},t.Manifold.prototype.rotate=function(q,J,xe){return Array.isArray(q)?this._Rotate(...q):this._Rotate(q,J??0,xe??0)},t.Manifold.prototype.scale=function(q){return typeof q=="number"?this._Scale({x:q,y:q,z:q}):this._Scale(De([q]))},t.Manifold.prototype.transform=function(q){return it(q,16),this._Transform(q)},t.Manifold.prototype.mirror=function(q){return this._Mirror(De([q]))},t.Manifold.prototype.trimByPlane=function(q,J=0){return this._TrimByPlane(De([q]),J)},t.Manifold.prototype.slice=function(q=0){ie(this);let J=this._Slice(q),xe=new st(J);return J.delete(),xe},t.Manifold.prototype.project=function(){ie(this);let q=this._Project(),J=new st(q);return q.delete(),J},t.Manifold.prototype.windingNumber=function(q){ie(this);let J=new t.Vector_vec3;for(let Be of q)J.push_back(De([Be]));let xe=this._WindingNumber(J);J.delete();let Ce=N(xe);return xe.delete(),Ce},t.Manifold.prototype.rayCast=function(q,J){ie(this);let xe=this._RayCast(De([q]),De([J])),Ce=N(xe,Be=>({originalID:Be.originalID,faceID:Be.faceID,distance:Be.distance,position:["x","y","z"].map(ct=>Be.position[ct]),normal:["x","y","z"].map(ct=>Be.normal[ct]),crossing:Be.crossing}));return xe.delete(),Ce},t.Manifold.prototype.split=function(q){let J=this._Split(q),xe=N(J);return J.delete(),oe(xe)},t.Manifold.prototype.splitByPlane=function(q,J=0){let xe=this._SplitByPlane(De([q]),J),Ce=N(xe);return xe.delete(),oe(Ce)},t.Manifold.prototype.decompose=function(){let q=this._Decompose(),J=N(q);return q.delete(),oe(J)},t.Manifold.prototype.boundingBox=function(){ie(this);let q=this._boundingBox();return{min:["x","y","z"].map(J=>q.min[J]),max:["x","y","z"].map(J=>q.max[J])}},t.Manifold.prototype.simplify=function(q=0){return re(this._Simplify(q))};class gt{constructor(J,{numProp:xe=3,triVerts:Ce=new Uint32Array,vertProperties:Be=new J,mergeFromVert:ct=new Uint32Array,mergeToVert:Xt=new Uint32Array,runIndex:Ct=new Uint32Array,runOriginalID:sn=new Uint32Array,faceID:mn=new Uint32Array,halfedgeTangent:vi=new J,runTransform:cn=new J,runFlags:To=new Uint8Array}={}){this.numProp=xe,this.triVerts=Ce,this.vertProperties=Be,this.mergeFromVert=ct,this.mergeToVert=Xt,this.runIndex=Ct,this.runOriginalID=sn,this.faceID=mn,this.halfedgeTangent=vi,this.runTransform=cn,this.runFlags=To}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(J){return this.triVerts.subarray(3*J,3*(J+1))}position(J){return this.vertProperties.subarray(this.numProp*J,this.numProp*J+3)}extras(J){return this.vertProperties.subarray(this.numProp*J+3,this.numProp*(J+1))}tangent(J){return this.halfedgeTangent.subarray(4*J,4*(J+1))}transform(J){let xe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(J>=0&&12*(J+1)<=(this.runTransform?.length??0)))return xe;for(let Ce of[0,1,2,3])for(let Be of[0,1,2])xe[4*Ce+Be]=this.runTransform[12*J+3*Ce+Be];return xe}backside(J){return this.runFlags!=null&&J<this.runFlags.length&&(this.runFlags[J]&1)!==0}hasNormals(J){return this.runFlags!=null&&J<this.runFlags.length&&(this.runFlags[J]&2)!==0}}class At extends gt{constructor(J){super(Float32Array,J)}merge(J=0){return new At(t._Merge(this,J))}}class Yt extends gt{constructor(J){super(Float64Array,J)}merge(J=0){return new Yt(t._Merge64(this,J))}}let $t=Symbol.for("manifold-3d.Mesh64");Yt.prototype[$t]=!0,t.Mesh=At,t.Mesh64=Yt,t.Manifold.prototype.getMesh=function(){return ie(this),new At(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return ie(this),new Yt(this._GetMesh64JS())},t.ManifoldError=function(J,...xe){let Ce=t._ErrorMessage(t.status[J]?.value??-1),Be=Error.apply(this,[Ce,...xe]);Be.name=this.name="ManifoldError",this.message=Be.message,this.stack=Be.stack,this.code=J},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(q){let{points:J,offsets:xe}=Ae(q);return t._OfPolygonsPacked(J,xe)},t.CrossSection.evenOdd=function(q){let{points:J,offsets:xe}=Ae(q);return t._EvenOdd(J,xe)},t.CrossSection.nonZero=function(q){let{points:J,offsets:xe}=Ae(q);return t._NonZero(J,xe)},t.CrossSection.square=function(...q){let J;q.length==0?J={x:1,y:1}:typeof q[0]=="number"?J={x:q[0],y:q[0]}:J=Te(q);let xe=q[1]||!1;return t._Square(J,xe)},t.CrossSection.circle=function(q,J=0){return t._Circle(q,y(J))};function Fn(q){return function(...J){J.length==1&&(J=J[0]);let xe=new t.Vector_crossSection;for(let Be of J)ht(Be,ct=>xe.push_back(ct));let Ce=t["_crossSection"+q](xe);return xe.delete(),Ce}}t.CrossSection.union=Fn("UnionN"),t.CrossSection.difference=Fn("DifferenceN"),t.CrossSection.intersection=Fn("IntersectionN");function An(q,J){x(q,J,xe=>xe instanceof Array?{x:xe[0],y:xe[1]}:xe)}t.CrossSection.hull=function(...q){q.length==1&&(q=q[0]);let J=new t.Vector_vec2;for(let Ce of q)if(Ce instanceof st)t._crossSectionCollectVertices(J,Ce);else if(ye(Ce))An(J,[Ce]);else{let Be=ye(Ce[0])?[Ce]:Ce;for(let ct of Be)An(J,ct)}let xe=t._crossSectionHullPoints(J);return J.delete(),xe},t.CrossSection.prototype=Object.create(st.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>q=>q instanceof st});let Vn=t.Manifold;t.Manifold=function(q){return re(q?.[$t]?t._FromMesh64(q):t._FromMesh(q))},t.Manifold.tetrahedron=function(){return re(t._Tetrahedron())},t.Manifold.cube=function(...q){let J;q.length==0?J={x:1,y:1,z:1}:typeof q[0]=="number"?J={x:q[0],y:q[0],z:q[0]}:J=De(q);let xe=q[1]||!1;return re(t._Cube(J,xe))},t.Manifold.cylinder=function(q,J,xe=-1,Ce=0,Be=!1){return re(t._Cylinder(q,J,xe,y(Ce),Be))},t.Manifold.sphere=function(q,J=0){return re(t._Sphere(q,y(J)))},t.Manifold.extrude=function(q,J,xe=0,Ce=0,Be=[1,1],ct=!1){return ht(q,Xt=>Xt.extrude(J,xe,Ce,Be,ct))},t.Manifold.revolve=function(q,J=0,xe=360){return ht(q,Ce=>Ce.revolve(J,xe))},t.Manifold.reserveIDs=function(q){return t._ReserveIDs(q)};function Hn(q){return function(...J){J.length==1&&(J=J[0]);let xe=new t.Vector_manifold;for(let Be of J)xe.push_back(Be);let Ce=t["_manifold"+q+"N"](xe);return xe.delete(),Ce}}t.Manifold.union=Hn("Union"),t.Manifold.difference=Hn("Difference"),t.Manifold.intersection=Hn("Intersection");function ci(q,J,xe){return B(Ce=>function(Be){if(Ce.failed)return J-1;try{let ct=Ve(Be,"double"),Xt=Ve(Be+8,"double"),Ct=Ve(Be+16,"double");return q([ct,Xt,Ct])}catch(ct){return Ce.failed=!0,Ce.failure=ct,J-1}},"di",xe)}t.Manifold.levelSet=function(q,J,xe,Ce=0,Be=-1){let ct={min:{x:J.min[0],y:J.min[1],z:J.min[2]},max:{x:J.max[0],y:J.max[1],z:J.max[2]}};return re(ci(q,Ce,Xt=>t._LevelSet(Xt,ct,xe,Ce,Be)))},t.ExecutionContext.prototype.fromMesh=function(q){return re(q?.[$t]?this._FromMesh64(q):this._FromMesh(q))},t.ExecutionContext.prototype.levelSet=function(q,J,xe,Ce=0,Be=-1){let ct={min:{x:J.min[0],y:J.min[1],z:J.min[2]},max:{x:J.max[0],y:J.max[1],z:J.max[2]}};return re(ci(q,Ce,Xt=>this._LevelSet(Xt,ct,xe,Ce,Be)))};function gi(q,J){x(q,J,xe=>xe instanceof Array?{x:xe[0],y:xe[1],z:xe[2]}:xe)}t.Manifold.hull=function(...q){q.length==1&&(q=q[0]);let J=[],xe=new t.Vector_vec3;for(let Ct of q)Ct instanceof Vn?J.push(Ct):ye(Ct)?gi(xe,[Ct]):gi(xe,Ct);if(xe.size()==0){let Ct=new t.Vector_manifold;x(Ct,J),xe.delete();let sn=t._manifoldHull(Ct);return Ct.delete(),re(sn)}let Ce=1/0;for(let Ct of J){let sn=$(Ct);if(sn!=="NoError")throw xe.delete(),new t.ManifoldError(sn);t._manifoldCollectVertices(xe,Ct),Ct._IsEmpty()||(Ce=Math.min(Ce,Ct._GetPrecision()))}let Be=t._manifoldHullPoints(xe);if(xe.delete(),!isFinite(Ce)||Ce==Be._GetPrecision())return re(Be);let ct=Be._WithPrecision(Ce);Be.delete();let Xt=ct._Hull();return ct.delete(),re(Xt)},t.Manifold.prototype=Object.create(Vn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>q=>q instanceof Vn}),t.triangulate=function(q,J=-1,xe=!0){let{points:Ce,offsets:Be}=Ae(q),ct=t._Triangulate(Ce,Be,J,xe),Xt=ct.length/3,Ct=new Array(Xt);for(let sn=0,mn=0;sn<Xt;sn++,mn+=3)Ct[sn]=[ct[mn],ct[mn+1],ct[mn+2]];return Ct},t.version=function(){let q=t._Version();return[q[0],q[1],q[2]]}};var c=[],l="./this.program",u=(x,y)=>{throw y},d=document.currentScript.src,h="";function p(x){return t.locateFile?t.locateFile(x,h):h+x}var m,v;if(s){var g=o("node:fs");d.startsWith("file:")&&(h=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),v=x=>{x=P(x)?new URL(x):x;var y=g.readFileSync(x);return y},m=async(x,y=!0)=>{x=P(x)?new URL(x):x;var N=g.readFileSync(x,y?void 0:"utf8");return N},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(x,y)=>{throw process.exitCode=x,y}}else if(i||r){try{h=new URL(".",d).href}catch{}r&&(v=x=>{var y=new XMLHttpRequest;return y.open("GET",x,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),m=async x=>{if(P(x))return new Promise((N,B)=>{var $=new XMLHttpRequest;$.open("GET",x,!0),$.responseType="arraybuffer",$.onload=()=>{if($.status==200||$.status==0&&$.response){N($.response);return}B($.status)},$.onerror=B,$.send(null)});var y=await fetch(x,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var f=console.log.bind(console),w=console.error.bind(console),_,S=!1,P=x=>x.startsWith("file://"),T,A,F,X,b,M,D,I,U,G,C,z,O=!1;function se(){var x=da.buffer;F=new Int8Array(x),b=new Int16Array(x),X=new Uint8Array(x),M=new Uint16Array(x),D=new Int32Array(x),I=new Uint32Array(x),U=new Float32Array(x),G=new Float64Array(x),C=new BigInt64Array(x),z=new BigUint64Array(x)}function fe(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Fe(t.preRun.shift());V(ke)}function ce(){O=!0,Qr.K()}function H(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ot(t.postRun.shift());V(at)}function j(x){t.onAbort?.(x),x="Aborted("+x+")",w(x),S=!0,x+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(x);throw A?.(y),y}var W;function K(){return t.locateFile?p("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function te(x){if(x==W&&_)return new Uint8Array(_);if(v)return v(x);throw"both async and sync fetching of the wasm failed"}async function ae(x){if(!_)try{var y=await m(x);return new Uint8Array(y)}catch{}return te(x)}async function le(x,y){try{var N=await ae(x),B=await WebAssembly.instantiate(N,y);return B}catch($){w(`failed to asynchronously prepare wasm: ${$}`),j($)}}async function Ee(x,y,N){if(!x&&!P(y)&&!s)try{var B=fetch(y,{credentials:"same-origin"}),$=await WebAssembly.instantiateStreaming(B,N);return $}catch(ie){w(`wasm streaming compile failed: ${ie}`),w("falling back to ArrayBuffer instantiation")}return le(y,N)}function Se(){var x={a:Wg};return x}async function Re(){function x(ie,oe){return Qr=ie.exports,Qr=qg(Qr),Gg(Qr),se(),Qr}function y(ie){return x(ie.instance)}var N=Se();if(t.instantiateWasm)return new Promise((ie,oe)=>{t.instantiateWasm(N,(re,ye)=>{ie(x(re,ye))})});W??(W=K());var B=await Ee(_,W,N),$=y(B);return $}class Ie{constructor(y){_h(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var V=x=>{for(;x.length>0;)x.shift()(t)},at=[],ot=x=>at.push(x),ke=[],Fe=x=>ke.push(x);function Ve(x,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return F[x>>>0];case"i8":return F[x>>>0];case"i16":return b[x>>>1>>>0];case"i32":return D[x>>>2>>>0];case"i64":return C[x>>>3>>>0];case"float":return U[x>>>2>>>0];case"double":return G[x>>>3>>>0];case"*":return I[x>>>2>>>0];default:j(`invalid type for getValue: ${y}`)}}var Ue=!0;function L(x,y,N="i8"){switch(N.endsWith("*")&&(N="*"),N){case"i1":F[x>>>0]=y;break;case"i8":F[x>>>0]=y;break;case"i16":b[x>>>1>>>0]=y;break;case"i32":D[x>>>2>>>0]=y;break;case"i64":C[x>>>3>>>0]=BigInt(y);break;case"float":U[x>>>2>>>0]=y;break;case"double":G[x>>>3>>>0]=y;break;case"*":I[x>>>2>>>0]=y;break;default:j(`invalid type for setValue: ${N}`)}}class E{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){I[this.ptr+4>>>2>>>0]=y}get_type(){return I[this.ptr+4>>>2>>>0]}set_destructor(y){I[this.ptr+8>>>2>>>0]=y}get_destructor(){return I[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,F[this.ptr+12>>>0]=y}get_caught(){return F[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,F[this.ptr+13>>>0]=y}get_rethrown(){return F[this.ptr+13>>>0]!=0}init(y,N){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(N)}set_adjusted_ptr(y){I[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return I[this.ptr+16>>>2>>>0]}}var ee=0,ge=0;function we(x,y,N){x>>>=0,y>>>=0,N>>>=0;var B=new E(x);throw B.init(y,N),ee=x,ge++,ee}var _e=()=>j(""),Je={},Ne=x=>{for(;x.length;){var y=x.pop(),N=x.pop();N(y)}};function me(x){return this.fromWireType(I[x>>>2>>>0])}var qe={},pe={},ve={},Xe=class extends Error{constructor(y){super(y),this.name="InternalError"}},et=x=>{throw new Xe(x)},Pe=(x,y,N)=>{x.forEach(re=>ve[re]=y);function B(re){var ye=N(re);ye.length!==x.length&&et("Mismatched type converter count");for(var Ae=0;Ae<x.length;++Ae)de(x[Ae],ye[Ae])}var $=new Array(y.length),ie=[],oe=0;for(let[re,ye]of y.entries())pe.hasOwnProperty(ye)?$[re]=pe[ye]:(ie.push(ye),qe.hasOwnProperty(ye)||(qe[ye]=[]),qe[ye].push(()=>{$[re]=pe[ye],++oe,oe===ie.length&&B($)}));ie.length===0&&B($)},vt=function(x){x>>>=0;var y=Je[x];delete Je[x];var N=y.rawConstructor,B=y.rawDestructor,$=y.fields,ie=$.map(oe=>oe.getterReturnType).concat($.map(oe=>oe.setterArgumentType));Pe([x],ie,oe=>{var re={};for(var[ye,Ae]of $.entries()){let Te=oe[ye],De=Ae.getter,Ze=Ae.getterContext,it=oe[ye+$.length],st=Ae.setter,ht=Ae.setterContext;re[Ae.fieldName]={read:gt=>Te.fromWireType(De(Ze,gt)),write:(gt,At)=>{var Yt=[];st(ht,gt,it.toWireType(Yt,At)),Ne(Yt)},optional:Te.optional}}return[{name:y.name,fromWireType:Te=>{var De={};for(var Ze in re)De[Ze]=re[Ze].read(Te);return B(Te),De},toWireType:(Te,De)=>{for(var Ze in re)if(!(Ze in De)&&!re[Ze].optional)throw new TypeError(`Missing field: "${Ze}"`);var it=N();for(Ze in re)re[Ze].write(it,De[Ze]);return Te!==null&&Te.push(B,it),it},readValueFromPointer:me,destructorFunction:B}]})},je=x=>{x>>>=0;for(var y="";;){var N=X[x++>>>0];if(!N)return y;y+=String.fromCharCode(N)}},ut=class extends Error{constructor(y){super(y),this.name="BindingError"}},Y=x=>{throw new ut(x)};function ze(x,y,N={}){var B=y.name;if(x||Y(`type "${B}" must have a positive integer typeid pointer`),pe.hasOwnProperty(x)){if(N.ignoreDuplicateRegistrations)return;Y(`Cannot register type '${B}' twice`)}if(pe[x]=y,delete ve[x],qe.hasOwnProperty(x)){var $=qe[x];delete qe[x],$.forEach(ie=>ie())}}function de(x,y,N={}){return ze(x,y,N)}var Me=(x,y,N)=>{switch(y){case 1:return N?B=>F[B>>>0]:B=>X[B>>>0];case 2:return N?B=>b[B>>>1>>>0]:B=>M[B>>>1>>>0];case 4:return N?B=>D[B>>>2>>>0]:B=>I[B>>>2>>>0];case 8:return N?B=>C[B>>>3>>>0]:B=>z[B>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${x}`)}},He=function(x,y,N,B,$){x>>>=0,y>>>=0,N>>>=0,y=je(y);let ie=B===0n,oe=re=>re;if(ie){let re=N*8;oe=ye=>BigInt.asUintN(re,ye),$=oe($)}de(x,{name:y,fromWireType:oe,toWireType:(re,ye)=>(typeof ye=="number"&&(ye=BigInt(ye)),ye),readValueFromPointer:Me(y,N,!ie),destructorFunction:null})};function Oe(x,y,N,B){x>>>=0,y>>>=0,y=je(y),de(x,{name:y,fromWireType:function($){return!!$},toWireType:function($,ie){return ie?N:B},readValueFromPointer:function($){return this.fromWireType(X[$>>>0])},destructorFunction:null})}var Tt=x=>({count:x.count,deleteScheduled:x.deleteScheduled,preservePointerOnDelete:x.preservePointerOnDelete,ptr:x.ptr,ptrType:x.ptrType,smartPtr:x.smartPtr,smartPtrType:x.smartPtrType}),qt=x=>{function y(N){return N.$$.ptrType.registeredClass.name}Y(y(x)+" instance already deleted")},ln=!1,bt=x=>{},pn=x=>{x.smartPtr?x.smartPtrType.rawDestructor(x.smartPtr):x.ptrType.registeredClass.rawDestructor(x.ptr)},Nn=x=>{x.count.value-=1;var y=x.count.value===0;y&&pn(x)},Kn=x=>globalThis.FinalizationRegistry?(ln=new FinalizationRegistry(y=>{Nn(y.$$)}),Kn=y=>{var N=y.$$,B=!!N.smartPtr;if(B){var $={$$:N};ln.register(y,$,y)}return y},bt=y=>ln.unregister(y),Kn(x)):(Kn=y=>y,x),Ut=[],Vt=()=>{for(;Ut.length;){var x=Ut.pop();x.$$.deleteScheduled=!1,x.delete()}},yn,Qn=()=>{let x=mi.prototype;Object.assign(x,{isAliasOf(N){if(!(this instanceof mi)||!(N instanceof mi))return!1;var B=this.$$.ptrType.registeredClass,$=this.$$.ptr;N.$$=N.$$;for(var ie=N.$$.ptrType.registeredClass,oe=N.$$.ptr;B.baseClass;)$=B.upcast($),B=B.baseClass;for(;ie.baseClass;)oe=ie.upcast(oe),ie=ie.baseClass;return B===ie&&$===oe},clone(){if(this.$$.ptr||qt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var N=Kn(Object.create(Object.getPrototypeOf(this),{$$:{value:Tt(this.$$)}}));return N.$$.count.value+=1,N.$$.deleteScheduled=!1,N},delete(){this.$$.ptr||qt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Y("Object already scheduled for deletion"),bt(this),Nn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||qt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Y("Object already scheduled for deletion"),Ut.push(this),Ut.length===1&&yn&&yn(Vt),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(x[y]=x.delete)};function mi(){}var ai=(x,y)=>Object.defineProperty(y,"name",{value:x}),Ke={},Ot=(x,y,N)=>{if(x[y].overloadTable===void 0){var B=x[y];x[y]=function(...$){return x[y].overloadTable.hasOwnProperty($.length)||Y(`Function '${N}' called with an invalid number of arguments (${$.length}) - expects one of (${x[y].overloadTable})!`),x[y].overloadTable[$.length].apply(this,$)},x[y].overloadTable=[],x[y].overloadTable[B.argCount]=B}},Mt=(x,y,N)=>{t.hasOwnProperty(x)?((N===void 0||t[x].overloadTable!==void 0&&t[x].overloadTable[N]!==void 0)&&Y(`Cannot register public name '${x}' twice`),Ot(t,x,x),t[x].overloadTable.hasOwnProperty(N)&&Y(`Cannot register multiple overloads of a function with the same number of arguments (${N})!`),t[x].overloadTable[N]=y):(t[x]=y,t[x].argCount=N)},dt=48,yt=57,Kt=x=>{x=x.replace(/[^a-zA-Z0-9_]/g,"$");var y=x.charCodeAt(0);return y>=dt&&y<=yt?`_${x}`:x};function Un(x,y,N,B,$,ie,oe,re){this.name=x,this.constructor=y,this.instancePrototype=N,this.rawDestructor=B,this.baseClass=$,this.getActualType=ie,this.upcast=oe,this.downcast=re,this.pureVirtualFunctions=[]}var R=(x,y,N)=>{for(;y!==N;)y.upcast||Y(`Expected null or instance of ${N.name}, got an instance of ${y.name}`),x=y.upcast(x),y=y.baseClass;return x},Z=x=>{if(x===null)return"null";var y=typeof x;return y==="object"||y==="array"||y==="function"?x.toString():""+x};function ue(x,y){if(y===null)return this.isReference&&Y(`null is not a valid ${this.name}`),0;y.$$||Y(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||Y(`Cannot pass deleted object as a pointer of type ${this.name}`);var N=y.$$.ptrType.registeredClass,B=R(y.$$.ptr,N,this.registeredClass);return B}function he(x,y){var N;if(y===null)return this.isReference&&Y(`null is not a valid ${this.name}`),this.isSmartPointer?(N=this.rawConstructor(),x!==null&&x.push(this.rawDestructor,N),N):0;(!y||!y.$$)&&Y(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||Y(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&Y(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var B=y.$$.ptrType.registeredClass;if(N=R(y.$$.ptr,B,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&Y("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?N=y.$$.smartPtr:Y(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:N=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)N=y.$$.smartPtr;else{var $=y.clone();N=this.rawShare(N,_n.toHandle(()=>$.delete())),x!==null&&x.push(this.rawDestructor,N)}break;default:Y("Unsupported sharing policy")}return N}function ne(x,y){if(y===null)return this.isReference&&Y(`null is not a valid ${this.name}`),0;y.$$||Y(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||Y(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&Y(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var N=y.$$.ptrType.registeredClass,B=R(y.$$.ptr,N,this.registeredClass);return B}var Le=(x,y,N)=>{if(y===N)return x;if(N.baseClass===void 0)return null;var B=Le(x,y,N.baseClass);return B===null?null:N.downcast(B)},We={},tt=(x,y)=>{for(y===void 0&&Y("ptr should not be undefined");x.baseClass;)y=x.upcast(y),x=x.baseClass;return y},nt=(x,y)=>(y=tt(x,y),We[y]),ft=(x,y)=>{(!y.ptrType||!y.ptr)&&et("makeClassHandle requires ptr and ptrType");var N=!!y.smartPtrType,B=!!y.smartPtr;return N!==B&&et("Both smartPtrType and smartPtr must be specified"),y.count={value:1},Kn(Object.create(x,{$$:{value:y,writable:!0}}))};function mt(x){var y=this.getPointee(x);if(!y)return this.destructor(x),null;var N=nt(this.registeredClass,y);if(N!==void 0){if(N.$$.count.value===0)return N.$$.ptr=y,N.$$.smartPtr=x,N.clone();var B=N.clone();return this.destructor(x),B}function $(){return this.isSmartPointer?ft(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:x}):ft(this.registeredClass.instancePrototype,{ptrType:this,ptr:x})}var ie=this.registeredClass.getActualType(y),oe=Ke[ie];if(!oe)return $.call(this);var re;this.isConst?re=oe.constPointerType:re=oe.pointerType;var ye=Le(y,this.registeredClass,re.registeredClass);return ye===null?$.call(this):this.isSmartPointer?ft(re.registeredClass.instancePrototype,{ptrType:re,ptr:ye,smartPtrType:this,smartPtr:x}):ft(re.registeredClass.instancePrototype,{ptrType:re,ptr:ye})}var Ye=()=>{Object.assign(St.prototype,{getPointee(x){return this.rawGetPointee&&(x=this.rawGetPointee(x)),x},destructor(x){this.rawDestructor?.(x)},readValueFromPointer:me,fromWireType:mt})};function St(x,y,N,B,$,ie,oe,re,ye,Ae,Te){this.name=x,this.registeredClass=y,this.isReference=N,this.isConst=B,this.isSmartPointer=$,this.pointeeType=ie,this.sharingPolicy=oe,this.rawGetPointee=re,this.rawConstructor=ye,this.rawShare=Ae,this.rawDestructor=Te,!$&&y.baseClass===void 0?B?(this.toWireType=ue,this.destructorFunction=null):(this.toWireType=ne,this.destructorFunction=null):this.toWireType=he}var zt=(x,y,N)=>{t.hasOwnProperty(x)||et("Replacing nonexistent public symbol"),t[x].overloadTable!==void 0&&N!==void 0?t[x].overloadTable[N]=y:(t[x]=y,t[x].argCount=N)},jt=x=>Ao.get(x),kn=(x,y,N=[],B=!1)=>{var $=jt(y),ie=$(...N);function oe(re){return x[0]=="p"?re>>>0:re}return oe(ie)},Gt=(x,y,N=!1)=>(...B)=>kn(x,y,B,N),rt=(x,y,N=!1)=>{x=je(x);function B(){if(x.includes("p"))return Gt(x,y,N);var ie=jt(y);return ie}var $=B();return typeof $!="function"&&Y(`unknown function pointer with signature ${x}: ${y}`),$};class En extends Error{}var Ht=x=>{var y=xh(x),N=je(y);return er(y),N},qn=(x,y)=>{var N=[],B={};function $(ie){if(!B[ie]&&!pe[ie]){if(ve[ie]){ve[ie].forEach($);return}N.push(ie),B[ie]=!0}}throw y.forEach($),new En(`${x}: `+N.map(Ht).join([", "]))};function br(x,y,N,B,$,ie,oe,re,ye,Ae,Te,De,Ze){x>>>=0,y>>>=0,N>>>=0,B>>>=0,$>>>=0,ie>>>=0,oe>>>=0,re>>>=0,ye>>>=0,Ae>>>=0,Te>>>=0,De>>>=0,Ze>>>=0,Te=je(Te),ie=rt($,ie),re&&(re=rt(oe,re)),Ae&&(Ae=rt(ye,Ae)),Ze=rt(De,Ze);var it=Kt(Te);Mt(it,function(){qn(`Cannot construct ${Te} due to unbound types`,[B])}),Pe([x,y,N],B?[B]:[],st=>{var Hn;st=st[0];var ht,gt;B?(ht=st.registeredClass,gt=ht.instancePrototype):gt=mi.prototype;var At=ai(Te,function(...ci){if(Object.getPrototypeOf(this)!==Yt)throw new ut(`Use 'new' to construct ${Te}`);if($t.constructor_body===void 0)throw new ut(`${Te} has no accessible constructor`);var gi=$t.constructor_body[ci.length];if(gi===void 0)throw new ut(`Tried to invoke ctor of ${Te} with invalid number of parameters (${ci.length}) - expected (${Object.keys($t.constructor_body).toString()}) parameters instead!`);return gi.apply(this,ci)}),Yt=Object.create(gt,{constructor:{value:At}});At.prototype=Yt;var $t=new Un(Te,At,Yt,Ze,ht,ie,re,Ae);$t.baseClass&&((Hn=$t.baseClass).__derivedClasses??(Hn.__derivedClasses=[]),$t.baseClass.__derivedClasses.push($t));var Fn=new St(Te,$t,!0,!1,!1),An=new St(Te+"*",$t,!1,!1,!1),Vn=new St(Te+" const*",$t,!1,!0,!1);return Ke[x]={pointerType:An,constPointerType:Vn},zt(it,At),[Fn,An,Vn]})}var zn=(x,y)=>{for(var N=[],B=0;B<x;B++)N.push(I[y+B*4>>>2>>>0]);return N};function Eo(x){for(var y=1;y<x.length;++y)if(x[y]!==null&&x[y].destructorFunction===void 0)return!0;return!1}var hn={ftfn:function(y,N,B,$,ie,oe,re,ye){return function(Ae){var Te=ye(null,Ae),De=B($,Te),Ze=oe(De);return Ze}},ftf:function(y,N,B,$,ie,oe,re){return function(){var ye=B($),Ae=oe(ye);return Ae}},tffn:function(y,N,B,$,ie,oe,re){return function(){var ye=re(null,this);B($,ye)}},ttfn:function(y,N,B,$,ie,oe,re){return function(){var ye=re(null,this),Ae=B($,ye),Te=oe(Ae);return Te}},ttfnn:function(y,N,B,$,ie,oe,re,ye){return function(Ae){var Te=re(null,this),De=ye(null,Ae),Ze=B($,Te,De),it=oe(Ze);return it}},ttfnntnnn:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De,Ze,it){return function(st,ht,gt,At,Yt){var $t=re(null,this),Fn=ye(null,st),An=Ae(null,ht),Vn=Te(null,gt),Hn=De(null,At),ci=Ze(null,Yt),gi=B($,$t,Fn,An,Vn,Hn,ci);it(An);var q=oe(gi);return q}},tffnt:function(y,N,B,$,ie,oe,re,ye,Ae){return function(Te){var De=re(null,this),Ze=ye(null,Te);B($,De,Ze),Ae(Ze)}},tffnnt:function(y,N,B,$,ie,oe,re,ye,Ae,Te){return function(De,Ze){var it=re(null,this),st=ye(null,De),ht=Ae(null,Ze);B($,it,st,ht),Te(ht)}},ttfnnt:function(y,N,B,$,ie,oe,re,ye,Ae,Te){return function(De,Ze){var it=re(null,this),st=ye(null,De),ht=Ae(null,Ze),gt=B($,it,st,ht);Te(ht);var At=oe(gt);return At}},tffnn:function(y,N,B,$,ie,oe,re,ye){return function(Ae){var Te=re(null,this),De=ye(null,Ae);B($,Te,De)}},tffnnn:function(y,N,B,$,ie,oe,re,ye,Ae){return function(Te,De){var Ze=re(null,this),it=ye(null,Te),st=Ae(null,De);B($,Ze,it,st)}},ttfnnn:function(y,N,B,$,ie,oe,re,ye,Ae){return function(Te,De){var Ze=re(null,this),it=ye(null,Te),st=Ae(null,De),ht=B($,Ze,it,st),gt=oe(ht);return gt}},ttfnt:function(y,N,B,$,ie,oe,re,ye,Ae){return function(Te){var De=re(null,this),Ze=ye(null,Te),it=B($,De,Ze);Ae(Ze);var st=oe(it);return st}},ttfnnnnt:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De,Ze){return function(it,st,ht,gt){var At=re(null,this),Yt=ye(null,it),$t=Ae(null,st),Fn=Te(null,ht),An=De(null,gt),Vn=B($,At,Yt,$t,Fn,An);Ze(An);var Hn=oe(Vn);return Hn}},ftfnn:function(y,N,B,$,ie,oe,re,ye,Ae){return function(Te,De){var Ze=ye(null,Te),it=Ae(null,De),st=B($,Ze,it),ht=oe(st);return ht}},ftftn:function(y,N,B,$,ie,oe,re,ye,Ae,Te){return function(De,Ze){var it=ye(null,De),st=Ae(null,Ze),ht=B($,it,st);Te(it);var gt=oe(ht);return gt}},ftfnt:function(y,N,B,$,ie,oe,re,ye,Ae,Te){return function(De,Ze){var it=ye(null,De),st=Ae(null,Ze),ht=B($,it,st);Te(st);var gt=oe(ht);return gt}},fffnn:function(y,N,B,$,ie,oe,re,ye,Ae){return function(Te,De){var Ze=ye(null,Te),it=Ae(null,De);B($,Ze,it)}},ttfntn:function(y,N,B,$,ie,oe,re,ye,Ae,Te){return function(De,Ze){var it=re(null,this),st=ye(null,De),ht=Ae(null,Ze),gt=B($,it,st,ht);Te(st);var At=oe(gt);return At}},ttfnnnn:function(y,N,B,$,ie,oe,re,ye,Ae,Te){return function(De,Ze,it){var st=re(null,this),ht=ye(null,De),gt=Ae(null,Ze),At=Te(null,it),Yt=B($,st,ht,gt,At),$t=oe(Yt);return $t}},ttfntt:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De){return function(Ze,it){var st=re(null,this),ht=ye(null,Ze),gt=Ae(null,it),At=B($,st,ht,gt);Te(ht),De(gt);var Yt=oe(At);return Yt}},ftfnnntn:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De,Ze,it){return function(st,ht,gt,At,Yt){var $t=ye(null,st),Fn=Ae(null,ht),An=Te(null,gt),Vn=De(null,At),Hn=Ze(null,Yt),ci=B($,$t,Fn,An,Vn,Hn);it(Vn);var gi=oe(ci);return gi}},ftfnnnnt:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De,Ze,it){return function(st,ht,gt,At,Yt){var $t=ye(null,st),Fn=Ae(null,ht),An=Te(null,gt),Vn=De(null,At),Hn=Ze(null,Yt),ci=B($,$t,Fn,An,Vn,Hn);it(Hn);var gi=oe(ci);return gi}},ftfnnnn:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De){return function(Ze,it,st,ht){var gt=ye(null,Ze),At=Ae(null,it),Yt=Te(null,st),$t=De(null,ht),Fn=B($,gt,At,Yt,$t),An=oe(Fn);return An}},ftfntn:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De){return function(Ze,it,st){var ht=ye(null,Ze),gt=Ae(null,it),At=Te(null,st),Yt=B($,ht,gt,At);De(gt);var $t=oe(Yt);return $t}},ftfntnnn:function(y,N,B,$,ie,oe,re,ye,Ae,Te,De,Ze,it){return function(st,ht,gt,At,Yt){var $t=ye(null,st),Fn=Ae(null,ht),An=Te(null,gt),Vn=De(null,At),Hn=Ze(null,Yt),ci=B($,$t,Fn,An,Vn,Hn);it(Fn);var gi=oe(ci);return gi}},fff:function(y,N,B,$,ie,oe,re){return function(){B($)}}};function Gi(x,y,N,B){let $=[y?"t":"f",N?"t":"f",B?"t":"f"];for(let ie=y?1:2;ie<x.length;++ie){let oe=x[ie],re="";oe.destructorFunction===void 0?re="u":oe.destructorFunction===null?re="n":re="t",$.push(re)}return $.join("")}function Zr(x,y,N,B,$,ie){var oe=y.length;oe<2&&Y("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var re=y[1]!==null&&N!==null,ye=Eo(y),Ae=!y[0].isVoid,Te=y[0],De=y[1],Ze=[x,Y,B,$,Ne,Te.fromWireType.bind(Te),De?.toWireType.bind(De)],it=2;it<oe;++it){var st=y[it];Ze.push(st.toWireType.bind(st))}if(!ye)for(var it=re?1:2;it<y.length;++it)y[it].destructorFunction!==null&&Ze.push(y[it].destructorFunction);var ht=Gi(y,re,Ae,ie),gt=hn[ht](...Ze);return ai(x,gt)}var li=function(x,y,N,B,$,ie){x>>>=0,N>>>=0,B>>>=0,$>>>=0,ie>>>=0;var oe=zn(y,N);$=rt(B,$),Pe([],[x],re=>{re=re[0];var ye=`constructor ${re.name}`;if(re.registeredClass.constructor_body===void 0&&(re.registeredClass.constructor_body=[]),re.registeredClass.constructor_body[y-1]!==void 0)throw new ut(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${re.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return re.registeredClass.constructor_body[y-1]=()=>{qn(`Cannot construct ${re.name} due to unbound types`,oe)},Pe([],oe,Ae=>(Ae.splice(1,0,null),re.registeredClass.constructor_body[y-1]=Zr(ye,Ae,null,$,ie),[])),[]})},Rs=x=>{x=x.trim();let y=x.indexOf("(");return y===-1?x:x.slice(0,y)},Kl=function(x,y,N,B,$,ie,oe,re,ye,Ae){x>>>=0,y>>>=0,B>>>=0,$>>>=0,ie>>>=0,oe>>>=0;var Te=zn(N,B);y=je(y),y=Rs(y),ie=rt($,ie,ye),Pe([],[x],De=>{De=De[0];var Ze=`${De.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),re&&De.registeredClass.pureVirtualFunctions.push(y);function it(){qn(`Cannot call ${Ze} due to unbound types`,Te)}var st=De.registeredClass.instancePrototype,ht=st[y];return ht===void 0||ht.overloadTable===void 0&&ht.className!==De.name&&ht.argCount===N-2?(it.argCount=N-2,it.className=De.name,st[y]=it):(Ot(st,y,Ze),st[y].overloadTable[N-2]=it),Pe([],Te,gt=>{var At=Zr(Ze,gt,De,ie,oe,ye);return st[y].overloadTable===void 0?(At.argCount=N-2,st[y]=At):st[y].overloadTable[N-2]=At,[]}),[]})},ua=function(x,y,N){x>>>=0,y>>>=0,x=je(x),Pe([],[y],B=>(B=B[0],t[x]=B.fromWireType(N),[]))},ah=[],Jr=[0,1,,1,null,1,!0,1,!1,1];function Ql(x){x>>>=0,x>9&&--Jr[x+1]===0&&(Jr[x]=void 0,ah.push(x))}var _n={toValue:x=>(x||Y(`Cannot use deleted val. handle = ${x}`),Jr[x]),toHandle:x=>{switch(x){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=ah.pop()||Jr.length;return Jr[y]=x,Jr[y+1]=1,y}}}},lh={name:"emscripten::val",fromWireType:x=>{var y=_n.toValue(x);return Ql(x),y},toWireType:(x,y)=>_n.toHandle(y),readValueFromPointer:me,destructorFunction:null};function Gm(x){return x>>>=0,de(x,lh)}var ec=(x,y,N)=>{switch(y){case 1:return N?function(B){return this.fromWireType(F[B>>>0])}:function(B){return this.fromWireType(X[B>>>0])};case 2:return N?function(B){return this.fromWireType(b[B>>>1>>>0])}:function(B){return this.fromWireType(M[B>>>1>>>0])};case 4:return N?function(B){return this.fromWireType(D[B>>>2>>>0])}:function(B){return this.fromWireType(I[B>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${x}`)}};function Wm(x){return x===0?"object":x===1?"number":"string"}function qm(x,y,N,B,$){x>>>=0,y>>>=0,N>>>=0,y=je(y);let ie=Wm($);switch(ie){case"object":{let Ae=function(){};Ae.values={},de(x,{name:y,constructor:Ae,valueType:ie,fromWireType:function(Te){return this.constructor.values[Te]},toWireType:(Te,De)=>De.value,readValueFromPointer:ec(y,N,B),destructorFunction:null}),Mt(y,Ae);break}case"number":{var oe={};de(x,{name:y,keysMap:oe,valueType:ie,fromWireType:Ae=>Ae,toWireType:(Ae,Te)=>Te,readValueFromPointer:ec(y,N,B),destructorFunction:null}),Mt(y,oe),delete t[y].argCount;break}case"string":{var re={},ye={},oe={};de(x,{name:y,valuesMap:re,reverseMap:ye,keysMap:oe,valueType:ie,fromWireType:function(Te){return this.reverseMap[Te]},toWireType:function(Te,De){return this.valuesMap[De]},readValueFromPointer:ec(y,N,B),destructorFunction:null}),Mt(y,oe),delete t[y].argCount;break}}}var ch=(x,y)=>{var N=pe[x];return N===void 0&&Y(`${y} has unknown type ${Ht(x)}`),N};function Xm(x,y,N){x>>>=0,y>>>=0;var B=ch(x,"enum");switch(y=je(y),B.valueType){case"object":{var $=B.constructor,ie=Object.create(B.constructor.prototype,{value:{value:N},constructor:{value:ai(`${B.name}_${y}`,function(){})}});$.values[N]=ie,$[y]=ie;break}case"number":{B.keysMap[y]=N;break}case"string":{B.valuesMap[y]=N,B.reverseMap[N]=y,B.keysMap[y]=y;break}}}var jm=(x,y)=>{switch(y){case 4:return function(N){return this.fromWireType(U[N>>>2>>>0])};case 8:return function(N){return this.fromWireType(G[N>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${x}`)}},Ym=function(x,y,N){x>>>=0,y>>>=0,N>>>=0,y=je(y),de(x,{name:y,fromWireType:B=>B,toWireType:(B,$)=>$,readValueFromPointer:jm(y,N),destructorFunction:null})};function $m(x,y,N,B,$,ie,oe,re){x>>>=0,N>>>=0,B>>>=0,$>>>=0,ie>>>=0;var ye=zn(y,N);x=je(x),x=Rs(x),$=rt(B,$,oe),Mt(x,function(){qn(`Cannot call ${x} due to unbound types`,ye)},y-1),Pe([],ye,Ae=>{var Te=[Ae[0],null].concat(Ae.slice(1));return zt(x,Zr(x,Te,null,$,ie,oe),y-1),[]})}var Zm=function(x,y,N,B,$){x>>>=0,y>>>=0,N>>>=0,y=je(y);let ie=B===0,oe=ye=>ye;if(ie){var re=32-8*N;oe=ye=>ye<<re>>>re,$=oe($)}de(x,{name:y,fromWireType:oe,toWireType:(ye,Ae)=>Ae,readValueFromPointer:Me(y,N,B!==0),destructorFunction:null})},Jm=(x,y,N)=>{let B=($,ie)=>{let oe=0;return{next(){if(oe>=$)return{done:!0};let re=oe;return oe++,{value:ie(re),done:!1}},[Symbol.iterator](){return this}}};x[Symbol.iterator]||(x[Symbol.iterator]=function(){let $=this[y]();return B($,ie=>this[N](ie))})},Km=function(x,y,N,B){x>>>=0,y>>>=0,N>>>=0,B>>>=0,N=je(N),B=je(B),Pe([],[x,y],$=>{let ie=$[0];return Jm(ie.registeredClass.instancePrototype,N,B),[]})};function Qm(x,y,N){x>>>=0,N>>>=0;var B=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],$=B[y];function ie(oe){var re=I[oe>>>2>>>0],ye=I[oe+4>>>2>>>0];return new $(F.buffer,ye,re)}N=je(N),de(x,{name:N,fromWireType:ie,readValueFromPointer:ie},{ignoreDuplicateRegistrations:!0})}var eg=Object.assign({optional:!0},lh);function tg(x,y){x>>>=0,y>>>=0,de(x,eg)}var ng=(x,y,N,B)=>{if(N>>>=0,!(B>0))return 0;for(var $=N,ie=N+B-1,oe=0;oe<x.length;++oe){var re=x.codePointAt(oe);if(re<=127){if(N>=ie)break;y[N++>>>0]=re}else if(re<=2047){if(N+1>=ie)break;y[N++>>>0]=192|re>>6,y[N++>>>0]=128|re&63}else if(re<=65535){if(N+2>=ie)break;y[N++>>>0]=224|re>>12,y[N++>>>0]=128|re>>6&63,y[N++>>>0]=128|re&63}else{if(N+3>=ie)break;y[N++>>>0]=240|re>>18,y[N++>>>0]=128|re>>12&63,y[N++>>>0]=128|re>>6&63,y[N++>>>0]=128|re&63,oe++}}return y[N>>>0]=0,N-$},ig=(x,y,N)=>ng(x,X,y,N),rg=x=>{for(var y=0,N=0;N<x.length;++N){var B=x.charCodeAt(N);B<=127?y++:B<=2047?y+=2:B>=55296&&B<=57343?(y+=4,++N):y+=3}return y},uh=globalThis.TextDecoder&&new TextDecoder,dh=(x,y,N,B)=>{var $=y+N;if(B)return $;for(;x[y]&&!(y>=$);)++y;return y},sg=(x,y=0,N,B)=>{y>>>=0;var $=dh(x,y,N,B);if($-y>16&&x.buffer&&uh)return uh.decode(x.subarray(y,$));for(var ie="";y<$;){var oe=x[y++];if(!(oe&128)){ie+=String.fromCharCode(oe);continue}var re=x[y++]&63;if((oe&224)==192){ie+=String.fromCharCode((oe&31)<<6|re);continue}var ye=x[y++]&63;if((oe&240)==224?oe=(oe&15)<<12|re<<6|ye:oe=(oe&7)<<18|re<<12|ye<<6|x[y++]&63,oe<65536)ie+=String.fromCharCode(oe);else{var Ae=oe-65536;ie+=String.fromCharCode(55296|Ae>>10,56320|Ae&1023)}}return ie},og=(x,y,N)=>(x>>>=0,x?sg(X,x,y,N):"");function ag(x,y){x>>>=0,y>>>=0,y=je(y);var N=!0;de(x,{name:y,fromWireType(B){var $=I[B>>>2>>>0],ie=B+4,oe;if(N)oe=og(ie,$,!0);else{oe="";for(var re=0;re<$;++re)oe+=String.fromCharCode(X[ie+re>>>0])}return er(B),oe},toWireType(B,$){$ instanceof ArrayBuffer&&($=new Uint8Array($));var ie,oe=typeof $=="string";oe||ArrayBuffer.isView($)&&$.BYTES_PER_ELEMENT==1||Y("Cannot pass non-string to std::string"),N&&oe?ie=rg($):ie=$.length;var re=rc(4+ie+1),ye=re+4;if(I[re>>>2>>>0]=ie,oe)if(N)ig($,ye,ie+1);else for(var Ae=0;Ae<ie;++Ae){var Te=$.charCodeAt(Ae);Te>255&&(er(re),Y("String has UTF-16 code units that do not fit in 8 bits")),X[ye+Ae>>>0]=Te}else X.set($,ye>>>0);return B!==null&&B.push(er,re),re},readValueFromPointer:me,destructorFunction(B){er(B)}})}var hh=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,lg=(x,y,N)=>{var B=x>>>1,$=dh(M,B,y/2,N);if($-B>16&&hh)return hh.decode(M.subarray(B>>>0,$>>>0));for(var ie="",oe=B;oe<$;++oe){var re=M[oe>>>0];ie+=String.fromCharCode(re)}return ie},cg=(x,y,N)=>{if(N??(N=2147483647),N<2)return 0;N-=2;for(var B=y,$=N<x.length*2?N/2:x.length,ie=0;ie<$;++ie){var oe=x.charCodeAt(ie);b[y>>>1>>>0]=oe,y+=2}return b[y>>>1>>>0]=0,y-B},ug=x=>x.length*2,dg=(x,y,N)=>{for(var B="",$=x>>>2,ie=0;!(ie>=y/4);ie++){var oe=I[$+ie>>>0];if(!oe&&!N)break;B+=String.fromCodePoint(oe)}return B},hg=(x,y,N)=>{if(y>>>=0,N??(N=2147483647),N<4)return 0;for(var B=y,$=B+N-4,ie=0;ie<x.length;++ie){var oe=x.codePointAt(ie);if(oe>65535&&ie++,D[y>>>2>>>0]=oe,y+=4,y+4>$)break}return D[y>>>2>>>0]=0,y-B},fg=x=>{for(var y=0,N=0;N<x.length;++N){var B=x.codePointAt(N);B>65535&&N++,y+=4}return y};function pg(x,y,N){x>>>=0,y>>>=0,N>>>=0,N=je(N);var B,$,ie;y===2?(B=lg,$=cg,ie=ug):(B=dg,$=hg,ie=fg),de(x,{name:N,fromWireType:oe=>{var re=I[oe>>>2>>>0],ye=B(oe+4,re*y,!0);return er(oe),ye},toWireType:(oe,re)=>{typeof re!="string"&&Y(`Cannot pass non-string to C++ string type ${N}`);var ye=ie(re),Ae=rc(4+ye+y);return I[Ae>>>2>>>0]=ye/y,$(re,Ae+4,ye+y),oe!==null&&oe.push(er,Ae),Ae},readValueFromPointer:me,destructorFunction(oe){er(oe)}})}function mg(x,y,N,B,$,ie){x>>>=0,y>>>=0,N>>>=0,B>>>=0,$>>>=0,ie>>>=0,Je[x]={name:je(y),rawConstructor:rt(N,B),rawDestructor:rt($,ie),fields:[]}}function gg(x,y,N,B,$,ie,oe,re,ye,Ae){x>>>=0,y>>>=0,N>>>=0,B>>>=0,$>>>=0,ie>>>=0,oe>>>=0,re>>>=0,ye>>>=0,Ae>>>=0,Je[x].fields.push({fieldName:je(y),getterReturnType:N,getter:rt(B,$),getterContext:ie,setterArgumentType:oe,setter:rt(re,ye),setterContext:Ae})}var vg=function(x,y){x>>>=0,y>>>=0,y=je(y),de(x,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(N,B)=>{}})};function xg(x,y){x>>>=0,y>>>=0,x=_n.toValue(x),y=_n.toValue(y),x.set(y)}var tc=[],yg=x=>{var y=tc.length;return tc.push(x),y},_g=(x,y)=>{for(var N=new Array(x),B=0;B<x;++B)N[B]=ch(I[y+B*4>>>2>>>0],`parameter ${B}`);return N},bg=(x,y,N)=>{var B=[],$=x(B,N);return B.length&&(I[y>>>2>>>0]=_n.toHandle(B)),$},Mg={},fh=x=>{var y=Mg[x];return y===void 0?je(x):y},wg=function(x,y,N){y>>>=0;var B=8,[$,...ie]=_g(x,y),oe=$.toWireType.bind($),re=ie.map(De=>De.readValueFromPointer.bind(De));x--;var ye=new Array(x),Ae=(De,Ze,it,st)=>{for(var ht=0,gt=0;gt<x;++gt)ye[gt]=re[gt](st+ht),ht+=B;var At;switch(N){case 0:At=_n.toValue(De).apply(null,ye);break;case 2:At=Reflect.construct(_n.toValue(De),ye);break;case 3:At=ye[0];break;case 1:At=_n.toValue(De)[fh(Ze)](...ye);break}return bg(oe,it,At)},Te=`methodCaller<(${ie.map(De=>De.name)}) => ${$.name}>`;return yg(ai(Te,Ae))};function Sg(x,y){return x>>>=0,y>>>=0,x=_n.toValue(x),y=_n.toValue(y),x==y}function Eg(x,y){return x>>>=0,y>>>=0,x=_n.toValue(x),y=_n.toValue(y),_n.toHandle(x[y])}function Ag(x){x>>>=0,x>9&&(Jr[x+1]+=1)}function Tg(x,y,N,B,$){return x>>>=0,y>>>=0,N>>>=0,B>>>=0,$>>>=0,tc[x](y,N,B,$)}function Cg(x){return x>>>=0,_n.toHandle(fh(x))}function Rg(){return _n.toHandle({})}function Pg(x){x>>>=0;var y=_n.toValue(x);Ne(y),Ql(x)}function Ig(x,y,N){x>>>=0,y>>>=0,N>>>=0,x=_n.toValue(x),y=_n.toValue(y),N=_n.toValue(N),x[y]=N}var Lg=()=>4294901760,Dg=(x,y)=>Math.ceil(x/y)*y,Ng=x=>{var y=da.buffer.byteLength,N=(x-y+65535)/65536|0;try{return da.grow(N),se(),1}catch{}};function Ug(x){x>>>=0;var y=X.length,N=Lg();if(x>N)return!1;for(var B=1;B<=4;B*=2){var $=y*(1+.2/B);$=Math.min($,x+100663296);var ie=Math.min(N,Dg(Math.max(x,$),65536)),oe=Ng(ie);if(oe)return!0}return!1}var kg=(x,y)=>{if(Kr)for(var N=x;N<x+y;N++){var B=jt(N);B&&Kr.set(B,N)}},Kr,Fg=x=>(Kr||(Kr=new WeakMap,kg(0,Ao.length)),Kr.get(x)||0),nc=[],Og=()=>nc.length?nc.pop():Ao.grow(1),ic=(x,y)=>Ao.set(x,y),ph=x=>{let y=x.length;return[y%128|128,y>>7,...x]},Bg={i:127,p:127,j:126,f:125,d:124,e:111},mh=x=>ph(Array.from(x,y=>{var N=Bg[y];return N})),zg=(x,y)=>{var N=Uint8Array.of(0,97,115,109,1,0,0,0,1,...ph([1,96,...mh(y.slice(1)),...mh(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),B=new WebAssembly.Module(N),$=new WebAssembly.Instance(B,{e:{f:x}}),ie=$.exports.f;return ie},gh=(x,y)=>{var N=Fg(x);if(N)return N;var B=Og();try{ic(B,x)}catch(ie){if(!(ie instanceof TypeError))throw ie;var $=zg(x,y);ic(B,$)}return Kr.set(x,B),B},vh=x=>{Kr.delete(jt(x)),ic(x,null),nc.push(x)};if(Qn(),Ye(),t.noExitRuntime&&(Ue=t.noExitRuntime),t.print&&(f=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(_=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=gh,t.removeFunction=vh;var xh,rc,er,Vg,Hg,da,Ao;function Gg(x){xh=x.L,rc=x.N,er=x.O,Vg=da=x.J,Hg=Ao=x.M}var Wg={q:we,C:_e,l:vt,x:He,F:Oe,i:br,k:li,a:Kl,I:ua,D:Gm,A:qm,z:Xm,w:Ym,c:$m,j:Zm,n:Km,d:Qm,o:tg,E:ag,s:pg,m:mg,h:gg,G:vg,r:xg,g:wg,b:Ql,p:Sg,H:Eg,y:Ag,f:Tg,t:Cg,u:Rg,e:Pg,v:Ig,B:Ug};function qg(x){x=Object.assign({},x);var y=B=>$=>B($)>>>0,N=B=>()=>B()>>>0;return x.L=y(x.L),x.N=y(x.N),x._emscripten_stack_alloc=y(x._emscripten_stack_alloc),x.emscripten_stack_get_current=N(x.emscripten_stack_get_current),x}function Xg(){fe();function x(){t.calledRun=!0,!S&&(ce(),T?.(t),t.onRuntimeInitialized?.(),H())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),x()},1)):x()}var Qr;return Qr=await Re(),Xg(),O?e=t:e=new Promise((x,y)=>{T=x,A=y}),e}var _m=fM;function bm(n,e,t,i,r){if(Object.assign(n,e,{near:i,far:r}),n.isOrthographicCamera){n.updateProjectionMatrix();return}let s=i/t;n.projectionMatrix.makePerspective(e.left*s,e.right*s,e.top*s,e.bottom*s,i,r),n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}function Mm(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new Q,new Q,new Q],s=new Q,o=new Q,a=new Q,c=new Q;function l(v){let g=~~(v.x*i),f=~~(v.y*i),w=~~(v.z*i);return`${g},${f},${w}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,h={};for(let v=0,g=d.count/3;v<g;v++){let f=3*v,w=r[0].fromBufferAttribute(d,f+0),_=r[1].fromBufferAttribute(d,f+1),S=r[2].fromBufferAttribute(d,f+2);s.subVectors(S,_),o.subVectors(w,_);let P=new Q().crossVectors(s,o).normalize();for(let T=0;T<3;T++){let A=r[T],F=l(A);F in h||(h[F]=[]),h[F].push(P)}}let p=new Float32Array(d.count*3),m=new Rn(p,3,!1);for(let v=0,g=d.count/3;v<g;v++){let f=3*v,w=r[0].fromBufferAttribute(d,f+0),_=r[1].fromBufferAttribute(d,f+1),S=r[2].fromBufferAttribute(d,f+2);s.subVectors(S,_),o.subVectors(w,_),a.crossVectors(s,o).normalize();for(let P=0;P<3;P++){let T=r[P],A=l(T),F=h[A];c.set(0,0,0);for(let X=0,b=F.length;X<b;X++){let M=F[X];a.dot(M)>t&&c.add(M)}c.normalize(),m.setXYZ(f+P,c.x,c.y,c.z)}}return u.setAttribute("normal",m),u}var Bl=class extends co{constructor(){super();let e=new ys;e.deleteAttribute("uv");let t=new Hr({side:$n}),i=new Hr,r=new Ll(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Jt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Jt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Jt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Jt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Jt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Jt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new Jt(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let h=new Jt(e,bo(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let p=new Jt(e,bo(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let m=new Jt(e,bo(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new Jt(e,bo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new Jt(e,bo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let f=new Jt(e,bo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function bo(n){let e=new di;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarWheel=function(n){return n.ctrlKey||n.metaKey||document.documentElement?.dataset.wheel==="zoom"?!0:(n.deltaY&&n.currentTarget.dispatchEvent(new CustomEvent("solarwheel",{bubbles:!0})),!1)};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:c,begin:l,drag:u,finish:d,interrupt:h,pan:p=!0,anchor:m,direction:v=1}={}){let g=(j,W,K)=>Math.max(W,Math.min(j,K)),f=e.active,w=!1,_,S,P,T=0,A=0,F,X=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){T||(T=requestAnimationFrame(()=>{T=0,t()}))}function D(j,W){if(!p)return;let K=n.clientWidth,te=n.clientHeight;e.panX=g(e.panX+j,-K*.95,K*.95),e.panY=g(e.panY+W,-te*.95,te*.95)}function I(j,W,K){let te=n.getBoundingClientRect(),ae=g(j,i,r),le=ae/e.magnify,[Ee,Se]=m?.()||[te.width/2,te.height/2];D((W-te.left-Ee-e.panX)*(1-le),(K-te.top-Se-e.panY)*(1-le)),e.magnify=ae}function U(){clearTimeout(F),cancelAnimationFrame(A),A=0,e.wheeling=!1}e.cancelCamera=U;function G(){let[j,W]=f.values();return{x:(j.x+W.x)/2,y:(j.y+W.y)/2,d:Math.hypot(j.x-W.x,j.y-W.y)}}function C(){P!=null&&d?.(P),P=null}function z(){U(),C(),w=!1,f.clear(),S=_=null,n.style.cursor=X()?"move":"grab",M()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",j=>{if(!(j.button===2||f.size>=2)){if(U(),h?.(),j.pointerType!=="touch"&&n.setPointerCapture(j.pointerId),f.set(j.pointerId,{x:j.clientX,y:j.clientY}),n.style.cursor="grabbing",f.size===2){w=!0,_=S=null,C(),n.dispatchEvent(new Event("panning"));return}_={x:j.clientX,y:j.clientY,t:j.timeStamp,button:j.button},!X()&&j.button===0&&(P=l?.(j))}}),n.addEventListener("pointermove",j=>{let W=f.get(j.pointerId);if(!W)return;let K=f.size===2?G():null,te=j.clientX,ae=j.clientY,le=te-W.x,Ee=ae-W.y;if(f.set(j.pointerId,{x:te,y:ae}),w){if(!K)return;let Se=G();D(Se.x-K.x,Se.y-K.y),K.d>=10&&Se.d>=10&&I(e.magnify*Se.d/K.d,Se.x,Se.y)}else{if(!_)return;Math.hypot(te-_.x,ae-_.y)>5&&(_.moved=!0,S=null);let Se=X()||_.button===1,Re=Se?null:a?.();if(P!=null&&!Se){u?.(P,le,Ee,j);return}if(Re&&Re!=="camera"){let Ie=document.querySelector('[data-joint="'+Re+'"]');Ie&&(Ie.value=String(+Ie.value+(le-Ee)*.5),Ie.dispatchEvent(new Event("input",{bubbles:!0})))}else if(p&&(Se||j.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),D(le,Ee);else{let Ie=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*le*Ie,e.pitch=g(e.pitch+Ee*Ie,s,o)}}M()});function O(j){f.delete(j.pointerId)&&(!w&&_&&!_.moved&&_.button===0&&j.type==="pointerup"&&j.timeStamp-_.t<260&&Math.hypot(j.clientX-_.x,j.clientY-_.y)<7?S&&j.timeStamp-S.t<320&&Math.hypot(_.x-S.x,_.y-S.y)<24?(c?.(),S=null):S=_:S=null,_=null,C(),f.size||(w=!1,n.style.cursor=X()?"move":"grab"),M())}for(let j of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(j,O);window.addEventListener("blur",z);let se,fe,ce;function H(){let j=Math.log(se/e.magnify),W=b()||Math.abs(j)<.002;I(W?se:e.magnify*Math.exp(.46*j),fe,ce),A=W?0:requestAnimationFrame(H),t()}return n.addEventListener("wheel",j=>{if(!solarWheel(j)||(j.preventDefault(),f.size))return;h?.();let W=j.deltaY*(j.deltaMode===1?16:j.deltaMode===2?n.clientHeight:1);se=g((A?se:e.magnify)*Math.exp(-g(W,-300,300)*.0015),i,r),fe=j.clientX,ce=j.clientY,A||(A=requestAnimationFrame(H)),e.wheeling=!0,clearTimeout(F),F=setTimeout(()=>{e.wheeling=!1,M()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(M),e.observer.observe(n)):window.addEventListener("resize",M),e};function wm(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}function Sm(n=1536,e,{at:t=92.7,letter:i=8.5}={}){let r=document.createElement("canvas");r.width=r.height=n;let s=r.getContext("2d");s.translate(n/2,n/2),s.scale(n/2,n/2);let o="#d5dccb",a="#f0c674";return s.strokeStyle="#b9c7b8",e&&e(s),s.lineWidth=.004,s.beginPath(),s.arc(0,0,.975,0,7),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.scale(1/100,1/100),s.font="600 "+i+'px Georgia,"DejaVu Serif",serif',["N","E","S","O"].forEach((c,l)=>{let u=l*Math.PI/2;s.fillStyle=l?o:a,s.fillText(c,t*Math.sin(u),-t*Math.cos(u)+.4)}),r}var wn=n=>new Q(...n),XS=new Q(0,1,0),Em=2*Math.PI,Vl=(n,e,t)=>Math.max(e,Math.min(n,t));function Am(n,e,t,i,r,s,o){let a=ts(e,o),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,h,p]of a){if(h<=0){for(let m=0;m<c.length;m++)c[m]++;continue}l.fill(0);for(let{points:m,indices:v}of n){let g=new Float32Array(m.length);for(let f=0;f<m.length;f+=3)g[f]=(m[f]-m[f+1]*d/h-r)*u+t/2,g[f+1]=(m[f+2]-m[f+1]*p/h-s)*u+t/2;for(let f=0;f<v.length;f+=3){let w=3*v[f],_=3*v[f+1],S=3*v[f+2];g[w+1]>g[_+1]&&([w,_]=[_,w]),g[_+1]>g[S+1]&&([_,S]=[S,_]),g[w+1]>g[_+1]&&([w,_]=[_,w]);let P=g[w+1],T=g[_+1],A=g[S+1];if(!(A<=0||P>=t||P===A))for(let F=Math.max(0,Math.ceil(P-.5));F<Math.min(t,A-.5);F++){let X=F+.5,b=X<T?w:_,M=X<T?_:S,D=g[w]+(X-P)*(g[S]-g[w])/(A-P),I=g[b]+(X-g[b+1])*(g[M]-g[b])/(g[M+1]-g[b+1]),U=Math.max(0,Math.ceil(Math.min(D,I)-.5)),G=Math.min(t,Math.ceil(Math.max(D,I)-.5));U<G&&l.fill(1,F*t+U,F*t+G)}}}for(let m=0;m<c.length;m++)c[m]+=l[m]}return c}function na(n,e=.34,t=.76){return new Hr({color:n,roughness:e,metalness:t,side:Gn})}function jd(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function qr(n,e,t,i){let r=new Jt(e,t);return r.position.copy(wn(i)),n.add(r),r}function mM(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var Tm=na(13145420,.28,.85),Cm=(n=8369062)=>new Cl({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Gn}),gM=n=>na(new Et(n).multiplyScalar(.74),.82,0);function Rm(n){let e=new co,t=new ao(-1,1,1,-1,.01,1e4),i=new Yn,r=t,s,o;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){s=new Ml({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let me=new Bl,qe=new lo(s);e.environment=qe.fromScene(me,.04).texture,me.dispose(),qe.dispose(),e.environmentIntensity=.75,s.toneMapping=Ed,s.toneMappingExposure=1.04}else o=n.getContext("2d");let a=new Pl(16775404,9008482,.9),c=new Ko(16770747,3),l=new Ko(13891327,2.4);l.position.set(-1,1,-2);let u=new Bi,d=new Bi,h=new Bi;e.add(u,d,h,a,c,l);let p=document.createElement("canvas");p.width=p.height=1024;let m=new ho(p);m.colorSpace=ti;let v=new di({map:m,side:Gn,toneMapped:!1});m.anisotropy=8;let g=na(8873025),f=new di({map:m,side:Gn,toneMapped:!1,color:13816530}),w,_,S,P=0,T=!1,A=document.createElement("canvas"),F=A.getContext("2d"),X=n.clientWidth<500?1152:1536,b=X;A.width=A.height=b;let M=new ho(A);M.colorSpace=ti,M.anisotropy=4;let D=qr(e,new _s(1,1),new di({map:M,toneMapped:!1,side:Gn}),[0,0,0]);D.rotation.x=-Math.PI/2;let I=1.28,U=Sm(1536,null,{at:87.5,letter:12}),G=new Bi,C=new El(1,144),z=new ho(U);z.colorSpace=ti,z.anisotropy=8;let O=me=>new di({toneMapped:!1,...me}),se=qr(G,new Al(1,1.012,.05,144,1,!0).rotateX(Math.PI/2),O({color:2835015}),[0,0,-.05/2]);qr(G,C,O({map:M}),[0,0,0]);let fe=new Et().setRGB(...[16,8,0].map((me,qe)=>Math.max(0,(1912883>>me&255)-yr.table[qe])/255),ti);qr(G,C,O({color:fe,transparent:!0,depthWrite:!1,blending:ll}),[0,0,4e-4]).renderOrder=1,qr(G,new _s(2,2),O({map:z,transparent:!0,depthWrite:!1}),[0,0,8e-4]).renderOrder=2,G.quaternion.setFromRotationMatrix(new tn().makeBasis(wn([0,0,1]),wn([1,0,0]),wn([0,1,0]))),e.add(G);let ce=1;e.background=new Et(1449504);let H=wm(n,Ne),j=new Dl(u,14920258);j.visible=!1,e.add(j);let W=-1,K=-1;function te(me){if(me===K)return;K=me;let qe=[u,_,d][me];j.visible=!!qe,qe&&j.setFromObject(qe),Ne()}n.addEventListener("part",me=>te(me.detail<0?W:me.detail)),n.addEventListener("pick",me=>{W=me.detail,te(W)}),n.addEventListener("pointerleave",()=>te(W)),n.addEventListener("pointermove",me=>{if(me.buttons||me.pointerType!=="mouse")return;let qe=n.getBoundingClientRect(),pe=new ws;pe.setFromCamera(new kt(2*(me.clientX-qe.left)/qe.width-1,1-2*(me.clientY-qe.top)/qe.height),r);let ve=pe.intersectObjects([u,_,d].filter(Xe=>Xe?.visible),!0)[0]?.object;for(;ve&&![u,_,d].includes(ve);)ve=ve.parent;te(ve?[u,_,d].indexOf(ve):W)});let ae;n.addEventListener("pointerdown",me=>ae=H.active.size>1?null:[me.clientX,me.clientY]),n.addEventListener("pointerup",me=>{if(!ae||Math.hypot(me.clientX-ae[0],me.clientY-ae[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let qe=n.getBoundingClientRect(),pe=new ws;pe.setFromCamera(new kt(2*(me.clientX-qe.left)/qe.width-1,1-2*(me.clientY-qe.top)/qe.height),r);let ve=pe.intersectObjects([u,_,d].filter(Xe=>Xe?.visible),!0)[0];ve&&n.dispatchEvent(new CustomEvent("pick",{detail:ve.object===_?1:ve.object.parent===u?0:2}))});let le,Ee,Se,Re,Ie,V="scene",at=[],ot=new Q,ke=150,Fe,Ve,Ue,L,E=!1,ee,ge=12683846,we=1516327;function _e(me,qe,pe){Se=me,Re=qe,ee=pe,jd(u);let ve=new Pn;ve.setAttribute("position",new Rn(qe.points,3)),ve.setIndex(new Rn(qe.indices,1));let Xe=ve.toNonIndexed();Xe.computeVertexNormals(),ve.dispose();let et=new Et(pe),Pe=[],vt=Xe.attributes.position;for(let ut=0;ut<vt.count;ut+=3){let Y=me.planar||[ut,ut+1,ut+2].every(de=>Math.hypot(vt.getY(de),vt.getZ(de))>me.radius*.998)||[ut,ut+1,ut+2].every(de=>Math.abs(vt.getX(de))>me.length/2-.001)||[ut,ut+1,ut+2].every(de=>vt.getY(de)<.001),ze=et.clone().multiplyScalar(Y?1.38:.055);for(let de=0;de<3;de++)Pe.push(ze.r,ze.g,ze.b)}Xe.setAttribute("color",new nn(Pe,3));let je=na(16777215,.34,.54);je.vertexColors=!0,je.envMapIntensity=.48,qr(u,Xe,je,[0,0,0]),me.planar&&(Xe.userData.assembled=vt.array.slice())}function Je(me,qe,pe,ve){(qe!==Re||ee!==ve.finish)&&_e(me,qe,ve.finish),Ie=pe,Ie.references=ve.references,V=ve.view,H.fixed=V==="shadow"||V==="sun",E=ve.explode,jd(h);let Xe=me.radius,et=me.length,Pe=[[1,0,0],[0,1,0],[0,0,1]].map(Ke=>wn(pe.forward(Ke)));u.quaternion.setFromRotationMatrix(new tn().makeBasis(...Pe));let vt=Pe[0].y>=0?-1:1,je=Math.min(...[0,1].map(Ke=>Ke*Pe[1].y))-Math.abs(Pe[2].y),ut=JSON.stringify([ve.receiver,Pe,et]);if(T=ve.follow,S!==ut&&(_&&e.remove(_),w?.dispose(),_=null,w=ta(ve.receiver,me,pe),S=ut,w)){let Ke=Mt=>pe.inverse(Mt);(w.vertices.some(Mt=>{let[dt,yt,Kt]=Ke(Mt);return Math.abs(dt)<et/2&&yt>=0&&Math.hypot(yt,Kt)<Xe})||ve.receiver.r<=Xe&&["coax","spiral"].includes(ve.receiver.kind))&&(w.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),_=new Jt(w.g,ve.receiver.back?[v,f,ve.receiver.material==="Cer\xE1mica"?Tm:f]:ve.receiver.material===Wr?[v,f,f]:ve.receiver.material==="Cer\xE1mica"?[v,Cm(16183524),Tm]:[v,g,g]),e.add(_),g.color.set({Cer\u00E1mica:16183524,[yo]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[Wr]:1317146}[ve.receiver.material]),g.transparent=v.transparent=ve.receiver.finish==="Transl\xFAcido"&&!ve.receiver.back,g.opacity=v.opacity=g.transparent?.65:1,g.roughness=ve.receiver.finish==="Mate"?.84:.32,g.metalness=["Cer\xE1mica",yo].includes(ve.receiver.material)?.05:.52}let Y=JSON.stringify([me.planar,me.separation,me.curved,me.arc,me.bend,me.edge,Pe,et,Xe,ve.post,ve.gap,ve.lift,ve.lat,ve.polar.forward([1,0,0]),ve.polar.forward([0,1,0]),ve.receiver,ve.mounts,ve.indexAngle,E]);if(Y!==Ee){jd(d);let Ke=am(ve.polar),Ot=nr(me),Mt=Ot>1,dt=Mt?Ls(me,Ot):me,yt=Mt&&w?ta(Bh(ve.receiver,Ot),dt,pe):w,Kt=Mt?{...qe,points:qe.points.map(R=>R/Ot)}:qe,Un=(R,Z)=>lm(Gd(ve.lib,dt,ve.gap/Ot,(Mt?Math.max(30,(ve.post+ve.lift)/Ot):ve.post+ve.lift)+R,0,Ke.lat,!1,Ke.index,Z),dt,pe,ve.polar,Ke.lat,Ke.turn);le=cm(ve.lib,dt,pe,yt,Kt,Un,ve.mounts),Mt?(le=Vh(le,Ot),me.reach=dt.reach*Ot,yt?.dispose()):le.by=1,w&&ve.mounts&&(le.arms?le.mountError:le.mounts?.length!==2)&&(w.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let R of le.parts){let Z=new Pn;Z.setAttribute("position",new nn(R.mesh.vertices.flat(),3)),Z.setIndex(R.mesh.faces.flat());let ue=R.smooth?Mm(Z,.7):Z.toNonIndexed();R.smooth||ue.computeVertexNormals(),ue!==Z&&Z.dispose();let he={Lat\u00F3n:ge,Aluminio:2372408,Nogal:6041621,"Resina opaca":2372408,[yo]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[R.material]||we;qr(d,ue,R.material==="Cer\xE1mica"?Cm():R.material==="Nogal"?gM(he):na(he),R.dir.map(ne=>E?ne*(R.name==="16-soporte"?Xe*1.5+30*le.by:9*le.by):0))}Ee=Y}let ze=wn([0,le.H+8*le.by+(E?9*le.by*Math.max(...le.parts.map(Ke=>-Ke.dir[1])):0),0]);d.position.copy(ze),Ve=ze.clone().add(wn(le.center));let de=Ve.y;if(u.position.copy(Ve),_){_.position.copy(Ve);let Ke=le.parts.find(Ot=>Ot.name==="16-soporte")?.dir;E&&Ke?_.position.addScaledVector(wn(Ke),Xe*1.5):E&&(_.position.z+=Xe*2)}if(me.planar){let Ke=u.children[0].geometry,Ot=Ke.attributes.position;if(Ke.userData.expanded!==E){let Mt=Ke.userData.assembled;for(let dt=1;dt<Mt.length;dt+=3)Ot.array[dt]=Mt[dt]+(E&&dt>=3*Re.split?Xe*.7:0);Ot.needsUpdate=!0,Ke.computeBoundingSphere(),Ke.userData.expanded=E}}else E&&u.position.addScaledVector(Pe[0],10*le.by);if(c.position.copy(wn(pe.world)).multiplyScalar(200),c.intensity=pe.alt>0?3.5:0,e.updateMatrixWorld(!0),at=[...u.children,...d.children].map(mM),_){let Ke=_.geometry.attributes.position.clone().applyMatrix4(_.matrixWorld).array;at.push({points:Ke,indices:_.geometry.index.array,color:g.color,wall:!0}),vm(w,at,pe,Ve,p,ve.fast,qd(me,pe,Ve)),m.needsUpdate=!0}if(_&&T&&H.auto&&V==="scene"&&pe.alt>0&&!me.seasonal){let Ke=wn(pe.world).addScaledVector(Pe[0],-wn(pe.world).dot(Pe[0])).normalize(),Ot=pe.world[2]>0?-1:1;P=ve.fast&&P?Vl(Ot,P-.12,P+.12):Ot;let Mt=Ke.applyAxisAngle(Pe[0],48*P*Math.PI/180);ve.receiver.back?Mt.copy(wn(pe.world)).addScaledVector(Pe[0],-wn(pe.world).dot(Pe[0])).normalize().negate():Mt.y+=.35,Mt.normalize(),H.yaw=Math.atan2(Mt.x,Mt.z),H.pitch=Vl(Math.asin(Mt.y),ve.receiver.back?.2:.3,1.3)}let Me=wn(pe.world),He=Ke=>Ke.clone().addScaledVector(Me,-Ke.y/Me.y);Fe=pe.alt>.5?He(Ve):new Q;let Oe=new Ii;for(let Ke of[Ve,Fe,new Q,ze])Oe.expandByPoint(Ke);let Tt=new Ii;for(let Ke of[-et/2,et/2])for(let Ot of[-Xe,Xe]){let Mt=Ve.clone().addScaledVector(Pe[0],Ke).addScaledVector(Pe[2],Ot);Oe.expandByPoint(Mt),Oe.expandByPoint(Mt.clone().addScaledVector(Pe[1],Xe)),pe.alt>2&&Tt.expandByPoint(He(Mt))}pe.alt>2&&Oe.union(Tt),ot=Oe.getCenter(new Q);let qt=Oe.getSize(new Q);if(ke=Math.max(qt.x,qt.z,qt.y,et)*1.09,V==="detail"&&(ot=Ve.clone().addScaledVector(Pe[1],Xe*.4),ke=et*1.1),V==="shadow"&&pe.alt>2){ot=Fe.clone();let Ke=Tt.getSize(new Q);ke=Math.max(Ke.x,Ke.z,Xe*2)*1.12}if(L=ot.clone(),L.y=0,Ue=ke*2.45,V==="scene"&&(ot=Ve.clone().multiplyScalar(.5),ke=Math.max(et*2,de*2),L=ot.clone(),L.y=0,Ue=Math.max(ke*3.2,...pe.references.filter(Ke=>Ke.alt>=12).map(Ke=>2.35*(de+et/2+Xe)/Ke.world[1]))),V==="scene"&&T&&!_&&pe.alt>0&&(L.copy(Fe).multiplyScalar(.5),L.y=0,Ue=Math.max(Ue,2.4*Fe.length()+et*2),ke=Math.max(ke,Fe.length())),V==="scene"&&_&&(Ue=Math.max(Ue,Math.max(...w.vertices.map(Ke=>wn(Ke).length()))*3)),ve.rays&&pe.alt>0&&!E){let Ke=0,Ot=0;for(let Mt of me.cells){let dt=Er(me,Mt,pe.local);if(dt.open?Ke>=16:Ot>=5)continue;dt.open?Ke++:Ot++;let yt=Ve.clone().add(wn(pe.forward([Mt.x,Mt.y||0,Mt.z]))),Kt=dt.open&&w?.trace(yt.clone().sub(Ve),Me.clone().negate()),Un=Kt?Kt.point.clone().add(Ve):dt.open?He(yt):yt,R=yt.clone().addScaledVector(Me,dt.open?Xe*2.35:dt.end/Math.max(.001,pe.local[1])),Z=new Zo(new Pn().setFromPoints([R,Un]),new uo({color:dt.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));Z.renderOrder=5,h.add(Z),dt.open&&qr(h,new Tl(.31*le.by,8,6),new di({color:16757557}),Un)}}ce=le.foot*I;let ln=_&&!le.arms?.004:.05;se.scale.z=ln/.05,se.position.z=-ln/2,Ue=Math.max(Ue,V==="scene"?ce*2.6:0),G.scale.setScalar(ce);let bt=C.attributes.uv,pn=C.attributes.position;for(let Ke=0;Ke<bt.count;Ke++)bt.setXY(Ke,(pn.getY(Ke)*ce-L.x)/Ue+.5,.5-(pn.getX(Ke)*ce-L.z)/Ue);bt.needsUpdate=!0;let Nn=ve.fast;b=Nn?Math.round(X*2/3):X,A.width!==b&&(M.dispose(),A.width=A.height=b);let Kn=Nn?1:7,Ut=pe.alt>0?Am(at,pe.world,b,Ue,L.x,L.z,Kn):null,Vt=pe.alt>0&&!_?Am([qd(me,pe,Ve)],pe.world,b,Ue,L.x,L.z,1):null,yn=F.createImageData(b,b),Qn=yn.data,mi=327;for(let Ke=0;Ke<b*b;Ke++){let Ot=Ke%b/b-.5,Mt=Math.floor(Ke/b)/b-.5;mi=mi*16807%2147483647;let dt=(mi/2147483647*7-3.5)*Vl((.5-Math.max(Math.abs(Ot),Math.abs(Mt)))*22,0,1),yt=Ut?1-Ut[Ke]/Kn:0,Kt=(Ut?1:0)+Vl((.5-Math.max(Math.abs(Ot),Math.abs(Mt)))*22,0,1)*(yt-(Ut?1:0)+.012*Math.sin(75*Ot+12*Mt)),Un=Vt?.[Ke]?yr.signal:yr.table;for(let R=0;R<3;R++)Qn[4*Ke+R]=yr.shadow[R]+(Un[R]-yr.shadow[R])*Kt+dt*.35;Qn[4*Ke+3]=255}F.putImageData(yn,0,0),M.wrapS=M.wrapT=hr;let ai=ce*ln;if(D.position.copy(L),D.position.y=-ai,pe.alt>0){let Ke=ai/Math.max(pe.world[1],.09);D.position.x-=pe.world[0]*Ke,D.position.z-=pe.world[2]*Ke}return D.scale.set(Ue,Ue,1),e.background.set(pe.alt>0?1777697:790545),M.needsUpdate=!0,Ne(),{receptor:w,height:de,check:w&&!ve.fast?_o(w,me,pe):null}}function Ne(){if(j.visible&&[u,_,d][K]&&j.setFromObject([u,_,d][K]),!Se||!n.clientWidth||!n.clientHeight)return;if(V==="flat"&&w){let Ut=document.getElementById("unfold");Ut.width=p.width,Ut.height=p.height;let Vt=Ut.getContext("2d");w.o.back&&Vt.setTransform(-1,0,0,1,p.width,0),Vt.drawImage(p,0,0),Ut.style.aspectRatio=w.width+"/"+w.height;return}let me=n.clientWidth,qe=n.clientHeight,pe=me/qe,{yaw:ve,pitch:Xe}=H,et=new Q(Math.sin(ve)*Math.cos(Xe),Math.sin(Xe),Math.cos(ve)*Math.cos(Xe));V==="shadow"&&et.set(0,1,1e-5),V==="sun"&&(et=wn(Ie.world)),D.visible=G.visible=V!=="sun";let Pe=!s||V==="shadow"||V==="sun",vt=globalThis.SunIdentity?.perspective;vt?.lock(Pe),r=!Pe&&vt?.on?i:t,r.up.set(0,1,0),V==="shadow"&&r.up.set(...Se.seasonal?[-1,0,0]:[0,0,-1]),r.position.copy(ot).add(et),r.lookAt(ot),r.position.copy(ot),r.updateMatrixWorld();let je=new Ii,ut=new Q,Y=new Q,ze=wn(Ie.world),de=[],Me=0,He=Ut=>{if(Y.copy(Ut).applyMatrix4(r.matrixWorldInverse),r===t)return je.expandByPoint(Y);Me=Math.max(Me,Y.lengthSq()),de.push(Y.x,Y.y,Y.z)};for(let Ut of at.slice(0,V==="detail"||V==="shadow"?1:at.length)){let Vt=Ut.points;for(let yn=0;yn<Vt.length;yn+=3)ut.fromArray(Vt,yn),V!=="shadow"&&He(ut),V==="scene"&&T&&!_&&Ie.alt>2&&He(ut.clone().addScaledVector(ze,-ut.y/ze.y)),V==="shadow"&&Ie.alt>2&&He(ut.addScaledVector(ze,-ut.y/ze.y))}if(V==="scene"&&!_)for(let Ut of T?[Ie]:Ie.references.slice(0,1)){if(Ut.alt<=(T?0:12))continue;let Vt=wn(Ut.world),yn=at[0].points;for(let Qn=0;Qn<yn.length;Qn+=3)ut.fromArray(yn,Qn),He(ut.addScaledVector(Vt,-ut.y/Math.max(Vt.y,.045)))}if(V==="scene")for(let Ut=0;Ut<24;Ut++){let Vt=Ut*Em/24;He(ut.set(ce*Math.cos(Vt),0,ce*Math.sin(Vt)))}let Oe=vt?.distance(Math.max(1,Math.sqrt(Me)));for(let Ut=0;Ut<de.length;Ut+=3){let Vt=Oe/(Oe-de[Ut+2]);je.expandByPoint(Y.set(de[Ut]*Vt,de[Ut+1]*Vt,0))}je.isEmpty()&&je.expandByPoint(Y.set(0,0,0));let Tt=je.getSize(new Q),qt=je.getCenter(new Q),ln=2*Math.min(48,me*.15),bt=globalThis.solarFrame(me-ln,qe,Tt.x,Math.max(Se.radius*1.6,Tt.y),1.12)/H.magnify,pn=qt.x-H.panX*bt/qe,Nn=qt.y+H.panY*bt/qe,Kn=r===i;if(r.position.addScaledVector(et,Kn?Oe:ke*3),r.updateMatrixWorld(),bm(r,{left:pn-bt*pe/2,right:pn+bt*pe/2,top:Nn+bt/2,bottom:Nn-bt/2},Oe,Kn?Oe*.08:.01,Kn?Oe*12:Math.max(1e4,ke*8)),_&&(_.visible=V!=="shadow"),u.visible=d.visible=V!=="shadow",h.visible=V==="scene",s)s.setPixelRatio(H.active.size?1:Math.min(devicePixelRatio,2)),s.setSize(me,qe,!1),s.render(e,r);else{n.width=me,n.height=qe;let Ut=dt=>{let yt=dt.project(r);return[(1+yt.x)*me/2,(1-yt.y)*qe/2,yt.z]},Vt=(dt,yt)=>Ut(L.clone().add(new Q(dt,0,yt))),[yn,Qn]=Vt(-Ue/2,-Ue/2),[mi,ai]=Vt(Ue/2,-Ue/2),[Ke,Ot]=Vt(-Ue/2,Ue/2);if(o.fillStyle=Ie.alt>0?"#1b2021":"#0c1011",o.fillRect(0,0,me,qe),o.save(),o.setTransform(mi-yn,ai-Qn,Ke-yn,Ot-Qn,yn,Qn),D.visible&&o.drawImage(A,0,0,1,1),G.visible){let[dt,yt]=Vt(-L.x,-L.z),[Kt,Un]=Vt(-L.x,ce-L.z),[R,Z]=Vt(ce-L.x,-L.z);o.setTransform(Kt-dt,Un-yt,R-dt,Z-yt,dt,yt),o.fillStyle=fe.getStyle(),o.globalCompositeOperation="lighter",o.beginPath(),o.arc(0,0,1,0,Em),o.fill(),o.globalCompositeOperation="source-over",o.scale(1,-1),o.drawImage(U,-1,-1,2,2)}if(o.restore(),V==="shadow")return;let Mt=[];for(let{points:dt,indices:yt,color:Kt,wall:Un}of at){let R=[];for(let Z=0;Z<dt.length;Z+=3)R.push(Ut(new Q().fromArray(dt,Z)));for(let Z=0;Z<yt.length;Z+=3){let[ue,he,ne]=[R[yt[Z]],R[yt[Z+1]],R[yt[Z+2]]];if((he[0]-ue[0])*(ne[1]-ue[1])>(ne[0]-ue[0])*(he[1]-ue[1]))continue;let Le=new dr(...[0,1,2].map(We=>new Q().fromArray(dt,yt[Z+We]*3))).getNormal(new Q);if(Un&&Z<w.inner.length*3){let We=w.g.attributes.uv,tt=[yt[Z],yt[Z+1],yt[Z+2]].map(nt=>[We.getX(nt)*p.width,(1-We.getY(nt))*p.height]);Mt.push([ue,he,ne,ue[2]+he[2]+ne[2],tt]);continue}Mt.push([ue,he,ne,ue[2]+he[2]+ne[2],(dt===at[0].points?new Et(ee):Kt.clone()).multiplyScalar(.45+Math.max(0,Le.dot(wn(Ie.world)))).getStyle()])}}for(let[dt,yt,Kt,,Un]of Mt.sort((R,Z)=>Z[3]-R[3])){if(Array.isArray(Un)){let tt=function(Ye){let St=((yt[Ye]-dt[Ye])*(Le-Z)-(Kt[Ye]-dt[Ye])*(he-Z))/We,zt=((Kt[Ye]-dt[Ye])*(ue-R)-(yt[Ye]-dt[Ye])*(ne-R))/We;return[St,zt,dt[Ye]-St*R-zt*Z]},[[R,Z],[ue,he],[ne,Le]]=Un,We=(ue-R)*(Le-Z)-(ne-R)*(he-Z),nt=tt(0),ft=tt(1);o.save(),o.beginPath();let mt=Math.sign((yt[0]-dt[0])*(Kt[1]-dt[1])-(Kt[0]-dt[0])*(yt[1]-dt[1]));for(let[Ye,St]of[[dt,yt],[yt,Kt],[Kt,dt]]){let zt=.8*mt/(Math.hypot(St[0]-Ye[0],St[1]-Ye[1])||1),jt=(St[1]-Ye[1])*zt,kn=(Ye[0]-St[0])*zt;o.lineTo(Ye[0]+jt,Ye[1]+kn),o.lineTo(St[0]+jt,St[1]+kn)}o.closePath(),o.clip(),o.setTransform(nt[0],ft[0],nt[1],ft[1],nt[2],ft[2]),o.drawImage(p,0,0),o.restore();continue}o.fillStyle=o.strokeStyle=Un,o.lineWidth=.55,o.beginPath(),o.moveTo(...dt.slice(0,2)),o.lineTo(...yt.slice(0,2)),o.lineTo(...Kt.slice(0,2)),o.closePath(),o.fill(),o.stroke()}if(h.visible)for(let dt of h.children.filter(yt=>yt.isLine)){let yt=dt.geometry.attributes.position;o.strokeStyle=dt.material.color.getStyle(),o.beginPath();for(let Kt=0;Kt<2;Kt++)o.lineTo(...Ut(new Q().fromBufferAttribute(yt,Kt)).slice(0,2));o.stroke()}}}return globalThis.addEventListener?.("perspective",Ne),{update:Je,state:H,draw:Ne,webgl:!!s,get kit(){return le},get receiver(){return w},surface:p}}var Hl,Pm,k=n=>document.getElementById(n),Dm=n=>document.querySelector(n),Sn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Im=n=>Math.round(n*100)+" %",vM=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function xM(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=vM[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function yM(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Gl(n,e,t,i){if(i?.startsWith("Micro"))return oc(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,c)=>Array.from({length:e},(l,u)=>+(o[4*(c*e+u)+3]>85)))}var th=n=>n.map(e=>k("font").value==="Digital"?xM(Sn(e)):k("font").value==="Typewriter"?yM(Sn(e)):Gl(Sn(e),31,13,k("font").value)),si=SunIdentity,Wl=si.route(),_t=Wl.family==="ring"?si.last("digital"):Wl.mode,lt=Wl.family==="planar",Mo=!1,Qe=n=>Number(k(n).value),Jl=new URL(".",document.currentScript.src);si.mount(_t,lt);k("date").value=new Date().toISOString().slice(0,10);Qh();qp();hm();mf(k);Rh(k);k("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...va].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="120" value="6" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="10" value=".1" required></label><label>Ancho de las l\xE1minas \xB7 mm<input id="wide" type="number" step="any" min="0" max="1000" value="140" required></label><label>L\xEDneas por fila<select id="scanlines"><option value="1">Una</option><option value="2" selected>Dos</option><option value="3">Tres</option></select></label><small>Con m\xE1s ancho, las ranuras son m\xE1s largas y las cifras m\xE1s claras. Las celdas se ensanchan hasta ser cuadradas. Con 0, la abertura es un cuadrado m\xEDnimo.</small><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');k("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var ql=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),Cs=()=>Object.fromEntries(ql.map(n=>[n.id,n.value])),Lm=Cs(),Xl,fi,Ss=null,Ji=null,ia=null;function Ki(n){Ss=Ji=ia=null;for(let e of ql)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}function Yd(n){Ss!==null&&Ss!==n&&Hh(k,n/Ss),xc(k,Ss=n)}function _M(){let n=Qe(lt?"separation":"diam");if(Ji&&n>0&&n!==Ji&&Math.max(n,Ji)>(lt?20:100)){for(let e of lt?["width","foil"]:k("lockW").value==="yes"?[]:["width"])k(e).value=+(Qe(e)*n/Ji).toFixed(4);lt&&(ia=(Qe("wide")===1e3&&ia?ia:Qe("wide"))*n/Ji,k("wide").value=+Math.min(1e3,ia).toFixed(4))}Ji=n}var bM=["lat","lon","city","zone","date","locality","elev"],Nm=()=>k("reading").value==="back"&&k("receiver").value!=="off",Jd=()=>lt&&k("shape").value==="curved",Um=()=>(lt?"planar.":"")+_t;function km(n){if(n){let{trim:i,offset:r,lift:s,tracking:o,...a}=n;n=a}if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),n&&!("reading"in n)&&(n={diam:"36",separation:"4",...n}),n&&!("wide"in n)&&(n={...n,wide:"0",scanlines:"1"}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===Wr?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function MM(n){if(!n||"reading"in n||_t==="poem"&&!lt)return n;let e=(i,r)=>!(i in n)||Math.abs(n[i]-r)<1e-6;return e("width",+(fi.width/1.5).toFixed(3))&&(lt?e("separation",4)&&e("foil",.1)&&n.shape!=="curved":e("diam",36))&&(!("screenSize"in n)||e("screenSize",4))&&(!n.receiver||["screen","off"].includes(n.receiver))?{...n,diam:fi.diam,width:fi.width,separation:fi.separation}:n}function wM(n){if(!lt||!n||"wide"in n)return n;let[e,t]=n.shape==="curved"&&_t==="digital"?[7.5,.45]:[6,.36];return+n.separation===e&&+n.width===t?{...n,...n.shape==="curved"?{}:{separation:fi.separation,width:fi.width},wide:fi.wide,scanlines:fi.scanlines,...+n.screenSize==4?{screenSize:fi.screenSize}:{}}:n}function Fm(){Xl=(lt?"sunmagic.planar.3.":"sunmagic.3.")+_t;let n=_t==="digital";Ki(Lm),k("font").value=_t==="poem"?"MicroPlus":lt||_t==="custom"?"Micro":"Digital",k("count").value=n?19:_t==="video"?7:3,k("center").value=n?"13:00":"12:00";let e=_t==="poem"&&!lt;e&&(k("diam").value=36),k("width").value=lt?n?.36:.72:n?.99:_t==="calendar"?.96:e?.52:.78,k("webMin").value=n&&!lt?Lm.webMin:.4,k("program").value="custom",k("scanlines").value=n&&lt?2:1,n&&lt&&(k("screenSize").value=3),lt&&!n&&(k("separation").value=12),fi=Cs();try{let s=JSON.parse(localStorage.getItem(Xl));Ki(km(wM(MM(s)))),Ki(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}let t=lt&&wh(location.hash);t&&t!==k("shape").value&&(k("shape").value=t,sh()),document.body.dataset.family=lt?"planar":"digital";let i={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},r=k("defaults");si.refresh(document.body.dataset.family,_t,i[_t]),r.textContent="Restaurar modelo",k("variant").parentElement.after(r),document.title=(lt?"SunPlanar \xB7 ":"")+si.program(_t)+" \xB7 Taller solar"}Fm();function Om(){try{let n=JSON.parse(localStorage.getItem(Xl))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var rn=Rm(k("scene"));k("render").textContent=rn.webgl?"WebGL 2":"Canvas 3D";var Wt,sa=0,nh=[],oa,be,Ai,wi,Hi,Ft,Li,Wn,jl,Yl,xn=!1,dn=Om(),Vi="scene",fn=0,Kd="",gn,aa,As=n=>k(n).getAttribute("aria-pressed")==="true",ri=(n,e)=>k(n).setAttribute("aria-pressed",String(e));function Jn(){clearTimeout(jl),jl=null,k("play").textContent="\u25B6 Simular"}function So(){cancelAnimationFrame(Yl),Yl=null,ri("spin",!1)}function la(n){xn=!1,sa++,Jn(),k("status").hidden=!1,k("status").textContent=n,k("scene").hidden=!Ai,Ai&&(k("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),k("fit").disabled=!0,k("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])k(e).disabled=!0}var Qi=()=>k("program")?.value==="dual",Yr=()=>({m:be,mesh:Ai,frames:wi,times:Qi()&&Ft?[...Ft.slice(0,-1),...Ft.map(n=>n+360)]:Ft,position:oi,target:wo,lib:oa,sun:gn,viewer:rn,valid:xn,minute:Wn,mode:_t,center:Hi,step:Li});Xp(Yr,Dn,Xr,_o);var SM=fm(Yr,Xr),EM=ef(Yr,Dn),Rt,_r,Ts;function Es(){if(k("sequenceData").value)return JSON.parse(k("sequenceData").value);let n=k("date").value,e=n.slice(0,4),t=Qe("count"),i=parseInt(k("interval").value),r=Array.from({length:t},(o,a)=>k("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=_t==="digital"?th(r):_t==="poem"?ba[0].split(`
`).map(o=>Gl(o,48,14,"MicroPlus")):_t==="calendar"?["-23","0","+23"].map(o=>Gl(o,17,5,"Micro")):_t==="custom"?[oc("SOL",!1)]:r.map((o,a)=>Ma(_t,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:k("center").value,kind:_t==="calendar"?"point":"series",type:_t==="digital"?"clock":"custom",preset:k("program").value,font:k("font").value,base:s,art:{},points:_t==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:k("center").value,duration:0}]}}function Qd(n,e=0){let t=ir(n),i=k("font").value;k("font").value=n.font;let r=n.type==="clock"?th(t.map(u=>u.t+e)):n.base;k("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=k("resolution").value==="native",c=a?Math.max(...s.map(u=>u[0].length)):Qe("mx"),l=a?Math.max(...s.map(u=>u.length)):Qe("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?bh(u,c,l):cf(u,c,l))}function ih(n){let e=Pa(n,Qe("lat"));k("sequenceData").value=JSON.stringify(n),k("program").value=e.point?"custom":n.preset,k("font").value=n.font,k("center").value=Sn(e.center),k("count").value=e.slots.length,k("interval").value=n.step+" min",k("designDelta").value=e.slots[0].delta.toFixed(3)}function Bm(n){xn&&(Jn(),n.date!==k("date").value?(k("date").value=n.date,Wn=n.t,Dn(!1)):pi(n.t))}var jr=hf(Um(),Qd,async n=>{let e=Cs(),t=dn;ih(n),k("date").value=ir(n)[0].date,dn=-1;let i=fn+1;if(await Dn(),fn!==i)return!1;if(!xn){let r=k("status").textContent;throw Ki(e),dn=t,await Dn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Bm,Es,(n,e)=>Gl(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function ca(n=!1){let e=Es();ih(e),jr.recover(e,n)}ca(!0);function rh(){_r?.terminate(),_r=null,Ts?.(Error("C\xE1lculo cancelado")),Ts=null}var Ei=mc(_t,Jl,()=>{++fn,rh(),Dn(!1,!0)},()=>{xn&&pi(Wn)});function AM(n){return new Promise((e,t)=>{_r??(_r=new Worker(new URL("worker.js?v=0310",Jl))),Ts=t,_r.onmessage=({data:i})=>{Ts=null,i.error?t(Error(i.error)):e(i.mesh)},_r.onerror=i=>{Ts=null,_r.terminate(),_r=null,t(Error(i.message||"Motor no disponible"))},_r.postMessage(n)})}async function Dn(n=!0,e=!1){if(!oa)return;k("fit").disabled=!1;let t=++fn;if(Ts&&rh(),Ei.idle(),e){if(!Hl){la("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),k("generate").disabled=!1;return}Ki(Hl),dn=Pm}Jn(),clearTimeout(aa),k("report").textContent="";try{_M(),lt?xc(k,Ss??9):Qe("diam")>0&&Yd(nr({radius:Math.min(1e3,Qe("diam"))/2}));for(let u of ql)u.removeAttribute("aria-invalid");let i=ql.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=Es();Rt=Pa(r,Qe("lat")),Hi=Rt.center,Mo=Rt.calendar,Li=+r.step,Ft=Rt.slots.map(u=>u.t);let s=Ft.length;if(!Rt.point&&(s-1)*Li>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Rt.point&&Rt.slots.some((u,d)=>Rt.slots.slice(0,d).some(h=>Math.hypot(u.delta-h.delta,(u.t-h.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(k("tracking").value==="auto"&&(k("trim").value=(Rt.point?Rt.tilt:is(on(k("date").value),(s-1)*Li/2)).toFixed(2)),Do(k("date").value,Hi,Qe("lon"),k("zone").value),wi=Qd(r),Qi()){let u=Qd(r,360);wi=wi.map((d,h)=>d.map((p,m)=>[...p,0,0,...u[h][m]]))}Nm()&&(wi=wi.map(u=>u.map(d=>[...d].reverse()))),lt&&Qe("scanlines")>1&&(wi=wi.map(u=>u.flatMap(d=>Array.from({length:Qe("scanlines")},()=>[...d])))),Ei.dimensions(wi[0]);let o=Qe("webMin"),a=k("lockD").value==="yes",c=lt?{d:Qe("diam"),w:Qe("width")}:ff(wi[0].length,Qe("diam"),Qe("width"),Qe("ratio"),o,a,k("lockW").value==="yes");if(a&&c.d>Qe("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");a||(k("diam").value=Math.ceil(c.d*1e4)/1e4),lt||(Ji=Qe("diam"),Yd(nr({radius:Ji/2}))),k("width").value=Math.max(.05,c.w),Ei.dimensions(wi[0]);let l=JSON.stringify([o,wi,Rt.slots,Rt.point,lt,k("shape").value,k("arc").value,Qe("separation"),Qe("foil"),Qe("wide"),Qe("diam"),Qe("width"),Li,dn,Qe("ratio"),Qe("designDelta"),k("handover").value]);if(l!==Kd){let u=dc(wi,Qe("diam")/2,Qe("width"),Li,Mo,dn);if(lt)Jh(u,Rt,Qe("separation"),Qe("foil"),o,k("shape").value,k("arc").value,Qe("wide"));else{Rt.point?df(u,Rt):gc(u,Rt.slots[0].delta,Li),u.seasonal=Mo,u.handover=k("handover").value;let h=Qe("ratio")/100;u.axial*=h,u.slot=Math.min(u.slot*h,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let p of u.columns)p.x*=h;for(let p of u.cells)p.x*=h;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((h,p)=>h+p.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");xn=!1;for(let h of["play","save","export","generate","fit","auto","audit","minute"])k(h).disabled=!0;Ei.busy(lt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((h,p)=>h+p.cuts.length,0)+" conductos");let d=await AM(u);if(t!==fn)return;Ai=d,d.columns&&(u.columns=d.columns,u.removed=d.removed,u.partitions=d.partitions,u.slivers=d.slivers),be=u,Kd=l}lt&&Yd(nr(be)),TM();for(let[u,d]of[["col",be.cols],["row",be.rows]])k(u).max=d,k(u).value=Math.max(1,Math.min(d,Math.round(Qe(u))||1));Wt=Ch(Qe("lat"),on(k("date").value)),k("minute").min=Wt.start,k("minute").max=Wt.end,k("rise").textContent=Wt.kind==="normal"?"\u2191 "+Sn(Wt.start):Wt.kind==="day"?"D\xEDa polar":"Noche polar",k("set").textContent=(Wt.kind==="normal"?"\u2193 ":"")+Sn(Wt.end),k("minute").disabled=k("play").disabled=!1,k("strip").replaceChildren();for(let[u,d]of Yr().times.entries()){let h=document.createElement("button");h.textContent=(Rt.point?Rt.slots[u].date.slice(5)+" \xB7 ":"")+Sn(d),h.disabled=!Rt.point&&(d<Wt.start||d>Wt.end||Wt.kind==="night"),h.onclick=()=>{Jn(),Rt.point?Bm(Rt.slots[u]):pi(d)},k("strip").append(h)}k("span").textContent=be.cols+" \xD7 "+be.rows+" celdas \xB7 "+Sn(Ft[0])+" \u2013 "+Sn(Ft[s-1]+(Qi()?360:0)),k("size").textContent=k("dimensions").textContent=be.length.toFixed(1)+" \xD7 "+(2*be.radius).toFixed(1)+" \xD7 "+(be.curved?be.separation+be.thickness+be.bend*(1-Math.cos(be.edge)):lt?be.separation+be.thickness:be.radius).toFixed(2)+" mm \xB7 Tabique "+(lt?be.web:be.axial-be.slot).toFixed(2)+(be.curved?" mm \xB7 Arco "+be.arc+"\xB0 \xB7 Radio interior "+be.bend.toFixed(1):"")+" mm \xB7 "+(Ai.volume/1e3).toFixed(1)+" cm\xB3",k("status").textContent="",k("status").hidden=!0,k("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])k(u).disabled=!1;if(xn=!0,EM(),jr.refresh(),Ei.sync(be),oh(),FM(),lt){let u=be.curved?50*be.thickness/be.bend:0,d=[be.missed?.length?be.missed.length===1?"1 hora incompleta":be.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",be.web<Qe("wallLimit")?"tabique fino":"",be.width<Qe("detailLimit")?"abertura peque\xF1a":"",be.merged?be.merged+" ventanas unidas":""].filter(Boolean);k("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",k("buildAdvice").textContent=k("exportAdvice").textContent="Dos l\xE1minas de "+be.thickness+" mm. Hueco libre "+(be.separation-be.thickness).toFixed(3)+" mm. Abertura "+(be.slot>be.width?be.slot.toFixed(2)+" \xD7 ":"")+be.width+" mm. Tabique m\xEDnimo de dise\xF1o "+be.web.toFixed(3)+" mm. "+(be.curved?"Radio interior "+be.bend.toFixed(1)+" mm. Se cortan en plano, con "+be.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+be.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else Ph(k,be);SM(),nh=[],DM(++sa),pi(n?Ft[Rt.point?0:Math.floor(s/2)]:Wn??Hi),Hl=Cs(),Pm=dn;try{localStorage.setItem(Xl,JSON.stringify({...Cs(),blocked:dn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(bM.map(u=>[u,k(u).value]))))}catch{}}catch(i){if(t!==fn)return;la(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===fn&&(Ei.idle(),k("generate").disabled=!1,k("fit").disabled=!xn)}}var oi=(n,e)=>es(Qe("lat"),e,n,Hi+(Qi()&&n>=720?360:0),Qe("trim"),Mo,Qe("offset"));function TM(){if(k("receiver").value!=="screen")return;let n=on(k("date").value),e=[];if(Rt.point)for(let r of Rt.slots)e.push({s:oi(r.t,r.delta),label:r.date.slice(8)+"/"+r.date.slice(5,7),major:!0,program:!0});else{for(let r of Ft)e.push({s:oi(r,n),label:Sn(r),major:r%60===0||Ft.length<8,program:!0});for(let r=Math.ceil(Ft[0]/60)*60;r<=Ft.at(-1);r+=60)Ft.includes(r)||e.push({s:oi(r,n),label:Sn(r),major:!0})}let t=nr(be),i=zh(Wp({m:t>1?Ls(be,t):be,marks:e,back:Nm(),scale:Qe("screenSize"),color:k("surface").value===Wr?"#e9d9b4":void 0,titles:[Rt.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+Qe("lat").toFixed(1).replace(".",",")+"\xB0"]}),t);if(i){k("radius").value=i.r,k("aperture").value=i.arc,k("envelope").value=JSON.stringify(i.profile),k("marks").value=JSON.stringify(i.art);for(let r of["rx","ry","rz","tilt"])k(r).value=0}}var wo=(n,e)=>Rt.point?uf(Rt,n,e):Mo?e<-11.72?0:e>11.72?2:1:Math.round((n-(Qi()&&n>=720?360:0)-Ft[0])/Li);function CM(n=!1){if(xn){Vi==="shadow"&&k("receiver").value!=="off"&&(Vi="flat",ri("shadow",!1),ri("flat",!0)),Vi==="flat"&&k("receiver").value==="off"&&(Vi="scene",ri("flat",!1),ri("sceneView",!0)),k("scene").hidden=!1;let e=rn.update(be,Ai,gn,{receiver:Xd(),indexAngle:-(Hi-720)/4+Qe("offset"),mounts:k("mounts").value==="yes",lib:oa,lat:Qe("lat"),post:Qe("post"),gap:Qe("clearance"),polar:Mo?gn:es(Qe("lat"),0,720,Hi+(Qi()&&Wn>=720?360:0),0,!1,Qe("offset")),follow:As("follow"),view:Vi,references:[720,Hi].map(t=>oi(t,on(k("date").value))),fast:n,rays:As("rays"),explode:As("explode"),lift:Qe("lift"),finish:k("finish").value});if(xm(e,Vi==="flat",be),$d[0]!==rn.kit||$d[1]!==rn.receiver){$d=[rn.kit,rn.receiver];let t=dm({kit:rn.kit,mesh:Ai,m:be,receiver:rn.receiver,sun:gn});k("burden").hidden=!t,k("burden").textContent=t}}}var $d=[],Zd;function RM(n,e,t,i){let r=SunIdentity,[,s,o]=k("date").value.split("-"),a=Ft.length,c=JSON.parse(k("sequenceData").value||"{}").type==="clock"&&!Rt.point,l=c&&a>1?Li/2:null;Zd||(Zd=r.corners(k("viewport"))),Zd({state:[r.day(o,s),Sn(n)+" solar","Sol "+r.figure(gn.alt)+"\xB0"],reading:l===null?[]:[["Precisi\xF3n ahora",r.margin(["clear","weak"].includes(i)?l:null)],["Precisi\xF3n t\xEDpica",r.margin(l)]],setup:[lt?["L\xE1mina",r.figure(be.length)+" \xD7 "+r.figure(be.height)+" mm"]:["Cilindro","\xD8 "+r.figure(Qe("diam"))+" \xD7 "+r.figure(be.length)+" mm"],["Latitud",r.latitude(Qe("lat"))],Rt.point?["Instantes",a]:["Horario",Sn(Ft[0])+" a "+Sn(Ft[a-1])],!Rt.point&&a>1&&["Cambia cada",r.figure(Li)+" min"],["Ranura",(lt&&be.slot>be.width*1.01?r.figure(be.slot,1)+" \xD7 ":"")+r.figure(Qe("width"),2)+" mm"],lt&&["Entre l\xE1minas",r.figure(Qe("separation"))+" mm"]]})}function pi(n,e=!1){if(!xn)return;Wn=n=Math.min(Wt.end,Math.max(Wt.start,Math.round(n))),k("minute").value=n;let t=k("date").value,i=on(t);gn=oi(n,i);let r=zm(n,i),s=xi(be,gn,r,!e);pf(be,r,s,eh),k("state").textContent=LM[tr(gn,s,r>=0)],Zl(),Dm("output").textContent=Sn(n),Qi()&&(k("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),k("civil").textContent=Do(t,n,Qe("lon"),k("zone").value),k("metrics").innerHTML=["Altura "+gn.alt.toFixed(1)+"\xB0","Se\xF1al "+Im(s.signal),"Fuga "+Im(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),RM(n,i,r,tr(gn,s,r>=0)),k("notice").textContent=[be.missed?.length?"Con este arco faltan puntos a las "+be.missed.map(({k:a})=>(Rt.point?Rt.slots[a].date.slice(5)+" ":"")+Sn(Rt.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",rn.kit&&rn.receiver&&rn.kit.center[1]+rn.kit.H+8*rn.kit.by+rn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",gn.alt<=0?"Sol bajo el horizonte":gn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",be.axial-be.slot<.35?"Tabiques menores de 0,35 mm":"",As("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",dn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(k("strip").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(Yr().times[c]===n&&(!Rt.point||c===r))));let o=k("strip").querySelector('[aria-pressed="true"]');if(o){let a=k("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}CM(e),eh()}var $l=()=>be.cells[(Qe("row")-1)*be.cols+Qe("col")-1];function PM(n,e,t){let[i,r,s]=gn.local,o=Math.floor(e.id/be.cols),a=230/(be.separation+2*be.thickness),c=be.bend+be.separation,l=g=>300+a*(g-e.z),u=g=>285-a*(g-e.y),d=(g,f,w)=>{let _=(S,P)=>{n.beginPath();for(let T of[g,g+be.thickness]){let A=Array.from({length:121},(F,X)=>S+(P-S)*(T===g?X:120-X)/120);for(let F of A)n.lineTo(l(T*Math.sin(F)),u(T*Math.cos(F)-be.bend))}n.closePath(),n.fill()};n.fillStyle=w,_(-be.edge,be.edge),n.fillStyle="#efe5cd";for(let[S,P]of f)_(S,P)},h=be.rowsAt.flatMap((g,f)=>be.cells[f*be.cols+e.col].windows.length?[[g.lo,g.hi]]:[]);d(be.bend,h,"#223535"),d(c,be.rowsAt.flatMap((g,f)=>be.cells[f*be.cols+e.col].windows.map(w=>[w.lo,w.hi])),"#223535");let p=t.open?be.separation*1.35:t.end,m=s/Math.max(1e-4,r),v=t.open?-be.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+m*v),u(e.y+v)),n.lineTo(l(e.z+m*p),u(e.y+p)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),k("probe").textContent=(gn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+be.separation+" mm entre l\xE1minas",k("block").textContent=dn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function eh(){if(!xn||!$l())return;let n=k("cut").getContext("2d"),e=$l(),t=be.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),lt){let o=Er(be,e,gn.local);if(be.curved)return PM(n,e,o);n.fillStyle="#223535";let a=560/be.pitch;for(let[c,l]of[[265,be.front],[60,be.back]]){n.fillRect(20,c,560,12),n.save(),n.fillStyle="#efe5cd";for(let u of l)e.x+be.length/2>=u.x&&e.x+be.length/2<=u.x+u.w&&Math.abs(u.y+u.h/2-be.height/2-e.z)<be.pitch/2&&n.fillRect(300+a*(u.y-be.height/2-e.z),c,u.h*a,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+a*o.end*gn.local[2]/Math.max(1e-4,gn.local[1]),277-217*o.end/be.separation),n.lineWidth=4,n.strokeStyle=o.open?"#168459":"#b65229",n.stroke(),k("probe").textContent=(gn.alt<=0?"Noche":o.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+be.separation+" mm",k("block").textContent=dn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";let r=be.columns[e.col];if(r.walls){n.fillRect(-t,0,2*t,t),n.beginPath();for(let o of r.walls)o.forEach(([a,c],l)=>l?n.lineTo(a,c):n.moveTo(a,c)),n.closePath();n.fillStyle="#263437",n.fill()}else for(let{z:o,slope:a}of r.cuts)n.beginPath(),n.moveTo(o-be.width/2,0),n.lineTo(o+be.width/2,0),n.lineTo(o+be.width/2+a*t,t),n.lineTo(o-be.width/2+a*t,t),n.fill();n.restore();let s=Er(be,e,gn.local);n.lineWidth=3/i,n.strokeStyle=s.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+s.end*gn.local[2]/Math.max(gn.local[1],1e-8),s.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),k("probe").textContent=gn.alt<=0?"Noche":(s.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+s.end.toFixed(2)+" mm",k("block").textContent=dn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}k("block").onclick=()=>{$l()&&(dn=dn>=0?-1:$l().id,Dn(!1))};k("date").onchange=()=>Dn(!1);Dm("main").onchange=n=>{if(n.target.closest("aside")){if(n.target.id==="shape"&&(sh(),oh()),n.target.id==="reading"){let e=n.target.value==="back";k("sheen").value=e?"Transl\xFAcido":"Mate";let t=Ss||1;if(+k("wall").value===(e?1.5:1)*t&&(k("wall").value=(e?1:1.5)*t),e&&!["Cer\xE1mica","Resina blanca",Wr].includes(k("surface").value)&&(k("surface").value="Cer\xE1mica"),k("art").value){k("art").value="",Dn(!1).then(()=>{xn&&k("applyArt").click()});return}}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&_t==="digital"){let e=(Qe("count")-1)*Li/2;k("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(k("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(k("city").value="Personalizada"),["row","col"].includes(n.target.id))return eh();["count","center","interval","font"].includes(n.target.id)&&(dn=-1),Dn(["count","center","interval","program"].includes(n.target.id))}}};k("align").onclick=()=>{k("tracking").value="auto",Dn(!1)};k("auto").onclick=async()=>{if(Jn(),k("lockW").value==="yes"){k("notice").textContent="Libera la ranura para optimizar.";return}let n=++fn,e=on(k("date").value),t=Math.min(+k("width").max,be.pitch*.89,be.pitch-Qe("webMin"),be.radius*Math.tan(Li*Math.PI/720)*1.32),i=-1/0,r=be.width;k("auto").disabled=!0,k("audit").disabled=!0,k("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ft[Ft.length-1]-Ft[0])*be.cells.length*Ft.length/18e4));for(let o=4;o<=13;o++){if(k("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==fn)return;let a={...be,width:Math.max(.05,o*t/13)},c=0,l=new Set(Yr().times);for(let d=Ft[0];d<=Ft[Ft.length-1];d+=s)l.add(d);let u=Rt.point?Rt.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:h}of u){let p=xi(a,oi(d,h),wo(d,h),!0);c+=(Ft.includes(d)?3:1)*((Ns(p)?1:0)+p.signal*.1-p.leak*.25)}c>i&&(i=c,r=a.width)}k("width").value=r.toFixed(3),await Dn(!1),!(!xn||fn!==n+1)&&(k("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};k("minute").oninput=n=>{Jn(),pi(+n.target.value,!0),clearTimeout(aa),aa=setTimeout(()=>pi(Wn),160)};k("play").onclick=()=>{if(ri("explode",!1),clearTimeout(aa),jl){Jn(),pi(Wn);return}Wn>=Wt.end&&pi(Wt.start,!0),k("play").textContent="\u2161 Pausa";let n=performance.now(),e=Wn>=Wt.end?Wt.start:Wn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*Qe("speed"),n=i,e>=Wt.end){Jn(),pi(Wt.end);return}Math.floor(e)!==Wn&&pi(Math.floor(e),!0),jl=setTimeout(t,32)}t()};k("scene").addEventListener("pointerdown",So);document.addEventListener("visibilitychange",()=>{document.hidden&&(Jn(),So())});function $r(n){Vi=n;for(let e of["sceneView","shadow","sun","detail","flat"])ri(e,(e==="sceneView"?"scene":e)===Vi);n!=="scene"&&(So(),ri("explode",!1),ri("rays",!1)),rn.state.home(),pi(Wn)}k("flat").onclick=()=>$r("flat");k("follow").onclick=()=>{ri("follow",!As("follow")),rn.state.auto=!0,pi(Wn)};k("sceneView").onclick=()=>$r("scene");k("detail").onclick=()=>$r("detail");k("shadow").onclick=()=>$r("shadow");k("sun").onclick=()=>$r("sun");for(let n of["rays","explode"])k(n).onclick=()=>{Jn();let e=As(n);Vi!=="scene"&&$r("scene"),ri(n,!e),ri(n==="rays"?"explode":"rays",!1),pi(Wn)};k("spin").onclick=()=>{if(Yl)return So();Vi!=="scene"&&$r("scene"),ri("spin",!0);function n(){rn.state.auto=!1,rn.state.yaw+=.009,rn.draw(),Yl=requestAnimationFrame(n)}n()};k("reset").onclick=()=>{So(),ri("explode",!1),ri("rays",!1),$r("scene")};for(let n of["minus","plus"])k(n).onclick=()=>{rn.state.cancelCamera(),rn.state.magnify=Math.max(.32,Math.min(8,rn.state.magnify*(n==="plus"?1.25:.8))),rn.draw()};k("audit").onclick=async()=>{if(Rt.point){let d=0,h=++fn;for(let[p,m]of Rt.slots.entries()){if(await new Promise(g=>setTimeout(g,0)),fn!==h)return;let v=oi(m.t,m.delta);v.alt>0&&Ns(xi(be,v,p,!0))&&d++}k("report").textContent=d+" de "+Rt.slots.length+" fechas con lectura clara";return}let n=++fn,e=+k("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=Ns,r=Yr().times,s=[],o=0,a=0,c=0;k("audit").disabled=!0,k("auto").disabled=!0,k("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(k("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==fn))return;let h=on(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(xi(be,oi(Hi,h),wo(Hi,h),!1))&&o++}let u=on(k("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(k("report").textContent="Comprobando "+Sn(d),await l(),n!==fn))return;let h=i(xi(be,oi(d,u),wo(d,u),!0));h||a++,r.includes(d)&&(h?c++:s.push(Sn(d)))}k("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",k("audit").disabled=!1,k("auto").disabled=!1,k("fit").disabled=!1};function Xr(n,e,t="gnomon"){if(!xn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:_t,planar:lt,releases:Wi})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(lt?"sunplanar-":"sun")+_t+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}k("help").onclick=()=>{Jn(),location.href=new URL("guia.html?instrument="+_t+(lt?"&family=planar":""),Jl)};k("export").onclick=()=>k("files").showModal();k("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!xn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return k("save").click();if(e==="png")return rn.draw(),(Vi==="flat"?rn.surface:k("scene")).toBlob(r=>Xr(e,r));if(lt&&["stl","step","svg"].includes(e)){let r=k("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Xr(e,_a(be,r),s);let o=ya(be,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Xr(e,(e==="step"?rs:Di)(o),s)}if(e==="step"&&Ai.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<Ai.points.length;r+=3)t.push(Array.from(Ai.points.subarray(r,r+3)));for(let r=0;r<Ai.indices.length;r+=3)i.push(Array.from(Ai.indices.subarray(r,r+3)));if(e==="openscad")return Xr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Xr(e,(e==="step"?rs:Di)({vertices:t,faces:i}))};var IM=si.project({panel:k("project"),here:()=>({family:lt?"planar":"digital",mode:_t}),save:()=>({mode:_t,planar:lt,version:3,releases:Wi,values:Cs(),blocked:dn}),restore:()=>k("defaults").click(),async open(n){let e=Cs(),t=dn;try{if(n.mode!==_t||n.version!==2&&!!n.planar!==lt||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(Ki(fi),n.version===2&&(lt?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):n.values.width=String(_t==="poem"?fi.width:+(fi.width/1.5).toFixed(3))),n.values.designDelta||(k("designDelta").value=0),Ki(km(n.values)),dn=Number.isInteger(n.blocked)?n.blocked:-1,ca(),await Dn(),!xn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw Ki(e),dn=t,ca(),await Dn(),i}}});k("defaults").onclick=()=>{Jn(),jr.pause(),Ei.profile(_t,lt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(t=>k(t)).map(t=>[t,k(t).value])),e=k("shape").value;Ki(fi),k("shape").value=e,lt&&sh(),Ki(n),As("pan")&&k("pan").click(),dn=-1,ca(),Dn(),k("reset").click()};k("tone").addEventListener("click",()=>{xn&&Zl()});var LM={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},zm=(n,e)=>Rt.point?wo(n,e):n<Ft[0]||n>Ft[Ft.length-1]+(Qi()?360:0)?-1:wo(n,e);function Zl(){let n=k("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Wt.start)/Math.max(1,Wt.end-Wt.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Ft[0]),0,s(Ft[Ft.length-1]+(Qi()?360:0))-s(Ft[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,h]of nh)t.fillStyle=a[d],t.fillRect(s(c),109,Math.ceil(s(c+h)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+h)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+h)-s(c)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(Sn(c),s(c),145);Number.isFinite(Wn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Wn)),0,3,118))}async function DM(n){let e=on(k("date").value),t=Math.max(1,Math.ceil((Wt.end-Wt.start)/350));k("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Yr().times.filter(a=>a>=Wt.start&&a<=Wt.end),Wt.end])];for(let a=Wt.start;a<Wt.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,c)=>a-c),s=0,o=performance.now();for(let[a,c]of r.entries()){if(n!==sa)return;let l=oi(c,e),u=zm(c,e),d=xi(be,l,u,!1),h=tr(l,d,u>=0);nh.push([c,d.signal,d.leak,h,(r[a+1]??c+1)-c]),h==="clear"&&s++,performance.now()-o>14&&(Zl(),await new Promise(p=>setTimeout(p,10)),o=performance.now())}n===sa&&(Zl(),k("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}k("curve").onclick=n=>{if(!xn)return;Jn();let e=n.target.getBoundingClientRect();pi(Wt.start+(Wt.end-Wt.start)*(n.clientX-e.left)/e.width)};k("six").hidden=_t!=="digital";k("six").onclick=()=>{k("program").value="custom",k("center").value="13:00",k("count").value=1+360/parseInt(k("interval").value),dn=-1,k("lockW").value!=="yes"&&(k("width").value=(.66*Qe("diam")/30).toFixed(3)),k("designDelta").value=on(k("date").value).toFixed(2),k("align").click()};k("fit").onclick=async()=>{if(!xn)return;if(Rt.point||Es().type!=="clock"||Object.keys(Es().art).length||k("lockW").value==="yes"){k("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Qi()||k("resolution").value!=="native"||Qe("webMin")){k("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Jn();let n=++fn,e=on(k("date").value),t=(Ft[Ft.length-1]-Ft[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];k("fit").disabled=!0,k("auto").disabled=k("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(l,u)=>Hi-t+u*o),c=th(a);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(k("lockD").value==="yes"?[Qe("diam")]:Qe("diam")>100?[Qe("diam")]:[18,24,30,40,Qe("diam")])]){let u=dc(c,l/2,.5,o,!1,dn);gc(u,Qe("designDelta"),o);let d=Qe("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let h of k("lockW").value==="yes"?[Qe("width")]:[.32,.48,.66,.72,1.05].map(p=>l>100?p*l/40:p)){if(h>=u.pitch*.9)continue;u.width=h;let p=0,m=0,v=Math.ceil(a.length/13),g=0;for(let f=0;f<a.length;f+=v){let w=xi(u,oi(a[f],e),f,!1),_=Ns(w);if(_&&m++,p+=Number(_)+w.signal*.3-w.leak*.45,g++,f+1<a.length){let S=xi(u,oi(a[f]+o*.35,e),f,!1);p+=.2*S.signal-.15*S.leak}}p=p/g-.003*l-.003*o,s.push({score:p,diameter:l,width:h,interval:o,count:a.length,clear:m,n:g,base:{...u},seq:a})}if(k("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+o+" min\u2026",await new Promise(h=>setTimeout(h,0)),n!==fn)return}}}for(let o of s.sort((a,c)=>c.score-a.score).slice(0,4)){let a=0;for(let[l,u]of o.seq.entries()){let d=xi(o.base,oi(u,e),l,!0);if(Ns(d)&&a++,l%3===0&&(k("notice").textContent="Validando finalistas \xB7 "+Sn(u),await new Promise(h=>setTimeout(h,0)),n!==fn))return}let c=o.score+2*a/o.count;(!r||c>r.score)&&(r={...o,score:c,clear:a,n:o.count})}if(!r){k("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}Ji=k("diam").value=r.diameter,k("width").value=r.width,k("count").value=r.count,k("interval").value=r.interval+" min",ih({...Es(),n:r.count,step:r.interval,preset:"custom"}),jr.recover(Es()),await Dn(!1),k("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{xn&&(k("fit").disabled=k("audit").disabled=k("auto").disabled=!1)}};ym({refresh:()=>Dn(!1),save:Xr,viewer:rn,get:()=>({m:be,times:Ft,position:n=>oi(n,on(k("date").value)),token:fn}),stop:Jn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=k(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=fn;Ei.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===fn&&await t(i)}finally{r===fn&&Ei.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=k(n).onclick;e&&(k(n).onclick=async t=>{Ei.busy(k(n).title||k(n).textContent);try{await e(t)}finally{Ts||Ei.idle()}})}k("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');k("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');k("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function sh(){let[n,e]=Jd()?[["6","0.36"],["7.5","0.45"]]:[["7.5","0.45"],["6","0.36"]];_t==="digital"&&+k("separation").value==+n[0]&&+k("width").value==+n[1]&&([k("separation").value,k("width").value]=e)}function NM(){if(!lt||Si)return;let n=cc(k("shape").value),e="#planar/"+_t+"/"+n.id,t=document.querySelector("h1.instrument .modeOpen");location.hash!==e&&history.replaceState(null,"",e);let i=si.program(_t)+" \xB7 "+n.id;if(!t||t.title===i)return;si.face(t,_t,i),t.firstElementChild.outerHTML=lc(n);let r=document.createElement("small");r.textContent=n.id,t.children[1].replaceChildren(si.program(_t),r),t.id="chooseSheets",t.title=i,t.setAttribute("aria-label","Modo \xB7 "+i)}var UM=Sh({$:k,go:(n,e)=>location.hash=si.hash("planar",n)+"/"+e});document.addEventListener("click",n=>{!lt||!n.target.closest?.("h1.instrument .modeOpen")||(n.preventDefault(),n.stopPropagation(),UM.show_())},!0);var kM={full:"Cada estado desaparece antes del siguiente.",partial:"La luz baja entre estados sin llegar a apagarse.",continuous:"Los puntos comunes siguen encendidos en el cambio."};function FM(){k("handoverBox").hidden=lt||!!Rt?.point,k("handoverNote").textContent=kM[k("handover").value]+(be?.partitions?" "+be.partitions+" paredes interiores, "+be.slivers+" de menos de 0,4 mm.":"")}function oh(){setTimeout(NM),k("arcLabel").hidden=!Jd(),k("sheetLabel").previousElementSibling.textContent=lt?Jd()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Vm(){Ei.profile(_t,lt),k("sheetLabel").hidden=k("laser").hidden=!lt,k("files").querySelector("h2").textContent=lt?"Exportar SunPlanar":"Exportar gnomon",oh(),k("formats").nextElementSibling.hidden=lt,k("transfer").textContent="Copiar a "+(lt?"SunDigital":"SunPlanar"),k("generate").textContent=lt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",k("width").closest("label").firstChild.textContent=lt?"Abertura \xB7 mm":"Ranura \xB7 mm",k("six").hidden=lt||_t!=="digital"}var ra,Si;k("transfer").onclick=()=>{try{let n=lt?"digital":"planar",e=(lt?"":"planar.")+_t,t=jr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;ra={dest:n,mode:_t,draft:t},location.hash=si.hash(n,_t)}catch(n){k("pending").textContent=n.message}};function Hm(){let n=si.route();++fn,++sa,Jn(),So(),jr.pause(),clearTimeout(aa),rh(),Ei.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(Si)return;Si=document.createElement("iframe"),Si.title="SunRing",Si.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",Si.src="/sunring-design/?v="+encodeURIComponent(Wi.ring),document.body.append(Si);return}if(Si){Si.remove(),Si=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(_t=n.mode,lt=n.family==="planar",dn=-1,Hl=null,Kd="",Ai=null,be=null,xn=!1,Fm(),dn=Om(),Vm(),jr.profile(Um()),ca(!0),ra?.dest===n.family&&ra.mode===_t)try{jr.loadDraft(ra.draft),k("sequence").open=!0,k("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){k("pending").textContent=e.message}ra=null,k("reset").click(),la("Preparando "+si.label(n.family)+"\u2026"),Dn()}addEventListener("message",n=>{if(n.origin!==location.origin||!Si||n.source!==Si.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=si.hash(e,si.last(e)))});addEventListener("hashchange",Hm);Vm();Wl.family==="ring"&&(history.replaceState(null,"","#ring"),Hm());la("Preparando geometr\xEDa\u2026");_m({locateFile:()=>new URL("geometry.wasm",Jl).href}).then(n=>{oa=n,oa.setup(),Si||Promise.resolve(Dn()).then(()=>IM.resume())}).catch(n=>{la("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
