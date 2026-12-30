(()=>{var dg=Object.create;var Xl=Object.defineProperty;var hg=Object.getOwnPropertyDescriptor;var fg=Object.getOwnPropertyNames;var pg=Object.getPrototypeOf,mg=Object.prototype.hasOwnProperty;var gg=(n,e,t)=>e in n?Xl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var vg=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var bs=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var xg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of fg(e))!mg.call(n,r)&&r!==t&&Xl(n,r,{get:()=>e[r],enumerable:!(i=hg(e,r))||i.enumerable});return n};var $d=(n,e,t)=>(t=n!=null?dg(pg(n)):{},xg(e||!n||!n.__esModule?Xl(t,"default",{value:n,enumerable:!0}):t,n));var Zd=(n,e,t)=>gg(n,typeof e!="symbol"?e+"":e,t);var oc=bs(vr=>{"use strict";Object.defineProperty(vr,"__esModule",{value:!0});vr.loop=vr.conditional=vr.parse=void 0;var qg=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};vr.parse=qg;var Xg=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};vr.conditional=Xg;var jg=function(e,t){return function(i,r,s,o){for(var a=[],c=i.pos;t(i,r,s);){var l={};if(o(i,e,r,l),i.pos===c)break;c=i.pos,a.push(l)}return a}};vr.loop=jg});var ac=bs(mn=>{"use strict";Object.defineProperty(mn,"__esModule",{value:!0});mn.readBits=mn.readArray=mn.readUnsigned=mn.readString=mn.peekBytes=mn.readBytes=mn.peekByte=mn.readByte=mn.buildStream=void 0;var Yg=function(e){return{data:e,pos:0}};mn.buildStream=Yg;var bh=function(){return function(e){return e.data[e.pos++]}};mn.readByte=bh;var $g=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};mn.peekByte=$g;var ca=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};mn.readBytes=ca;var Zg=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};mn.peekBytes=Zg;var Jg=function(e){return function(t){return Array.from(ca(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};mn.readString=Jg;var Kg=function(e){return function(t){var i=ca(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};mn.readUnsigned=Kg;var Qg=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=ca(e),c=new Array(o),l=0;l<o;l++)c[l]=a(i);return c}};mn.readArray=Qg;var e0=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},t0=function(e){return function(t){for(var i=bh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var c=e[a];return c.length?o[a]=e0(r,c.index,c.length):o[a]=r[c.index],o},{})}};mn.readBits=t0});var Mh=bs(da=>{"use strict";Object.defineProperty(da,"__esModule",{value:!0});da.default=void 0;var xr=oc(),It=ac(),ua={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,It.readByte)()(e);o!==t&&o;o=(0,It.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,It.readBytes)(a)(e)),s+=a;break}i.push((0,It.readBytes)(o)(e)),s+=o}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},n0=(0,xr.conditional)({gce:[{codes:(0,It.readBytes)(2)},{byteSize:(0,It.readByte)()},{extras:(0,It.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,It.readUnsigned)(!0)},{transparentColorIndex:(0,It.readByte)()},{terminator:(0,It.readByte)()}]},function(n){var e=(0,It.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),i0=(0,xr.conditional)({image:[{code:(0,It.readByte)()},{descriptor:[{left:(0,It.readUnsigned)(!0)},{top:(0,It.readUnsigned)(!0)},{width:(0,It.readUnsigned)(!0)},{height:(0,It.readUnsigned)(!0)},{lct:(0,It.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,xr.conditional)({lct:(0,It.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,It.readByte)()},ua]}]},function(n){return(0,It.peekByte)()(n)===44}),r0=(0,xr.conditional)({text:[{codes:(0,It.readBytes)(2)},{blockSize:(0,It.readByte)()},{preData:function(e,t,i){return(0,It.readBytes)(i.text.blockSize)(e)}},ua]},function(n){var e=(0,It.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),s0=(0,xr.conditional)({application:[{codes:(0,It.readBytes)(2)},{blockSize:(0,It.readByte)()},{id:function(e,t,i){return(0,It.readString)(i.blockSize)(e)}},ua]},function(n){var e=(0,It.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),o0=(0,xr.conditional)({comment:[{codes:(0,It.readBytes)(2)},ua]},function(n){var e=(0,It.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),a0=[{header:[{signature:(0,It.readString)(3)},{version:(0,It.readString)(3)}]},{lsd:[{width:(0,It.readUnsigned)(!0)},{height:(0,It.readUnsigned)(!0)},{gct:(0,It.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,It.readByte)()},{pixelAspectRatio:(0,It.readByte)()}]},(0,xr.conditional)({gct:(0,It.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,xr.loop)([n0,s0,o0,i0,r0],function(n){var e=(0,It.peekByte)()(n);return e===33||e===44})}],l0=a0;da.default=l0});var wh=bs(ha=>{"use strict";Object.defineProperty(ha,"__esModule",{value:!0});ha.deinterlace=void 0;var c0=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(p,f){var g=e.slice(f*t,(f+1)*t);i.splice.apply(i,[p*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=o[l];u<r;u+=a[l])s(u,c),c++;return i};ha.deinterlace=c0});var Sh=bs(fa=>{"use strict";Object.defineProperty(fa,"__esModule",{value:!0});fa.lzw=void 0;var u0=function(e,t,i){var r=4096,s=-1,o=i,a,c,l,u,d,p,f,S,g,v,T,m,D,V,y,b,h=new Array(i),w=new Array(r),M=new Array(r),A=new Array(r+1);for(m=e,c=1<<m,d=c+1,a=c+2,f=s,u=m+1,l=(1<<u)-1,g=0;g<c;g++)w[g]=0,M[g]=g;var T,S,E,D,V,b,y;for(T=S=E=D=V=b=y=0,v=0;v<o;){if(V===0){if(S<u){T+=t[y]<<S,S+=8,y++;continue}if(g=T&l,T>>=u,S-=u,g>a||g==d)break;if(g==c){u=m+1,l=(1<<u)-1,a=c+2,f=s;continue}if(f==s){A[V++]=M[g],f=g,D=g;continue}for(p=g,g==a&&(A[V++]=D,g=f);g>c;)A[V++]=M[g],g=w[g];D=M[g]&255,A[V++]=D,a<r&&(w[a]=f,M[a]=D,a++,(a&l)===0&&a<r&&(u++,l+=a)),f=p}V--,h[b++]=A[V],v++}for(v=b;v<o;v++)h[v]=0;return h};fa.lzw=u0});var Ah=bs(yr=>{"use strict";Object.defineProperty(yr,"__esModule",{value:!0});yr.decompressFrames=yr.decompressFrame=yr.parseGIF=void 0;var d0=g0(Mh()),h0=oc(),f0=ac(),p0=wh(),m0=Sh();function g0(n){return n&&n.__esModule?n:{default:n}}var v0=function(e){var t=new Uint8Array(e);return(0,h0.parse)((0,f0.buildStream)(t),d0.default)};yr.parseGIF=v0;var x0=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Eh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,m0.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,p0.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=x0(a)),a};yr.decompressFrame=Eh;var y0=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Eh(i,e.gct,t)})};yr.decompressFrames=y0});var yg={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},_g={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function jl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&_g[r],o=s?5:3,a=s||yg[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,c=>Array.from({length:o},(l,u)=>+c>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function Jd(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,c)=>n[o-r]?.[c-i]||0))}var pr=Math.PI/180,{sin:yo,cos:_o,tan:bg,sqrt:Kd,abs:Yl,min:Ms,max:mr}=Math;function ea(n,e,t){let i=t*pr,r=_o(i),s=yo(i),o=(e+1)%3,a=(e+2)%3,c=[...n];return c[o]=r*n[o]-s*n[a],c[a]=s*n[o]+r*n[a],c}function Xr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,c=e*pr,l=ea(ea([yo(c),_o(c),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],d=f=>u.reduce((g,[v,m])=>ea(g,v,m),f),p=f=>u.reduceRight((g,[v,m])=>ea(g,v,-m),f);return{world:l,forward:d,inverse:p,local:p(l),alt:Math.asin(Ms(1,mr(-1,l[1])))/pr}}function $l(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(v=>v.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/o,l=c*.96,u=l*.85,d=a*l+e*.44,p=Array.from({length:a},(g,v)=>({x:(v-(a-1)/2)*l,cuts:[]})),f=[];for(let g=0;g<o;g++)for(let v=0;v<a;v++){let m=p[v],h=(g-(o-1)/2)*c,w=g*a+v;f.push({id:w,x:m.x,z:h,col:v}),w!==s&&n.forEach((M,A)=>{M[g][v]&&m.cuts.push({z:h,slope:bg((A-(n.length-1)/2)*(r?23.44:-i/4)*pr),id:w,k:A})})}return{rows:o,cols:a,columns:p,cells:f,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function Zl(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,c=(Kd((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return Mg(n,e.x+i,a,s,o,c);let l=Yl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Yl(s),u=n.columns[e.col].walls;if(u){let[g]=Jl(u,a,o),v=Ms(c,l,g?mr(0,g[0]):1/0);return{open:v>=c-1e-6,end:v}}let d=0,p=[];for(let g of n.columns[e.col].cuts){let v=o-g.slope,m=g.z-a-n.width/2,h=m+n.width;if(Yl(v)<1e-10){m<=0&&h>=0&&p.push([0,c]);continue}let w=Ms(m/v,h/v),M=mr(m/v,h/v);M>=0&&w<=c&&p.push([w,M])}p.sort((g,v)=>g[0]-v[0]);for(let[g,v]of p)if(g>d+1e-8||(d=mr(d,v),d>=c))break;let f=Ms(c,l,d);return{open:f>=c-1e-8,end:f}}function Mg(n,e,t,i,r,s){let o=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,p=i-l.axialSlope,f=r-l.slope,g=c.x-e,v=l.z-t;if(Math.abs(p)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let m=g/p,h=n.slot/2/Math.abs(p);if(u=mr(u,m-h),d=Ms(d,m+h),u>d)continue}if(Math.abs(f)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let m=v/f,h=n.width/2/Math.abs(f);if(u=mr(u,m-h),d=Ms(d,m+h),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};o.push([u,d])}o.sort((c,l)=>c[0]-l[0]);let a=0;for(let[c,l]of o){if(c>a+1e-8)break;a=mr(a,l)}return{open:a>=s-1e-8,end:a}}function Qd(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function jr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*pr)*Kd(l/e);return n.map((p,f)=>p+d*(o[f]*_o(u)+a[f]*yo(u)))})}function eh(n,e,t,i=!0){let r=jr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(f=>{let g=0;if(e.alt>0)for(let m of r)for(let[h,w]of s)Zl(n,f,m,h*n.slot,w*n.width).open&&g++;let v=g/(r.length*s.length);return d[f.id]?(o++,a+=v,v<.25&&l++):(c=mr(c,v),v>=.25&&u++),v}),signal:a/(o||1),leak:c,ghosts:u,lost:l}}function Jl(n,e,t){let i=[];for(let s of n)for(let o=0,a=s.length;o<a;o++){let[c,l]=s[o],[u,d]=s[o+1===a?0:o+1],p=c-e-t*l,f=u-e-t*d;p>0!=f>0&&i.push(l+(d-l)*p/(p-f))}i.sort((s,o)=>s-o);let r=[];for(let s=0;s+1<i.length;s+=2)i[s+1]-i[s]>1e-6&&r.push([i[s],i[s+1]]);return r}function th(n,e){let t=n*pr,i=e*pr,r=yo(t)*yo(i),s=_o(t)*_o(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/pr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function Yi(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}var wg=n=>n.map(e=>e.map(([t,i])=>[i,t])),Sg=(n,e)=>Jl(wg(n),e,0);function Eg(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let p=n.radius*d/17,f=Math.sqrt(n.radius**2-p**2);if(u.walls){for(let[v,m]of Sg(u.walls,p).slice(1,-1))l++,m-v<e-1e-8&&c++;continue}let g=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*p)<=n.slot/2).map(v=>v.z+p*v.slope).filter(v=>Math.abs(v)<f+n.width/2).sort((v,m)=>v-m);for(let v=1;v<g.length;v++){let m=g[v]-g[v-1]-n.width;m>1e-6&&(l++,m<e-1e-8&&c++)}}return c&&o.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:c,axial:i,transverse:r,detail:s}}function nh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function ih(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=Eg(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=a+". "+c}var Oi={magic:"0.28.0",dial:"0.16.0",digital:"0.18.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.16.0",engine:"0.10.0",custom:"0.8.0",planar:"0.18.0",shadow:"0.8.0"};var Pt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',Et=n=>'<path d="'+n+'"/>',bo=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',bn={place:Et("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+bo(146,34,5)+Pt("M214 14L156 31"),hours:Et("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Pt("M74 50V33",!1)+Pt("M194 50L208 38"),file:Et("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Pt("M148 50H196M184 38L196 50 184 62"),library:Et("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Pt("M136 50H186M174 38L186 50 174 62")+Et("M200 26V74"),matrix:Et("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Pt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:Et("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Pt("M66 10L122 50 178 90"),sequence:Et("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Pt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:Et("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Pt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:Et("M38 80H230M38 80V16")+Pt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:Et("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Pt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:Et("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Pt("M84 66Q134 20 184 66")+Et("M116 74H152"),mechanics:Et("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Pt("M142 50H70M80 42L70 50 80 58"),channel:Et("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Pt("M40 34L82 45 186 55 228 66"),warning:Et("M88 14H122V86H88ZM132 14H166V86H132Z")+Pt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:Et("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Pt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:Et("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Pt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:Et("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Pt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+bo(134,50,8),axis:Et("M50 84H218M134 84L190 18M134 84V22")+Pt("M134 40A44 44 0 0 1 162 51"),balance:Et("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Pt("M134 18V82"),grating:Et("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Pt("M40 30L77 40 177 66 232 80"),hanging:Et("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Pt("M104 62Q134 78 164 54"),spindle:Et("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Pt("M60 26L128 50"),prism:Et("M102 16H166L196 84H72Z")+Pt("M96 2L134 16 126 84"),ticks:Et("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Pt("M112 14L120 48"),band:Et("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Pt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:Et("M60 10L208 90")+bo(134,50,12)+Pt("M92 34L112 44M156 56L176 66",!1),style:Et("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Pt("M126 28L150 56"),dome:Et("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Pt("M190 24L134 82 86 44"),height:Et("M92 20H176V80H92Z")+Pt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:Et("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Pt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:Et("M56 12V88H216")+Pt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:Et("M104 18H164V82H104Z")+Pt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:Et("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Pt("M88 50H180"),silhouette:Et("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Pt("M100 50H124M116 43L124 50 116 57"),lamp:Et("M236 10V90M124 28Q88 56 132 72L146 36Z")+bo(20,50,8)+Pt("M32 48L232 14M32 52L232 86"),pieces:Et("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Pt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:Et("M40 8H236M88 8V42M186 8V42")+Et("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Pt("M128 66H148"),about:Et("M42 84H226M134 84V36")+bo(70,22,9)+Pt("M134 36L200 84")},Tg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),rh=(n,e)=>{let t=Tg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},sh={title:"Sol y ubicaci\xF3n",art:bn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},Cg=[[/^Secuenciador/,{art:bn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:bn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:bn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:bn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:bn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:bn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:bn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:bn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,sh],[/^Inspección/,{art:bn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:bn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],Rg={art:bn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Paso entre horas","Qu\xE9 pasa entre una hora y la siguiente. Completo la apaga del todo y necesita m\xE1s paredes finas. Continuo deja encendidos los puntos comunes y vac\xEDa m\xE1s el interior."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},Pg={art:bn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},Ig=[[/^Sol y aro/,{art:bn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:bn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:bn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,sh]];function Kl(n,e,t){return e==="ring"?Ig.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?axes:/^Instrumento/.test(n)?t?Pg:Rg:Cg.find(([i])=>i.test(n))?.[1]}var $b={title:"Simulaci\xF3n solar",art:bn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},Zb={title:"Equilibrio",art:bn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},Jb={title:"\xD3ptica y fabricaci\xF3n",art:bn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var Lg={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},dt=n=>document.getElementById(n),Dg={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},oh=n=>Dg[n]||"Sun"+n[0].toUpperCase()+n.slice(1),Ng=`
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
`;function Ug(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector(":scope>aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector(":scope>aside").offsetWidth:t.offsetHeight;s.setAttribute("aria-valuemin",r?310:240),s.setAttribute("aria-valuenow",Math.round(c()));function l(d,p=!0){let f=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",f+"px"):t.style.setProperty("height",f+"px","important"),s.setAttribute("aria-valuenow",f),p&&localStorage.setItem(a,f)}let u=()=>{+localStorage.getItem(a)&&l(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let p=c(),f=r?d.clientX:d.clientY;s.onpointermove=g=>l(p+(r?f-g.clientX:g.clientY-f)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Ql(n,e,t,i){let r=n==="ring",s=dt(r?"stage":"viewport"),o=dt(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Ng})),Ug(document.querySelector(r?".workspace":"main"),s,r?s:o),dt("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){dt("follow")?.getAttribute("aria-pressed")==="true"&&dt("follow").click()}dt("pan").onclick=()=>{let I=dt("pan").getAttribute("aria-pressed")!=="true";dt("pan").setAttribute("aria-pressed",I),o.style.cursor=I?"move":"grab",dt("pan").title=I?"Volver a girar":"Desplazar vista",I&&(a(),r&&dt("turn")?.getAttribute("aria-pressed")==="true"&&dt("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=dt("infobox"),l=dt("working");l.querySelector("button").onclick=t;function u(I,R){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+R,c.querySelector("h2").textContent=I,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,p=I=>I.textContent.trim().replace(/^⚠\s*/,""),f=I=>I.parentNode.parentNode.closest("details");function g(){for(let I of document.querySelectorAll("aside summary,#orn summary")){if(I.querySelector(".infoBtn")||f(I))continue;let R=I.textContent.trim();I.append(SunIdentity.infoButton(R,()=>{let U=I.textContent.trim(),O=document.body.dataset.family==="planar",B=Kl(U,n,O),$=[...I.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(W=>W!==I&&!W.parentNode.parentNode.closest("[hidden]")).map(W=>({title:p(W),...Kl(W.textContent.trim(),n,O)})).filter(W=>W.lead);B&&SunIdentity.help({title:p(I),...B,rows:rh(B.rows,I.parentNode),more:$,link:["Manual de "+(O?"SunPlanar":oh(n)),d]})}))}}g(),document.addEventListener("sections",g),new MutationObserver(g).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",I=>I.target.classList.add("modified"));let v=document.createElement("div");v.id="history",(r?document.querySelector(".left"):dt("render").parentElement).append(v);function m(I){v.replaceChildren();for(let R of["magic",...I?["planar"]:[],n,...r?[]:["engine"]]){let U=document.createElement("button"),O="read."+R,B=oh(R)+" "+Oi[R];U.textContent=B+(localStorage.getItem(O)===Oi[R]?"":" \u2022"),U.onclick=()=>{localStorage.setItem(O,Oi[R]),U.textContent=B,u(B,"<p>"+(Oi[R]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+Lg[R]+"</p><a href='"+new URL("changelog.html#"+R,e)+"'>Historial completo</a>")},v.append(U)}}m(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(I=>I.json()).then(I=>{if(I[n]!==Oi[n]){let R=document.createElement("button");R.textContent="Actualizar a "+I[n],R.onclick=()=>location.reload(),v.append(R)}}).catch(()=>{});let h=document.createElement("a");if(h.textContent="Cuaderno de uso \xB7 PDF",h.href=d+"#pdf",r?dt("outputs").before(h):dt("files").append(h),r)return;let w=I=>dt(I).closest("label");for(let I of["finish","lockD","lockW","tracking","trim","offset","lift"])w(I).hidden=!0;dt("dial").hidden=dt("align").hidden=!0;let M=document.createElement("div");M.className="pair",dt("matrix").querySelector("summary").after(M),M.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),M.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let A=!1,T=!1,S=1;function E(I,R){let U=document.createElement("button");U.className="lock",U.type="button";function O(){let B=R?dt(R).value==="yes":I==="lengthMm"?A:T;U.title=(B?"Desbloquear ":"Bloquear ")+(I==="mx"?"proporciones":w(I).firstChild.textContent),U.setAttribute("aria-label",U.title),U.setAttribute("aria-pressed",B);let $=I==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(B?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):B?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";U.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+$+'"/></svg>'}return U.onclick=B=>{B.preventDefault(),R?dt(R).value=dt(R).value==="yes"?"no":"yes":I==="lengthMm"?A=!A:(T=!T,S=+dt("mx").value/+dt("my").value),O(),R&&dt(R).dispatchEvent(new Event("change",{bubbles:!0}))},dt(I).before(U),O(),O}let D=[E("diam","lockD"),E("width","lockW"),E("lengthMm"),E("mx")];for(let I of["mx","my"])dt(I).addEventListener("change",()=>{T&&(I==="mx"?dt("my").value=Math.round(dt("mx").value/S):dt("mx").value=Math.round(dt("my").value*S))},!0);dt("lengthMm").onchange=()=>{A=!0,D[2]()},dt("ratio").step="any";let V=dt("align").parentElement;dt("matrix").append(V);for(let[I,R]of[["auto","\u2194"],["fit","\u2699"]]){let U=dt(I);U.hidden=!1,U.title=U.textContent,U.setAttribute("aria-label",U.title),U.textContent=R}document.querySelector("aside").prepend(dt("matrix"),dt("sequence"));let b=[dt("matrix"),dt("panel"),document.querySelector("#matrix")];b[2]=[...document.querySelectorAll("aside details")].find(I=>/Mecánica/.test(I.querySelector("summary")?.textContent))||b[0],b.forEach((I,R)=>{for(let U of["pointerenter","pointerleave"])I.addEventListener(U,()=>o.dispatchEvent(new CustomEvent("part",{detail:U==="pointerenter"?R:-1})))}),o.addEventListener("pick",I=>{let R=b[I.detail];R.open=!0,R.scrollIntoView({block:"nearest"}),R.classList.add("lit"),setTimeout(()=>R.classList.remove("lit"),1300)});let y;return{profile(I,R){n=I,d=new URL("guia.html?instrument="+n+(R?"&family=planar":""),e).href,h.href=d+"#pdf",m(R),T=A=!1;for(let U of["diam","ratio","lengthMm"])w(U).hidden=R;w("width").querySelector("button").hidden=R;for(let U of["coupon","fit","auto","reviewLimits"])dt(U).hidden=R;dt("plates").hidden=!R},dimensions(I){if(A){let R=+dt("diam").value,U=(dt("lengthMm").value-.22*R)*100*I.length/(I[0].length*R*.68*.96);if(U<45||U>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");dt("ratio").value=U}},sync(I){D.forEach(R=>R()),dt("resolution").value==="native"&&(dt("mx").value=I.cols,dt("my").value=I.rows),dt("lengthMm").value=I.length.toFixed(5),dt("dimensions").textContent+=" \xB7 Paso "+I.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(I.pitch-I.width).toFixed(3)+" mm \xB7 Inclinaci\xF3n para la fecha "+(+dt("trim").value).toFixed(1).replace(".",",")+"\xB0"},busy(I,R=!0){l.querySelector("button").hidden=!R,clearInterval(y);let U=performance.now();l.hidden=!1;function O(){l.firstChild.textContent=I+" \xB7 "+((performance.now()-U)/1e3).toFixed(1)+" s"}O(),y=setInterval(O,200)},idle(){clearInterval(y),l.hidden=!0}}}if(dt("stage")&&dt("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0280",document.head.append(n);let e=dt("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}Ql("ring",new URL("/sunmagic/",location.href))}var Mo=Math.PI/180,{sin:Yr,cos:ta,tan:nM,atan2:Fg,asin:kg,max:iM,min:rM,abs:sM}=Math;function Og(n){let e=n/864e5-10957.5,t=280.46+.9856474*e,i=(357.528+.9856003*e)*Mo,r=(t+1.915*Yr(i)+.02*Yr(2*i))*Mo,s=(23.439-4e-7*e)*Mo,o=Fg(ta(s)*Yr(r),ta(r))/Mo;return{dec:kg(Yr(s)*Yr(r))/Mo,equation:4*(((t-o+180)%360+360)%360-180)}}var Bg=n=>Og(Date.parse(n+"T12:00Z")),Kt=n=>Bg(n).dec;function wo(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*ta(a)-.032077*Yr(a)-.014615*ta(2*a)-.040849*Yr(2*a)),l=new Date(o+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}function $r(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function ec(n,e,t){let i=(n.frames.length-1)/2,r=$r(e,i*t),s=n.frames.map((o,a)=>{let[c,l,u]=Xr(0,e,720+(a-i)*t,720,r).local;return u/l});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var zg={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Vg(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||zg[e]||""}var ah=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],lh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function ch({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,p=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",p),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function f([v,m,h,w]){if(h<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=v,e.value=(+h).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,l.replaceChildren();let M=Vg(v,m,+w);M&&(s.value=M),u.textContent=M?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",p(),a()}if(!o.options.length)for(let v of[...ah.map(m=>m[0]),"Personalizada"])o.add(new Option(v,v));o.value="Personalizada",o.onchange=v=>{v.stopPropagation();let m=ah[o.selectedIndex];m&&f(m)};function g(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=c.firstChild;d=v.lastChild,p(),v.onclick=m=>{let h=new DOMPoint(m.clientX,m.clientY).matrixTransform(v.getScreenCTM().inverse());f(["","",Math.max(-90,Math.min(90,90-h.y)),Math.max(-180,Math.min(180,h.x-180))])},i.oninput=()=>{let m=lh(i.value.trim());if(l.replaceChildren(),m.length<2)return;let h={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(M=>lh(M[0]).startsWith(m)||h[M[0]]?.startsWith(m)).slice(0,6)){let M=document.createElement("button");M.type="button",M.textContent=w[0]+" \xB7 "+w[1],M.onclick=()=>f(w),l.append(M)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{g(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return p}function tc(n,e,t,i=[]){let r=[],s=[],o=new Map,a=new Map;function c(f,g){let v=f+","+g;return o.has(v)||(o.set(v,r.length),r.push([f,g,0],[f,g,t])),o.get(v)}let l=n[e],u=(f,g)=>f-g,d=[...new Set([0,n.height,...l.flatMap(f=>[f.y,f.y+f.h]),...i])].sort(u),p=d.map(f=>[0,...l.filter(g=>g.y<=f&&g.y+g.h>=f).flatMap(g=>[g.x,g.x+g.w]),n.length].sort(u));for(let f=1;f<d.length;f++){let g=d[f-1],v=d[f],m=[0,...l.filter(h=>h.y<=g&&h.y+h.h>=v).flatMap(h=>[h.x,h.x+h.w]),n.length].sort(u);for(let h=0;h<m.length;h+=2){let w=m[h],M=m[h+1],A=E=>p[E].filter(D=>D>=w&&D<=M).map(D=>c(D,d[E])),T=[...A(f-1),...A(f).reverse()],S=c((w+M)/2,(g+v)/2);T.forEach((E,D)=>{let V=T[(D+1)%T.length];s.push([V,E,S],[E+1,V+1,S+1]),a.delete(V+","+E)||a.set(E+","+V,[E,V])})}}for(let[f,g]of a.values())s.push([f,g,g+1],[f,g+1,f+1]);return{vertices:r,faces:s}}function Ai({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,c]=s.map(f=>n[f]),l=a.map((f,g)=>f-o[g]),u=c.map((f,g)=>f-o[g]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],p=Math.hypot(...d);if(!p)throw Error("Tri\xE1ngulo degenerado");for(let f of[...d.map(g=>g/p),...o,...a,...c])i.setFloat32(r,f,!0),r+=4;r+=2}return t}function Zr({vertices:n,faces:e}){let t=[];function i(A){let T="#"+(t.length+1);return t.push(T+"="+A+";"),T}let r=n.map(A=>i("CARTESIAN_POINT('',("+A.map(T=>T.toFixed(8)).join(",")+"))")),s=e.map(A=>{let T=i("POLY_LOOP('',("+A.map(B=>r[B]).join(",")+"))"),S=i("FACE_OUTER_BOUND('',"+T+",.T.)"),[E,D,V]=A.map(B=>n[B]),b=D.map((B,$)=>B-E[$]),y=V.map((B,$)=>B-E[$]),I=[b[1]*y[2]-b[2]*y[1],b[2]*y[0]-b[0]*y[2],b[0]*y[1]-b[1]*y[0]],R=B=>i("DIRECTION('',("+B.map($=>($/Math.hypot(...B)).toFixed(10)).join(",")+"))"),U=i("AXIS2_PLACEMENT_3D('',"+r[A[0]]+","+R(I)+","+R(b)+")"),O=i("PLANE('',"+U+")");return i("FACE_SURFACE('',("+S+"),"+O+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),p=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+d+")"),f=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+f+")");let g=i("PRODUCT_CONTEXT('',"+f+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+g+"))"),m=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),h=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+f+",'design')"),w=i("PRODUCT_DEFINITION('','',"+m+","+h+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+p+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:Kr,cos:Qr,asin:na,atan2:Hg,hypot:nc,sqrt:Jr,abs:Bi,min:fi,max:pn,PI:ic}=Math,rc=ic/180,dh=80*rc,ws={wall:2.4,cover:1.4,lip:1},hh=([,n,e])=>Hg(e,n),ia=n=>na(pn(-1,fi(1,n)));function uh(n,e,t,i,r){let s=hh(e),o=e[0]/nc(e[1],e[2]),a=[t,t+r].map(g=>[g*Kr(n.lo-s),g*Kr(n.hi-s)]),c=pn(...a.map(g=>g[0])),l=fi(...a.map(g=>g[1])),u=l-c;if(Qr(n.phi-s)<Qr(dh)||pn(Bi(c),Bi(l))>=t)return{clear:0};let d=(g,v)=>.0047*(Jr(v*v-g*g)-Jr(t*t-g*g))/Jr(v*v-g*g),p=[],f=[];for(let g of[c,l])for(let v of[t+i,t+i+r]){p.push(s+ia(g/v)-d(g,v),s+ia(g/v)+d(g,v));for(let m of[t,t+r])f.push(o*(Jr(v*v-g*g)-Jr(m*m-g*g)))}for(let g of[c,l])for(let v of[t-ws.cover,t+i+r+ws.cover])p.push(s+ia(g/v));return{rail:pn(...p.map(Bi)),clear:pn(0,u)/fi(...a.map(g=>g[1]-g[0])),lo:fi(...p.slice(0,8)),hi:pn(...p.slice(0,8)),l:fi(...f),r:pn(...f)}}function Gg(n,e,t,i,r,s,o){let a=n.width/2,c=n.rows*o/2,l=c/Kr(s/2*rc),u=Array.from({length:n.rows},(g,v)=>{let m=(v-(n.rows-1)/2)*o,h={z:m,phi:na(m/l)},w=a;for(let M=0;M<4;M++){h.lo=na((m-w)/l),h.hi=na((m+w)/l);let A=e.vectors.map(S=>uh(h,S.local,l,t,i)).filter(S=>S.clear>0).sort((S,E)=>S.lo-E.lo),T=0;for(let S=1;S<A.length;S++){let[E,D]=[A[S-1],A[S]];(D.lo-E.lo)*(l+t)>n.width/2&&(T=pn(T,n.width/3-(D.lo-E.hi)*(l+t)))}if(T<1e-4||w<=a*.6)break;w=pn(a*.6,w-T/2*Qr(h.phi))}return h}),d=1/0,p=0,f=0;for(let[g,v]of u.entries()){v.beams=e.vectors.map((h,w)=>{let M=uh(v,h.local,l,t,i);return M.lost=M.clear<.5,M.lit=n.frames[w][g].some(Boolean),M});let m=v.beams.filter(h=>h.clear>0);if(v.from=fi(v.phi,...m.map(h=>h.lo)),v.to=pn(v.phi,...m.map(h=>h.hi)),f=pn(f,...m.map(h=>pn(Bi(h.l),Bi(h.r)))),p=pn(p,Bi(v.lo),Bi(v.hi),...m.map(h=>h.rail)),g){let h=u[g-1];d=fi(d,(v.from-h.to)*(l+t),(v.lo-h.hi)*l)}}return{R:l,rows:u,room:d,side:f,edge:p+(ws.lip+r)/l}}var ra=[90,80,70,60,50,40,30,20];function Wg(n,e,t,i,r){let s;for(let o of ra)try{let a=sc({...n,columns:n.columns.map(c=>({...c})),cells:n.cells.map(c=>({...c}))},e,t,i,r,o);if(o===ra.at(-1)||!a.missed.length)return Object.assign(n,a)}catch(a){s=a}throw s}function sc(n,e,t,i,r,s){if(s==="auto")return Wg(n,e,t,i,r);let o=+s,a=pn(.4,r),c=n.width/2;if(!(o>=10&&o<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,b]}of e.vectors)if(b<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let b of e.slots)if(Math.tan((b.duration||0)*ic/1440)*t>c)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let l=b=>Gg(n,e,t,i,a,o,b),u=n.width+a,d=u;for(;l(d).room<a;)if(u=d,d*=1.3,d*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(d>u)for(let b=0;b<24;b++){let y=(u+d)/2;l(y).room<a?u=y:d=y}let p=d,{R:f,rows:g,side:v,edge:m}=l(p);if(m>dh)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let h=2*(c+v)+a,w=n.cols*h+4,M={front:f+i/2,back:f+t+i/2},A={front:2*m*M.front,back:2*m*M.back},T=2*(f+t+i)*Kr(m);if(pn(w,...Object.values(A))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let S=[],E=[],D=new Map;Object.assign(n,{planar:!0,curved:!0,arc:o,bend:f,edge:m,rowsAt:g,fold:M,spans:A,axial:h,pitch:p,length:w,height:T,radius:T/2,slot:n.width,separation:t,thickness:i,front:S,back:E,merged:0,web:a});let V=(b,y,I,R,U)=>({x:y+w/2,y:(I+m)*M[b],w:R,h:(U-I)*M[b]});for(let b of n.cells){let y=Math.floor(b.id/n.cols),I=g[y],R=b.x=(b.col-(n.cols-1)/2)*h;if(b.z=I.z,b.phi=I.phi,b.y=f*(Qr(I.phi)-1),n.columns[b.col].x=R,b.windows=[],n.block!==b.id){for(let[U,O]of I.beams.entries()){if(!n.frames[U][y][b.col])continue;if(O.lost){D.set(U,(D.get(U)||0)+1);continue}let B=R+O.l-c,$=R+O.r+c,{lo:W,hi:ye}=O;for(let xe=0;xe<b.windows.length;){let ve=b.windows[xe];if(ve.l>$+1e-6||B>ve.r+1e-6||ve.lo>ye+1e-8||W>ve.hi+1e-8){xe++;continue}B=fi(B,ve.l),$=pn($,ve.r),W=fi(W,ve.lo),ye=pn(ye,ve.hi),b.windows.splice(xe,1),n.merged++,xe=0}b.windows.push({l:B,r:$,lo:W,hi:ye})}if(b.windows.length){S.push(V("front",R-c,I.lo,n.width,I.hi));for(let U of b.windows){E.push(V("back",U.l,U.lo,U.r-U.l,U.hi));for(let O of b.windows)U!==O&&(n.web=fi(n.web,nc(pn(0,U.l-O.r,O.l-U.r),pn(0,U.lo-O.hi,O.lo-U.hi)*(f+t))))}}}}if(n.reach=fi(...g.flatMap(b=>b.beams.filter(y=>y.lit).map(y=>y.clear))),n.missed=[...D].map(([b,y])=>({k:b,cells:y})).sort((b,y)=>b.k-y.k),!S.length)throw Error(D.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(E.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function fh(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,o=n.separation,a=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(pn(Bi(i),Bi(r))>c)return{open:!1,end:0};let u=hh(t),d=nc(t[1],t[2]),p=(l.lo+l.hi)/2,f=p+(l.hi-l.lo)/2*r/c;if(Qr(f-u)<=0)return{open:!1,end:0};let g=s*Kr(f-u),v=Jr(s*s-g*g),m=T=>{let S=Jr(T*T-g*g)-v;return{phi:u+ia(g/T),x:e.x+i+S*t[0]/d,end:S*t[1]/d}},h=m(s+a);if(h.phi<l.lo-1e-12||h.phi>l.hi+1e-12||Bi(h.x-e.x)>c)return{open:!1,end:0};let w=m(s+o),M=m(s+o+a),A=Math.round(w.x/n.axial+(n.cols-1)/2);if(A>=0&&A<n.cols){for(let T=0;T<n.rows;T++)if(!(w.phi<n.rowsAt[T].from-.2||w.phi>n.rowsAt[T].to+.2)){for(let S of n.cells[T*n.cols+A].windows)if([w,M].every(E=>E.x>=S.l-1e-9&&E.x<=S.r+1e-9&&E.phi>=S.lo-1e-12&&E.phi<=S.hi+1e-12))return{open:!0,end:M.end}}}return{open:!1,end:w.end}}var ph=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*rc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function mh(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,o=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,o*Qr(s)-n.bend,o*Kr(s)]}function gh(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,o=fi(ic/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:o,lo:r*Qr(o)-n.bend,hi:s-n.bend,half:s*Kr(o)}}function vh(n,e,t,i,r,s="flat",o="auto"){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return sc(n,e,t,i,r,o);let a=e.vectors.map(({local:[w,M,A]},T)=>{if(M<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[T].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[w/M,A/M]}),c=n.width/2,l=Math.max(.4,r),u=w=>2*(c+Math.max(...a.map(M=>Math.abs(M[w])))*(t+i))+l,d=u(0),p=u(1),f=n.rows*p+4,g=n.cols*d+4;if(Math.max(g,f)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let v=[],m=[];Object.assign(n,{planar:!0,axial:d,pitch:p,length:g,height:f,radius:f/2,slot:n.width,separation:t,thickness:i,front:v,back:m,merged:0,web:l});let h=(w,M,A,T)=>({x:w+g/2,y:M+f/2,w:A,h:T});for(let w of n.cells){let M=w.x=(w.col-(n.cols-1)/2)*d,A=w.z=(Math.floor(w.id/n.cols)-(n.rows-1)/2)*p;if(n.columns[w.col].x=M,w.windows=[],n.block===w.id)continue;let T=Math.floor(w.id/n.cols);for(let[S,[E,D]]of a.entries()){if(!n.frames[S][T][w.col])continue;let V=t+i/2,b=M+V*E-c-Math.abs(E)*i/2,y=M+V*E+c+Math.abs(E)*i/2,I=A+V*D-c-Math.abs(D)*i/2,R=A+V*D+c+Math.abs(D)*i/2;for(let U=0;U<w.windows.length;){let O=w.windows[U];if(O.l>y+1e-6||b>O.r+1e-6||O.lo>R+1e-6||I>O.hi+1e-6){U++;continue}b=Math.min(b,O.l),y=Math.max(y,O.r),I=Math.min(I,O.lo),R=Math.max(R,O.hi),w.windows.splice(U,1),n.merged++,U=0}w.windows.push({l:b,r:y,lo:I,hi:R})}if(w.windows.length){v.push(h(M-c,A-c,n.width,n.width));for(let S of w.windows){m.push(h(S.l,S.lo,S.r-S.l,S.hi-S.lo));for(let E of w.windows)S!==E&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,S.l-E.r,E.l-S.r),Math.max(0,S.lo-E.hi,E.lo-S.hi))))}}}if(!v.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(m.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function gr(n,e,t,i=0,r=0){if(!n.planar)return Zl(n,e,t,i,r);if(n.curved)return fh(n,e,t,i,r);let[s,o,a]=t,c=n.thickness,l=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,d=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*c),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let p=e.x+i+u*l,f=e.z+r+d*l,g=Math.round(p/n.axial+(n.cols-1)/2),v=Math.round(f/n.pitch+(n.rows-1)/2),m=g<0||g>=n.cols?[]:n.cells[v*n.cols+g]?.windows||[];for(let h of m)if(p>=h.l&&p<=h.r&&f>=h.lo&&f<=h.hi&&p+c*u>=h.l&&p+c*u<=h.r&&f+c*d>=h.lo&&f+c*d<=h.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function ri(n,e,t,i=!0){if(!n.planar)return eh(n,e,t,i);let r=jr(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],c=0,l=0,u=0,d=0,p=0;return{flux:n.cells.map(g=>{let v=0;if(e.alt>0)for(let h of r)for(let[w,M]of o)gr(n,g,h,w,M).open&&v++;let m=v/(r.length*o.length);return a[g.id]?(c++,l+=m,m<.25&&p++):(u=Math.max(u,m),m>=.25&&d++),m}),signal:l/(c||1),leak:u,ghosts:d,lost:p}}var xh=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function sa(n,e){if(!n.curved)return tc(n,e,n.thickness);let t=tc(xh(n,e),e,n.thickness,ph(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,o]=mh(n,e,i);return[o,s,r+n.length/2]})}}function oa(n,e){let t=xh(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g data-capa="corte" fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var Ve=n=>document.getElementById(n),_t=n=>Ve(n).value,cn=n=>+_t(n),So=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",pi=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',aa=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function la(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let c=(a-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([p,f])=>Math.hypot(c-p,l-f)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function yh(){let n=(e,t)=>Ve(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+pi("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+So("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+pi("mx","Columnas",24,2,128,1)+pi("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",So("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ve("trim").closest("label").insertAdjacentHTML("afterend",So("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details data-section="comparar"><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function _h(n,e){Ve("resolution").onchange=()=>{_t("resolution").includes("\xD7")&&([Ve("mx").value,Ve("my").value]=_t("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||_t("lockW")==="yes"||_t("resolution")!=="native"&&(Ve("width").value=Math.max(.05,Math.min(cn("width"),cn("diam")*.42/cn("my"))).toFixed(3))}for(let i of["mx","my"])Ve(i).onchange=()=>{Ve("resolution").value="Personalizada",t()};return Ve("trim").onchange=()=>Ve("tracking").value="manual",Ve("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=Ve("yearMap").getContext("2d"),c=_t("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=Kt(c+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),l.forEach((p,f)=>{let g=s(p,d),v=o(p,d),m=Yi(g,ri(i,g,v,!1),!0);a.fillStyle=g.alt<=0?"#445255":m==="clear"?"#56be94":m==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*f/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},Ve("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let c=0,l=0,u=Kt(_t("date")),d=i.seasonal?[720]:o;for(let f of d){let g=s(f,u),v=ri(i,g,a(f,u),!1);l+=v.signal-v.leak,c+=Yi(g,v,!0)==="clear"}let p=document.createElement("p");p.textContent=_t("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",Ve("compareRows").prepend(p),Ve("compareRows").children.length>2&&Ve("compareRows").lastChild.remove()},ch({root:Ve("city").closest("details"),lat:Ve("lat"),lon:Ve("lon"),name:Ve("locality"),elev:Ve("elev"),zone:Ve("zone"),select:Ve("city"),commit:()=>e(!1)}),()=>{Ve("lat").dispatchEvent(new Event("input")),Ve("programHint").textContent=_t("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var ma=$d(Ah(),1),vt=n=>document.getElementById(n),zi=n=>JSON.parse(JSON.stringify(n)),Eo=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),pa=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Ch=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function $i(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:pa(r.hour),delta:Kt(r.date)}})}let e=+n.n,t=pa(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Kt(n.date)}))}function ga(n,e){let t=$i(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):pa(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),o=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:$r(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:c,delta:l})=>Xr(e,l,c,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Rh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Ph(n,e){Qd(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Th=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Ih(n,e,t,i,r,s){let o=vt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Th([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Th([5,10,15,20,30,60].map(Y=>[Y,Y+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label class="stack">Tipograf\xEDa<select id="seqFont">${vt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((Y,K)=>'<button data-pen="'+K+'">'+Y+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((Y,K)=>'<option value="'+K+'">'+Y+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json" aria-label="Abrir secuencia JSON"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,p=[],f=new Set,g=60,v,m=[],h=[],w=1,M=!1,A="sunmagic.sequences",T=0,S="sunmagic.draft."+n;function E(Y){vt("pending").textContent=Y}function D(){M=!0;try{sessionStorage.setItem(S,JSON.stringify(l))}catch{}E("Cambios pendientes de aplicar")}function V(){for(let[K,X]of Object.entries(c))vt(K).value=l[X];let Y=l.kind==="point";vt("seriesFields").hidden=Y,vt("points").hidden=vt("addPoint").hidden=!Y,vt("contentKind").closest("label").hidden=Y,vt("preset").closest("label").hidden=l.type!=="clock",vt("points").replaceChildren(),Y&&l.points.forEach((K,X)=>{let re=document.createElement("div");re.className="eventRow",re.innerHTML='<button title="Seleccionar">'+(X+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ue,he,_e]=re.querySelectorAll("button");ue.onclick=()=>I(X),re.querySelectorAll("input").forEach((fe,Ae)=>{let Le=["date","hour","duration"][Ae];fe.value=K[Le],fe.onchange=()=>{K[Le]=Ae===2?+fe.value:fe.value,u=X,D(),R()}});function oe(fe){if(!fe&&l.points.length===1||fe===2&&l.points.length>=97)return;let Ae=l.points.map((H,ct)=>l.texts?.[ct]);Ae.splice(X,1,...Array(fe).fill(Ae[X])),l.texts=Object.fromEntries(Ae.map((H,ct)=>[ct,H]).filter(H=>H[1]));let Le=l.points.map((H,ct)=>l.art[ct]||p[ct]);Le.splice(X,1,...Array(fe).fill(Le[X])),l.points.splice(X,1,...Array.from({length:fe},()=>zi(K))),l.art=Object.fromEntries(Le.map((H,ct)=>[ct,H]).filter(H=>H[1])),D(),V(),R()}he.onclick=()=>oe(2),_e.onclick=()=>oe(0),vt("points").append(re)}),Y&&vt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b(Y,K){let X=Y.getContext("2d");X.fillStyle="#101b20",X.fillRect(0,0,Y.width,Y.height),X.fillStyle="#f1c783";let re=Y.width/K[0].length,ue=Y.height/K.length;K.forEach((he,_e)=>he.forEach((oe,fe)=>{X.fillStyle=oe?"#f1c783":"#213537",X.fillRect(re*fe,ue*_e,re*.92,ue*.92)}))}function y(){if(!p.length)return;let Y=p[u],K=$i(l)[u];b(vt("frame"),Y),vt("frameLabel").textContent=u+1+" / "+p.length+" \xB7 "+K.date+" \xB7 "+Eo(K.t)+" \xB7 "+Y[0].length+" \xD7 "+Y.length+" \xB7 Declinaci\xF3n de dise\xF1o "+K.delta.toFixed(2)+"\xB0",[...vt("timeline").children].forEach((X,re)=>{if(X.setAttribute("aria-pressed",re===u||f.has(re)),re===u){b(X.firstChild,Y);let ue=vt("timeline");ue.scrollLeft+=X.getBoundingClientRect().left-ue.getBoundingClientRect().left-(ue.clientWidth-X.offsetWidth)/2}})}function I(Y,K=!0){p.length&&(u=(Y+p.length)%p.length,y(),K&&i($i(l)[u]))}function R(){try{let{slots:Y,vectors:K}=ga(l,+vt("lat").value);p=e(l),u=Math.min(u,p.length-1),vt("rangeInfo").textContent=Eo(Y[0].t)+" \u2013 "+Eo(Y[Y.length-1].t)+" \xB7 "+Y.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),K.some(X=>X.alt<=0)&&(vt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&Y.some((X,re)=>Y.slice(0,re).some(ue=>Math.hypot(X.delta-ue.delta,(X.t-ue.t)/4)<.53))&&(vt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),vt("timeline").replaceChildren(),p.forEach((X,re)=>{let ue=document.createElement("button"),he=document.createElement("canvas");he.width=100,he.height=64,b(he,X),ue.append(he,Eo(Y[re].t)),ue.onclick=_e=>{_e.ctrlKey||_e.shiftKey||_e.metaKey?f.has(re)?f.delete(re):f.add(re):f.clear(),I(re)},vt("timeline").append(ue)}),y()}catch(Y){p=[],E(Y.message)}}function U(Y,K=!1){if(O(),l=zi(Y),M=!1,m=[],h=[],f.clear(),u=0,K||sessionStorage.removeItem(S),K)try{let X=sessionStorage.getItem(S);X&&(l=JSON.parse(X),M=!0)}catch{}V(),E(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),R()}a.addEventListener("change",Y=>Y.stopPropagation());for(let[Y,K]of Object.entries(c))vt(Y).onchange=()=>{if(l[K]=["step","n"].includes(K)?+vt(Y).value:vt(Y).value,K==="font")try{let X={...l.art};for(let[re,ue]of Object.entries(l.texts||{}))X[re]=s(ue,l.font);l.art=X}catch(X){E(X.message);return}["step","center","n","kind","type"].includes(K)&&(l.preset="custom"),K==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),K==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=zi(p)),l.type="custom"),D(),V(),R()};vt("addPoint").onclick=()=>{if(l.points.length>=97)return;let Y=l.points[l.points.length-1];l.points.push({...Y,hour:Eo((pa(Y.hour)+20)%1440)}),u=l.points.length-1,D(),V(),R()},vt("prev").onclick=()=>I(u-1),vt("next").onclick=()=>I(u+1);function O(){clearInterval(d),d=null,vt("previewPlay").textContent="\u25B6 Vista previa"}vt("previewPlay").onclick=()=>{if(d)return O();d=setInterval(()=>I(u+1,!1),420),vt("previewPlay").textContent="\u2161 Pausa"};for(let Y of["grow","shrink"])vt(Y).onclick=()=>{vt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+(Y==="grow"?14:-14))))+"px")};function B(){m.push(zi([l.art,l.texts||{}])),m.length>24&&m.shift(),h=[]}let $=vt("frame"),W=vt("paintTools");$.onkeydown=Y=>{Y.key==="Enter"&&(W.hidden=!1)},$.onpointerdown=Y=>{if(!p.length)return;if(O(),W.hidden){W.hidden=!1;return}$.setPointerCapture(Y.pointerId),B(),l.texts&&delete l.texts[u];let K=l.art[u]=zi(p[u]);p[u]=K;let X=re=>{let ue=$.getBoundingClientRect(),he=Math.floor(K[0].length*(re.clientX-ue.left)/ue.width),_e=Math.floor(K.length*(re.clientY-ue.top)/ue.height);K[_e]?.[he]!=null&&(K[_e][he]=w,y(),D())};$.onpointermove=X,$.onlostpointercapture=()=>$.onpointermove=null,X(Y)},W.onclick=Y=>{if(!Y.target.dataset.pen||!p.length)return;let K=+Y.target.dataset.pen;if(K<2){w=1-K;for(let X of W.children)X.setAttribute("aria-pressed",X===Y.target);return}if(K===8){W.hidden=!0;return}if(K===4){v=zi(p[u]);return}if(K===6||K===7){let X=K===6?m:h,re=K===6?h:m;if(!X.length)return;re.push(zi([l.art,l.texts||{}])),[l.art,l.texts]=X.pop()}else{B();for(let X of new Set([u,...f]))p[X]&&(l.texts&&delete l.texts[X],l.art[X]=K===5&&v?zi(v):p[X].map(re=>re.map(ue=>K===2?1-ue:K===3?0:ue)))}D(),R()};function ye(Y,K){!p.length||!Y.length||(B(),Y.slice(0,p.length-u).forEach((X,re)=>{l.art[u+re]=X,l.texts??(l.texts={}),K?l.texts[u+re]=K[re]:delete l.texts[u+re]}),D(),R(),Y.length>p.length-u&&E("Se insertaron "+(p.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}vt("putText").onclick=()=>{try{let Y=vt("caption").value.split(`
`);ye(Y.map(K=>s(K,l.font)),Y)}catch(Y){E(Y.message)}},vt("examples").onchange=Y=>{if(!Y.target.value)return;let K=+Y.target.value;K>=10?(vt("caption").value=aa[K-10],vt("putText").click()):ye(Array.from({length:K<5?p.length-u:1},(X,re)=>la(K<5?"video":"picture",K%5,re/Math.max(1,p.length-u-1)))),Y.target.value=""},vt("importMedia").onchange=async Y=>{let K=T,X=[...Y.target.files];Y.target.value="";let re=document.createElement("canvas"),ue=re.getContext("2d",{willReadFrequently:!0}),he=[];if(!p.length)return;re.width=p[0][0].length,re.height=p[0].length;function _e(fe){if(K!==T)throw Error();ue.fillStyle="#000",ue.fillRect(0,0,re.width,re.height),ue.drawImage(fe,0,0,re.width,re.height);let Ae=ue.getImageData(0,0,re.width,re.height).data;he.push(p[0].map((Le,H)=>Le.map((ct,ut)=>{let ht=4*(ut+H*re.width);return+(Ae[ht]*.3+Ae[ht+1]*.59+Ae[ht+2]*.11>127)})))}let oe=p.length-u;try{E("Leyendo archivos\u2026");for(let fe of X){if(he.length>=oe)break;if(fe.type==="image/gif"){let Ae=(0,ma.parseGIF)(await fe.arrayBuffer()),Le=document.createElement("canvas"),H=Le.getContext("2d");if(Le.width=Ae.lsd.width,Le.height=Ae.lsd.height,Le.width*Le.height*Ae.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let ct of(0,ma.decompressFrames)(Ae,!0)){let{left:ut,top:ht,width:we,height:Ge}=ct.dims,Re=document.createElement("canvas");Re.width=we,Re.height=Ge,Re.getContext("2d").putImageData(new ImageData(ct.patch,we,Ge),0,0);let P=ct.disposalType===3?H.getImageData(0,0,Le.width,Le.height):null;if(H.drawImage(Re,ut,ht),_e(Le),he.length>=oe)break;ct.disposalType===2&&H.clearRect(ut,ht,we,Ge),P&&H.putImageData(P,0,0)}}else if(fe.type.startsWith("video")){let Ae=document.createElement("video"),Le=URL.createObjectURL(fe);try{await new Promise((ct,ut)=>{Ae.onloadeddata=ct,Ae.onerror=ut,Ae.src=Le});let H=oe-he.length;for(let ct=0;ct<H;ct++)await new Promise((ut,ht)=>{Ae.onseeked=ut,Ae.onerror=ht,Ae.currentTime=Ae.duration*(ct+.5)/H}),_e(Ae)}finally{URL.revokeObjectURL(Le)}}else{let Ae=await createImageBitmap(fe);_e(Ae),Ae.close()}}K===T&&ye(he)}catch(fe){K===T&&E(fe.message||"No se pudo leer el archivo.")}};function xe(Y){if($i(Y),!["series","point"].includes(Y.kind)||!["clock","custom"].includes(Y.type)||!Array.isArray(Y.points)||!Y.points.length||Y.points.length>97)throw Error();if(e(Y),!Array.isArray(Y.points)||!Y.art||!Array.isArray(Y.base)||!Y.base.length)throw Error("Formato incompatible");U(Y),D()}function ve(){let Y=JSON.parse(localStorage.getItem(A)||"[]");return vt("stored").replaceChildren(),Y.forEach((K,X)=>{let re=document.createElement("button");re.textContent=K.name,re.onclick=()=>xe(K.data),vt("stored").append(re)}),Y}vt("storeSeq").onclick=()=>{let Y=prompt("Nombre de la secuencia");if(Y)try{localStorage.setItem(A,JSON.stringify([{name:Y,data:l},...ve().filter(K=>K.name!==Y)])),ve()}catch{E("Sin espacio. Exporta el JSON.")}},vt("downloadSeq").onclick=()=>{let Y=document.createElement("a");Y.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),Y.download="secuencia-solar.json",Y.click(),setTimeout(()=>URL.revokeObjectURL(Y.href),3e3)},vt("loadSeq").onchange=async Y=>{try{xe(JSON.parse(await Y.target.files[0].text()))}catch{E("Secuencia incompatible.")}Y.target.value=""};try{ve()}catch{}return vt("discard").onclick=()=>{O(),sessionStorage.removeItem(S),U(r())},vt("generate").onclick=async()=>{O();let Y=T;try{$i(l);let K=JSON.stringify(l);E("Calculando geometr\xEDa\u2026");let X=await t(zi(l));if(Y!==T)return;X&&JSON.stringify(l)===K?(M=!1,sessionStorage.removeItem(S),E("Modelo actualizado.")):E("Revisa los cambios pendientes.")}catch(K){E(K.message)}},{recover:U,refresh:R,pause:O,loadDraft:xe,snapshot(){return $i(l),e(l),zi(l)},profile(Y){T++,O(),S="sunmagic.draft."+Y,v=null,W.hidden=!0}}}var Ss=n=>Yi({alt:1},n,!0)==="clear";function Lh(n,e,t,i,r,s,o){let a=.68/n,c=a*.96*i/100;if(r>0){let l=Math.max((r+.05)/a,(r+.05)/c);if(e=Math.max(e,o?(t+r)/a:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Dh(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*o,p=40+Math.floor(u/n.cols)*a;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,p,o*.92,a*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,p,o*.92,a*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/o),p=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/a);if(d<0||p<0||d>=n.cols||p>=n.rows)return;let f=document.getElementById("col");f.value=d+1,document.getElementById("row").value=p+1,f.closest("details").open=!0,i(),f.scrollIntoView({block:"center"})}}function Nh(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small><div id="handoverBox"><label>Paso entre horas<select id="handover"><option value="full">Apagado completo</option><option value="partial">Apagado parcial</option><option value="continuous">Continuo</option></select></label><small id="handoverNote"></small></div>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div></div>'),n("viewport").prepend(n("scene"),n("unfold"));for(let o of["plus","minus","reset"])n("lens").append(n(o));SunIdentity.dock(n("views"),n("viewport")),n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var _0=0,Uh=1,b0=2;var Vf=1,M0=2,tr=3,Rr=0,Vn=1,Nn=2,Tr=0,zs=1,Fh=2,kh=3,Oh=4,w0=5,as=100,S0=101,E0=102,A0=103,T0=104,C0=200,R0=201,P0=202,I0=203,Hc=204,Gc=205,L0=206,D0=207,N0=208,U0=209,F0=210,k0=211,O0=212,B0=213,z0=214,Wc=0,qc=1,Xc=2,Ws=3,jc=4,Yc=5,$c=6,Zc=7,Hf=0,V0=1,H0=2,Cr=0,G0=1,W0=2,q0=3,sd=4,X0=5,j0=6,Y0=7;var Gf=300,qs=301,Xs=302,Jc=303,Kc=304,vl=306,Qc=1e3,rr=1001,eu=1002,gi=1003,$0=1004;var va=1005;var Pi=1006,lc=1007;var cs=1008;var ar=1009,Wf=1010,qf=1011,Fo=1012,od=1013,us=1014,sr=1015,Wo=1016,ad=1017,ld=1018,js=1020,Xf=35902,jf=1021,Yf=1022,Ii=1023,$f=1024,Zf=1025,Vs=1026,Ys=1027,Jf=1028,cd=1029,Kf=1030,ud=1031;var dd=1033,Ha=33776,Ga=33777,Wa=33778,qa=33779,tu=35840,nu=35841,iu=35842,ru=35843,su=36196,ou=37492,au=37496,lu=37808,cu=37809,uu=37810,du=37811,hu=37812,fu=37813,pu=37814,mu=37815,gu=37816,vu=37817,xu=37818,yu=37819,_u=37820,bu=37821,Xa=36492,Mu=36494,wu=36495,Qf=36283,Su=36284,Eu=36285,Au=36286;var Ya=2300,Tu=2301,cc=2302,Bh=2400,zh=2401,Vh=2402;var Z0=3200,J0=3201;var ep=0,K0=1,Ar="",ai="srgb",Nr="srgb-linear",hd="display-p3",xl="display-p3-linear",$a="linear",Qt="srgb",Za="rec709",Ja="p3";var Es=7680;var Hh=519,Q0=512,ev=513,tv=514,tp=515,nv=516,iv=517,rv=518,sv=519,Gh=35044;var Wh="300 es",or=2e3,Ka=2001,Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,Cu=180/Math.PI;function qo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Xn(n,e,t){return Math.max(e,Math.min(t,n))}function ov(n,e){return(n%e+e)%e}function dc(n,e,t){return(1-t)*n+t*e}function Ao(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],p=i[2],f=i[5],g=i[8],v=r[0],m=r[3],h=r[6],w=r[1],M=r[4],A=r[7],T=r[2],S=r[5],E=r[8];return s[0]=o*v+a*w+c*T,s[3]=o*m+a*M+c*S,s[6]=o*h+a*A+c*E,s[1]=l*v+u*w+d*T,s[4]=l*m+u*M+d*S,s[7]=l*h+u*A+d*E,s[2]=p*v+f*w+g*T,s[5]=p*m+f*M+g*S,s[8]=p*h+f*A+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,p=a*c-u*s,f=l*s-o*c,g=t*d+i*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*l-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=p*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hc.makeScale(e,t)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new Ct;function np(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function av(){let n=Qa("canvas");return n.style.display="block",n}var qh={};function ja(n){n in qh||(qh[n]=!0,console.warn(n))}function lv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function cv(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function uv(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Xh=new Ct().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jh=new Ct().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),To={[Nr]:{transfer:$a,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ai]:{transfer:Qt,primaries:Za,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[xl]:{transfer:$a,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(jh),fromReference:n=>n.applyMatrix3(Xh)},[hd]:{transfer:Qt,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(jh),fromReference:n=>n.applyMatrix3(Xh).convertLinearToSRGB()}},dv=new Set([Nr,xl]),Wt={enabled:!0,_workingColorSpace:Nr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!dv.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=To[e].toReference,r=To[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return To[n].primaries},getTransfer:function(n){return n===Ar?$a:To[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(To[e].luminanceCoefficients)}};function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,Ru=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=Qa("canvas")),As.width=e.width,As.height=e.height;let i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hs(t[i]/255)*255):t[i]=Hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hv=0,el=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=qo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pc(r[o].image)):s.push(pc(r[o]))}else s=pc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ru.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fv=0,li=class n extends Pr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=rr,r=rr,s=Pi,o=cs,a=Ii,c=ar,l=n.DEFAULT_ANISOTROPY,u=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=qo(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qc:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case eu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qc:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case eu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Gf;li.DEFAULT_ANISOTROPY=1;var jt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,A=(f+1)/2,T=(h+1)/2,S=(u+p)/4,E=(d+v)/4,D=(g+m)/4;return M>A&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=E/i):A>T?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=S/r,s=D/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=E/s,r=D/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-v)/w,this.z=(p-u)/w,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pu=class extends Pr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new li(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new el(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class extends Pu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tl=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Iu=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],p=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==p||l!==f||u!==g){let m=1-a,h=c*p+l*f+u*g+d*v,w=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){let T=Math.sqrt(M),S=Math.atan2(T,h*w);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let A=a*w;if(c=c*m+p*A,l=l*m+f*A,u=u*m+g*A,d=d*m+v*A,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],p=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*f-l*p,e[t+1]=c*g+u*p+l*d-a*f,e[t+2]=l*g+u*f+a*p-c*d,e[t+3]=u*g-a*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),p=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"YZX":this._x=p*u*d+l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d-p*f*g;break;case"XZY":this._x=p*u*d-l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],p=i+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new Z,Yh=new Ir,vi=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),ya.subVectors(this.max,Co),Ts.subVectors(e.a,Co),Cs.subVectors(e.b,Co),Rs.subVectors(e.c,Co),_r.subVectors(Cs,Ts),br.subVectors(Rs,Cs),es.subVectors(Ts,Rs);let t=[0,-_r.z,_r.y,0,-br.z,br.y,0,-es.z,es.y,_r.z,0,-_r.x,br.z,0,-br.x,es.z,0,-es.x,-_r.y,_r.x,0,-br.y,br.x,0,-es.y,es.x,0];return!gc(t,Ts,Cs,Rs,ya)||(t=[1,0,0,0,1,0,0,0,1],!gc(t,Ts,Cs,Rs,ya))?!1:(_a.crossVectors(_r,br),t=[_a.x,_a.y,_a.z],gc(t,Ts,Cs,Rs,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ti=new Z,xa=new vi,Ts=new Z,Cs=new Z,Rs=new Z,_r=new Z,br=new Z,es=new Z,Co=new Z,ya=new Z,_a=new Z,ts=new Z;function gc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ts.fromArray(n,s);let a=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var pv=new vi,Ro=new Z,vc=new Z,$s=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ro,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(vc)),this.expandByPoint(Ro.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new Z,xc=new Z,ba=new Z,Mr=new Z,yc=new Z,Ma=new Z,_c=new Z,ko=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xc.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(xc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=Mr.dot(this.direction),c=-Mr.dot(ba),l=Mr.lengthSq(),u=Math.abs(1-o*o),d,p,f,g;if(u>0)if(d=o*c-a,p=o*a-c,g=s*u,d>=0)if(p>=-g)if(p<=g){let v=1/u;d*=v,p*=v,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(xc).addScaledVector(ba,p),f}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,r,s){yc.subVectors(t,e),Ma.subVectors(i,e),_c.crossVectors(yc,Ma);let o=this.direction.dot(_c),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mr.subVectors(this.origin,e);let c=a*this.direction.dot(Ma.crossVectors(Mr,Ma));if(c<0)return null;let l=a*this.direction.dot(yc.cross(Mr));if(l<0||c+l>o)return null;let u=-a*Mr.dot(_c);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(e,t,i,r,s,o,a,c,l,u,d,p,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,p,f,g,v,m)}set(e,t,i,r,s,o,a,c,l,u,d,p,f,g,v,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=p,h[3]=f,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ps.setFromMatrixColumn(e,0).length(),s=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=p-v*l,t[9]=-a*c,t[2]=v-p*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,f=c*d,g=l*u,v=l*d;t[0]=p+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,f=c*d,g=l*u,v=l*d;t[0]=p-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,f=o*d,g=a*u,v=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=p*l+v,t[1]=c*d,t[5]=v*l+p,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-p*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=p-v*d}else if(e.order==="XZY"){let p=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=p*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mv,e,gv)}lookAt(e,t,i){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),wr.crossVectors(i,si),wr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),wr.crossVectors(i,si)),wr.normalize(),wa.crossVectors(si,wr),r[0]=wr.x,r[4]=wa.x,r[8]=si.x,r[1]=wr.y,r[5]=wa.y,r[9]=si.y,r[2]=wr.z,r[6]=wa.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],h=i[14],w=i[3],M=i[7],A=i[11],T=i[15],S=r[0],E=r[4],D=r[8],V=r[12],b=r[1],y=r[5],I=r[9],R=r[13],U=r[2],O=r[6],B=r[10],$=r[14],W=r[3],ye=r[7],xe=r[11],ve=r[15];return s[0]=o*S+a*b+c*U+l*W,s[4]=o*E+a*y+c*O+l*ye,s[8]=o*D+a*I+c*B+l*xe,s[12]=o*V+a*R+c*$+l*ve,s[1]=u*S+d*b+p*U+f*W,s[5]=u*E+d*y+p*O+f*ye,s[9]=u*D+d*I+p*B+f*xe,s[13]=u*V+d*R+p*$+f*ve,s[2]=g*S+v*b+m*U+h*W,s[6]=g*E+v*y+m*O+h*ye,s[10]=g*D+v*I+m*B+h*xe,s[14]=g*V+v*R+m*$+h*ve,s[3]=w*S+M*b+A*U+T*W,s[7]=w*E+M*y+A*O+T*ye,s[11]=w*D+M*I+A*B+T*xe,s[15]=w*V+M*R+A*$+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],p=e[10],f=e[14],g=e[3],v=e[7],m=e[11],h=e[15];return g*(+s*c*d-r*l*d-s*a*p+i*l*p+r*a*f-i*c*f)+v*(+t*c*f-t*l*p+s*o*p-r*o*f+r*l*u-s*c*u)+m*(+t*l*d-t*a*f-s*o*d+i*o*f+s*a*u-i*l*u)+h*(-r*a*u-t*c*d+t*a*p+r*o*d-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],p=e[10],f=e[11],g=e[12],v=e[13],m=e[14],h=e[15],w=d*m*l-v*p*l+v*c*f-a*m*f-d*c*h+a*p*h,M=g*p*l-u*m*l-g*c*f+o*m*f+u*c*h-o*p*h,A=u*v*l-g*d*l+g*a*f-o*v*f-u*a*h+o*d*h,T=g*d*c-u*v*c-g*a*p+o*v*p+u*a*m-o*d*m,S=t*w+i*M+r*A+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=w*E,e[1]=(v*p*s-d*m*s-v*r*f+i*m*f+d*r*h-i*p*h)*E,e[2]=(a*m*s-v*c*s+v*r*l-i*m*l-a*r*h+i*c*h)*E,e[3]=(d*c*s-a*p*s-d*r*l+i*p*l+a*r*f-i*c*f)*E,e[4]=M*E,e[5]=(u*m*s-g*p*s+g*r*f-t*m*f-u*r*h+t*p*h)*E,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*h-t*c*h)*E,e[7]=(o*p*s-u*c*s+u*r*l-t*p*l-o*r*f+t*c*f)*E,e[8]=A*E,e[9]=(g*d*s-u*v*s-g*i*f+t*v*f+u*i*h-t*d*h)*E,e[10]=(o*v*s-g*a*s+g*i*l-t*v*l-o*i*h+t*a*h)*E,e[11]=(u*a*s-o*d*s-u*i*l+t*d*l+o*i*f-t*a*f)*E,e[12]=T*E,e[13]=(u*v*r-g*d*r+g*i*p-t*v*p-u*i*m+t*d*m)*E,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*m-t*a*m)*E,e[15]=(o*d*r-u*a*r+u*i*c-t*d*c-o*i*p+t*a*p)*E,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,p=s*l,f=s*u,g=s*d,v=o*u,m=o*d,h=a*d,w=c*l,M=c*u,A=c*d,T=i.x,S=i.y,E=i.z;return r[0]=(1-(v+h))*T,r[1]=(f+A)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(f-A)*S,r[5]=(1-(p+h))*S,r[6]=(m+w)*S,r[7]=0,r[8]=(g+M)*E,r[9]=(m-w)*E,r[10]=(1-(p+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ps.set(r[0],r[1],r[2]).length(),o=Ps.set(r[4],r[5],r[6]).length(),a=Ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ci.copy(this);let l=1/s,u=1/o,d=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,t.setFromRotationMatrix(Ci),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=or){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),f,g;if(a===or)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ka)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=or){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(o-s),p=(t+e)*l,f=(i+r)*u,g,v;if(a===or)g=(o+s)*d,v=-2*d;else if(a===Ka)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ps=new Z,Ci=new Jt,mv=new Z(0,0,0),gv=new Z(1,1,1),wr=new Z,wa=new Z,si=new Z,$h=new Jt,Zh=new Ir,Gi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vv=0,Jh=new Z,Is=new Ir,Ki=new Jt,Sa=new Z,Po=new Z,xv=new Z,yv=new Ir,Kh=new Z(1,0,0),Qh=new Z(0,1,0),ef=new Z(0,0,1),tf={type:"added"},_v={type:"removed"},Ls={type:"childadded",child:null},bc={type:"childremoved",child:null},Hn=class n extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Z,t=new Gi,i=new Ir,r=new Z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ct}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Kh,e)}rotateY(e){return this.rotateOnAxis(Qh,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kh,e)}translateY(e){return this.translateOnAxis(Qh,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sa.copy(e):Sa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Po,Sa,this.up):Ki.lookAt(Sa,Po,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(Ki),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_v),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Hn.DEFAULT_UP=new Z(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new Z,Qi=new Z,Mc=new Z,er=new Z,Ds=new Z,Ns=new Z,nf=new Z,wc=new Z,Sc=new Z,Ec=new Z,Ac=new jt,Tc=new jt,Cc=new jt,ir=class n{constructor(e=new Z,t=new Z,i=new Z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ri.subVectors(e,t),r.cross(Ri);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ri.subVectors(r,t),Qi.subVectors(i,t),Mc.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(Qi),c=Ri.dot(Mc),l=Qi.dot(Qi),u=Qi.dot(Mc),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let p=1/d,f=(l*c-a*u)*p,g=(o*u-a*c)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,er.x),c.addScaledVector(o,er.y),c.addScaledVector(a,er.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ac.setScalar(0),Tc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ac,s.x),o.addScaledVector(Tc,s.y),o.addScaledVector(Cc,s.z),o}static isFrontFacing(e,t,i,r){return Ri.subVectors(i,t),Qi.subVectors(e,t),Ri.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ri.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ds.subVectors(r,i),Ns.subVectors(s,i),wc.subVectors(e,i);let c=Ds.dot(wc),l=Ns.dot(wc);if(c<=0&&l<=0)return t.copy(i);Sc.subVectors(e,r);let u=Ds.dot(Sc),d=Ns.dot(Sc);if(u>=0&&d<=u)return t.copy(r);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ds,o);Ec.subVectors(e,s);let f=Ds.dot(Ec),g=Ns.dot(Ec);if(g>=0&&f<=g)return t.copy(s);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ns,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return nf.subVectors(s,r),a=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(nf,a);let h=1/(m+v+p);return o=v*h,a=p*h,t.copy(i).addScaledVector(Ds,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Rc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var wt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Wt.workingColorSpace){if(e=ov(e,1),t=Xn(t,0,1),i=Xn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rc(o,s,e+1/3),this.g=Rc(o,s,e),this.b=Rc(o,s,e-1/3)}return Wt.toWorkingColorSpace(this,r),this}setStyle(e,t=ai){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){let i=ip[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=fc(e.r),this.g=fc(e.g),this.b=fc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return Wt.fromWorkingColorSpace(zn.copy(this),e),Math.round(Xn(zn.r*255,0,255))*65536+Math.round(Xn(zn.g*255,0,255))*256+Math.round(Xn(zn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(zn.copy(this),t);let i=zn.r,r=zn.g,s=zn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=ai){Wt.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,r=zn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Ea);let i=dc(Sr.h,Ea.h,t),r=dc(Sr.s,Ea.s,t),s=dc(Sr.l,Ea.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new wt;wt.NAMES=ip;var bv=0,Lr=class extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=qo(),this.name="",this.type="Material",this.blending=zs,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hc&&(i.blendSrc=this.blendSrc),this.blendDst!==Gc&&(i.blendDst=this.blendDst),this.blendEquation!==as&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ci=class extends Lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gn=new Z,Aa=new Nt,Mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gh,this.updateRanges=[],this.gpuType=sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ao(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ao(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ao(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ao(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ao(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),r=Qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),i=Qn(i,this.array),r=Qn(r,this.array),s=Qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gh&&(e.usage=this.usage),e}};var nl=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var il=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var un=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Mv=0,mi=new Jt,Pc=new Hn,Us=new Z,oi=new vi,Io=new vi,Tn=new Z,Un=class n extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=qo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?il:nl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new un(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(oi.min,Io.min),oi.expandByPoint(Tn),Tn.addVectors(oi.max,Io.max),oi.expandByPoint(Tn)):(oi.expandByPoint(Io.min),oi.expandByPoint(Io.max))}oi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Tn.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(e,l),Tn.add(Us)),r=Math.max(r,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new Z,c[D]=new Z;let l=new Z,u=new Z,d=new Z,p=new Nt,f=new Nt,g=new Nt,v=new Z,m=new Z;function h(D,V,b){l.fromBufferAttribute(i,D),u.fromBufferAttribute(i,V),d.fromBufferAttribute(i,b),p.fromBufferAttribute(s,D),f.fromBufferAttribute(s,V),g.fromBufferAttribute(s,b),u.sub(l),d.sub(l),f.sub(p),g.sub(p);let y=1/(f.x*g.y-g.x*f.y);isFinite(y)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(y),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(y),a[D].add(v),a[V].add(v),a[b].add(v),c[D].add(m),c[V].add(m),c[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,V=w.length;D<V;++D){let b=w[D],y=b.start,I=b.count;for(let R=y,U=y+I;R<U;R+=3)h(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new Z,A=new Z,T=new Z,S=new Z;function E(D){T.fromBufferAttribute(r,D),S.copy(T);let V=a[D];M.copy(V),M.sub(T.multiplyScalar(T.dot(V))).normalize(),A.crossVectors(S,V);let y=A.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,y)}for(let D=0,V=w.length;D<V;++D){let b=w[D],y=b.start,I=b.count;for(let R=y,U=y+I;R<U;R+=3)E(e.getX(R+0)),E(e.getX(R+1)),E(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let r=new Z,s=new Z,o=new Z,a=new Z,c=new Z,l=new Z,u=new Z,d=new Z;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,p=new l.constructor(c.length*u),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let h=0;h<u;h++)p[g++]=l[f++]}return new Mn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let p=l[u],f=e(p,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new Jt,ns=new ko,Ta=new $s,sf=new Z,Ca=new Z,Ra=new Z,Pa=new Z,Ic=new Z,Ia=new Z,of=new Z,La=new Z,qt=class extends Hn{constructor(e=new Un,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ia.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Ic.fromBufferAttribute(d,e),o?Ia.addScaledVector(Ic,u):Ia.addScaledVector(Ic.sub(t),u))}t.add(Ia)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(Ta.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ta,sf)===null||ns.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(rf.copy(s).invert(),ns.copy(e.ray).applyMatrix4(rf),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],h=o[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let A=w,T=M;A<T;A+=3){let S=a.getX(A),E=a.getX(A+1),D=a.getX(A+2);r=Da(this,h,e,i,l,u,d,S,E,D),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){let w=a.getX(m),M=a.getX(m+1),A=a.getX(m+2);r=Da(this,o,e,i,l,u,d,w,M,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],h=o[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let A=w,T=M;A<T;A+=3){let S=A,E=A+1,D=A+2;r=Da(this,h,e,i,l,u,d,S,E,D),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){let w=m,M=m+1,A=m+2;r=Da(this,o,e,i,l,u,d,w,M,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function wv(n,e,t,i,r,s,o,a){let c;if(e.side===Vn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Rr,a),c===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(La);return l<t.near||l>t.far?null:{distance:l,point:La.clone(),object:n}}function Da(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Ca),n.getVertexPosition(c,Ra),n.getVertexPosition(l,Pa);let u=wv(n,e,t,i,Ca,Ra,Pa,of);if(u){let d=new Z;ir.getBarycoord(of,Ca,Ra,Pa,d),r&&(u.uv=ir.getInterpolatedAttribute(r,a,c,l,d,new Nt)),s&&(u.uv1=ir.getInterpolatedAttribute(s,a,c,l,d,new Nt)),o&&(u.normal=ir.getInterpolatedAttribute(o,a,c,l,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new Z,materialIndex:0};ir.getNormal(Ca,Ra,Pa,p.normal),u.face=p,u.barycoord=d}return u}var ds=class n extends Un{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],p=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new un(l,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(d,2));function g(v,m,h,w,M,A,T,S,E,D,V){let b=A/E,y=T/D,I=A/2,R=T/2,U=S/2,O=E+1,B=D+1,$=0,W=0,ye=new Z;for(let xe=0;xe<B;xe++){let ve=xe*y-R;for(let Y=0;Y<O;Y++){let K=Y*b-I;ye[v]=K*w,ye[m]=ve*M,ye[h]=U,l.push(ye.x,ye.y,ye.z),ye[v]=0,ye[m]=0,ye[h]=S>0?1:-1,u.push(ye.x,ye.y,ye.z),d.push(Y/E),d.push(1-xe/D),$+=1}}for(let xe=0;xe<D;xe++)for(let ve=0;ve<E;ve++){let Y=p+ve+O*xe,K=p+ve+O*(xe+1),X=p+(ve+1)+O*(xe+1),re=p+(ve+1)+O*xe;c.push(Y,K,re),c.push(K,X,re),W+=6}a.addGroup(f,W,V),f+=W,p+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let r in i)e[r]=i[r]}return e}function Sv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var Ev={clone:Zs,merge:qn},Av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends Lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Av,this.fragmentShader=Tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Sv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rl=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=or}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Er=new Z,af=new Nt,lf=new Nt,ei=class extends rl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cu*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,af,lf),t.subVectors(lf,af)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fs=-90,ks=1,Lu=class extends Hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ei(Fs,ks,e,t);r.layers=this.layers,this.add(r);let s=new ei(Fs,ks,e,t);s.layers=this.layers,this.add(s);let o=new ei(Fs,ks,e,t);o.layers=this.layers,this.add(o);let a=new ei(Fs,ks,e,t);a.layers=this.layers,this.add(a);let c=new ei(Fs,ks,e,t);c.layers=this.layers,this.add(c);let l=new ei(Fs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===or)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sl=class extends li{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:qs,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Du=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ds(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:Tr});s.uniforms.tEquirect.value=t;let o=new qt(r,s),a=t.minFilter;return t.minFilter===cs&&(t.minFilter=Pi),new Lu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Lc=new Z,Cv=new Z,Rv=new Ct,nr=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Lc.subVectors(i,t).cross(Cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rv.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new $s,Na=new Z,Bo=class{constructor(e=new nr,t=new nr,i=new nr,r=new nr,s=new nr,o=new nr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=or){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],p=r[7],f=r[8],g=r[9],v=r[10],m=r[11],h=r[12],w=r[13],M=r[14],A=r[15];if(i[0].setComponents(c-s,p-l,m-f,A-h).normalize(),i[1].setComponents(c+s,p+l,m+f,A+h).normalize(),i[2].setComponents(c+o,p+u,m+g,A+w).normalize(),i[3].setComponents(c-o,p-u,m-g,A-w).normalize(),i[4].setComponents(c-a,p-d,m-v,A-M).normalize(),t===or)i[5].setComponents(c+a,p+d,m+v,A+M).normalize();else if(t===Ka)i[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Na.x=r.normal.x>0?e.max.x:e.min.x,Na.y=r.normal.y>0?e.max.y:e.min.y,Na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Pv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){let g=d[p],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,d[p]=v)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Js=class n extends Un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,p=t/c,f=[],g=[],v=[],m=[];for(let h=0;h<u;h++){let w=h*p-o;for(let M=0;M<l;M++){let A=M*d-s;g.push(A,-w,0),v.push(0,0,1),m.push(M/a),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<a;w++){let M=w+l*h,A=w+l*(h+1),T=w+1+l*(h+1),S=w+1+l*h;f.push(M,A,S),f.push(A,T,S)}this.setIndex(f),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bv=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",lx=`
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
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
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
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Rx=`struct PhysicalMaterial {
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
}`,Px=`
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,my=`float getShadowMask() {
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
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iy=`uniform sampler2D t2D;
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,ky=`#if DEPTH_PACKING == 3200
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
}`,Oy=`#define DISTANCE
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
}`,By=`#define DISTANCE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`uniform float scale;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Xy=`#define LAMBERT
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
}`,jy=`#define LAMBERT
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
}`,Yy=`#define MATCAP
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
}`,$y=`#define MATCAP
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
}`,Zy=`#define NORMAL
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
}`,Jy=`#define NORMAL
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
}`,Ky=`#define PHONG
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
}`,Qy=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,r_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Iv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Nv,alphatest_fragment:Uv,alphatest_pars_fragment:Fv,aomap_fragment:kv,aomap_pars_fragment:Ov,batching_pars_vertex:Bv,batching_vertex:zv,begin_vertex:Vv,beginnormal_vertex:Hv,bsdfs:Gv,iridescence_fragment:Wv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:jv,clipping_planes_pars_vertex:Yv,clipping_planes_vertex:$v,color_fragment:Zv,color_pars_fragment:Jv,color_pars_vertex:Kv,color_vertex:Qv,common:ex,cube_uv_reflection_fragment:tx,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:rx,emissivemap_fragment:sx,emissivemap_pars_fragment:ox,colorspace_fragment:ax,colorspace_pars_fragment:lx,envmap_fragment:cx,envmap_common_pars_fragment:ux,envmap_pars_fragment:dx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:wx,envmap_vertex:fx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:vx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:yx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:bx,lights_pars_begin:Mx,lights_toon_fragment:Sx,lights_toon_pars_fragment:Ex,lights_phong_fragment:Ax,lights_phong_pars_fragment:Tx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Rx,lights_fragment_begin:Px,lights_fragment_maps:Ix,lights_fragment_end:Lx,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Fx,map_fragment:kx,map_pars_fragment:Ox,map_particle_fragment:Bx,map_particle_pars_fragment:zx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Gx,morphcolor_vertex:Wx,morphnormal_vertex:qx,morphtarget_pars_vertex:Xx,morphtarget_vertex:jx,normal_fragment_begin:Yx,normal_fragment_maps:$x,normal_pars_fragment:Zx,normal_pars_vertex:Jx,normal_vertex:Kx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ty,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:ry,packing:sy,premultiplied_alpha_fragment:oy,project_vertex:ay,dithering_fragment:ly,dithering_pars_fragment:cy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:dy,shadowmap_pars_fragment:hy,shadowmap_pars_vertex:fy,shadowmap_vertex:py,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:vy,skinning_vertex:xy,skinnormal_vertex:yy,specularmap_fragment:_y,specularmap_pars_fragment:by,tonemapping_fragment:My,tonemapping_pars_fragment:wy,transmission_fragment:Sy,transmission_pars_fragment:Ey,uv_pars_fragment:Ay,uv_pars_vertex:Ty,uv_vertex:Cy,worldpos_vertex:Ry,background_vert:Py,background_frag:Iy,backgroundCube_vert:Ly,backgroundCube_frag:Dy,cube_vert:Ny,cube_frag:Uy,depth_vert:Fy,depth_frag:ky,distanceRGBA_vert:Oy,distanceRGBA_frag:By,equirect_vert:zy,equirect_frag:Vy,linedashed_vert:Hy,linedashed_frag:Gy,meshbasic_vert:Wy,meshbasic_frag:qy,meshlambert_vert:Xy,meshlambert_frag:jy,meshmatcap_vert:Yy,meshmatcap_frag:$y,meshnormal_vert:Zy,meshnormal_frag:Jy,meshphong_vert:Ky,meshphong_frag:Qy,meshphysical_vert:e_,meshphysical_frag:t_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:r_,points_frag:s_,shadow_vert:o_,shadow_frag:a_,sprite_vert:l_,sprite_frag:c_},qe={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Vi={basic:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new wt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:qn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:qn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:qn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new wt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:qn([qe.points,qe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:qn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:qn([qe.common,qe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:qn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:qn([qe.sprite,qe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:qn([qe.common,qe.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:qn([qe.lights,qe.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Vi.physical={uniforms:qn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ua={r:0,b:0,g:0},rs=new Gi,u_=new Jt;function d_(n,e,t,i,r,s,o){let a=new wt(0),c=s===!0?0:1,l,u,d=null,p=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1,A=g(w);A===null?h(a,c):A&&A.isColor&&(h(A,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){let A=g(M);A&&(A.isCubeTexture||A.mapping===vl)?(u===void 0&&(u=new qt(new ds(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:Zs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),rs.copy(M.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(rs)),u.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Qt,(d!==A||p!==A.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=A,p=A.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new qt(new Js(2,2),new Wi({name:"BackgroundMaterial",uniforms:Zs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Qt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||p!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=A,p=A.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,M){w.getRGB(Ua,rp(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(a,c)},render:v,addToRenderList:m}}function h_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(b,y,I,R,U){let O=!1,B=d(R,I,y);s!==B&&(s=B,l(s.object)),O=f(b,R,I,U),O&&g(b,R,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,A(b,y,I,R),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,y,I){let R=I.wireframe===!0,U=i[b.id];U===void 0&&(U={},i[b.id]=U);let O=U[y.id];O===void 0&&(O={},U[y.id]=O);let B=O[R];return B===void 0&&(B=p(c()),O[R]=B),B}function p(b){let y=[],I=[],R=[];for(let U=0;U<t;U++)y[U]=0,I[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:I,attributeDivisors:R,object:b,attributes:{},index:null}}function f(b,y,I,R){let U=s.attributes,O=y.attributes,B=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let xe=U[W],ve=O[W];if(ve===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),xe===void 0||xe.attribute!==ve||ve&&xe.data!==ve.data)return!0;B++}return s.attributesNum!==B||s.index!==R}function g(b,y,I,R){let U={},O=y.attributes,B=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let xe=O[W];xe===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor));let ve={};ve.attribute=xe,xe&&xe.data&&(ve.data=xe.data),U[W]=ve,B++}s.attributes=U,s.attributesNum=B,s.index=R}function v(){let b=s.newAttributes;for(let y=0,I=b.length;y<I;y++)b[y]=0}function m(b){h(b,0)}function h(b,y){let I=s.newAttributes,R=s.enabledAttributes,U=s.attributeDivisors;I[b]=1,R[b]===0&&(n.enableVertexAttribArray(b),R[b]=1),U[b]!==y&&(n.vertexAttribDivisor(b,y),U[b]=y)}function w(){let b=s.newAttributes,y=s.enabledAttributes;for(let I=0,R=y.length;I<R;I++)y[I]!==b[I]&&(n.disableVertexAttribArray(I),y[I]=0)}function M(b,y,I,R,U,O,B){B===!0?n.vertexAttribIPointer(b,y,I,U,O):n.vertexAttribPointer(b,y,I,R,U,O)}function A(b,y,I,R){v();let U=R.attributes,O=I.getAttributes(),B=y.defaultAttributeValues;for(let $ in O){let W=O[$];if(W.location>=0){let ye=U[$];if(ye===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),ye!==void 0){let xe=ye.normalized,ve=ye.itemSize,Y=e.get(ye);if(Y===void 0)continue;let K=Y.buffer,X=Y.type,re=Y.bytesPerElement,ue=X===n.INT||X===n.UNSIGNED_INT||ye.gpuType===od;if(ye.isInterleavedBufferAttribute){let he=ye.data,_e=he.stride,oe=ye.offset;if(he.isInstancedInterleavedBuffer){for(let fe=0;fe<W.locationSize;fe++)h(W.location+fe,he.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let fe=0;fe<W.locationSize;fe++)M(W.location+fe,ve/W.locationSize,X,xe,_e*re,(oe+ve/W.locationSize*fe)*re,ue)}else{if(ye.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)h(W.location+he,ye.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let he=0;he<W.locationSize;he++)m(W.location+he);n.bindBuffer(n.ARRAY_BUFFER,K);for(let he=0;he<W.locationSize;he++)M(W.location+he,ve/W.locationSize,X,xe,ve*re,ve/W.locationSize*he*re,ue)}}else if(B!==void 0){let xe=B[$];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(W.location,xe);break;case 3:n.vertexAttrib3fv(W.location,xe);break;case 4:n.vertexAttrib4fv(W.location,xe);break;default:n.vertexAttrib1fv(W.location,xe)}}}}w()}function T(){D();for(let b in i){let y=i[b];for(let I in y){let R=y[I];for(let U in R)u(R[U].object),delete R[U];delete y[I]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let y=i[b.id];for(let I in y){let R=y[I];for(let U in R)u(R[U].object),delete R[U];delete y[I]}delete i[b.id]}function E(b){for(let y in i){let I=i[y];if(I[b.id]===void 0)continue;let R=I[b.id];for(let U in R)u(R[U].object),delete R[U];delete I[b.id]}}function D(){V(),o=!0,s!==r&&(s=r,l(s.object))}function V(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:V,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function f_(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,p){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];for(let v=0;v<p.length;v++)t.update(g,i,p[v])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function p_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let D=E===Wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ar&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==sr&&!D)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){let E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:A,vertexTextures:T,maxSamples:S}}function m_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new nr,a=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||i!==0||r;return r=p,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let w=s?0:i,M=w*4,A=h.clippingState||null;c.value=A,A=u(g,p,M,f);for(let T=0;T!==M;++T)A[T]=t[T];h.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let h=f+v*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let M=0,A=f;M!==v;++M,A+=4)o.copy(d[M]).applyMatrix4(w,a),o.normal.toArray(m,A),m[A+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function g_(n){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=qs:a===Kc&&(o.mapping=Xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===Kc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Du(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ks=class extends rl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bs=4,cf=[.125,.215,.35,.446,.526,.582],ls=20,Dc=new Ks,uf=new wt,Nc=null,Uc=0,Fc=0,kc=!1,os=(1+Math.sqrt(5))/2,Os=1/os,df=[new Z(-os,Os,0),new Z(os,Os,0),new Z(-Os,0,os),new Z(Os,0,os),new Z(0,os,-Os),new Z(0,os,Os),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Uc,Fc),this._renderer.xr.enabled=kc,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:Wo,format:Ii,colorSpace:Nr,depthBuffer:!1},r=hf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v_(s)),this._blurMaterial=x_(s,e,t)}return r}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,i,r){let a=new ei(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(uf),u.toneMapping=Cr,u.autoClear=!1;let f=new ci({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),g=new qt(new ds,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(uf),v=!0);for(let h=0;h<6;h++){let w=h%3;w===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):w===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));let M=this._cubeSize;Fa(r,w*M,h>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===qs||e.mapping===Xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Fa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Dc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=df[(r-s-1)%df.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new qt(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ls-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):ls;m>ls&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let h=[],w=0;for(let E=0;E<ls;++E){let D=E/v,V=Math.exp(-D*D/2);h.push(V),E===0?w+=V:E<m&&(w+=2*V)}for(let E=0;E<h.length;E++)h[E]=h[E]/w;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-i;let A=this._sizeLods[r],T=3*A*(r>M-Bs?r-M+Bs:0),S=4*(this._cubeSize-A);Fa(t,T,S,3*A,2*A),c.setRenderTarget(t),c.render(d,Dc)}};function v_(n){let e=[],t=[],i=[],r=n,s=n-Bs+1+cf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Bs?c=cf[o-n+Bs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,m=2,h=1,w=new Float32Array(v*g*f),M=new Float32Array(m*g*f),A=new Float32Array(h*g*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,D=S>2?0:-1,V=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];w.set(V,v*g*S),M.set(p,m*g*S);let b=[S,S,S,S,S,S];A.set(b,h*g*S)}let T=new Un;T.setAttribute("position",new Mn(w,v)),T.setAttribute("uv",new Mn(M,m)),T.setAttribute("faceIndex",new Mn(A,h)),e.push(T),r>Bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hf(n,e,t){let i=new lr(n,e,t);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function x_(n,e,t){let i=new Float32Array(ls),r=new Z(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fd(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function ff(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function pf(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function fd(){return`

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
	`}function y_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jc||c===Kc,u=c===qs||c===Xs;if(l||u){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Qs(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Qs(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function __(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ja("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function b_(n,e,t,i){let r={},s=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);for(let g in p.morphAttributes){let v=p.morphAttributes[g];for(let m=0,h=v.length;m<h;m++)e.remove(v[m])}p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(e.remove(f),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let g in p)e.update(p[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let v=f[g];for(let m=0,h=v.length;m<h;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(d){let p=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let w=f.array;v=f.version;for(let M=0,A=w.length;M<A;M+=3){let T=w[M+0],S=w[M+1],E=w[M+2];p.push(T,S,S,E,E,T)}}else if(g!==void 0){let w=g.array;v=g.version;for(let M=0,A=w.length/3-1;M<A;M+=3){let T=M+0,S=M+1,E=M+2;p.push(T,S,S,E,E,T)}}else return;let m=new(np(p)?il:nl)(p,1);m.version=v;let h=s.get(d);h&&e.remove(h),s.set(d,m)}function u(d){let p=s.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function M_(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,f){n.drawElements(i,f,s,p*o),t.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,p*o,g),t.update(f,i,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];t.update(m,i,1)}function d(p,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)l(p[h]/o,f[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,p,0,v,0,g);let h=0;for(let w=0;w<g;w++)h+=f[w];for(let w=0;w<v.length;w++)t.update(h,i,v[w])}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function w_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function S_(n,e,t){let i=new WeakMap,r=new jt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let V=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",V)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let A=a.attributes.position.count*M,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let S=new Float32Array(A*T*4*d),E=new tl(S,A,T,d);E.type=sr,E.needsUpdate=!0;let D=M*4;for(let b=0;b<d;b++){let y=m[b],I=h[b],R=w[b],U=A*T*4*b;for(let O=0;O<y.count;O++){let B=O*D;f===!0&&(r.fromBufferAttribute(y,O),S[U+B+0]=r.x,S[U+B+1]=r.y,S[U+B+2]=r.z,S[U+B+3]=0),g===!0&&(r.fromBufferAttribute(I,O),S[U+B+4]=r.x,S[U+B+5]=r.y,S[U+B+6]=r.z,S[U+B+7]=0),v===!0&&(r.fromBufferAttribute(R,O),S[U+B+8]=r.x,S[U+B+9]=r.y,S[U+B+10]=r.z,S[U+B+11]=R.itemSize===4?r.w:1)}}p={count:d,texture:E,size:new Nt(A,T)},i.set(a,p),a.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function E_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return d}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var ol=class extends li{constructor(e,t,i,r,s,o,a,c,l,u=Vs){if(u!==Vs&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Vs&&(i=us),i===void 0&&u===Ys&&(i=js),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gi,this.minFilter=c!==void 0?c:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},op=new li,mf=new ol(1,1),ap=new tl,lp=new Iu,cp=new sl,gf=[],vf=[],xf=new Float32Array(16),yf=new Float32Array(9),_f=new Float32Array(4);function io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=gf[r];if(s===void 0&&(s=new Float32Array(r),gf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function wn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yl(n,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function P_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,i))return;_f.set(i),n.uniformMatrix2fv(this.addr,!1,_f),Sn(t,i)}}function I_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,i))return;yf.set(i),n.uniformMatrix3fv(this.addr,!1,yf),Sn(t,i)}}function L_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),Sn(t,i)}}function D_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function k_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function V_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=tp,s=mf):s=op,t.setTexture2D(e||s,r)}function H_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||lp,r)}function G_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||cp,r)}function W_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ap,r)}function q_(n){switch(n){case 5126:return A_;case 35664:return T_;case 35665:return C_;case 35666:return R_;case 35674:return P_;case 35675:return I_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return k_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}function X_(n,e){n.uniform1fv(this.addr,e)}function j_(n,e){let t=io(e,this.size,2);n.uniform2fv(this.addr,t)}function Y_(n,e){let t=io(e,this.size,3);n.uniform3fv(this.addr,t)}function $_(n,e){let t=io(e,this.size,4);n.uniform4fv(this.addr,t)}function Z_(n,e){let t=io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function J_(n,e){let t=io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function K_(n,e){let t=io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q_(n,e){n.uniform1iv(this.addr,e)}function e1(n,e){n.uniform2iv(this.addr,e)}function t1(n,e){n.uniform3iv(this.addr,e)}function n1(n,e){n.uniform4iv(this.addr,e)}function i1(n,e){n.uniform1uiv(this.addr,e)}function r1(n,e){n.uniform2uiv(this.addr,e)}function s1(n,e){n.uniform3uiv(this.addr,e)}function o1(n,e){n.uniform4uiv(this.addr,e)}function a1(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||op,s[o])}function l1(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||lp,s[o])}function c1(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||cp,s[o])}function u1(n,e,t){let i=this.cache,r=e.length,s=yl(t,r);wn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ap,s[o])}function d1(n){switch(n){case 5126:return X_;case 35664:return j_;case 35665:return Y_;case 35666:return $_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return Q_;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return r1;case 36295:return s1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}var Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q_(t.type)}},Uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d1(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function bf(n,e){n.seq.push(e),n.map[e.id]=e}function h1(n,e,t){let i=n.name,r=i.length;for(Oc.lastIndex=0;;){let s=Oc.exec(i),o=Oc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){bf(t,l===void 0?new Nu(a,n,e):new Uu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Fu(a),bf(t,d)),t=d}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);h1(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Mf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var f1=37297,p1=0;function m1(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function g1(n){let e=Wt.getPrimaries(Wt.workingColorSpace),t=Wt.getPrimaries(n),i;switch(e===t?i="":e===Ja&&t===Za?i="LinearDisplayP3ToLinearSRGB":e===Za&&t===Ja&&(i="LinearSRGBToLinearDisplayP3"),n){case Nr:case xl:return[i,"LinearTransferOETF"];case ai:case hd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function wf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+m1(n.getShaderSource(e),o)}else return r}function v1(n,e){let t=g1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function x1(n,e){let t;switch(e){case G0:t="Linear";break;case W0:t="Reinhard";break;case q0:t="Cineon";break;case sd:t="ACESFilmic";break;case j0:t="AgX";break;case Y0:t="Neutral";break;case X0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ka=new Z;function y1(){Wt.getLuminanceCoefficients(ka);let n=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function b1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function M1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function No(n){return n!==""}function Sf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ef(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(w1,E1)}var S1=new Map;function E1(n,e){let t=Tt[e];if(t===void 0){let i=S1.get(e);if(i!==void 0)t=Tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ku(t)}var A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(n){return n.replace(A1,T1)}function T1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function C1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===M0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===tr&&(e="SHADOWMAP_TYPE_VSM"),e}function R1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case Xs:e="ENVMAP_TYPE_CUBE";break;case vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function I1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hf:e="ENVMAP_BLENDING_MULTIPLY";break;case V0:e="ENVMAP_BLENDING_MIX";break;case H0:e="ENVMAP_BLENDING_ADD";break}return e}function L1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function D1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=C1(t),l=R1(t),u=P1(t),d=I1(t),p=L1(t),f=_1(t),g=b1(s),v=r.createProgram(),m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),h.length>0&&(h+=`
`)):(m=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),h=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Cr?x1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,v1("linearToOutputTexel",t.outputColorSpace),y1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),o=ku(o),o=Sf(o,t),o=Ef(o,t),a=ku(a),a=Sf(a,t),a=Ef(a,t),o=Af(o),a=Af(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let M=w+m+o,A=w+h+a,T=Mf(r,r.VERTEX_SHADER,M),S=Mf(r,r.FRAGMENT_SHADER,A);r.attachShader(v,T),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(y){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(v).trim(),R=r.getShaderInfoLog(T).trim(),U=r.getShaderInfoLog(S).trim(),O=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,S);else{let $=wf(r,T,"vertex"),W=wf(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+I+`
`+$+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(R===""||U==="")&&(B=!1);B&&(y.diagnostics={runnable:O,programLog:I,vertexShader:{log:R,prefix:m},fragmentShader:{log:U,prefix:h}})}r.deleteShader(T),r.deleteShader(S),D=new Gs(r,v),V=M1(r,v)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let V;this.getAttributes=function(){return V===void 0&&E(this),V};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,f1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}var N1=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bu(e),t.set(e,i)),i}},Bu=class{constructor(e){this.id=N1++,this.code=e,this.usedTimes=0}};function U1(n,e,t,i,r,s,o){let a=new Oo,c=new Ou,l=new Set,u=[],d=r.logarithmicDepthBuffer,p=r.reverseDepthBuffer,f=r.vertexTextures,g=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function h(b,y,I,R,U){let O=R.fog,B=U.geometry,$=b.isMeshStandardMaterial?R.environment:null,W=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),ye=W&&W.mapping===vl?W.image.height:null,xe=v[b.type];b.precision!==null&&(g=r.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let ve=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Y=ve!==void 0?ve.length:0,K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let X,re,ue,he;if(xe){let Dt=Vi[xe];X=Dt.vertexShader,re=Dt.fragmentShader}else X=b.vertexShader,re=b.fragmentShader,c.update(b),ue=c.getVertexShaderID(b),he=c.getFragmentShaderID(b);let _e=n.getRenderTarget(),oe=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,Ae=!!b.map,Le=!!b.matcap,H=!!W,ct=!!b.aoMap,ut=!!b.lightMap,ht=!!b.bumpMap,we=!!b.normalMap,Ge=!!b.displacementMap,Re=!!b.emissiveMap,P=!!b.metalnessMap,C=!!b.roughnessMap,J=b.anisotropy>0,se=b.clearcoat>0,be=b.dispersion>0,ge=b.iridescence>0,Ue=b.sheen>0,Oe=b.transmission>0,Be=J&&!!b.anisotropyMap,st=se&&!!b.clearcoatMap,Te=se&&!!b.clearcoatNormalMap,He=se&&!!b.clearcoatRoughnessMap,ot=ge&&!!b.iridescenceMap,$e=ge&&!!b.iridescenceThicknessMap,Ne=Ue&&!!b.sheenColorMap,pt=Ue&&!!b.sheenRoughnessMap,We=!!b.specularMap,Rt=!!b.specularColorMap,q=!!b.specularIntensityMap,Xe=Oe&&!!b.transmissionMap,ce=Oe&&!!b.thicknessMap,Se=!!b.gradientMap,ae=!!b.alphaMap,Me=b.alphaTest>0,Fe=!!b.alphaHash,it=!!b.extensions,xt=Cr;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(xt=n.toneMapping);let Ke={shaderID:xe,shaderType:b.type,shaderName:b.name,vertexShader:X,fragmentShader:re,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:fe,batchingColor:fe&&U._colorsTexture!==null,instancing:oe,instancingColor:oe&&U.instanceColor!==null,instancingMorph:oe&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Nr,alphaToCoverage:!!b.alphaToCoverage,map:Ae,matcap:Le,envMap:H,envMapMode:H&&W.mapping,envMapCubeUVHeight:ye,aoMap:ct,lightMap:ut,bumpMap:ht,normalMap:we,displacementMap:f&&Ge,emissiveMap:Re,normalMapObjectSpace:we&&b.normalMapType===K0,normalMapTangentSpace:we&&b.normalMapType===ep,metalnessMap:P,roughnessMap:C,anisotropy:J,anisotropyMap:Be,clearcoat:se,clearcoatMap:st,clearcoatNormalMap:Te,clearcoatRoughnessMap:He,dispersion:be,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:$e,sheen:Ue,sheenColorMap:Ne,sheenRoughnessMap:pt,specularMap:We,specularColorMap:Rt,specularIntensityMap:q,transmission:Oe,transmissionMap:Xe,thicknessMap:ce,gradientMap:Se,opaque:b.transparent===!1&&b.blending===zs&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:Me,alphaHash:Fe,combine:b.combine,mapUv:Ae&&m(b.map.channel),aoMapUv:ct&&m(b.aoMap.channel),lightMapUv:ut&&m(b.lightMap.channel),bumpMapUv:ht&&m(b.bumpMap.channel),normalMapUv:we&&m(b.normalMap.channel),displacementMapUv:Ge&&m(b.displacementMap.channel),emissiveMapUv:Re&&m(b.emissiveMap.channel),metalnessMapUv:P&&m(b.metalnessMap.channel),roughnessMapUv:C&&m(b.roughnessMap.channel),anisotropyMapUv:Be&&m(b.anisotropyMap.channel),clearcoatMapUv:st&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:Te&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&m(b.sheenRoughnessMap.channel),specularMapUv:We&&m(b.specularMap.channel),specularColorMapUv:Rt&&m(b.specularColorMap.channel),specularIntensityMapUv:q&&m(b.specularIntensityMap.channel),transmissionMapUv:Xe&&m(b.transmissionMap.channel),thicknessMapUv:ce&&m(b.thicknessMap.channel),alphaMapUv:ae&&m(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(we||J),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ae||ae),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:p,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ae&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Nn,flipSided:b.side===Vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:it&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&b.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function w(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(y,b),A(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function A(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.alphaToCoverage&&a.enable(20),b.push(a.mask)}function T(b){let y=v[b.type],I;if(y){let R=Vi[y];I=Ev.clone(R.uniforms)}else I=b.uniforms;return I}function S(b,y){let I;for(let R=0,U=u.length;R<U;R++){let O=u[R];if(O.cacheKey===y){I=O,++I.usedTimes;break}}return I===void 0&&(I=new D1(n,y,b,s),u.push(I)),I}function E(b){if(--b.usedTimes===0){let y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function D(b){c.remove(b)}function V(){c.dispose()}return{getParameters:h,getProgramCacheKey:w,getUniforms:T,acquireProgram:S,releaseProgram:E,releaseShaderCache:D,programs:u,dispose:V}}function F1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function k1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Cf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,p,f,g,v,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=m),e++,h}function a(d,p,f,g,v,m){let h=o(d,p,f,g,v,m);f.transmission>0?i.push(h):f.transparent===!0?r.push(h):t.push(h)}function c(d,p,f,g,v,m){let h=o(d,p,f,g,v,m);f.transmission>0?i.unshift(h):f.transparent===!0?r.unshift(h):t.unshift(h)}function l(d,p){t.length>1&&t.sort(d||k1),i.length>1&&i.sort(p||Cf),r.length>1&&r.sort(p||Cf)}function u(){for(let d=e,p=n.length;d<p;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function O1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Rf,n.set(i,[o])):r>=s.length?(o=new Rf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function B1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new wt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function z1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var V1=0;function H1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G1(n){let e=new B1,t=z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Z);let r=new Z,s=new Jt,o=new Jt;function a(l){let u=0,d=0,p=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let f=0,g=0,v=0,m=0,h=0,w=0,M=0,A=0,T=0,S=0,E=0;l.sort(H1);for(let V=0,b=l.length;V<b;V++){let y=l[V],I=y.color,R=y.intensity,U=y.distance,O=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)u+=I.r*R,d+=I.g*R,p+=I.b*R;else if(y.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(y.sh.coefficients[B],R);E++}else if(y.isDirectionalLight){let B=e.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let $=y.shadow,W=t.get(y);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=y.shadow.matrix,w++}i.directional[f]=B,f++}else if(y.isSpotLight){let B=e.get(y);B.position.setFromMatrixPosition(y.matrixWorld),B.color.copy(I).multiplyScalar(R),B.distance=U,B.coneCos=Math.cos(y.angle),B.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),B.decay=y.decay,i.spot[v]=B;let $=y.shadow;if(y.map&&(i.spotLightMap[T]=y.map,T++,$.updateMatrices(y),y.castShadow&&S++),i.spotLightMatrix[v]=$.matrix,y.castShadow){let W=t.get(y);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=O,A++}v++}else if(y.isRectAreaLight){let B=e.get(y);B.color.copy(I).multiplyScalar(R),B.halfWidth.set(y.width*.5,0,0),B.halfHeight.set(0,y.height*.5,0),i.rectArea[m]=B,m++}else if(y.isPointLight){let B=e.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),B.distance=y.distance,B.decay=y.decay,y.castShadow){let $=y.shadow,W=t.get(y);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=y.shadow.matrix,M++}i.point[g]=B,g++}else if(y.isHemisphereLight){let B=e.get(y);B.skyColor.copy(y.color).multiplyScalar(R),B.groundColor.copy(y.groundColor).multiplyScalar(R),i.hemi[h]=B,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==h||D.numDirectionalShadows!==w||D.numPointShadows!==M||D.numSpotShadows!==A||D.numSpotMaps!==T||D.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=A+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=h,D.numDirectionalShadows=w,D.numPointShadows=M,D.numSpotShadows=A,D.numSpotMaps=T,D.numLightProbes=E,i.version=V1++)}function c(l,u){let d=0,p=0,f=0,g=0,v=0,m=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let M=l[h];if(M.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let A=i.rectArea[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let A=i.hemi[v];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Pf(n){let e=new G1(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function W1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Pf(n),e.set(r,[a])):s>=o.length?(a=new Pf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var zu=class extends Lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vu=class extends Lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function j1(n,e,t){let i=new Bo,r=new Nt,s=new Nt,o=new jt,a=new zu({depthPacking:J0}),c=new Vu,l={},u=t.maxTextureSize,d={[Rr]:Vn,[Vn]:Rr,[Nn]:Nn},p=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:q1,fragmentShader:X1}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Un;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vf;let h=this.type;this.render=function(S,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let V=n.getRenderTarget(),b=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Tr),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=h!==tr&&this.type===tr,U=h===tr&&this.type!==tr;for(let O=0,B=S.length;O<B;O++){let $=S[O],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ye=W.getFrameExtents();if(r.multiply(ye),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,W.mapSize.y=s.y)),W.map===null||R===!0||U===!0){let ve=this.type!==tr?{minFilter:gi,magFilter:gi}:{};W.map!==null&&W.map.dispose(),W.map=new lr(r.x,r.y,ve),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let xe=W.getViewportCount();for(let ve=0;ve<xe;ve++){let Y=W.getViewport(ve);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),I.viewport(o),W.updateMatrices($,ve),i=W.getFrustum(),A(E,D,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===tr&&w(W,D),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(V,b,y)};function w(S,E){let D=e.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new lr(r.x,r.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,D,p,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,D,f,v,null)}function M(S,E,D,V){let b=null,y=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(y!==void 0)b=y;else if(b=D.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let I=b.uuid,R=E.uuid,U=l[I];U===void 0&&(U={},l[I]=U);let O=U[R];O===void 0&&(O=b.clone(),U[R]=O,E.addEventListener("dispose",T)),b=O}if(b.visible=E.visible,b.wireframe=E.wireframe,V===tr?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:d[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=D}return b}function A(S,E,D,V,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===tr)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let R=e.update(S),U=S.material;if(Array.isArray(U)){let O=R.groups;for(let B=0,$=O.length;B<$;B++){let W=O[B],ye=U[W.materialIndex];if(ye&&ye.visible){let xe=M(S,ye,V,b);S.onBeforeShadow(n,S,E,D,R,xe,W),n.renderBufferDirect(D,null,R,xe,S,W),S.onAfterShadow(n,S,E,D,R,xe,W)}}}else if(U.visible){let O=M(S,U,V,b);S.onBeforeShadow(n,S,E,D,R,O,null),n.renderBufferDirect(D,null,R,O,S,null),S.onAfterShadow(n,S,E,D,R,O,null)}}let I=S.children;for(let R=0,U=I.length;R<U;R++)A(I[R],E,D,V,b)}function T(S){S.target.removeEventListener("dispose",T);for(let D in l){let V=l[D],b=S.target.uuid;b in V&&(V[b].dispose(),delete V[b])}}}var Y1={[Wc]:qc,[Xc]:$c,[jc]:Zc,[Ws]:Yc,[qc]:Wc,[$c]:Xc,[Zc]:jc,[Yc]:Ws};function $1(n){function e(){let q=!1,Xe=new jt,ce=null,Se=new jt(0,0,0,0);return{setMask:function(ae){ce!==ae&&!q&&(n.colorMask(ae,ae,ae,ae),ce=ae)},setLocked:function(ae){q=ae},setClear:function(ae,Me,Fe,it,xt){xt===!0&&(ae*=it,Me*=it,Fe*=it),Xe.set(ae,Me,Fe,it),Se.equals(Xe)===!1&&(n.clearColor(ae,Me,Fe,it),Se.copy(Xe))},reset:function(){q=!1,ce=null,Se.set(-1,0,0,0)}}}function t(){let q=!1,Xe=!1,ce=null,Se=null,ae=null;return{setReversed:function(Me){Xe=Me},setTest:function(Me){Me?ue(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Me){ce!==Me&&!q&&(n.depthMask(Me),ce=Me)},setFunc:function(Me){if(Xe&&(Me=Y1[Me]),Se!==Me){switch(Me){case Wc:n.depthFunc(n.NEVER);break;case qc:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case jc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case $c:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Me}},setLocked:function(Me){q=Me},setClear:function(Me){ae!==Me&&(n.clearDepth(Me),ae=Me)},reset:function(){q=!1,ce=null,Se=null,ae=null}}}function i(){let q=!1,Xe=null,ce=null,Se=null,ae=null,Me=null,Fe=null,it=null,xt=null;return{setTest:function(Ke){q||(Ke?ue(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Ke){Xe!==Ke&&!q&&(n.stencilMask(Ke),Xe=Ke)},setFunc:function(Ke,Dt,Bt){(ce!==Ke||Se!==Dt||ae!==Bt)&&(n.stencilFunc(Ke,Dt,Bt),ce=Ke,Se=Dt,ae=Bt)},setOp:function(Ke,Dt,Bt){(Me!==Ke||Fe!==Dt||it!==Bt)&&(n.stencilOp(Ke,Dt,Bt),Me=Ke,Fe=Dt,it=Bt)},setLocked:function(Ke){q=Ke},setClear:function(Ke){xt!==Ke&&(n.clearStencil(Ke),xt=Ke)},reset:function(){q=!1,Xe=null,ce=null,Se=null,ae=null,Me=null,Fe=null,it=null,xt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,p=[],f=null,g=!1,v=null,m=null,h=null,w=null,M=null,A=null,T=null,S=new wt(0,0,0),E=0,D=!1,V=null,b=null,y=null,I=null,R=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,B=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),O=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),O=B>=2);let W=null,ye={},xe=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),Y=new jt().fromArray(xe),K=new jt().fromArray(ve);function X(q,Xe,ce,Se){let ae=new Uint8Array(4),Me=n.createTexture();n.bindTexture(q,Me),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ce;Fe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Xe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Xe+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return Me}let re={};re[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),s.setFunc(Ws),ut(!1),ht(Uh),ue(n.CULL_FACE),H(Tr);function ue(q){l[q]!==!0&&(n.enable(q),l[q]=!0)}function he(q){l[q]!==!1&&(n.disable(q),l[q]=!1)}function _e(q,Xe){return u[q]!==Xe?(n.bindFramebuffer(q,Xe),u[q]=Xe,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Xe),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Xe),!0):!1}function oe(q,Xe){let ce=p,Se=!1;if(q){ce=d.get(Xe),ce===void 0&&(ce=[],d.set(Xe,ce));let ae=q.textures;if(ce.length!==ae.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Fe=ae.length;Me<Fe;Me++)ce[Me]=n.COLOR_ATTACHMENT0+Me;ce.length=ae.length,Se=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ce)}function fe(q){return f!==q?(n.useProgram(q),f=q,!0):!1}let Ae={[as]:n.FUNC_ADD,[S0]:n.FUNC_SUBTRACT,[E0]:n.FUNC_REVERSE_SUBTRACT};Ae[A0]=n.MIN,Ae[T0]=n.MAX;let Le={[C0]:n.ZERO,[R0]:n.ONE,[P0]:n.SRC_COLOR,[Hc]:n.SRC_ALPHA,[F0]:n.SRC_ALPHA_SATURATE,[N0]:n.DST_COLOR,[L0]:n.DST_ALPHA,[I0]:n.ONE_MINUS_SRC_COLOR,[Gc]:n.ONE_MINUS_SRC_ALPHA,[U0]:n.ONE_MINUS_DST_COLOR,[D0]:n.ONE_MINUS_DST_ALPHA,[k0]:n.CONSTANT_COLOR,[O0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[z0]:n.ONE_MINUS_CONSTANT_ALPHA};function H(q,Xe,ce,Se,ae,Me,Fe,it,xt,Ke){if(q===Tr){g===!0&&(he(n.BLEND),g=!1);return}if(g===!1&&(ue(n.BLEND),g=!0),q!==w0){if(q!==v||Ke!==D){if((m!==as||M!==as)&&(n.blendEquation(n.FUNC_ADD),m=as,M=as),Ke)switch(q){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.ONE,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}h=null,w=null,A=null,T=null,S.set(0,0,0),E=0,v=q,D=Ke}return}ae=ae||Xe,Me=Me||ce,Fe=Fe||Se,(Xe!==m||ae!==M)&&(n.blendEquationSeparate(Ae[Xe],Ae[ae]),m=Xe,M=ae),(ce!==h||Se!==w||Me!==A||Fe!==T)&&(n.blendFuncSeparate(Le[ce],Le[Se],Le[Me],Le[Fe]),h=ce,w=Se,A=Me,T=Fe),(it.equals(S)===!1||xt!==E)&&(n.blendColor(it.r,it.g,it.b,xt),S.copy(it),E=xt),v=q,D=!1}function ct(q,Xe){q.side===Nn?he(n.CULL_FACE):ue(n.CULL_FACE);let ce=q.side===Vn;Xe&&(ce=!ce),ut(ce),q.blending===zs&&q.transparent===!1?H(Tr):H(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),r.setMask(q.colorWrite);let Se=q.stencilWrite;o.setTest(Se),Se&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ge(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(q){V!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),V=q)}function ht(q){q!==_0?(ue(n.CULL_FACE),q!==b&&(q===Uh?n.cullFace(n.BACK):q===b0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),b=q}function we(q){q!==y&&(O&&n.lineWidth(q),y=q)}function Ge(q,Xe,ce){q?(ue(n.POLYGON_OFFSET_FILL),(I!==Xe||R!==ce)&&(n.polygonOffset(Xe,ce),I=Xe,R=ce)):he(n.POLYGON_OFFSET_FILL)}function Re(q){q?ue(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function P(q){q===void 0&&(q=n.TEXTURE0+U-1),W!==q&&(n.activeTexture(q),W=q)}function C(q,Xe,ce){ce===void 0&&(W===null?ce=n.TEXTURE0+U-1:ce=W);let Se=ye[ce];Se===void 0&&(Se={type:void 0,texture:void 0},ye[ce]=Se),(Se.type!==q||Se.texture!==Xe)&&(W!==ce&&(n.activeTexture(ce),W=ce),n.bindTexture(q,Xe||re[q]),Se.type=q,Se.texture=Xe)}function J(){let q=ye[W];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function be(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ue(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Te(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ot(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function $e(q){Y.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),Y.copy(q))}function Ne(q){K.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function pt(q,Xe){let ce=c.get(Xe);ce===void 0&&(ce=new WeakMap,c.set(Xe,ce));let Se=ce.get(q);Se===void 0&&(Se=n.getUniformBlockIndex(Xe,q.name),ce.set(q,Se))}function We(q,Xe){let Se=c.get(Xe).get(q);a.get(Xe)!==Se&&(n.uniformBlockBinding(Xe,Se,q.__bindingPointIndex),a.set(Xe,Se))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},W=null,ye={},u={},d=new WeakMap,p=[],f=null,g=!1,v=null,m=null,h=null,w=null,M=null,A=null,T=null,S=new wt(0,0,0),E=0,D=!1,V=null,b=null,y=null,I=null,R=null,Y.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ue,disable:he,bindFramebuffer:_e,drawBuffers:oe,useProgram:fe,setBlending:H,setMaterial:ct,setFlipSided:ut,setCullFace:ht,setLineWidth:we,setPolygonOffset:Ge,setScissorTest:Re,activeTexture:P,bindTexture:C,unbindTexture:J,compressedTexImage2D:se,compressedTexImage3D:be,texImage2D:He,texImage3D:ot,updateUBOMapping:pt,uniformBlockBinding:We,texStorage2D:st,texStorage3D:Te,texSubImage2D:ge,texSubImage3D:Ue,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Be,scissor:$e,viewport:Ne,reset:Rt}}function If(n,e,t,i){let r=Z1(i);switch(t){case jf:return n*e;case $f:return n*e;case Zf:return n*e*2;case Jf:return n*e/r.components*r.byteLength;case cd:return n*e/r.components*r.byteLength;case Kf:return n*e*2/r.components*r.byteLength;case ud:return n*e*2/r.components*r.byteLength;case Yf:return n*e*3/r.components*r.byteLength;case Ii:return n*e*4/r.components*r.byteLength;case dd:return n*e*4/r.components*r.byteLength;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nu:case ru:return Math.max(n,16)*Math.max(e,8)/4;case tu:case iu:return Math.max(n,8)*Math.max(e,8)/2;case su:case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xa:case Mu:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qf:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Eu:case Au:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z1(n){switch(n){case ar:case Wf:return{byteLength:1,components:1};case Fo:case qf:case Wo:return{byteLength:2,components:1};case ad:case ld:return{byteLength:2,components:4};case us:case od:case sr:return{byteLength:4,components:1};case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function J1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,u=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,C){return f?new OffscreenCanvas(P,C):Qa("canvas")}function v(P,C,J){let se=1,be=Re(P);if((be.width>J||be.height>J)&&(se=J/Math.max(be.width,be.height)),se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(se*be.width),Ue=Math.floor(se*be.height);d===void 0&&(d=g(ge,Ue));let Oe=C?g(ge,Ue):d;return Oe.width=ge,Oe.height=Ue,Oe.getContext("2d").drawImage(P,0,0,ge,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ge+"x"+Ue+")."),Oe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),P;return P}function m(P){return P.generateMipmaps&&P.minFilter!==gi&&P.minFilter!==Pi}function h(P){n.generateMipmap(P)}function w(P,C,J,se,be=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ge=C;if(C===n.RED&&(J===n.FLOAT&&(ge=n.R32F),J===n.HALF_FLOAT&&(ge=n.R16F),J===n.UNSIGNED_BYTE&&(ge=n.R8)),C===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.R8UI),J===n.UNSIGNED_SHORT&&(ge=n.R16UI),J===n.UNSIGNED_INT&&(ge=n.R32UI),J===n.BYTE&&(ge=n.R8I),J===n.SHORT&&(ge=n.R16I),J===n.INT&&(ge=n.R32I)),C===n.RG&&(J===n.FLOAT&&(ge=n.RG32F),J===n.HALF_FLOAT&&(ge=n.RG16F),J===n.UNSIGNED_BYTE&&(ge=n.RG8)),C===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RG8UI),J===n.UNSIGNED_SHORT&&(ge=n.RG16UI),J===n.UNSIGNED_INT&&(ge=n.RG32UI),J===n.BYTE&&(ge=n.RG8I),J===n.SHORT&&(ge=n.RG16I),J===n.INT&&(ge=n.RG32I)),C===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),J===n.UNSIGNED_INT&&(ge=n.RGB32UI),J===n.BYTE&&(ge=n.RGB8I),J===n.SHORT&&(ge=n.RGB16I),J===n.INT&&(ge=n.RGB32I)),C===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),J===n.UNSIGNED_INT&&(ge=n.RGBA32UI),J===n.BYTE&&(ge=n.RGBA8I),J===n.SHORT&&(ge=n.RGBA16I),J===n.INT&&(ge=n.RGBA32I)),C===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),C===n.RGBA){let Ue=be?$a:Wt.getTransfer(se);J===n.FLOAT&&(ge=n.RGBA32F),J===n.HALF_FLOAT&&(ge=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ge=Ue===Qt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function M(P,C){let J;return P?C===null||C===us||C===js?J=n.DEPTH24_STENCIL8:C===sr?J=n.DEPTH32F_STENCIL8:C===Fo&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===us||C===js?J=n.DEPTH_COMPONENT24:C===sr?J=n.DEPTH_COMPONENT32F:C===Fo&&(J=n.DEPTH_COMPONENT16),J}function A(P,C){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==gi&&P.minFilter!==Pi?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function T(P){let C=P.target;C.removeEventListener("dispose",T),E(C),C.isVideoTexture&&u.delete(C)}function S(P){let C=P.target;C.removeEventListener("dispose",S),V(C)}function E(P){let C=i.get(P);if(C.__webglInit===void 0)return;let J=P.source,se=p.get(J);if(se){let be=se[C.__cacheKey];be.usedTimes--,be.usedTimes===0&&D(P),Object.keys(se).length===0&&p.delete(J)}i.remove(P)}function D(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let J=P.source,se=p.get(J);delete se[C.__cacheKey],o.memory.textures--}function V(P){let C=i.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(C.__webglFramebuffer[se]))for(let be=0;be<C.__webglFramebuffer[se].length;be++)n.deleteFramebuffer(C.__webglFramebuffer[se][be]);else n.deleteFramebuffer(C.__webglFramebuffer[se]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[se])}else{if(Array.isArray(C.__webglFramebuffer))for(let se=0;se<C.__webglFramebuffer.length;se++)n.deleteFramebuffer(C.__webglFramebuffer[se]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let se=0;se<C.__webglColorRenderbuffer.length;se++)C.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[se]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let J=P.textures;for(let se=0,be=J.length;se<be;se++){let ge=i.get(J[se]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(J[se])}i.remove(P)}let b=0;function y(){b=0}function I(){let P=b;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),b+=1,P}function R(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function U(P,C){let J=i.get(P);if(P.isVideoTexture&&we(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){let se=P.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(J,P,C);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+C)}function O(P,C){let J=i.get(P);if(P.version>0&&J.__version!==P.version){K(J,P,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+C)}function B(P,C){let J=i.get(P);if(P.version>0&&J.__version!==P.version){K(J,P,C);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+C)}function $(P,C){let J=i.get(P);if(P.version>0&&J.__version!==P.version){X(J,P,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+C)}let W={[Qc]:n.REPEAT,[rr]:n.CLAMP_TO_EDGE,[eu]:n.MIRRORED_REPEAT},ye={[gi]:n.NEAREST,[$0]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[lc]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},xe={[Q0]:n.NEVER,[sv]:n.ALWAYS,[ev]:n.LESS,[tp]:n.LEQUAL,[tv]:n.EQUAL,[rv]:n.GEQUAL,[nv]:n.GREATER,[iv]:n.NOTEQUAL};function ve(P,C){if(C.type===sr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Pi||C.magFilter===lc||C.magFilter===va||C.magFilter===cs||C.minFilter===Pi||C.minFilter===lc||C.minFilter===va||C.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,W[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,W[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,W[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ye[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ye[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,xe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gi||C.minFilter!==va&&C.minFilter!==cs||C.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Y(P,C){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",T));let se=C.source,be=p.get(se);be===void 0&&(be={},p.set(se,be));let ge=R(C);if(ge!==P.__cacheKey){be[ge]===void 0&&(be[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),be[ge].usedTimes++;let Ue=be[P.__cacheKey];Ue!==void 0&&(be[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&D(C)),P.__cacheKey=ge,P.__webglTexture=be[ge].texture}return J}function K(P,C,J){let se=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(se=n.TEXTURE_3D);let be=Y(P,C),ge=C.source;t.bindTexture(se,P.__webglTexture,n.TEXTURE0+J);let Ue=i.get(ge);if(ge.version!==Ue.__version||be===!0){t.activeTexture(n.TEXTURE0+J);let Oe=Wt.getPrimaries(Wt.workingColorSpace),Be=C.colorSpace===Ar?null:Wt.getPrimaries(C.colorSpace),st=C.colorSpace===Ar||Oe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Te=v(C.image,!1,r.maxTextureSize);Te=Ge(C,Te);let He=s.convert(C.format,C.colorSpace),ot=s.convert(C.type),$e=w(C.internalFormat,He,ot,C.colorSpace,C.isVideoTexture);ve(se,C);let Ne,pt=C.mipmaps,We=C.isVideoTexture!==!0,Rt=Ue.__version===void 0||be===!0,q=ge.dataReady,Xe=A(C,Te);if(C.isDepthTexture)$e=M(C.format===Ys,C.type),Rt&&(We?t.texStorage2D(n.TEXTURE_2D,1,$e,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,$e,Te.width,Te.height,0,He,ot,null));else if(C.isDataTexture)if(pt.length>0){We&&Rt&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,pt[0].width,pt[0].height);for(let ce=0,Se=pt.length;ce<Se;ce++)Ne=pt[ce],We?q&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,He,ot,Ne.data):t.texImage2D(n.TEXTURE_2D,ce,$e,Ne.width,Ne.height,0,He,ot,Ne.data);C.generateMipmaps=!1}else We?(Rt&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,Te.width,Te.height),q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te.width,Te.height,He,ot,Te.data)):t.texImage2D(n.TEXTURE_2D,0,$e,Te.width,Te.height,0,He,ot,Te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){We&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$e,pt[0].width,pt[0].height,Te.depth);for(let ce=0,Se=pt.length;ce<Se;ce++)if(Ne=pt[ce],C.format!==Ii)if(He!==null)if(We){if(q)if(C.layerUpdates.size>0){let ae=If(Ne.width,Ne.height,C.format,C.type);for(let Me of C.layerUpdates){let Fe=Ne.data.subarray(Me*ae/Ne.data.BYTES_PER_ELEMENT,(Me+1)*ae/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Ne.width,Ne.height,1,He,Fe,0,0)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ne.width,Ne.height,Te.depth,He,Ne.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,$e,Ne.width,Ne.height,Te.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ne.width,Ne.height,Te.depth,He,ot,Ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,$e,Ne.width,Ne.height,Te.depth,0,He,ot,Ne.data)}else{We&&Rt&&t.texStorage2D(n.TEXTURE_2D,Xe,$e,pt[0].width,pt[0].height);for(let ce=0,Se=pt.length;ce<Se;ce++)Ne=pt[ce],C.format!==Ii?He!==null?We?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,He,Ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,$e,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?q&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ne.width,Ne.height,He,ot,Ne.data):t.texImage2D(n.TEXTURE_2D,ce,$e,Ne.width,Ne.height,0,He,ot,Ne.data)}else if(C.isDataArrayTexture)if(We){if(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$e,Te.width,Te.height,Te.depth),q)if(C.layerUpdates.size>0){let ce=If(Te.width,Te.height,C.format,C.type);for(let Se of C.layerUpdates){let ae=Te.data.subarray(Se*ce/Te.data.BYTES_PER_ELEMENT,(Se+1)*ce/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,Te.width,Te.height,1,He,ot,ae)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,He,ot,Te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$e,Te.width,Te.height,Te.depth,0,He,ot,Te.data);else if(C.isData3DTexture)We?(Rt&&t.texStorage3D(n.TEXTURE_3D,Xe,$e,Te.width,Te.height,Te.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,He,ot,Te.data)):t.texImage3D(n.TEXTURE_3D,0,$e,Te.width,Te.height,Te.depth,0,He,ot,Te.data);else if(C.isFramebufferTexture){if(Rt)if(We)t.texStorage2D(n.TEXTURE_2D,Xe,$e,Te.width,Te.height);else{let ce=Te.width,Se=Te.height;for(let ae=0;ae<Xe;ae++)t.texImage2D(n.TEXTURE_2D,ae,$e,ce,Se,0,He,ot,null),ce>>=1,Se>>=1}}else if(pt.length>0){if(We&&Rt){let ce=Re(pt[0]);t.texStorage2D(n.TEXTURE_2D,Xe,$e,ce.width,ce.height)}for(let ce=0,Se=pt.length;ce<Se;ce++)Ne=pt[ce],We?q&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,He,ot,Ne):t.texImage2D(n.TEXTURE_2D,ce,$e,He,ot,Ne);C.generateMipmaps=!1}else if(We){if(Rt){let ce=Re(Te);t.texStorage2D(n.TEXTURE_2D,Xe,$e,ce.width,ce.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,ot,Te)}else t.texImage2D(n.TEXTURE_2D,0,$e,He,ot,Te);m(C)&&h(se),Ue.__version=ge.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function X(P,C,J){if(C.image.length!==6)return;let se=Y(P,C),be=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);let ge=i.get(be);if(be.version!==ge.__version||se===!0){t.activeTexture(n.TEXTURE0+J);let Ue=Wt.getPrimaries(Wt.workingColorSpace),Oe=C.colorSpace===Ar?null:Wt.getPrimaries(C.colorSpace),Be=C.colorSpace===Ar||Ue===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let st=C.isCompressedTexture||C.image[0].isCompressedTexture,Te=C.image[0]&&C.image[0].isDataTexture,He=[];for(let Se=0;Se<6;Se++)!st&&!Te?He[Se]=v(C.image[Se],!0,r.maxCubemapSize):He[Se]=Te?C.image[Se].image:C.image[Se],He[Se]=Ge(C,He[Se]);let ot=He[0],$e=s.convert(C.format,C.colorSpace),Ne=s.convert(C.type),pt=w(C.internalFormat,$e,Ne,C.colorSpace),We=C.isVideoTexture!==!0,Rt=ge.__version===void 0||se===!0,q=be.dataReady,Xe=A(C,ot);ve(n.TEXTURE_CUBE_MAP,C);let ce;if(st){We&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,pt,ot.width,ot.height);for(let Se=0;Se<6;Se++){ce=He[Se].mipmaps;for(let ae=0;ae<ce.length;ae++){let Me=ce[ae];C.format!==Ii?$e!==null?We?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,0,0,Me.width,Me.height,$e,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,pt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,0,0,Me.width,Me.height,$e,Ne,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae,pt,Me.width,Me.height,0,$e,Ne,Me.data)}}}else{if(ce=C.mipmaps,We&&Rt){ce.length>0&&Xe++;let Se=Re(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,pt,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Te){We?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,He[Se].width,He[Se].height,$e,Ne,He[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pt,He[Se].width,He[Se].height,0,$e,Ne,He[Se].data);for(let ae=0;ae<ce.length;ae++){let Fe=ce[ae].image[Se].image;We?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,0,0,Fe.width,Fe.height,$e,Ne,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,pt,Fe.width,Fe.height,0,$e,Ne,Fe.data)}}else{We?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,$e,Ne,He[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pt,$e,Ne,He[Se]);for(let ae=0;ae<ce.length;ae++){let Me=ce[ae];We?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,0,0,$e,Ne,Me.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ae+1,pt,$e,Ne,Me.image[Se])}}}m(C)&&h(n.TEXTURE_CUBE_MAP),ge.__version=be.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function re(P,C,J,se,be,ge){let Ue=s.convert(J.format,J.colorSpace),Oe=s.convert(J.type),Be=w(J.internalFormat,Ue,Oe,J.colorSpace);if(!i.get(C).__hasExternalTextures){let Te=Math.max(1,C.width>>ge),He=Math.max(1,C.height>>ge);be===n.TEXTURE_3D||be===n.TEXTURE_2D_ARRAY?t.texImage3D(be,ge,Be,Te,He,C.depth,0,Ue,Oe,null):t.texImage2D(be,ge,Be,Te,He,0,Ue,Oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ht(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,be,i.get(J).__webglTexture,0,ut(C)):(be===n.TEXTURE_2D||be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,be,i.get(J).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(P,C,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let se=C.depthTexture,be=se&&se.isDepthTexture?se.type:null,ge=M(C.stencilBuffer,be),Ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=ut(C);ht(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,ge,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ge,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ge,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,P)}else{let se=C.textures;for(let be=0;be<se.length;be++){let ge=se[be],Ue=s.convert(ge.format,ge.colorSpace),Oe=s.convert(ge.type),Be=w(ge.internalFormat,Ue,Oe,ge.colorSpace),st=ut(C);J&&ht(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Be,C.width,C.height):ht(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Be,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Be,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),U(C.depthTexture,0);let se=i.get(C.depthTexture).__webglTexture,be=ut(C);if(C.depthTexture.format===Vs)ht(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(C.depthTexture.format===Ys)ht(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function _e(P){let C=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let se=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),se){let be=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,se.removeEventListener("dispose",be)};se.addEventListener("dispose",be),C.__depthDisposeCallback=be}C.__boundDepthTexture=se}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");he(C.__webglFramebuffer,P)}else if(J){C.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[se]),C.__webglDepthbuffer[se]===void 0)C.__webglDepthbuffer[se]=n.createRenderbuffer(),ue(C.__webglDepthbuffer[se],P,!1);else{let be=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ue(C.__webglDepthbuffer,P,!1);else{let se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(P,C,J){let se=i.get(P);C!==void 0&&re(se.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&_e(P)}function fe(P){let C=P.texture,J=i.get(P),se=i.get(C);P.addEventListener("dispose",S);let be=P.textures,ge=P.isWebGLCubeRenderTarget===!0,Ue=be.length>1;if(Ue||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=C.version,o.memory.textures++),ge){J.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[Oe]=[];for(let Be=0;Be<C.mipmaps.length;Be++)J.__webglFramebuffer[Oe][Be]=n.createFramebuffer()}else J.__webglFramebuffer[Oe]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let Oe=0;Oe<C.mipmaps.length;Oe++)J.__webglFramebuffer[Oe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let Oe=0,Be=be.length;Oe<Be;Oe++){let st=i.get(be[Oe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ht(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Oe=0;Oe<be.length;Oe++){let Be=be[Oe];J.__webglColorRenderbuffer[Oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Oe]);let st=s.convert(Be.format,Be.colorSpace),Te=s.convert(Be.type),He=w(Be.internalFormat,st,Te,Be.colorSpace,P.isXRRenderTarget===!0),ot=ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,He,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,J.__webglColorRenderbuffer[Oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ve(n.TEXTURE_CUBE_MAP,C);for(let Oe=0;Oe<6;Oe++)if(C.mipmaps&&C.mipmaps.length>0)for(let Be=0;Be<C.mipmaps.length;Be++)re(J.__webglFramebuffer[Oe][Be],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Be);else re(J.__webglFramebuffer[Oe],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);m(C)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Oe=0,Be=be.length;Oe<Be;Oe++){let st=be[Oe],Te=i.get(st);t.bindTexture(n.TEXTURE_2D,Te.__webglTexture),ve(n.TEXTURE_2D,st),re(J.__webglFramebuffer,P,st,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,0),m(st)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Oe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Oe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Oe,se.__webglTexture),ve(Oe,C),C.mipmaps&&C.mipmaps.length>0)for(let Be=0;Be<C.mipmaps.length;Be++)re(J.__webglFramebuffer[Be],P,C,n.COLOR_ATTACHMENT0,Oe,Be);else re(J.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,Oe,0);m(C)&&h(Oe),t.unbindTexture()}P.depthBuffer&&_e(P)}function Ae(P){let C=P.textures;for(let J=0,se=C.length;J<se;J++){let be=C[J];if(m(be)){let ge=P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ue=i.get(be).__webglTexture;t.bindTexture(ge,Ue),h(ge),t.unbindTexture()}}}let Le=[],H=[];function ct(P){if(P.samples>0){if(ht(P)===!1){let C=P.textures,J=P.width,se=P.height,be=n.COLOR_BUFFER_BIT,ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(P),Oe=C.length>1;if(Oe)for(let Be=0;Be<C.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Be=0;Be<C.length;Be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(be|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(be|=n.STENCIL_BUFFER_BIT)),Oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let st=i.get(C[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,J,se,0,0,J,se,be,n.NEAREST),c===!0&&(Le.length=0,H.length=0,Le.push(n.COLOR_ATTACHMENT0+Be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Le.push(ge),H.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Oe)for(let Be=0;Be<C.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let st=i.get(C[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ut(P){return Math.min(r.maxSamples,P.samples)}function ht(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function we(P){let C=o.render.frame;u.get(P)!==C&&(u.set(P,C),P.update())}function Ge(P,C){let J=P.colorSpace,se=P.format,be=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Nr&&J!==Ar&&(Wt.getTransfer(J)===Qt?(se!==Ii||be!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=y,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=oe,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ht}function K1(n,e){function t(i,r=Ar){let s,o=Wt.getTransfer(r);if(i===ar)return n.UNSIGNED_BYTE;if(i===ad)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ld)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wf)return n.BYTE;if(i===qf)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===od)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===sr)return n.FLOAT;if(i===Wo)return n.HALF_FLOAT;if(i===jf)return n.ALPHA;if(i===Yf)return n.RGB;if(i===Ii)return n.RGBA;if(i===$f)return n.LUMINANCE;if(i===Zf)return n.LUMINANCE_ALPHA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===Jf)return n.RED;if(i===cd)return n.RED_INTEGER;if(i===Kf)return n.RG;if(i===ud)return n.RG_INTEGER;if(i===dd)return n.RGBA_INTEGER;if(i===Ha||i===Ga||i===Wa||i===qa)if(o===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tu||i===nu||i===iu||i===ru)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===iu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ru)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===su||i===ou||i===au)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===su||i===ou)return o===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===au)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu||i===_u||i===bu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===du)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_u)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===Mu||i===wu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xa)return o===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qf||i===Su||i===Eu||i===Au)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Su)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hu=class extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Hi=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q1={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new li,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wi({vertexShader:eb,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Pr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,p=null,f=null,g=null,v=new Gu,m=t.getContextAttributes(),h=null,w=null,M=[],A=[],T=new Nt,S=null,E=new ei;E.layers.enable(1),E.viewport=new jt;let D=new ei;D.layers.enable(2),D.viewport=new jt;let V=[E,D],b=new Hu;b.layers.enable(1),b.layers.enable(2);let y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=M[X];return re===void 0&&(re=new Uo,M[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=M[X];return re===void 0&&(re=new Uo,M[X]=re),re.getGripSpace()},this.getHand=function(X){let re=M[X];return re===void 0&&(re=new Uo,M[X]=re),re.getHandSpace()};function R(X){let re=A.indexOf(X.inputSource);if(re===-1)return;let ue=M[re];ue!==void 0&&(ue.update(X.inputSource,X.frame,l||o),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",O);for(let X=0;X<M.length;X++){let re=A[X];re!==null&&(A[X]=null,M[X].disconnect(re))}y=null,I=null,v.reset(),e.setRenderTarget(h),f=null,p=null,d=null,r=null,w=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",U),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new lr(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,ue=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?Ys:Vs,ue=m.stencil?js:us);let _e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(r,t),p=d.createProjectionLayer(_e),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new lr(p.textureWidth,p.textureHeight,{format:Ii,type:ar,depthTexture:new ol(p.textureWidth,p.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(X){for(let re=0;re<X.removed.length;re++){let ue=X.removed[re],he=A.indexOf(ue);he>=0&&(A[he]=null,M[he].disconnect(ue))}for(let re=0;re<X.added.length;re++){let ue=X.added[re],he=A.indexOf(ue);if(he===-1){for(let oe=0;oe<M.length;oe++)if(oe>=A.length){A.push(ue),he=oe;break}else if(A[oe]===null){A[oe]=ue,he=oe;break}if(he===-1)break}let _e=M[he];_e&&_e.connect(ue)}}let B=new Z,$=new Z;function W(X,re,ue){B.setFromMatrixPosition(re.matrixWorld),$.setFromMatrixPosition(ue.matrixWorld);let he=B.distanceTo($),_e=re.projectionMatrix.elements,oe=ue.projectionMatrix.elements,fe=_e[14]/(_e[10]-1),Ae=_e[14]/(_e[10]+1),Le=(_e[9]+1)/_e[5],H=(_e[9]-1)/_e[5],ct=(_e[8]-1)/_e[0],ut=(oe[8]+1)/oe[0],ht=fe*ct,we=fe*ut,Ge=he/(-ct+ut),Re=Ge*-ct;if(re.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Re),X.translateZ(Ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_e[10]===-1)X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let P=fe+Ge,C=Ae+Ge,J=ht-Re,se=we+(he-Re),be=Le*Ae/C*P,ge=H*Ae/C*P;X.projectionMatrix.makePerspective(J,se,be,ge,P,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ye(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let re=X.near,ue=X.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),b.near=D.near=E.near=re,b.far=D.far=E.far=ue,(y!==b.near||I!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),y=b.near,I=b.far);let he=X.parent,_e=b.cameras;ye(b,he);for(let oe=0;oe<_e.length;oe++)ye(_e[oe],he);_e.length===2?W(b,E,D):b.projectionMatrix.copy(E.projectionMatrix),xe(X,b,he)};function xe(X,re,ue){ue===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Cu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(X){c=X,p!==null&&(p.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ve=null;function Y(X,re){if(u=re.getViewerPose(l||o),g=re,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let he=!1;ue.length!==b.cameras.length&&(b.cameras.length=0,he=!0);for(let oe=0;oe<ue.length;oe++){let fe=ue[oe],Ae=null;if(f!==null)Ae=f.getViewport(fe);else{let H=d.getViewSubImage(p,fe);Ae=H.viewport,oe===0&&(e.setRenderTargetTextures(w,H.colorTexture,p.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(w))}let Le=V[oe];Le===void 0&&(Le=new ei,Le.layers.enable(oe),Le.viewport=new jt,V[oe]=Le),Le.matrix.fromArray(fe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(fe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),oe===0&&(b.matrix.copy(Le.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),he===!0&&b.cameras.push(Le)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let oe=d.getDepthInformation(ue[0]);oe&&oe.isValid&&oe.texture&&v.init(e,oe,r.renderState)}}for(let ue=0;ue<M.length;ue++){let he=A[ue],_e=M[ue];he!==null&&_e!==void 0&&_e.update(he,re,l||o)}ve&&ve(X,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let K=new sp;K.setAnimationLoop(Y),this.setAnimationLoop=function(X){ve=X},this.dispose=function(){}}},ss=new Gi,nb=new Jt;function ib(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,rp(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,w,M,A){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),d(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,A)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?c(m,h,w,M):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Vn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Vn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let w=e.get(h),M=w.envMap,A=w.envMapRotation;M&&(m.envMap.value=M,ss.copy(A),ss.x*=-1,ss.y*=-1,ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(ss)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,w,M){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=M*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){let w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function rb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let A=M.program;i.uniformBlockBinding(w,A)}function l(w,M){let A=r[w.id];A===void 0&&(g(w),A=u(w),r[w.id]=A,w.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(w,T);let S=e.render.frame;s[w.id]!==S&&(p(w),s[w.id]=S)}function u(w){let M=d();w.__bindingPointIndex=M;let A=n.createBuffer(),T=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,A),A}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let M=r[w.id],A=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,E=A.length;S<E;S++){let D=Array.isArray(A[S])?A[S]:[A[S]];for(let V=0,b=D.length;V<b;V++){let y=D[V];if(f(y,S,V,T)===!0){let I=y.__offset,R=Array.isArray(y.value)?y.value:[y.value],U=0;for(let O=0;O<R.length;O++){let B=R[O],$=v(B);typeof B=="number"||typeof B=="boolean"?(y.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+U,y.__data)):B.isMatrix3?(y.__data[0]=B.elements[0],y.__data[1]=B.elements[1],y.__data[2]=B.elements[2],y.__data[3]=0,y.__data[4]=B.elements[3],y.__data[5]=B.elements[4],y.__data[6]=B.elements[5],y.__data[7]=0,y.__data[8]=B.elements[6],y.__data[9]=B.elements[7],y.__data[10]=B.elements[8],y.__data[11]=0):(B.toArray(y.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,M,A,T){let S=w.value,E=M+"_"+A;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{let D=T[E];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return T[E]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function g(w){let M=w.uniforms,A=0,T=16;for(let E=0,D=M.length;E<D;E++){let V=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,y=V.length;b<y;b++){let I=V[b],R=Array.isArray(I.value)?I.value:[I.value];for(let U=0,O=R.length;U<O;U++){let B=R[U],$=v(B),W=A%T,ye=W%$.boundary,xe=W+ye;A+=ye,xe!==0&&T-xe<$.storage&&(A+=T-xe),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=A,A+=$.storage}}}let S=A%T;return S>0&&(A+=T-S),w.__size=A,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let A=o.indexOf(M.__bindingPointIndex);o.splice(A,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:h}}var al=class{constructor(e={}){let{canvas:t=av(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let f=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,h=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=Cr,this.toneMappingExposure=1;let M=this,A=!1,T=0,S=0,E=null,D=-1,V=null,b=new jt,y=new jt,I=null,R=new wt(0),U=0,O=t.width,B=t.height,$=1,W=null,ye=null,xe=new jt(0,0,O,B),ve=new jt(0,0,O,B),Y=!1,K=new Bo,X=!1,re=!1,ue=new Jt,he=new Jt,_e=new Z,oe=new jt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Le(){return E===null?$:1}let H=i;function ct(N,Q){return t.getContext(N,Q)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Me,!1),H===null){let Q="webgl2";if(H=ct(Q,N),H===null)throw ct(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ut,ht,we,Ge,Re,P,C,J,se,be,ge,Ue,Oe,Be,st,Te,He,ot,$e,Ne,pt,We,Rt,q;function Xe(){ut=new __(H),ut.init(),We=new K1(H,ut),ht=new p_(H,ut,e,We),we=new $1(H),ht.reverseDepthBuffer&&we.buffers.depth.setReversed(!0),Ge=new w_(H),Re=new F1,P=new J1(H,ut,we,Re,ht,We,Ge),C=new g_(M),J=new y_(M),se=new Pv(H),Rt=new h_(H,se),be=new b_(H,se,Ge,Rt),ge=new E_(H,be,se,Ge),$e=new S_(H,ht,P),Te=new m_(Re),Ue=new U1(M,C,J,ut,ht,Rt,Te),Oe=new ib(M,Re),Be=new O1,st=new W1(ut),ot=new d_(M,C,J,we,ge,p,c),He=new j1(M,ge,ht),q=new rb(H,Ge,ht,we),Ne=new f_(H,ut,Ge),pt=new M_(H,ut,Ge),Ge.programs=Ue.programs,M.capabilities=ht,M.extensions=ut,M.properties=Re,M.renderLists=Be,M.shadowMap=He,M.state=we,M.info=Ge}Xe();let ce=new Wu(M,H);this.xr=ce,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let N=ut.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ut.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(N){N!==void 0&&($=N,this.setSize(O,B,!1))},this.getSize=function(N){return N.set(O,B)},this.setSize=function(N,Q,le=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=N,B=Q,t.width=Math.floor(N*$),t.height=Math.floor(Q*$),le===!0&&(t.style.width=N+"px",t.style.height=Q+"px"),this.setViewport(0,0,N,Q)},this.getDrawingBufferSize=function(N){return N.set(O*$,B*$).floor()},this.setDrawingBufferSize=function(N,Q,le){O=N,B=Q,$=le,t.width=Math.floor(N*le),t.height=Math.floor(Q*le),this.setViewport(0,0,N,Q)},this.getCurrentViewport=function(N){return N.copy(b)},this.getViewport=function(N){return N.copy(xe)},this.setViewport=function(N,Q,le,de){N.isVector4?xe.set(N.x,N.y,N.z,N.w):xe.set(N,Q,le,de),we.viewport(b.copy(xe).multiplyScalar($).round())},this.getScissor=function(N){return N.copy(ve)},this.setScissor=function(N,Q,le,de){N.isVector4?ve.set(N.x,N.y,N.z,N.w):ve.set(N,Q,le,de),we.scissor(y.copy(ve).multiplyScalar($).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(N){we.setScissorTest(Y=N)},this.setOpaqueSort=function(N){W=N},this.setTransparentSort=function(N){ye=N},this.getClearColor=function(N){return N.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(N=!0,Q=!0,le=!0){let de=0;if(N){let ne=!1;if(E!==null){let ke=E.texture.format;ne=ke===dd||ke===ud||ke===cd}if(ne){let ke=E.texture.type,Ye=ke===ar||ke===us||ke===Fo||ke===js||ke===ad||ke===ld,Qe=ot.getClearColor(),tt=ot.getClearAlpha(),ft=Qe.r,gt=Qe.g,rt=Qe.b;Ye?(f[0]=ft,f[1]=gt,f[2]=rt,f[3]=tt,H.clearBufferuiv(H.COLOR,0,f)):(g[0]=ft,g[1]=gt,g[2]=rt,g[3]=tt,H.clearBufferiv(H.COLOR,0,g))}else de|=H.COLOR_BUFFER_BIT}Q&&(de|=H.DEPTH_BUFFER_BIT,H.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),le&&(de|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Be.dispose(),st.dispose(),Re.dispose(),C.dispose(),J.dispose(),ge.dispose(),Rt.dispose(),q.dispose(),Ue.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ln),ce.removeEventListener("sessionend",hi),Rn.stop()};function Se(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let N=Ge.autoReset,Q=He.enabled,le=He.autoUpdate,de=He.needsUpdate,ne=He.type;Xe(),Ge.autoReset=N,He.enabled=Q,He.autoUpdate=le,He.needsUpdate=de,He.type=ne}function Me(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Fe(N){let Q=N.target;Q.removeEventListener("dispose",Fe),it(Q)}function it(N){xt(N),Re.remove(N)}function xt(N){let Q=Re.get(N).programs;Q!==void 0&&(Q.forEach(function(le){Ue.releaseProgram(le)}),N.isShaderMaterial&&Ue.releaseShaderCache(N))}this.renderBufferDirect=function(N,Q,le,de,ne,ke){Q===null&&(Q=fe);let Ye=ne.isMesh&&ne.matrixWorld.determinant()<0,Qe=ys(N,Q,le,de,ne);we.setMaterial(de,Ye);let tt=le.index,ft=1;if(de.wireframe===!0){if(tt=be.getWireframeAttribute(le),tt===void 0)return;ft=2}let gt=le.drawRange,rt=le.attributes.position,Ut=gt.start*ft,Xt=(gt.start+gt.count)*ft;ke!==null&&(Ut=Math.max(Ut,ke.start*ft),Xt=Math.min(Xt,(ke.start+ke.count)*ft)),tt!==null?(Ut=Math.max(Ut,0),Xt=Math.min(Xt,tt.count)):rt!=null&&(Ut=Math.max(Ut,0),Xt=Math.min(Xt,rt.count));let $t=Xt-Ut;if($t<0||$t===1/0)return;Rt.setup(ne,de,Qe,le,tt);let Wn,kt=Ne;if(tt!==null&&(Wn=se.get(tt),kt=pt,kt.setIndex(Wn)),ne.isMesh)de.wireframe===!0?(we.setLineWidth(de.wireframeLinewidth*Le()),kt.setMode(H.LINES)):kt.setMode(H.TRIANGLES);else if(ne.isLine){let Je=de.linewidth;Je===void 0&&(Je=1),we.setLineWidth(Je*Le()),ne.isLineSegments?kt.setMode(H.LINES):ne.isLineLoop?kt.setMode(H.LINE_LOOP):kt.setMode(H.LINE_STRIP)}else ne.isPoints?kt.setMode(H.POINTS):ne.isSprite&&kt.setMode(H.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)kt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))kt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Je=ne._multiDrawStarts,yn=ne._multiDrawCounts,Ft=ne._multiDrawCount,On=tt?se.get(tt).bytesPerElement:1,fr=Re.get(de).currentProgram.getUniforms();for(let In=0;In<Ft;In++)fr.setValue(H,"_gl_DrawID",In),kt.render(Je[In]/On,yn[In])}else if(ne.isInstancedMesh)kt.renderInstances(Ut,$t,ne.count);else if(le.isInstancedBufferGeometry){let Je=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,yn=Math.min(le.instanceCount,Je);kt.renderInstances(Ut,$t,yn)}else kt.render(Ut,$t)};function Ke(N,Q,le){N.transparent===!0&&N.side===Nn&&N.forceSinglePass===!1?(N.side=Vn,N.needsUpdate=!0,Pn(N,Q,le),N.side=Rr,N.needsUpdate=!0,Pn(N,Q,le),N.side=Nn):Pn(N,Q,le)}this.compile=function(N,Q,le=null){le===null&&(le=N),m=st.get(le),m.init(Q),w.push(m),le.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),N!==le&&N.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),m.setupLights();let de=new Set;return N.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let ke=ne.material;if(ke)if(Array.isArray(ke))for(let Ye=0;Ye<ke.length;Ye++){let Qe=ke[Ye];Ke(Qe,le,ne),de.add(Qe)}else Ke(ke,le,ne),de.add(ke)}),w.pop(),m=null,de},this.compileAsync=function(N,Q,le=null){let de=this.compile(N,Q,le);return new Promise(ne=>{function ke(){if(de.forEach(function(Ye){Re.get(Ye).currentProgram.isReady()&&de.delete(Ye)}),de.size===0){ne(N);return}setTimeout(ke,10)}ut.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Dt=null;function Bt(N){Dt&&Dt(N)}function ln(){Rn.stop()}function hi(){Rn.start()}let Rn=new sp;Rn.setAnimationLoop(Bt),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(N){Dt=N,ce.setAnimationLoop(N),N===null?Rn.stop():Rn.start()},ce.addEventListener("sessionstart",ln),ce.addEventListener("sessionend",hi),this.render=function(N,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Q),Q=ce.getCamera()),N.isScene===!0&&N.onBeforeRender(M,N,Q,E),m=st.get(N,w.length),m.init(Q),w.push(m),he.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),K.setFromProjectionMatrix(he),re=this.localClippingEnabled,X=Te.init(this.clippingPlanes,re),v=Be.get(N,h.length),v.init(),h.push(v),ce.enabled===!0&&ce.isPresenting===!0){let ke=M.xr.getDepthSensingMesh();ke!==null&&Mi(ke,Q,-1/0,M.sortObjects)}Mi(N,Q,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(W,ye),Ae=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ae&&ot.addToRenderList(v,N),this.info.render.frame++,X===!0&&Te.beginShadows();let le=m.state.shadowsArray;He.render(le,N,Q),X===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=v.opaque,ne=v.transmissive;if(m.setupLights(),Q.isArrayCamera){let ke=Q.cameras;if(ne.length>0)for(let Ye=0,Qe=ke.length;Ye<Qe;Ye++){let tt=ke[Ye];Si(de,ne,N,tt)}Ae&&ot.render(N);for(let Ye=0,Qe=ke.length;Ye<Qe;Ye++){let tt=ke[Ye];wi(v,N,tt,tt.viewport)}}else ne.length>0&&Si(de,ne,N,Q),Ae&&ot.render(N),wi(v,N,Q);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),N.isScene===!0&&N.onAfterRender(M,N,Q),Rt.resetDefaultState(),D=-1,V=null,w.pop(),w.length>0?(m=w[w.length-1],X===!0&&Te.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function Mi(N,Q,le,de){if(N.visible===!1)return;if(N.layers.test(Q.layers)){if(N.isGroup)le=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Q);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||K.intersectsSprite(N)){de&&oe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(he);let Ye=ge.update(N),Qe=N.material;Qe.visible&&v.push(N,Ye,Qe,le,oe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||K.intersectsObject(N))){let Ye=ge.update(N),Qe=N.material;if(de&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),oe.copy(N.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),oe.copy(Ye.boundingSphere.center)),oe.applyMatrix4(N.matrixWorld).applyMatrix4(he)),Array.isArray(Qe)){let tt=Ye.groups;for(let ft=0,gt=tt.length;ft<gt;ft++){let rt=tt[ft],Ut=Qe[rt.materialIndex];Ut&&Ut.visible&&v.push(N,Ye,Ut,le,oe.z,rt)}}else Qe.visible&&v.push(N,Ye,Qe,le,oe.z,null)}}let ke=N.children;for(let Ye=0,Qe=ke.length;Ye<Qe;Ye++)Mi(ke[Ye],Q,le,de)}function wi(N,Q,le,de){let ne=N.opaque,ke=N.transmissive,Ye=N.transparent;m.setupLightsView(le),X===!0&&Te.setGlobalState(M.clippingPlanes,le),de&&we.viewport(b.copy(de)),ne.length>0&&Ei(ne,Q,le),ke.length>0&&Ei(ke,Q,le),Ye.length>0&&Ei(Ye,Q,le),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Si(N,Q,le,de){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[de.id]===void 0&&(m.state.transmissionRenderTarget[de.id]=new lr(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Wo:ar,minFilter:cs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let ke=m.state.transmissionRenderTarget[de.id],Ye=de.viewport||b;ke.setSize(Ye.z,Ye.w);let Qe=M.getRenderTarget();M.setRenderTarget(ke),M.getClearColor(R),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Ae&&ot.render(le);let tt=M.toneMapping;M.toneMapping=Cr;let ft=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),m.setupLightsView(de),X===!0&&Te.setGlobalState(M.clippingPlanes,de),Ei(N,le,de),P.updateMultisampleRenderTarget(ke),P.updateRenderTargetMipmap(ke),ut.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let rt=0,Ut=Q.length;rt<Ut;rt++){let Xt=Q[rt],$t=Xt.object,Wn=Xt.geometry,kt=Xt.material,Je=Xt.group;if(kt.side===Nn&&$t.layers.test(de.layers)){let yn=kt.side;kt.side=Vn,kt.needsUpdate=!0,on($t,le,de,Wn,kt,Je),kt.side=yn,kt.needsUpdate=!0,gt=!0}}gt===!0&&(P.updateMultisampleRenderTarget(ke),P.updateRenderTargetMipmap(ke))}M.setRenderTarget(Qe),M.setClearColor(R,U),ft!==void 0&&(de.viewport=ft),M.toneMapping=tt}function Ei(N,Q,le){let de=Q.isScene===!0?Q.overrideMaterial:null;for(let ne=0,ke=N.length;ne<ke;ne++){let Ye=N[ne],Qe=Ye.object,tt=Ye.geometry,ft=de===null?Ye.material:de,gt=Ye.group;Qe.layers.test(le.layers)&&on(Qe,Q,le,tt,ft,gt)}}function on(N,Q,le,de,ne,ke){N.onBeforeRender(M,Q,le,de,ne,ke),N.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ne.onBeforeRender(M,Q,le,de,N,ke),ne.transparent===!0&&ne.side===Nn&&ne.forceSinglePass===!1?(ne.side=Vn,ne.needsUpdate=!0,M.renderBufferDirect(le,Q,de,ne,N,ke),ne.side=Rr,ne.needsUpdate=!0,M.renderBufferDirect(le,Q,de,ne,N,ke),ne.side=Nn):M.renderBufferDirect(le,Q,de,ne,N,ke),N.onAfterRender(M,Q,le,de,ne,ke)}function Pn(N,Q,le){Q.isScene!==!0&&(Q=fe);let de=Re.get(N),ne=m.state.lights,ke=m.state.shadowsArray,Ye=ne.state.version,Qe=Ue.getParameters(N,ne.state,ke,Q,le),tt=Ue.getProgramCacheKey(Qe),ft=de.programs;de.environment=N.isMeshStandardMaterial?Q.environment:null,de.fog=Q.fog,de.envMap=(N.isMeshStandardMaterial?J:C).get(N.envMap||de.environment),de.envMapRotation=de.environment!==null&&N.envMap===null?Q.environmentRotation:N.envMapRotation,ft===void 0&&(N.addEventListener("dispose",Fe),ft=new Map,de.programs=ft);let gt=ft.get(tt);if(gt!==void 0){if(de.currentProgram===gt&&de.lightsStateVersion===Ye)return Vr(N,Qe),gt}else Qe.uniforms=Ue.getUniforms(N),N.onBeforeCompile(Qe,M),gt=Ue.acquireProgram(Qe,tt),ft.set(tt,gt),de.uniforms=Qe.uniforms;let rt=de.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(rt.clippingPlanes=Te.uniform),Vr(N,Qe),de.needsLights=Ol(N),de.lightsStateVersion=Ye,de.needsLights&&(rt.ambientLightColor.value=ne.state.ambient,rt.lightProbe.value=ne.state.probe,rt.directionalLights.value=ne.state.directional,rt.directionalLightShadows.value=ne.state.directionalShadow,rt.spotLights.value=ne.state.spot,rt.spotLightShadows.value=ne.state.spotShadow,rt.rectAreaLights.value=ne.state.rectArea,rt.ltc_1.value=ne.state.rectAreaLTC1,rt.ltc_2.value=ne.state.rectAreaLTC2,rt.pointLights.value=ne.state.point,rt.pointLightShadows.value=ne.state.pointShadow,rt.hemisphereLights.value=ne.state.hemi,rt.directionalShadowMap.value=ne.state.directionalShadowMap,rt.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,rt.spotShadowMap.value=ne.state.spotShadowMap,rt.spotLightMatrix.value=ne.state.spotLightMatrix,rt.spotLightMap.value=ne.state.spotLightMap,rt.pointShadowMap.value=ne.state.pointShadowMap,rt.pointShadowMatrix.value=ne.state.pointShadowMatrix),de.currentProgram=gt,de.uniformsList=null,gt}function Zn(N){if(N.uniformsList===null){let Q=N.currentProgram.getUniforms();N.uniformsList=Gs.seqWithValue(Q.seq,N.uniforms)}return N.uniformsList}function Vr(N,Q){let le=Re.get(N);le.outputColorSpace=Q.outputColorSpace,le.batching=Q.batching,le.batchingColor=Q.batchingColor,le.instancing=Q.instancing,le.instancingColor=Q.instancingColor,le.instancingMorph=Q.instancingMorph,le.skinning=Q.skinning,le.morphTargets=Q.morphTargets,le.morphNormals=Q.morphNormals,le.morphColors=Q.morphColors,le.morphTargetsCount=Q.morphTargetsCount,le.numClippingPlanes=Q.numClippingPlanes,le.numIntersection=Q.numClipIntersection,le.vertexAlphas=Q.vertexAlphas,le.vertexTangents=Q.vertexTangents,le.toneMapping=Q.toneMapping}function ys(N,Q,le,de,ne){Q.isScene!==!0&&(Q=fe),P.resetTextureUnits();let ke=Q.fog,Ye=de.isMeshStandardMaterial?Q.environment:null,Qe=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Nr,tt=(de.isMeshStandardMaterial?J:C).get(de.envMap||Ye),ft=de.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,gt=!!le.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),rt=!!le.morphAttributes.position,Ut=!!le.morphAttributes.normal,Xt=!!le.morphAttributes.color,$t=Cr;de.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&($t=M.toneMapping);let Wn=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,kt=Wn!==void 0?Wn.length:0,Je=Re.get(de),yn=m.state.lights;if(X===!0&&(re===!0||N!==V)){let Jn=N===V&&de.id===D;Te.setState(de,N,Jn)}let Ft=!1;de.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==yn.state.version||Je.outputColorSpace!==Qe||ne.isBatchedMesh&&Je.batching===!1||!ne.isBatchedMesh&&Je.batching===!0||ne.isBatchedMesh&&Je.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Je.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Je.instancing===!1||!ne.isInstancedMesh&&Je.instancing===!0||ne.isSkinnedMesh&&Je.skinning===!1||!ne.isSkinnedMesh&&Je.skinning===!0||ne.isInstancedMesh&&Je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Je.instancingMorph===!1&&ne.morphTexture!==null||Je.envMap!==tt||de.fog===!0&&Je.fog!==ke||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Te.numPlanes||Je.numIntersection!==Te.numIntersection)||Je.vertexAlphas!==ft||Je.vertexTangents!==gt||Je.morphTargets!==rt||Je.morphNormals!==Ut||Je.morphColors!==Xt||Je.toneMapping!==$t||Je.morphTargetsCount!==kt)&&(Ft=!0):(Ft=!0,Je.__version=de.version);let On=Je.currentProgram;Ft===!0&&(On=Pn(de,Q,ne));let fr=!1,In=!1,mo=!1,rn=On.getUniforms(),ki=Je.uniforms;if(we.useProgram(On.program)&&(fr=!0,In=!0,mo=!0),de.id!==D&&(D=de.id,In=!0),fr||V!==N){ht.reverseDepthBuffer?(ue.copy(N.projectionMatrix),cv(ue),uv(ue),rn.setValue(H,"projectionMatrix",ue)):rn.setValue(H,"projectionMatrix",N.projectionMatrix),rn.setValue(H,"viewMatrix",N.matrixWorldInverse);let Jn=rn.map.cameraPosition;Jn!==void 0&&Jn.setValue(H,_e.setFromMatrixPosition(N.matrixWorld)),ht.logarithmicDepthBuffer&&rn.setValue(H,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&rn.setValue(H,"isOrthographic",N.isOrthographicCamera===!0),V!==N&&(V=N,In=!0,mo=!0)}if(ne.isSkinnedMesh){rn.setOptional(H,ne,"bindMatrix"),rn.setOptional(H,ne,"bindMatrixInverse");let Jn=ne.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),rn.setValue(H,"boneTexture",Jn.boneTexture,P))}ne.isBatchedMesh&&(rn.setOptional(H,ne,"batchingTexture"),rn.setValue(H,"batchingTexture",ne._matricesTexture,P),rn.setOptional(H,ne,"batchingIdTexture"),rn.setValue(H,"batchingIdTexture",ne._indirectTexture,P),rn.setOptional(H,ne,"batchingColorTexture"),ne._colorsTexture!==null&&rn.setValue(H,"batchingColorTexture",ne._colorsTexture,P));let Hr=le.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&$e.update(ne,le,On),(In||Je.receiveShadow!==ne.receiveShadow)&&(Je.receiveShadow=ne.receiveShadow,rn.setValue(H,"receiveShadow",ne.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(ki.envMap.value=tt,ki.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&Q.environment!==null&&(ki.envMapIntensity.value=Q.environmentIntensity),In&&(rn.setValue(H,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&kl(ki,mo),ke&&de.fog===!0&&Oe.refreshFogUniforms(ki,ke),Oe.refreshMaterialUniforms(ki,de,$,B,m.state.transmissionRenderTarget[N.id]),Gs.upload(H,Zn(Je),ki,P)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Gs.upload(H,Zn(Je),ki,P),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&rn.setValue(H,"center",ne.center),rn.setValue(H,"modelViewMatrix",ne.modelViewMatrix),rn.setValue(H,"normalMatrix",ne.normalMatrix),rn.setValue(H,"modelMatrix",ne.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let Jn=de.uniformsGroups;for(let _s=0,Bl=Jn.length;_s<Bl;_s++){let Ko=Jn[_s];q.update(Ko,On),q.bind(Ko,On)}}return On}function kl(N,Q){N.ambientLightColor.needsUpdate=Q,N.lightProbe.needsUpdate=Q,N.directionalLights.needsUpdate=Q,N.directionalLightShadows.needsUpdate=Q,N.pointLights.needsUpdate=Q,N.pointLightShadows.needsUpdate=Q,N.spotLights.needsUpdate=Q,N.spotLightShadows.needsUpdate=Q,N.rectAreaLights.needsUpdate=Q,N.hemisphereLights.needsUpdate=Q}function Ol(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(N,Q,le){Re.get(N.texture).__webglTexture=Q,Re.get(N.depthTexture).__webglTexture=le;let de=Re.get(N);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=le===void 0,de.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Q){let le=Re.get(N);le.__webglFramebuffer=Q,le.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(N,Q=0,le=0){E=N,T=Q,S=le;let de=!0,ne=null,ke=!1,Ye=!1;if(N){let tt=Re.get(N);if(tt.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(H.FRAMEBUFFER,null),de=!1;else if(tt.__webglFramebuffer===void 0)P.setupRenderTarget(N);else if(tt.__hasExternalTextures)P.rebindTextures(N,Re.get(N.texture).__webglTexture,Re.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let rt=N.depthTexture;if(tt.__boundDepthTexture!==rt){if(rt!==null&&Re.has(rt)&&(N.width!==rt.image.width||N.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(N)}}let ft=N.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Ye=!0);let gt=Re.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(gt[Q])?ne=gt[Q][le]:ne=gt[Q],ke=!0):N.samples>0&&P.useMultisampledRTT(N)===!1?ne=Re.get(N).__webglMultisampledFramebuffer:Array.isArray(gt)?ne=gt[le]:ne=gt,b.copy(N.viewport),y.copy(N.scissor),I=N.scissorTest}else b.copy(xe).multiplyScalar($).floor(),y.copy(ve).multiplyScalar($).floor(),I=Y;if(we.bindFramebuffer(H.FRAMEBUFFER,ne)&&de&&we.drawBuffers(N,ne),we.viewport(b),we.scissor(y),we.setScissorTest(I),ke){let tt=Re.get(N.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt.__webglTexture,le)}else if(Ye){let tt=Re.get(N.texture),ft=Q||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,tt.__webglTexture,le||0,ft)}D=-1},this.readRenderTargetPixels=function(N,Q,le,de,ne,ke,Ye){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){we.bindFramebuffer(H.FRAMEBUFFER,Qe);try{let tt=N.texture,ft=tt.format,gt=tt.type;if(!ht.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=N.width-de&&le>=0&&le<=N.height-ne&&H.readPixels(Q,le,de,ne,We.convert(ft),We.convert(gt),ke)}finally{let tt=E!==null?Re.get(E).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(N,Q,le,de,ne,ke,Ye){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){let tt=N.texture,ft=tt.format,gt=tt.type;if(!ht.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=N.width-de&&le>=0&&le<=N.height-ne){we.bindFramebuffer(H.FRAMEBUFFER,Qe);let rt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.bufferData(H.PIXEL_PACK_BUFFER,ke.byteLength,H.STREAM_READ),H.readPixels(Q,le,de,ne,We.convert(ft),We.convert(gt),0);let Ut=E!==null?Re.get(E).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Ut);let Xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await lv(H,Xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,rt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ke),H.deleteBuffer(rt),H.deleteSync(Xt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Q=null,le=0){N.isTexture!==!0&&(ja("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,N=arguments[1]);let de=Math.pow(2,-le),ne=Math.floor(N.image.width*de),ke=Math.floor(N.image.height*de),Ye=Q!==null?Q.x:0,Qe=Q!==null?Q.y:0;P.setTexture2D(N,0),H.copyTexSubImage2D(H.TEXTURE_2D,le,0,0,Ye,Qe,ne,ke),we.unbindTexture()},this.copyTextureToTexture=function(N,Q,le=null,de=null,ne=0){N.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,N=arguments[1],Q=arguments[2],ne=arguments[3]||0,le=null);let ke,Ye,Qe,tt,ft,gt;le!==null?(ke=le.max.x-le.min.x,Ye=le.max.y-le.min.y,Qe=le.min.x,tt=le.min.y):(ke=N.image.width,Ye=N.image.height,Qe=0,tt=0),de!==null?(ft=de.x,gt=de.y):(ft=0,gt=0);let rt=We.convert(Q.format),Ut=We.convert(Q.type);P.setTexture2D(Q,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let Xt=H.getParameter(H.UNPACK_ROW_LENGTH),$t=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Wn=H.getParameter(H.UNPACK_SKIP_PIXELS),kt=H.getParameter(H.UNPACK_SKIP_ROWS),Je=H.getParameter(H.UNPACK_SKIP_IMAGES),yn=N.isCompressedTexture?N.mipmaps[ne]:N.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,yn.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yn.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Qe),H.pixelStorei(H.UNPACK_SKIP_ROWS,tt),N.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ne,ft,gt,ke,Ye,rt,Ut,yn.data):N.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ne,ft,gt,yn.width,yn.height,rt,yn.data):H.texSubImage2D(H.TEXTURE_2D,ne,ft,gt,ke,Ye,rt,Ut,yn),H.pixelStorei(H.UNPACK_ROW_LENGTH,Xt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,$t),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Wn),H.pixelStorei(H.UNPACK_SKIP_ROWS,kt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Je),ne===0&&Q.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),we.unbindTexture()},this.copyTextureToTexture3D=function(N,Q,le=null,de=null,ne=0){N.isTexture!==!0&&(ja("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,de=arguments[1]||null,N=arguments[2],Q=arguments[3],ne=arguments[4]||0);let ke,Ye,Qe,tt,ft,gt,rt,Ut,Xt,$t=N.isCompressedTexture?N.mipmaps[ne]:N.image;le!==null?(ke=le.max.x-le.min.x,Ye=le.max.y-le.min.y,Qe=le.max.z-le.min.z,tt=le.min.x,ft=le.min.y,gt=le.min.z):(ke=$t.width,Ye=$t.height,Qe=$t.depth,tt=0,ft=0,gt=0),de!==null?(rt=de.x,Ut=de.y,Xt=de.z):(rt=0,Ut=0,Xt=0);let Wn=We.convert(Q.format),kt=We.convert(Q.type),Je;if(Q.isData3DTexture)P.setTexture3D(Q,0),Je=H.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)P.setTexture2DArray(Q,0),Je=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let yn=H.getParameter(H.UNPACK_ROW_LENGTH),Ft=H.getParameter(H.UNPACK_IMAGE_HEIGHT),On=H.getParameter(H.UNPACK_SKIP_PIXELS),fr=H.getParameter(H.UNPACK_SKIP_ROWS),In=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,$t.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,$t.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,tt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ft),H.pixelStorei(H.UNPACK_SKIP_IMAGES,gt),N.isDataTexture||N.isData3DTexture?H.texSubImage3D(Je,ne,rt,Ut,Xt,ke,Ye,Qe,Wn,kt,$t.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(Je,ne,rt,Ut,Xt,ke,Ye,Qe,Wn,$t.data):H.texSubImage3D(Je,ne,rt,Ut,Xt,ke,Ye,Qe,Wn,kt,$t),H.pixelStorei(H.UNPACK_ROW_LENGTH,yn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft),H.pixelStorei(H.UNPACK_SKIP_PIXELS,On),H.pixelStorei(H.UNPACK_SKIP_ROWS,fr),H.pixelStorei(H.UNPACK_SKIP_IMAGES,In),ne===0&&Q.generateMipmaps&&H.generateMipmap(Je),we.unbindTexture()},this.initRenderTarget=function(N){Re.get(N).__webglFramebuffer===void 0&&P.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?P.setTextureCube(N,0):N.isData3DTexture?P.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?P.setTexture2DArray(N,0):P.setTexture2D(N,0),we.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,we.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===hd?"display-p3":"srgb",t.unpackColorSpace=Wt.workingColorSpace===xl?"display-p3":"srgb"}};var eo=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var to=class extends Lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new Z,cl=new Z,Lf=new Jt,Lo=new ko,Oa=new $s,Bc=new Z,Df=new Z,zo=class extends Hn{constructor(e=new Un,t=new to){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ll.fromBufferAttribute(t,r-1),cl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),Oa.radius+=s,e.ray.intersectsSphere(Oa)===!1)return;Lf.copy(r).invert(),Lo.copy(e.ray).applyMatrix4(Lf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let h=u.getX(v),w=u.getX(v+1),M=Ba(this,e,Lo,c,h,w);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(f),h=Ba(this,e,Lo,c,v,m);h&&t.push(h)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let h=Ba(this,e,Lo,c,v,v+1);h&&t.push(h)}if(this.isLineLoop){let v=Ba(this,e,Lo,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ba(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(ll.fromBufferAttribute(o,r),cl.fromBufferAttribute(o,s),t.distanceSqToSegment(ll,cl,Bc,Df)>i)return;Bc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bc);if(!(c<e.near||c>e.far))return{distance:c,point:Df.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Nf=new Z,Uf=new Z,qu=class extends zo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Nf.fromBufferAttribute(t,r),Uf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Nf.distanceTo(Uf);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vo=class extends li{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ul=class n extends Un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new Z,p=new Z,f=[],g=[],v=[],m=[];for(let h=0;h<=i;h++){let w=[],M=h/i,A=0;h===0&&o===0?A=.5/t:h===i&&c===Math.PI&&(A=-.5/t);for(let T=0;T<=t;T++){let S=T/t;d.x=-e*Math.cos(r+S*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+S*s)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),m.push(S+A,1-M),w.push(l++)}u.push(w)}for(let h=0;h<i;h++)for(let w=0;w<t;w++){let M=u[h][w+1],A=u[h][w],T=u[h+1][w],S=u[h+1][w+1];(h!==0||o>0)&&f.push(M,A,S),(h!==i-1||c<Math.PI)&&f.push(A,T,S)}this.setIndex(f),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dr=class extends Lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ep,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends Dr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function za(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var no=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xu=class extends no{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:s=e,a=2*t-i;break;case Vh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zh:o=e,c=2*i-t;break;case Vh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,h=-p*m+2*p*v-p*g,w=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,A=f*m-f*v;for(let T=0;T!==a;++T)s[T]=h*o[u+T]+w*o[l+T]+M*o[c+T]+A*o[d+T];return s}},ju=class extends no{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let p=0;p!==a;++p)s[p]=o[l+p]*d+o[c+p]*u;return s}},Yu=class extends no{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Li=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Tu:t=this.InterpolantFactoryMethodLinear;break;case cc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Tu;case this.InterpolantFactoryMethodSmooth:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&sb(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,p=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[p+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,p=o*i;for(let f=0;f!==i;++f)t[p+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Tu;var hs=class extends Li{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ya;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends Li{};$u.prototype.ValueTypeName="color";var Zu=class extends Li{};Zu.prototype.ValueTypeName="number";var Ju=class extends no{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ir.slerpFlat(s,0,o,l-a,o,l,c);return s}},hl=class extends Li{InterpolantFactoryMethodLinear(e){return new Ju(this.times,this.values,this.getValueSize(),e)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Li{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ya;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ku=class extends Li{};Ku.prototype.ValueTypeName="vector";var Qu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},ob=new Qu,ed=class{constructor(e){this.manager=e!==void 0?e:ob,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends Hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fl=class extends Ho{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zc=new Jt,Ff=new Z,kf=new Z,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Of=new Jt,Do=new Z,Vc=new Z,td=class extends pl{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Do.setFromMatrixPosition(e.matrixWorld),i.position.copy(Do),Vc.copy(i.position),Vc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vc),i.updateMatrixWorld(),r.makeTranslation(-Do.x,-Do.y,-Do.z),Of.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of)}},ml=class extends Ho{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nd=class extends pl{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pd="\\[\\]\\.:\\/",ab=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",lb="[^"+pd.replace("\\.","")+"]",cb=/((?:WC+[\/:])*)/.source.replace("WC",md),ub=/(WCOD+)?/.source.replace("WCOD",lb),db=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),fb=new RegExp("^"+cb+ub+db+hb+"$"),pb=["material","materials","bones","map"],id=class{constructor(e,t,i){let r=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ab,"")}static parseTrackName(e){let t=fb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);pb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=id;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NM=new Float32Array(1);var Bf=new Jt,ps=class{constructor(e,t,i=0,r=1/0){this.ray=new ko(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(e,t=!0,i=[]){return rd(e,this,i,t),i.sort(zf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)rd(e[r],this,i,t);return i.sort(zf),i}};function zf(n,e){return n.distance-e.distance}function rd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)rd(s[o],e,t,!0)}}var Va=new vi,gl=class extends qu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Un;s.setIndex(new Mn(i,1)),s.setAttribute("position",new Mn(r,3)),super(s,new to({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Va.setFromObject(this.object),Va.isEmpty())return;let t=Va.min,i=Va.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var ro=(n,e,t)=>So(n,e,Object.entries(t)),cr=Math.PI/180,jn=n=>+n.toFixed(3),mb=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),ur=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function gd(){let n=_t("date"),e=Date.parse(_t("fromDay")),t=Date.parse(_t("toDay"));if(_t("period")==="day")return[n];if(_t("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function vd(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let c=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*c,Math.atan2(i-o*c,s*c)/cr]}function gb({m:n,times:e,position:t,mode:i}){let r=Math.max(cn("radius"),Math.ceil(n.radius+3)),s=cn("margin"),o=[],a=i==="calendar"?[720]:e;for(let d of gd())for(let p of a){let f=t(p,Kt(d));for(let g of[-1,1])for(let v=-6;v<=6;v++){let m=vd(f,r,g*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);m&&o.push(m)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(o.reduce((d,p)=>Math.max(d,Math.abs(p[1])*2),15)+2*s/r/cr)),l=Array.from({length:41},(d,p)=>{let f=(p/40-.5)*c,g=o.filter(h=>Math.abs(f-h[1])<c/40+8+s/r/cr);g.length||(g=[o.reduce((h,w)=>Math.abs(h[1]-f)<Math.abs(w[1]-f)?h:w)]);let v=g.reduce((h,w)=>Math.min(h,w[0]),1/0)-s,m=g.reduce((h,w)=>Math.max(h,w[0]),-1/0)+s;return[jn((v+m)/2),jn(Math.max(n.length*.55,m-v))]}),u=Math.max(...l.map(([d,p])=>2*Math.abs(d)+p));if(u>cn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ve("radius").value=r,Ve("aperture").value=c;for(let d of["rx","ry","rz","tilt"])Ve(d).value=0;return["orbit","sella","petal","double"].includes(_t("receiver"))||(Ve("receiver").value="orbit"),Ve("envelope").value=JSON.stringify({rows:l,width:u}),o.length+" puntos \xB7 "+gd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function dp({m:n,marks:e,scale:t,titles:i,back:r=!1,color:s="#26363a"}){let o=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),a=14,c=r?Math.ceil(5*Math.sqrt(Math.max(30,Math.min(260,Math.max(n.radius*t,n.length*.14*t)))/60)):0,l=n.planar?n.height/2:n.radius,u=[];for(let{s:M}of e.filter(A=>A.program))for(let A of[-1,1])for(let T of[-1,1]){let S=vd(M,o,A*n.length/2,T*l);S&&Math.abs(S[1])<150&&u.push(S)}if(!u.length)return null;let d=Math.min(300,Math.ceil(2*Math.max(...u.map(M=>Math.abs(M[1])))+22/o/cr)),p=Math.min(...u.map(M=>M[0]))-a-c,f=Math.max(...u.map(M=>M[0]))+a,g=jn(f-p),v=o*d*cr,m={hours:[],frame:[],signature:[]},h=3.6;m.frame.push([[1,1],[g-1,1],[g-1,v-1],[1,v-1],[1,1]]);let w=[];for(let{s:M,label:A,major:T}of e){let S=vd(M,o,0,0);if(!S)continue;let E=jn((S[1]/d+.5)*v);if(E<9||E>v-9)continue;let D=T?3.4:1.7;m.hours.push([[1,E],[1+D,E]],[[g-1-c-D,E],[g-1-c,E]]),T&&A&&w.every(V=>Math.abs(V-E)>h*1.25)&&w.push(E)&&m.signature.push({x:5.4,y:E+h*.35,t:A,f:h},{x:g-c-5.4,y:E+h*.35,t:A,f:h,a:"end"})}return m.signature.push({x:g/2,y:6,t:i[0],f:h*.86,a:"middle"},{x:g/2,y:v-4,t:i[1],f:h*.86,a:"middle"}),{r:o,arc:d,profile:{rows:[[jn((p+f)/2),g],[jn((p+f)/2),g]],width:g},art:{layers:m,w:g,h:v,stroke:.3,font:h,exclusion:0,color:s}}}function xd(n,{position:e}){let t=n.o.back,i=t&&n.o.r?1+n.o.thick/n.o.r:1,r=n.width,s=n.height,o=_t("date").slice(0,4),a=_t("date"),c={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},l=(h,w,M)=>c.signature.push({x:h,y:w,t:M}),u=(h,w)=>{w.length>1&&c[h].push(w)};function d(h,w){let M=e(h,Kt(w));if(M.alt<=0)return null;let A=n.trace(new Z,new Z(...M.world).negate());return A?.face.materialIndex===0?[jn((t?1-A.uv.x:A.uv.x)*r),jn((1-A.uv.y)*s)]:null}function p(h,w){let M=[];for(let A of w)(!A||M.length&&Math.abs(M.at(-1)[1]-A[1])>s*.55)&&(u(h,M),M=[]),A&&M.push(A);u(h,M)}let f=Math.max(1,cn("spacing"));if(_t("grid")==="polar"){for(let h=0;h<360;h+=30)u("grid",[[r/2,s/2],[r/2+Math.min(r,s)*.47*Math.cos(h*cr),s/2+Math.min(r,s)*.47*Math.sin(h*cr)]]);for(let h=f;h<Math.min(r,s)/2;h+=f)u("grid",Array.from({length:73},(w,M)=>[r/2+h*Math.cos(M*5*cr),s/2+h*Math.sin(M*5*cr)]))}else if(_t("grid")!=="off"){for(let h=f;h<r;h+=f)u("grid",[[h,0],[h,s]]);for(let h=f;h<s;h+=f)u("grid",[[0,h],[r,h]])}let g=Array.from({length:12},(h,w)=>o+"-"+String(w+1).padStart(2,"0")+"-21"),v=[o+"-12-21",o+"-03-20",o+"-06-21"];if(_t("lines")!=="off"){for(let h of _t("lines")==="monthly"?g:[a,...v])p("tracks",Array.from({length:73},(w,M)=>d(360+M*10,h)));for(let h=360;h<=1080;h+=Math.max(1,cn("hourStep")))p("hours",Array.from({length:13},(w,M)=>d(h,new Date(Date.UTC(+o,5,21+M*15)).toISOString().slice(0,10)))),h%60===0&&_t("lines")==="monthly"&&p("analemmas",[...g,g[0]].map(w=>{let M=wo(w,h,cn("lon"),_t("zone")).match(/(\d\d):(\d\d)/);if(!M)return null;let A=60*+M[1]+ +M[2]-h;return A-=1440*Math.round(A/1440),d(h-A,w)}))}if(_t("border")!=="off")for(let h of _t("border")==="two"?[.6,1.2]:[.6])u("frame",[[h,h],[r-h,h],[r-h,s-h],[h,s-h],[h,h]]);let m=n.o.kind==="screen"&&_t("marks")?JSON.parse(_t("marks")):null;if(m&&(c.hours.push(...m.layers.hours),c.signature.push(...m.layers.signature),_t("border")==="off"&&c.frame.push(...m.layers.frame)),_t("importArt")&&(c.external=JSON.parse(_t("importArt")).map(h=>h.map(([w,M])=>[w*r,M*s]))),_t("legendText")&&!m&&l(cn("tx"),cn("ty"),_t("legendText")),_t("coords")==="yes"&&l(2,s-2,_t("lat")+"\xB0  "+_t("lon")+"\xB0  "+_t("elev")+" m"),i!==1)for(let h in c)c[h]=c[h].map(w=>Array.isArray(w)?w.map(([M,A])=>[M,jn(A*i)]):{...w,y:jn(w.y*i)});return{layers:c,w:r,h:jn(s*i),stroke:cn("stroke"),font:cn("letterSize"),exclusion:cn("reserve"),color:m&&_t("inkColor")==="#885627"?m.color:_t("inkColor")}}function so(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,c,a,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=c,e.font=a+"px Georgia");for(let[d,p]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+c+'" fill="none">';for(let f of p){if(f.t!=null){if(![f.x,f.y].every(Number.isFinite))continue;let v=Number.isFinite(f.f)?f.f:a,m=["middle","end"].includes(f.a)?f.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=m==="middle"?"center":m,e.fillText(f.t,f.x,f.y)),u+='<text x="'+f.x+'" y="'+f.y+'" font-size="'+v+'" text-anchor="'+m+'" font-family="Georgia" stroke="none" fill="'+o+'">'+mb(f.t)+"</text>";continue}let g="M"+f.map(v=>v.map(jn).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),ur(i,r,u)}function hp(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ve("receiver").add(new Option(e,n));Ve("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+ro("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+pi("margin","Margen \xB7 mm",3,0,25)+pi("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ve("panel").insertAdjacentHTML("afterend",'<details data-section="inscripciones"><summary>Inscripciones \xB7 receptor</summary>'+ro("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+ro("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+ro("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+ro("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+ro("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+pi("spacing","Paso \xB7 mm",5,1,50)+pi("stroke","Trazo \xB7 mm",.12,.02,1)+pi("letterSize","Texto \xB7 mm",2,.5,8)+pi("reserve","Franja libre \xB7 mm",0,0,100)+pi("tx","X \xB7 mm",2,0,600)+pi("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function fp(n,e,t,i){Ve("emptyLines").onclick=()=>{Ve("importArt").value="",Ve("applyArt").click()},Ve("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),c=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(p=>u.getAttribute(p)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let p of d.split("M").filter(Boolean)){let f=p.trim().split(/[ ,L\s]+/).map(Number);if(f.length<4||f.length%2||!f.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:f.length/2},(g,v)=>[(f[2*v]-c[0])/c[2],(f[2*v+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");Ve("importArt").value=JSON.stringify(l),Ve("applyArt").click()}catch(o){Ve("artInfo").textContent=o.message}finally{s.target.value=""}},Ve("adapt").onclick=async()=>{let s=Ve("adaptInfo");try{let o=gb(n());Ve("art").value="",e(!1);let{m:a,viewer:c,times:l,position:u,mode:d}=n(),p=c.receiver,f=d==="calendar"?[720]:l,g=gd(),v=Ve("cover"),m=v.getContext("2d");v.hidden=!1,m.clearRect(0,0,480,180);let h=0,w=0;for(let[M,A]of g.entries()){if(c.receiver!==p)return;for(let[T,S]of f.entries()){let E=i(p,a,u(S,Kt(A)));m.fillStyle=E.open?E.hits===E.open?"#479f83":E.hits?"#d19a41":"#c55043":"#566465",m.fillRect(480*T/f.length,180*M/g.length,480/f.length-1,180/g.length-1),h+=E.open,w+=E.hits}s.textContent=o+" "+w+"/"+h+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){Ve("artInfo").textContent="Activa primero un receptor.";return}return xd(s,n())}Ve("applyArt").onclick=()=>{let s=r();s&&(Ve("art").value=JSON.stringify(s),e(!1),Ve("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ve("clearArt").onclick=()=>{Ve("art").value="",e(!1)},Ve("svgArt").onclick=()=>{let s=r();s&&t("svg",so(s),"inscripciones")}}function pp(n,e){let t=jn,{o:i,width:r}=n,s=e.h,o=["screen","orbit","petal","double"].includes(i.kind),a=Array.from({length:121},(p,f)=>o?n.section(f/120):[0,r]),c=Math.min(...a.map(([p,f])=>p-f/2)),l=Math.max(...a.map(([p,f])=>p+f/2));function u([p,f]){let[g,v]=o?n.section(Math.max(0,Math.min(1,f/s))):[0,r];return[t(i.back?l-g+(p/r-.5)*v:g-c+(p/r-.5)*v),t(f)]}let d=[...a.map((p,f)=>u([0,s*f/120])),...a.map((p,f)=>u([r,s*f/120])).reverse()];return d.push(d[0]),{map:u,loop:d,sections:a,approx:["sphere","sella","spiral"].includes(i.kind),wide:t(l-c),h:s,w:r}}function yd(n,e){let{o:t,width:i}=n;return t.engrave==="Ninguno"?"":'<g data-capa="grabado" fill="none" stroke="black" stroke-width=".08">'+Array.from({length:21},(r,s)=>'<path d="M0 '+s*e/20+"h"+(s%5?7:15)*i/512+'"/>').join("")+"</g>"+(t.engrave==="Escala y nombre"?'<text x="'+20*i/512+'" y="'+18*e/512+'" font-size="'+14*e/512+'" font-family="Georgia">SunMagic</text>':"")}var vb=n=>String(Math.round(n*10)/10).replace(".",",");function mp(n,e){let t=jn,{map:i,loop:r,approx:s,wide:o,h:a}=pp(n,e),{o:c}=n,l='<path data-capa="'+(s?"referencia":"corte")+'" fill="none" stroke="black" d="M'+r.slice(0,-1).map(p=>p.join(" ")).join("L")+'Z"/>',u=["flat","axial"].includes(c.kind),d=c.back?"exterior":"interior";return{name:"receptor",title:"Receptor \xB7 cara "+d,w:o,h:t(a),note:s?"AVISO: esta superficie no se puede aplanar sin deformarla. El dibujo es un mapa orientativo: no lo cortes ni lo pegues.":u?"Pieza plana.":"Cara "+d+" de un cilindro de \xD8 "+vb(2*(c.r+(c.back?c.thick:0)))+" mm. "+(c.back?"Sirve con eje rotatorio, con el arco en vertical, o en plano sobre una l\xE1mina fina.":"El haz no entra bien: graba en plano una l\xE1mina fina y p\xE9gala."),sources:[{svg:ur(o,t(a),l)},{svg:so(e),map:i},{svg:ur(n.width,a,yd(n,a)),map:i}]}}function gp(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,c=i.radius+25,l=jn,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(I,R,U,O)=>u+='<rect x="'+I+'" y="'+R+'" width="'+U+'" height="'+O+'"/>';d(a+t.B,c-i.radius*.58,i.length,i.radius),d(a-5,c+18,10,r),d(a-t.foot,c+t.H,2*t.foot,7),d(a-6,c-6,12,24),d(a+4,c-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let p=(I,R,U)=>'<text x="'+I+'" y="'+R+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+U+"</text>";u+=p(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+p(a+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+p(a+8,c+18,"Eje \xD84 \xB7 Z")+p(a+8,c+20+r/2,"\xD810 \xD7 "+r)+p(a-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let f={"planos/alzado.svg":ur(s,o,u)};if(!n)return f;f["receptor/completo.svg"]=so(e);for(let I of Object.keys(e.layers))f["receptor/"+I+".svg"]=so(e,null,I);let{map:g,loop:v,sections:m,approx:h,wide:w,h:M,w:A}=pp(n,e),{o:T}=n,S=h?"receptor/mapa-uv":"receptor/desarrollo-"+(T.back?"exterior":"interior"),E=[[h?"UV":"CUT",v]];for(let[I,R]of Object.entries(e.layers))for(let U of R)if(Array.isArray(U)){let O=[];for(let B=1;B<U.length;B++){let[$,W]=U[B-1],[ye,xe]=U[B],ve=Math.min(240,Math.max(1,Math.ceil(Math.hypot(ye-$,xe-W))));for(let Y=0;Y<=ve;Y++){let K=[$+(ye-$)*Y/ve,W+(xe-W)*Y/ve];e.exclusion>0&&Math.abs(K[0]-A/2)<e.exclusion/2?(O.length>1&&E.push([I,O]),O=[]):O.push(g(K))}}O.length>1&&E.push([I,O])}let D=E.map(([I,R])=>'<polyline data-layer="'+I+'" stroke="'+(I==="CUT"?"#d02824":"#175791")+'" points="'+R.map(U=>U.join(",")).join(" ")+'"/>'),V=I=>ur(w,l(M),'<g fill="none" stroke-width="'+e.stroke+'">'+I+"</g>");f[S+".svg"]=V(D.join("")),f[S+"-contorno.svg"]=V(D[0]);let b=["0","SECTION","2","ENTITIES"];for(let[I,R]of E)for(let U=1;U<R.length;U++){let[O,B]=R[U-1],[$,W]=R[U];(O!==$||B!==W)&&b.push(0,"LINE",8,I,10,l(O),20,l(M-B),30,0,11,l($),21,l(M-W),31,0)}f[S+".dxf"]=b.concat(0,"ENDSEC",0,"EOF","").join(`
`);let y=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let I=0;I<=12;I++){let R=0;for(let O=0;O<80;O++)R+=n.point(O/80,I/12).distanceTo(n.point((O+1)/80,I/12));let U=m[I*10][1];y.push([l(I/12),l(U),l(R),l(R-U)].join(";"))}return f["receptor/deformacion.csv"]=y.join(`
`),f}var vp={magic:"0.28.0",dial:"0.16.0",digital:"0.18.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.16.0",engine:"0.10.0",custom:"0.8.0",planar:"0.18.0",shadow:"0.8.0"};var oo=n=>!["off","flat","cylinder"].includes(n),_d=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t),xp=(n,e,t)=>n+(e-n)*t,_p=(n,e,t)=>Math.max(e,Math.min(t,n)),bd=n=>Math.sqrt(_p(n,30,260)/60),bp=(n,e)=>({rim:Math.max(0,e.width/2-n.length/2,e.o.back?e.width/2-e.section(.5)[0]-n.length/2:0),clear:3.4*bd(e.o.r)+2.5});function Mp(n,e){let{rim:t,clear:i}=bp(n,e),r=bd(e.o.r);return t+i+1.5+2.2*r+3.4*r+13.5}function yp(n,e){let t=r=>n[_p(r,0,n.length-1)],i=[];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let o=s/e,[a,c,l,u]=[t(r-1),t(r),t(r+1),t(r+2)];i.push(c.map((d,p)=>.5*(2*c[p]+(l[p]-a[p])*o+(2*a[p]-5*c[p]+4*l[p]-u[p])*o*o+(3*c[p]-a[p]-3*l[p]+u[p])*o**3)))}return[...i,n.at(-1)]}function wp({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,o=[],a=T=>(o.push(T),T),c={mounts:[],error:"",parts:[]},{r:l,thick:u,arc:d}=r.o,p=r.width,f=r.height,g=bd(l),{rim:v,clear:m}=bp(e,r),h=(T,S,E)=>t.inverse(r.point(T/p,.5+S/f,E).toArray()),w=(T,S)=>{let E=V=>a(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(T.flat()),triVerts:new Uint32Array(V.flat())}))),D=E(S);if(D.status()!=="NoError"||Math.abs(D.volume())<1)throw Error("Geometr\xEDa del soporte no v\xE1lida");return D.volume()<0?E(S.map(V=>[V[0],V[2],V[1]])):D},M=T=>{let S=a(s.sphere(1,28)),E=T.map(([D,V,b,y])=>a(a(S.scale(y)).translate([D,V,b])));return a(s.union(E.slice(1).map((D,V)=>a(s.hull([E[V],D])))))};function A(T){let S=Math.max(24,Math.ceil(d/3)),E=12,D=(S+1)*(E+1),V=[],b=[];for(let R of[-T,u])for(let U=0;U<=S;U++)for(let O=0;O<=E;O++)V.push(t.inverse(r.point(O/E,U/S,R).toArray()));let y=(R,U,O)=>R*D+U*(E+1)+O,I=(R,U,O,B)=>b.push([R,U,O],[R,O,B]);for(let R=0;R<S;R++){for(let U=0;U<E;U++)I(y(0,R,U),y(0,R+1,U),y(0,R+1,U+1),y(0,R,U+1)),I(y(1,R,U),y(1,R,U+1),y(1,R+1,U+1),y(1,R+1,U));I(y(0,R,0),y(1,R,0),y(1,R+1,0),y(0,R+1,0)),I(y(0,R,E),y(0,R+1,E),y(1,R+1,E),y(1,R,E))}for(let R=0;R<E;R++)I(y(0,0,R),y(0,0,R+1),y(1,0,R+1),y(1,0,R)),I(y(0,S,R),y(1,S,R),y(1,S,R+1),y(0,S,R+1));return w(V,b)}try{let T=w(r.mesh.vertices.map(W=>t.inverse(W)),r.mesh.faces),S=w(i.parts[0].mesh.vertices.map(W=>t.inverse(_d(W,i.center,-1))),i.parts[0].mesh.faces),E=h(-m*.55,0,u+2.6*g),D=[-(e.length/2+v+m+1.5),-i.y-3.2],V=E[1]-D[1],b=yp([[D[0]+1,D[1]+1,0,3.7],[D[0],D[1]-4,0,4.2],[D[0]-2.2*g,D[1]+V*.42,xp(0,E[2],.42),3.2*g],[D[0]-1.2*g,D[1]+V*.78,xp(0,E[2],.78),3.5*g],[...E,4.4*g],[...h(r.o.back?0:p*.16,0,u+2*g),4.5*g]],9),y=Math.min(f*.43,l*1.35),I=W=>yp(r.o.back?[[0,0,3.9*g],[0,W*y*.3,3.4*g],[0,W*y*.65,2.8*g],[0,W*y,2*g]]:[[p*.05,0,3.9*g],[p*.3,W*y*.07,3.6*g],[p*.47,W*y*.3,3.2*g],[p*.52,W*y*.65,2.6*g],[p*.5,W*y,1.9*g]],7).map(([ye,xe,ve])=>[...h(ye,xe,u+ve*.35),ve]),U=a(s.difference([a(s.union([M(b),M(I(-1)),M(I(1))])),A(Math.min(12,l*.3)),T,S])).decompose().map(a).sort((W,ye)=>ye.volume()-W.volume())[0];if(!U||U.status()!=="NoError")throw Error("No se pudo cerrar el soporte");let O=U.getMesh(),B=[],$=[];for(let W=0;W<O.vertProperties.length;W+=O.numProp)B.push(_d(t.forward(Array.from(O.vertProperties.slice(W,W+3))),i.center));for(let W=0;W<O.triVerts.length;W+=3)$.push(Array.from(O.triVerts.slice(W,W+3)));c.mounts=[-1,1].map(W=>_d(t.forward(h(r.o.back?1:p*.5,W*y*.9,u)),i.center)),c.parts.push({name:"16-soporte",material:"Cer\xE1mica",dir:t.forward([0,-1,0]),volume:+U.volume().toFixed(3),mesh:{vertices:B,faces:$},smooth:!0,note:"Una pieza, con asiento a medida en el portacartucho y en la espalda de la pantalla. Se pega con epoxi. Medidas ya cocidas: para porcelana, ampl\xEDa el molde seg\xFAn la contracci\xF3n de tu pasta. Tambi\xE9n vale en resina con esmalte en fr\xEDo"})}catch(T){c.error=T.message}finally{o.reverse().forEach(T=>T.delete())}return c}function Sp(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let c=new Uint8Array(a.reduce((d,p)=>d+(Array.isArray(p)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of a)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,o=0;for(let[a,c]of Object.entries(n)){let l=e.encode(a),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let v of u){d^=v;for(let m=0;m<8;m++)d=d>>>1^(d&1?3988292384:0)}let p=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],f=r([67324752],...p),g=r([33639248],20,...p,0,0,0,[0],[s]);t.push(f,l,u),i.push(g,l),s+=f.length+l.length+u.length,o+=g.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var Md,Ep=(n=new URL(".",document.querySelector('script[src*="studio.js"]').src).href)=>Md??(Md=new Promise((e,t)=>{let i=document.createElement("script");i.src=n+"laser.js?v=0280",i.onload=()=>e(globalThis.sunLaser),i.onerror=()=>{Md=null,t(Error("Archivos para l\xE1ser no disponibles"))},document.head.append(i)}));var Vt=n=>+n.toFixed(3),ui=Math.PI/180;function xi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function wd(n,e,t,i,r,s=0,o=!0,a=0,c=0){let l=n.Manifold,u=[],d=b=>(u.push(b),b),p=(b,y,I,R)=>d(b.translate([y,I,R])),f=(b,y,I,R,U,O)=>p(d(l.cube([R,U,O],!0)),b,y,I),g=(b,y,I=0,R=0,U=0,O=2,B=72)=>{let $=d(l.cylinder(y,b,b,B,!0));return O!==2&&($=d($.rotate(O===0?[0,90,0]:[-90,0,0]))),p($,I,R,U)},v=(...b)=>d(l.difference(b)),m=(...b)=>d(l.union(b)),h=e.radius,w=e.length,M=19+h*.67+(e.reach||0),A=i+18,T=Math.max(32,h*1.54+6)+c,S=Math.min(3.2,h*.185),E=[],D=[];function V(b,y,I,R,U,O=!1){if(I.status()!=="NoError"||I.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let B=O?d(I.rotate([0,0,r])):I,$=B.getMesh(),W={vertices:xi($.vertProperties),faces:xi($.triVerts)};return E.push({name:b,material:y,mesh:W,note:R,dir:U,volume:Vt(B.volume())}),I}try{let $=function(P,C,J,se,be){let ge=Math.max(8,Math.ceil(J/ui)),Ue=[];for(let[Be,st]of[[P,1],[C,-1]])for(let Te=0;Te<=ge;Te++){let He=st*J*(2*Te/ge-1);Ue.push([Be*Math.sin(He),Be*Math.cos(He)-e.bend])}let Oe=d(new n.CrossSection([Ue]));return p(d(d(Oe.extrude(be-se)).rotate([0,90,0])),se,I,0)},W=function(P,C){let{inner:J,outer:se,angle:be}=y,ge=Math.min(t,.1);return v($(J,se,be,P,C),$(Math.max(.1,J-9),se+9,e.edge-O/e.bend,M+O,M+w-O),...[0,e.separation].map(Ue=>$(e.bend+Ue-ge,e.bend+Ue+e.thickness+ge,e.edge+t/e.bend,M-t,M+w+t)))},ye=function(P,C){if(y)return W(P,C);let J=(P+C)/2,se=C-P;return v(f(J,I+b/2,0,se,b+2*U,2*(h+t+R)),f(M+w/2,I+b/2,0,w-2*O,b+20,2*(h-O)),...B())},xe=function(P,C){let J=P+C*(S-2)/2,se=v(g(h+t+1,S+2,J,I,0,0),f(J,I-h-2,0,S+4,2*h+2,2*h+8)),be=g(h+t,S+1,P+C*(S+1)/2,I,0,0);return v(se,be,f(P+C*(S+1)/2,I-h,0,S+1,2*h,2*h+6))},b=e.planar?e.separation+e.thickness:0,y=e.curved?gh(e,t,ws):null,I=y?-(y.lo+y.hi)/2:e.planar?-b/2:-h*.42,{wall:R,cover:U,lip:O}=ws,B=()=>[0,e.separation].map(P=>f(M+w/2,I+P+e.thickness/2,0,w+2*t,e.thickness+2*Math.min(t,.1),2*(h+t))),ve=d(l.hull([f(14,0,0,1,6,9),y?$(y.inner,y.outer,y.angle*.7,M-2.4,M-1.3):e.planar?f(M-2,0,0,1.3,b+2*U,h*1.35):f(M-1.6,0,0,1.3,Math.max(3,h*.65),h*1.35)])),Y=v(m(g(5.8,11.8),f(8,0,0,13,6,9),ve,e.planar?ye(M-2.4,M+w-1.4):xe(M,1)),g(3.025,14)),K=e.planar?null:p(d(d(l.sphere(h,64)).scale([.68,1,1])),M+w+1,I,0),X=e.planar?null:d(l.intersection([K,f(M+w+1+h/2,I+h/2,0,h,h,2*h+2)])),re=e.planar?ye(M+w-1.4,M+w+2.4):m(xe(M+w,-1),X);V("01-portacartucho","Aluminio",Y,(e.planar?(y?"Marco curvo de radio interior "+Vt(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Vt(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Vt(h+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),V(e.planar?"02-cierre":"02-nariz","Resina opaca",re,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Vt(h+t)+" \xB7 fondo 2 \xB7 labio "+Vt(S),[2,0,0],!0);let ue=v(m(f(-9,-15.9,0,9,4.2,12),f(-13,-7,0,5,17,12),g(4,27,-24.5,0,0,0),...[-1,1].map(P=>m(f(0,-7,P*7.8,12,14,3.6),g(6,3.6,0,0,P*7.8))),f(0,-15.9,0,12,4.2,19.2)),g(2.15,24),g(1.05,12,-27,0,0,2),g(1.05,12,-27,0,0,1));V("03-horquilla","Aluminio",ue,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let he=v(g(3,11.7),g(2.05,14));V("04-casquillo","Bronce",he,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let _e=(P,C,J,se)=>p(d(d(l.cylinder(J,P,C,96,!0)).rotate([-90,0,0])),0,se+J/2,0),oe=T*.88,fe=i-12,Ae=m(_e(oe,oe,3,-A),_e(oe,oe*.95,fe*.49,-A+2),_e(oe*.95,10,fe*.51+1,-A+2+fe*.49),_e(10,8,7,-27.5),g(6,4,0,-20,0,1)),Le=v(_e(oe-3,6,fe,-A-.1),g(6,i+1,0,-A+i/2,0,1)),H=v(Ae,Le,g(1.65,14,0,-24,0,1),g(1.65,14,0,-A+6,0,1));V("05-pedestal","Aluminio",H,"Campana \xD8"+Vt(2*oe)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let ct=v(m(g(T,5,0,-A-4.5,0,1),_e(T,T-2,2,-A-2)),g(2.2,10,0,-A-3,0,1),g(4,5,0,-A-5.3,0,1));V("06-base","Lat\xF3n",ct,"\xD8"+Vt(2*T)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),V("07-apoyo","Elast\xF3mero",v(g(T-1,1,0,-A-7.5,0,1),g(5,3,0,-A-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let ut=v(g(13,.8,0,0,-10),g(2.25,2,0,0,-10));V("08-limbo","Lat\xF3n",ut,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),V("09-eje","Acero",m(g(2,25,0,0,2.1),g(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),V("10-tuerca","Acero",v(g(4.04,3.2,0,0,11.2,2,6),g(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ht=(P,C,J)=>m(g(3.5,J,0,P+C*J/2,0,1),g(1.63,12.1,0,P-C*5.95,0,1));V("11-fijacion-superior","Acero",g(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),V("12-fijacion-inferior","Acero",ht(-A-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let we=d(g(4.075,65,0,0,0,0).rotate([0,0,s])),Ge=(P,C)=>d(d(g(P,C).rotate([a,0,0])).rotate([0,0,s])),Re=v(m(d(g(9,18,0,0,0,0).rotate([0,0,s])),g(5,15,0,-10.5,0,1)),we,Ge(1.1,28),g(1.65,10,0,-14,0,1));V("14-cojinete-polar","Bronce",Re,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),V("15-pasador","Acero",Ge(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Vt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let P of o?[...new Set([...Array.from({length:61},(C,J)=>J-30),r])]:[]){let C=d(Y.rotate([0,0,P])),J=d(l.intersection([C,ue])).volume();D.push([P,Vt(J)])}return{parts:E,tests:D,B:M,H:A,y:I,angle:r,foot:T,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function Cp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/ui,s=Math.atan2(-i,e)/ui,o=d=>{let p=Math.cos(s*ui),f=Math.sin(s*ui);return[d[0]*p-d[2]*f,d[1],d[0]*f+d[2]*p]},[a,c,l]=o(n.forward([0,1,0])),u=-a*Math.sin(r*ui)+c*Math.cos(r*ui);return{lat:Vt(r),turn:s,index:Vt(Math.atan2(l,u)/ui)}}function Rp(n,e,t,i,r,s=0){let o=i.forward([-27,0,0]),a=o.map(l=>-l),c=(l,u)=>l.map((d,p)=>d+u[p]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),a);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let p=Math.cos(s*ui),f=Math.sin(s*ui);l.mesh.vertices=l.mesh.vertices.map(([g,v,m])=>[g*p+m*f,v,-g*f+m*p])}d&&(l.mesh.vertices=l.mesh.vertices.map(p=>c(d(p),a)),l.dir=d(l.dir))}return n.lat=r,n}function _l(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function Pp(n,e,t,i,r,s,o){let a=i&&oo(i.o.kind);e.reach=a?Math.max(0,Mp(e,i)-19-e.radius*.67):0;let c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(g=>g.map((v,m)=>v+u.center[m])),faces:i.mesh.faces}});if(a){let g=12-(u.center[1]+u.H+8+i.minY);g>0&&(u=s(c=Math.ceil(g),0));let v=()=>Ip(n,[...u.parts.filter(m=>/^(05|06|07|14)-/.test(m.name)),d()]).some(m=>m.includes("13-receptor"));for(let m=0;m<10&&v();m++)u=s(c+=15,l)}let p=()=>{if(i&&o)try{yb(n,e,t,u,i)}catch(g){u.mountError=g.message}};p();let f={name:"00",material:"Resina opaca",mesh:{vertices:xi(r.points).map(g=>t.forward(g).map((v,m)=>v+u.center[m])),faces:xi(r.indices)}};for(let g=0;g<16;g++){let{weight:v,X:m,Z:h}=Lp([f,...u.parts,...a?[d()]:[]]),w=u.foot-1-Math.hypot(m,h)/v;if(w>=10)break;u=s(c,l+=Math.ceil((13-w)/2.4)),p()}return u}function yb(n,e,t,i,r){if(!oo(r.o.kind))return _b(n,i,r);let s=wp({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function _b(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(_l(n,t.mesh)),c=s(a.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(p=>Array.from({length:15},(f,g)=>t.point(p,.15+.05*g,t.o.thick).toArray().map((v,m)=>v+e.center[m]))).sort((p,f)=>p[1]-f[1]),u=[],d=0;for(let[p,f,g]of l){if(f-o<12||Math.hypot(p,g)<e.foot+8||u.some(E=>Math.hypot(E[0]-p,E[1]-g)<18))continue;if(++d>24)break;let v=(E,D,V)=>s(s(i.cylinder(D,E,E,32)).rotate([-90,0,0])).translate([p,V,g]),m=s(v(2.5,f-o+10,o)),h=s(v(7,3,o)),w=s(v(1.25,10,o-1)),T=s(i.difference([s(i.union([m,h])),w,c])).decompose().map(s).find(E=>E.boundingBox().min[1]<o+.01);if(!T||T.boundingBox().max[1]>f+9.99)continue;let S=T.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:T.volume(),mesh:{vertices:xi(S.vertProperties),faces:xi(S.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Vt(p)+" Z "+Vt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([p,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function Ip(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=_l(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(o.some((p,f)=>p>=u.max[f]-1e-5||a[f]<=u.min[f]+1e-5))continue;let d=n.Manifold.intersection([s,l]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let p=d.volume();p>1e-4&&i.push([e[c].name,r.name,p.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function Ap(n,e,t,i,r=_t("date")){let s=(u,d)=>[Vt(13+d*Math.sin(u*ui)),Vt(13-d*Math.cos(u*ui))],o='<g data-capa="referencia"><circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/></g>',a="";function c(u,d,p){let[f,g]=s(u,12-d),[v,m]=s(u,12);o+='<path d="M'+f+" "+g+"L"+v+" "+m+'"/>',p!=null&&l(u,9.3,p)}function l(u,d,p){let[f,g]=s(u,d);a+='<text x="'+f+'" y="'+g+'" text-anchor="middle" dominant-baseline="middle">'+p+"</text>"}if(n==="calendar"){let u=f=>{let g=Kt(r.slice(0,4)+"-"+String(f).padStart(2,"0")+"-21");return t==="digital"?$r(g,Math.min(330,i)):g},d=[[9.6,[12,1,2,3,4,5,6]],[8,[11,10,9,8,7]]],p=[];for(let[f,g]of d){let v=g.map(u),m=g.length>>1,h=[...v],w=Math.sign(v.at(-1)-v[0])||1,M=1/f/ui;for(let A=m+1;A<v.length;A++)h[A]=w*Math.max(w*v[A],w*h[A-1]+M);for(let A=m-1;A>=0;A--)h[A]=w*Math.min(w*v[A],w*h[A+1]-M);g.forEach((A,T)=>{p.some(S=>Math.abs(S-v[T])<1)||(p.push(v[T]),c(v[T],1.4)),l(h[T],f,A)})}}else if(n==="vernier")for(let u=0;u<=10;u++)c(u*.9,u%5?1:2),u%5===0&&l(u*.9+(u===10?1.8:0),9.3,u);else for(let u=-90;u<=90;u+=e)c(u,u%10===0?2:u%5===0?1.4:.75,u%10?null:u);return ur(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+o+'</g><g font-family="sans-serif" font-size=".83">'+a+"</g>")}function Tp({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let p=e.columns.slice(d,d+i).reduce((f,g)=>f+g.cuts.length,0);p>s&&(s=p,r=d)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=_l(n,{vertices:xi(t.points),faces:xi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([o,0,0]),u=n.Manifold.intersection([a,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:xi(d.vertProperties).map(([p,f,g])=>[p-o,-g,f]),faces:xi(d.triVerts)}}}finally{for(let d of[u,l,c,a])d.delete()}}var bb={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina blanca":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function Lp(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:o,mesh:{vertices:a,faces:c}}of n){let l=0,u=0,d=0;for(let[m,h,w]of c){let[M,A,T]=a[m],[S,E,D]=a[h],[V,b,y]=a[w],I=M*(E*y-D*b)-A*(S*y-D*V)+T*(S*b-E*V);l+=I,u+=I*(M+S+V),d+=I*(T+D+y)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let p=bb[o]||1,f=p*Math.abs(l)/6e3,g=u/(4*l),v=d/(4*l);r.push([s,p,Vt(f),Vt(g),Vt(v)].join(";")),e+=f,t+=f*g,i+=f*v}return{weight:e,X:t,Z:i,rows:r}}function Dp(){Ve("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ve("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Np(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=wd(a,s,u.gap,u.H-18,-cn("trim"),cn("lat")).tests;let d={vertices:xi(o.points).map(([T,S,E])=>n().sun.forward([T,S,E]).map((D,V)=>D+u.center[V])),faces:xi(o.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:o.volume,material:_t("process")==="filament"?"Filamento opaco":_t("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(T=>T.map((S,E)=>S+u.center[E])),faces:l.receiver.mesh.faces},material:_t("surface"),note:l.receiver.o.back?"Pantalla transl\xFAcida de "+String(l.receiver.o.thick).replace(".",",")+" mm, en porcelana fina o resina blanca. Prueba antes una muestra a contraluz. La escala va en la cara exterior":"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Ip(a,t);let p=u.tests.some(T=>T[1]>1e-4),f=s.axial-s.slot,g=d.vertices.reduce((T,S)=>Math.min(T,S[1]),1/0)+u.H+8;Ve("measures").textContent="Barrido terminal / horquilla \xB7 "+(p?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Vt(f)+" mm"+(f<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Vt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:v,X:m,Z:h,rows:w}=Lp(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...w];let M=u.foot-1-Math.hypot(m,h)/v;u.balance="Masa estimada "+Vt(v)+" g \xB7 margen est\xE1tico "+Vt(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ve("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?u.arms.length?" \xB7 Soporte de la pantalla en una pieza. ":" \xB7 Sin soporte para la pantalla. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let A=Ve("parts");A.replaceChildren();for(let T of t){let S=document.createElement("button");S.textContent=T.name+" \xB7 STL",S.onclick=()=>e("stl",Ai(T.mesh),T.name);let E=document.createElement("p");E.textContent=T.note,A.append(S,E)}return u}function r(s){try{s()}catch(o){Ve("measures").textContent=o.message,console.error(o)}}return Ve("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=Tp(s);e("stl",Ai(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),Ve("inspect").onclick=()=>r(i),Ve("collection").onchange=()=>{let[s,o,a,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ve("collection").selectedIndex];Ve("finish").value=s,Ve("surface").value=o,Ve("sheen").value=a,Ve("inkColor").value=c},Ve("scale").onclick=()=>e("svg",Ap("angular",cn("tick")),"limbo"),Ve("exportKit").onclick=()=>{Ve("files").close(),Ve("machine").open=!0,Ve("machine").scrollIntoView(),Ve("package").click()},Ve("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:vp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[f,g]of t.entries()){let v=(f===0||g.name.startsWith("02-")||o.m.planar&&f===1?"aditiva/":f===7?"corte/":f>=9&&f<=12?"comerciales/":g.name.startsWith("13-")?"receptor/":g.name.startsWith("15-")?"comerciales/":"cnc/")+g.name;c[v+".stl"]=Ai(g.mesh),g.mesh.faces.length<=35e3&&(c[v+".step"]=Zr(g.mesh)),l.push([g.name,1,g.material,g.note].join(";")),u.push('color("'+(f===0?"DimGray":f%2?"Goldenrod":"Silver")+'") import("'+v+'.stl");')}if(a&&!s.arms?.length){let f=(s.mounts||[]).map(([g,v])=>'<circle cx="'+Vt(g+300)+'" cy="'+Vt(v+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=ur(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+f+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(o.m.planar)for(let[f,g]of[["front","salida"],["back","entrada"]])c["laminas/"+g+".svg"]=oa(o.m,f),o.m.curved&&(c["laminas/"+g+"-curva.stl"]=Ai(sa(o.m,f)));else try{let f=Tp(o);c["control/probeta.stl"]=Ai(f.mesh),c["control/probeta.txt"]="Columnas "+f.first+" a "+(f.first+f.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(f){c["control/probeta.txt"]=f.message}c["solapes.csv"]=s.clashes.join(`
`),c["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,c["masas.csv"]=s.mass.join(`
`),c["equilibrio.txt"]=s.balance,c["limites-de-fabricacion.txt"]=Ve("buildAdvice").textContent+`
`+Ve("measures").textContent,c["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",c["bom.csv"]=l.join(`
`),c["montaje.scad"]=u.join(`
`),c["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(f=>f.join(";")).join(`
`),c["montaje.txt"]=[o.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",o.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":o.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla la base desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Presenta el soporte bajo el portacartucho y apoya la pantalla en sus dos ramas, con el borde inferior junto al codo. Comprueba que las cifras caen dentro. Pega las dos uniones con epoxi y sujeta el conjunto hasta que cure.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.",...a?.o.back?["","LECTURA POR DETR\xC1S. Las cifras de esta pieza van invertidas. La hora se lee por la cara exterior de la pantalla y por delante se ve en espejo. No sirve para una pantalla opaca."]:[],"","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF de la carpeta receptor no llevan texto. Los de la carpeta laser, s\xED.","laser contiene los grabados en SVG y DXF, con las letras como contornos. Empieza por laser/leeme.txt.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let f of["angular","calendar","vernier"])c["escalas/"+f+".svg"]=Ap(f,cn("tick"),o.mode,(cn("count")-1)*o.step/2);let d=a?xd(a,o):null;Object.assign(c,gp(a,d,s,o.m,s.H-18)),c["planos/alzado.svg"]=Mb(o.lib,t);let p=[["angular","Limbo de inclinaci\xF3n"],["calendar","Calendario"],["vernier","Nonio"]].map(([f,g])=>({name:f,title:g,note:"Pieza plana. El contorno azul es el borde de la pieza ya hecha.",sources:c["escalas/"+f+".svg"]}));if(a&&p.push(mp(a,d)),o.m.planar)for(let[f,g]of[["salida","L\xE1mina de salida"],["entrada","L\xE1mina de entrada"]])p.push({name:"lamina-"+f,title:g,note:o.m.curved?"Se corta en plano y se curva despu\xE9s.":"Pieza plana.",sources:c["laminas/"+f+".svg"]});Ep().then(f=>Object.assign(c,f(p))).catch(f=>{console.warn(f),Ve("measures").textContent+=" Falta la carpeta laser: vuelve a intentarlo con conexi\xF3n."}).finally(()=>e("zip",Sp(c),"fabricacion"))}),()=>{Ve("parts").replaceChildren(),Ve("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function Mb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let l of e){let u=_l(n,l.mesh);try{let d=u.project();try{let p="";for(let f of d.toPolygons()){for(let[g,[v,m]]of f.entries())t=Math.min(t,v),i=Math.max(i,v),r=Math.min(r,m),s=Math.max(s,m),p+=(g?"L":"M")+Vt(v)+" "+Vt(-m);p+="Z"}o.push('<path id="p-'+l.name+'" d="'+p+'"/>')}finally{d.delete()}}finally{u.delete()}}let a=Vt(i-t),c=Vt(s-r);return ur(Math.max(110,a+16),c+26,'<g transform="translate('+Vt(8-t)+" "+Vt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+c+" mm \xB7 1:1</text>")}var bl=Math.PI/180,Cn=(...n)=>new Z(...n),Fr="Negro de proyecci\xF3n",lo="Resina blanca",Ur={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Fp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),back:n("reading")==="back",engrave:n("marking")}}function Ml(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,p=s*bl,f=d?.width||e.length+6,g=Math.min(2.6,f/r),[v,m,h]=i==="cylinder"||i==="flat"?[Cn(0,1,0),Cn(-1,0,0),Cn(0,0,1)]:[Cn(...t.forward([1,0,0])),Cn(...t.forward([0,1,0])),Cn(...t.forward([0,0,1]))];m.applyAxisAngle(v,n.tilt*bl),h.applyAxisAngle(v,n.tilt*bl);let w=Cn(n.x,n.y,n.z),M=s===360&&!a&&!l,A=c?32:i==="sella"?12:1,T=a?1:Math.max(8,Math.ceil(s/3)),S=c?r*g:f,E=a?f:r*p*(l?1.2:1);function D(ue){let he=d?.rows.length-1,_e=Math.floor(ue*he),oe=ue*he-_e,[fe,Ae]=d?d.rows[_e].map((H,ct)=>H*(1-oe)+d.rows[Math.min(_e+1,he)][ct]*oe):[0,f],Le=i==="double"?1+.15*Math.sin(2*Math.PI*ue)**2:i==="petal"?1+.12*Math.sin(Math.PI*ue):1;return[fe,Ae*Le]}function V(ue,he,_e=0){let oe=(he-.5)*p,fe=(ue-.5)*g,Ae=r*(l?1+.4*he:i==="sella"?1+.12*((2*ue-1)**2-Math.sin(Math.PI*he)**2):1)+_e,Le=Ae*(c?Math.cos(fe):1),[H,ct]=D(he);return w.clone().addScaledVector(v,c?Ae*Math.sin(fe):H+(ue-.5)*ct).addScaledVector(m,a?-Ae:-Le*Math.cos(oe)).addScaledVector(h,a?(he-.5)*f:Le*Math.sin(oe))}let b=[],y=[],I=[],R=[],U=[],O=[];for(let ue=0;ue<2;ue++)for(let he=0;he<=T;he++)for(let _e=0;_e<=A;_e++)b.push(V(_e/A,he/T,ue*o).toArray()),I.push(_e/A,1-he/T);let B=(A+1)*(T+1);function $(ue,he,_e,oe,fe){ue.push([he,_e,oe],[he,oe,fe])}for(let ue=0;ue<T;ue++)for(let he=0;he<A;he++){let _e=ue*(A+1)+he,oe=_e+1,fe=oe+A+1,Ae=fe-1;$(R,_e,Ae,fe,oe),$(U,_e+B,oe+B,fe+B,Ae+B),he===0&&$(O,_e,_e+B,Ae+B,Ae),he===A-1&&$(O,oe,fe,fe+B,oe+B),!M&&ue===0&&$(O,_e,oe,oe+B,_e+B),!M&&ue===T-1&&$(O,Ae,Ae+B,fe+B,fe)}let W=new Map,ye=[],xe=b.map((ue,he)=>{let _e=M&&he%B>=B-(A+1)?he-T*(A+1):he;return W.has(_e)||(W.set(_e,ye.length),ye.push(b[_e])),W.get(_e)});for(let ue of[...R,...U,...O])y.push(ue.map(he=>xe[he]));let ve=new Un;ve.setAttribute("position",new un(b.flat(),3)),ve.setAttribute("uv",new un(I,2)),ve.setIndex([...R,...U,...O].flat()),ve.addGroup(0,R.length*3,0),ve.addGroup(R.length*3,U.length*3,1),ve.addGroup(3*(R.length+U.length),O.length*3,2),ve.computeVertexNormals();let Y=new ci({side:Nn}),K=new qt(ve,[Y,Y,Y]),X=Math.min(...b.map(ue=>ue[1]));function re(ue,he){return new ps(ue,he,.001).intersectObject(K,!1)[0]}return{point:V,section:D,width:S,height:E,minY:X,g:ve,trace:re,inner:R,vertices:b,mesh:{vertices:ye,faces:y},o:n,dispose(){ve.dispose(),Y.dispose()}}}var wb=.533*bl;function kp(n,e){let t=n*wb,i=Math.min(e.axial||1/0,e.pitch||1/0);if(!Number.isFinite(i))return{edge:t,clear:1};let r=Math.PI*t/(2*i),s=.5,o=.5;for(let a=1;a<30;a++)s*=-r*r/4/(a*(a+1)),o+=s;return{edge:t,clear:r<3.83?2*o:0}}function Up(n,e,t,i,r){let s=Cn(...e).normalize(),o=Cn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),c=r/2-t.dot(o),l=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:p}of n){let f=new Float32Array(d.length),g=Cn();for(let v=0;v<d.length;v+=3)g.fromArray(d,v),f[v]=g.dot(o)+c,f[v+1]=g.dot(a)+l,f[v+2]=g.dot(s);for(let v=0;v<p.length;v+=3){let m=3*p[v],h=3*p[v+1],w=3*p[v+2];f[m+1]>f[h+1]&&([m,h]=[h,m]),f[h+1]>f[w+1]&&([h,w]=[w,h]),f[m+1]>f[h+1]&&([m,h]=[h,m]);let M=f[m+1],A=f[h+1],T=f[w+1];for(let S=Math.max(0,Math.ceil(M-.5));S<Math.min(r,T-.5);S++){let E=S+.5,D=E<A?m:h,V=E<A?h:w,b=(E-M)/(T-M),y=(E-f[D+1])/(f[V+1]-f[D+1]),I=f[m]+(f[w]-f[m])*b,R=f[D]+(f[V]-f[D])*y,U=f[m+2]+(f[w+2]-f[m+2])*b,O=f[D+2]+(f[V+2]-f[D+2])*y;I>R&&([I,R]=[R,I],[U,O]=[O,U]);let B=(O-U)/(R-I);for(let $=Math.max(0,Math.ceil(I-.5));$<Math.min(r,R-.5);$++){let W=S*r+$;u[W]=Math.max(u[W],U+($+.5-I)*B)}}}}return(d,p)=>{let f=Math.floor(d.dot(o)+c),g=Math.floor(d.dot(a)+l);return f>=0&&f<r&&g>=0&&g<r&&u[g*r+f]>d.dot(s)+p}}function Sd(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let o=Math.ceil(n.edge*60),a=[],c=[];for(let l=0;l<=o;l++){let u=n.edge*(2*l/o-1);for(let d of[-i,i])a.push(...Cn(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(a),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>Cn(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var ao;function Op(n,e,t,i,r,s,o){let a=r,c=a.getContext("2d");ao??(ao=document.createElement("canvas"));let l=ao.width=s?a.width/2:a.width,u=ao.height=s?a.height/2:a.height,d=ao.getContext("2d"),p=d.createImageData(l,u),f=p.data,g=2.1*Math.max(...n.vertices.map(y=>Cn(...y).length())),v=o?.fine&&!s?2048:1024,m=jr(t.world,s?1:7),h=new Uint8Array(l*u),w=new Uint8Array(l*u),M=Cn();if(n.coords?.length!==l*u*3){let y=n.coords=new Float32Array(l*u*3);for(let I=0;I<u;I++)for(let R=0;R<l;R++)n.point((R+.5)/l,(I+.5)/u).toArray(y,3*(I*l+R))}if(n.facing?.length!==l*u*3){let y=n.facing=new Float32Array(l*u*3),I=Cn();for(let R=0;R<u;R++)for(let U=0;U<l;U++){let O=(U+.5)/l,B=(R+.5)/u;I.copy(n.point(O,B,0)).sub(n.point(O,B,1)).normalize().toArray(y,3*(R*l+U))}}let A=Cn(...t.world).normalize(),T=new Float32Array(l*u),S=g/v;for(let y=0;y<T.length;y++){let I=Math.max(.05,M.fromArray(n.facing,3*y).dot(A));T[y]=S*Math.min(8,1.6+Math.sqrt(1-Math.min(1,I*I))/I)}if(t.alt>0)for(let y of m){if(y[1]<=0)continue;let I=Up(e,y,i,g,v),R=o&&Up([o],y,i,g,v);for(let U=0;U<h.length;U++)I(M.fromArray(n.coords,3*U).add(i),T[U])||(h[U]++,R?.(M,S*1.6)&&w[U]++)}let E={Cer\u00E1mica:[251,247,238],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[lo]:[250,249,245]}[n.o.material],D=n.o.material===Fr,V=m.length,b=y=>Math.max(0,Math.min(1,M.fromArray(n.facing,3*y).dot(A)*1.6));for(let y=0;y<h.length;y++){if(D){let R=b(y),U=R*(h[y]-w[y])/V,O=R*(w[y]/V)**(o?.fine?.5:.8);for(let B=0;B<3;B++)f[4*y+B]=Ur.shadow[B]*Math.max(0,1-U-O)+Ur.direct[B]*U+Ur.signal[B]*O;f[4*y+3]=255;continue}let I=.17+.83*b(y)*((h[y]-w[y])/V+(w[y]/V)**(o?.fine?.5:.8));for(let R=0;R<3;R++)f[4*y+R]=E[R]*I;f[4*y+3]=255}if(d.putImageData(p,0,0),c.imageSmoothingEnabled=!0,c.drawImage(ao,0,0,a.width,a.height),c.save(),n.o.back&&(c.translate(a.width,0),c.scale(-1,1)),n.o.art&&so(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:y,height:I}=a;c.fillStyle=D?"#e9d9b4":[lo,"Cer\xE1mica"].includes(n.o.material)?"#26363a":"#765235";for(let R=0;R<=20;R++)c.fillRect(0,R*(I-2)/20,R%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}c.restore()}function co(n,e,t,i=!1){let r=0,s=0,o=0,a=0,c=Cn(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!gr(e,u,t.local).open)continue;r++;let d=Cn(...t.forward([u.x,u.y||0,u.z])),p=n.trace(d,l);if(!(!p||p.face.materialIndex!==0)){if(n.trace(d,c)){o++;continue}s++,a+=1-Math.abs(p.face.normal.dot(c))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=g=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[g]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=g=>g==="custom"?n[g]:"Sun"+n[g],a=g=>g==="digital"?"SunClock":o(g);function c(g){try{return localStorage.getItem("solar.nav."+g)}catch{}}function l(g,v){try{localStorage.setItem("solar.nav."+g,v)}catch{}}function u(g){let v=c(g);return r.includes(v)?v:"digital"}function d(g,v){return"#"+(g==="ring"?"ring":(g==="planar"?"planar/":"")+v)}function p(){let g=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[v,m]=g.split("/"),h=v==="planar"||v==="lab"?"planar":v==="ring"?"ring":"digital",w=h==="planar"||m&&v==="digital"?m:v;return{family:h,mode:r.includes(w)?w:u(h)}}function f(g,v=!1,m=!1){let h=O=>document.querySelector(O),w=v?"lab":g,M=document.createElement("style");M.textContent=`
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
`,document.head.append(M);let A=document.createElement("button"),T=matchMedia("(prefers-color-scheme: light)");A.id="tone",h("#help").before(A);let S="auto";try{S=localStorage.getItem("solar.theme")||S}catch{}function E(){document.documentElement.dataset.theme=S==="auto"?T.matches?"light":"dark":S;let O=$=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+$+"</svg>";A.innerHTML=O({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[S]);let B=h("button#reset[aria-label*=Restablecer]");B&&(B.innerHTML=O('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),A.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[S]+" \xB7 Cambiar",A.setAttribute("aria-label",A.title)}A.onclick=()=>{S={auto:"light",light:"dark",dark:"auto"}[S];try{localStorage.setItem("solar.theme",S)}catch{}E()},T.addListener(E),E(),document.addEventListener("DOMContentLoaded",E),addEventListener("storage",O=>{O.key==="solar.theme"&&(S=O.newValue||"auto",E())}),h("header").id="bar",h("#brand").href="/sunmagic/",h("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",h("#help").textContent=m?"Taller":"Manual";let D=h("nav");D.id="tools",D.setAttribute("aria-label","Instrumentos");let V=h("h1");V.className=m?"guideTitle":"instrument",M.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,y={};for(let O of i){let B=y[O]=document.createElement("a");B.innerHTML=t(O)+"<span>"+o(O)+"</span>",B.onclick=$=>{$.ctrlKey||$.metaKey||$.shiftKey||$.altKey||(O==="shadow"||O==="dial")&&g!==O||(b&&O!=="ring"?($.preventDefault(),parent.postMessage({sunFamily:O},location.origin)):!m&&B.hasAttribute("aria-current")&&$.preventDefault())},D.append(B)}let I=h("link[rel=icon]")||document.createElement("link");I.rel="icon",document.head.append(I);function R(O,B,$=""){let W=O==="ring";!m&&O!=="shadow"&&O!=="dial"&&(l("last",d(O,B).slice(1)),W||l(O,B));for(let xe of i){let ve=y[xe];ve.removeAttribute("aria-current"),xe===O&&ve.setAttribute("aria-current","page"),ve.href=xe==="dial"||xe==="shadow"?"/sunmagic/"+xe+"/":(m||W||g==="shadow"||g==="dial"?"/sunmagic/":"")+d(xe,u(xe)),b&&(ve.target="_top")}V.innerHTML="";let ye=W?"ring":B;if(m)V.innerHTML=t(ye)+"Manual \xB7 "+(O==="planar"?"SunPlanar \xB7 ":"")+a(ye);else if(O==="dial"){V.innerHTML="";let xe=document.createElement("span");xe.className="caption",xe.textContent=$,V.append(xe)}else{let xe=document.createElement("label"),ve=document.createElement("select");xe.innerHTML=t(ye),ve.id="variant",ve.setAttribute("aria-label","Modo de "+o(O));for(let K of W?Object.keys(s):r)ve.add(new Option(W?s[K]:a(K),K));ve.value=B,ve.onchange=()=>{W?h('#forms [data-mode="'+ve.value+'"]')?.click():location.hash=d(O,ve.value)},xe.append(ve),V.append(xe);let Y=document.createElement("span");Y.className="caption",Y.textContent=$,V.append(Y)}I.href="data:image/svg+xml,"+encodeURIComponent(t(O).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=R,R(g==="dial"?"dial":g==="shadow"?"shadow":g==="ring"?"ring":v?"planar":"digital",g==="ring"?"movil1":g),h("#brand").href="/sunmagic/changelog.html#magic",h("#brand").title="Versiones e historial de SunMagic",m&&b&&(h("#help").href="./")}globalThis.SunIdentity={mount:f,icon:t,route:p,last:u,hash:d,label:o,program:a}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);let t='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',i='<path d="M12 2.5l7 3-7 3-7-3zM5 12l7 3 7-3M5 18l7 3 7-3"/>',r='<path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5"/>',s='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',o='<path d="M3 4l12 12M9 3l9 9M3 10l9 9M18 21h-6M21 18v-6"/>',c={sceneView:t,scene:t,detail:s,piece:s,shadow:'<circle cx="8" cy="7" r="4"/><path d="M11 11l9 9M4 20h16M7 11.5V20"/>',rays:o,beamView:o,explode:i,splitView:i,spin:r,turn:r,readView:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2.5"/>',mounted:'<circle cx="12" cy="8" r="5"/><path d="M12 13v5M5 21h14M8 18h8"/>',fold:'<path d="M12 5v15M12 5C9 3 5 3 3 4v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 1"/>',flat:'<path d="M3 6h18v12H3zM8 6v12M13 6v12M18 6v12"/>',follow:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',aim:'<circle cx="12" cy="17" r="4"/><circle cx="12" cy="17" r=".8"/><path d="M20 3l-6.5 10M13 9.5v4l4-1"/>',source:'<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v1.5h-7z"/>',orbit:'<ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="12" cy="12" r="2.5"/>',museum:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'};function l(T){if(T.closest(".visorCard"))return;let S=T.parentElement,E=document.createElement("div"),D=document.createElement("div"),V=document.createElement("p");E.className="visorCard",D.className="underCard",V.className="visorHint",V.textContent="Arrastra para girar. Pellizca o usa la rueda para ampliar.";let b=T.nextElementSibling;for(T.before(E),E.append(T);b;){let y=b;b=y.nextElementSibling,(y.matches(".sizer")?E:D).append(y)}E.append(V),E.after(D),S.classList.add("splitCards")}SunIdentity.dock=function(T,S){let E=document.createElement("span"),D;E.className="dockTip",E.hidden=!0,E.setAttribute("aria-hidden","true"),T.className="dock";let V=()=>{clearTimeout(D),E.hidden=!0},b=(y,I)=>{V(),E.textContent=y.textContent.trim(),E.hidden=!1;let R=y.getBoundingClientRect(),U=S.getBoundingClientRect();E.style.top=R.top-U.top+R.height/2+"px",I&&(D=setTimeout(V,I))};for(let y of T.querySelectorAll("button")){let I=c[y.dataset.view||y.id];if(!I)throw Error("Falta el icono de "+y.textContent);y.style.setProperty("--icon",'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+I+"</svg>")+'")'),y.title&&(y.setAttribute("aria-description",y.title),y.removeAttribute("title")),y.addEventListener("pointerenter",R=>{R.pointerType==="mouse"&&b(y)}),y.addEventListener("pointerleave",R=>{R.pointerType==="mouse"&&V()}),y.addEventListener("focus",()=>{y.matches(":focus-visible")&&b(y)}),y.addEventListener("blur",V),y.addEventListener("click",()=>setTimeout(()=>b(y,1400)))}S.append(T,E),l(S)},SunIdentity.corners=function(T){let S=(U,O)=>{let B=document.createElement(U);return B.className=O,B},E="solar.viewer.info",D=S("p","corner cornerState"),V=S("button","cornerInfo"),b=S("div","cornerPanel");V.type="button",V.setAttribute("aria-label","Datos del instrumento"),V.title="Datos del instrumento",V.textContent="i",b.setAttribute("role","region"),b.setAttribute("aria-label","Datos del instrumento"),T.append(D,V,b);let y=(U,O=!0)=>{if(b.hidden=!U,V.setAttribute("aria-expanded",U),O)try{localStorage.setItem(E,U?"1":"")}catch{}},I="";try{I=localStorage.getItem(E)}catch{}y(!!I&&innerWidth>700,!1),V.onclick=()=>y(b.hidden);for(let U of["pointerdown","wheel","touchstart","dblclick"])for(let O of[V,b])O.addEventListener(U,B=>B.stopPropagation(),{passive:!0});T.addEventListener("keydown",U=>{U.key==="Escape"&&!b.hidden&&(U.stopPropagation(),y(!1),V.focus())});let R;return U=>{let O=U.state.filter(Boolean).join(" \xB7 ");D.textContent!==O&&(D.textContent=O);let B=[["Lectura",U.reading],["Dise\xF1o",U.setup]].map(([W,ye])=>[W,(ye||[]).filter(Boolean)]).filter(W=>W[1].length),$=JSON.stringify(B);$!==R&&(R=$,b.replaceChildren(...B.flatMap(([W,ye])=>{let xe=S("b","");return xe.textContent=W,[xe,...ye.map(ve=>{let Y=S("p","");return Y.append(...ve.map(K=>{let X=S("span","");return X.textContent=K,X})),Y})]})))}},SunIdentity.figure=(T,S=1)=>String(+(+T).toFixed(S)).replace(".",",").replace("-","\u2212"),SunIdentity.margin=T=>T===null||!Number.isFinite(T)?"sin luz":T<.95?"\xB1"+Math.round(T*60)+" s":"\xB1"+SunIdentity.figure(T,T<10?1:0)+" min",SunIdentity.latitude=T=>SunIdentity.figure(Math.abs(T))+"\xB0 "+(T<0?"S":"N"),SunIdentity.day=(T,S)=>+T+" "+"ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC".split(" ")[S-1];let u=T=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[T][1]+'"/></svg>';SunIdentity.glyph=u,SunIdentity.about=T=>n[T]?.[0]||"",SunIdentity.help=function({title:T,art:S,lead:E,rows:D=[],more:V=[],link:b}){let y=document.getElementById("helpBox"),I=($,W)=>{let ye=document.createElement($);return W&&(ye.textContent=W),ye};y||(y=I("dialog"),y.id="helpBox",y.onclick=$=>{$.target===y&&y.close()},document.body.append(y));let R=I("div"),U=I("button","\xD7"),O=I("div");if(R.className="helpBar",U.type="button",U.setAttribute("aria-label","Cerrar"),U.onclick=()=>y.close(),R.append(I("h2",T),U),O.className="helpText",S){let $=I("figure");$.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+S+"</svg>",O.append($)}for(let $ of[E].flat().filter(Boolean))O.append(I("p",$));let B=$=>{let W=I("dl");for(let[ye,xe]of $)W.append(I("dt",ye),I("dd",xe));O.append(W)};D.length&&B(D);for(let $ of V)O.append(I("h3",$.title),I("p",$.lead)),$.rows?.length&&B($.rows);if(b){let $=I("a",b[0]);$.href=b[1],O.append($)}y.setAttribute("aria-label",T),y.replaceChildren(R,O),y.showModal(),y.scrollTop=0},SunIdentity.infoButton=function(T,S){let E=document.createElement("button");return E.type="button",E.className="infoBtn",E.setAttribute("aria-label","Informaci\xF3n \xB7 "+T),E.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',E.onclick=D=>{D.preventDefault(),D.stopPropagation(),S()},E};let d="solar.open",p="solar.before",f="/sunmagic/abrir/",g=16e3,v=3e7,m=T=>{let S="";for(let E=0;E<T.length;E+=8192)S+=String.fromCharCode(...T.subarray(E,E+8192));return btoa(S).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},h=T=>Uint8Array.from(atob(T.replaceAll("-","+").replaceAll("_","/")),S=>S.charCodeAt(0));async function w(T){let S=[],E=T.getReader(),D=0;for(;;){let{done:V,value:b}=await E.read();if(V)break;if(D+=b.length,D>v)throw E.cancel(),Error("tama\xF1o");S.push(b)}return new Uint8Array(await new Blob(S).arrayBuffer())}SunIdentity.pack=async function(T){let S=new TextEncoder().encode(JSON.stringify(T));return globalThis.CompressionStream?"z"+m(await w(new Blob([S]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+m(S)},SunIdentity.unpack=async function(T){let S=h(T.slice(1));if(T[0]==="z")S=await w(new Blob([S]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(T[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(S))},SunIdentity.receive=async function(T){try{let S=await SunIdentity.unpack(location.hash.slice(1)),E=SunIdentity.owner(S);if(!E)throw Error("tipo");sessionStorage.setItem(d,JSON.stringify(S)),sessionStorage.setItem(d+".shared","1"),location.replace(E.url)}catch(S){console.warn(S),T()}},SunIdentity.owner=function(T){if(!T||typeof T!="object")return null;if(typeof T.type=="string"&&T.type.startsWith("sundial-")){let S=T.model||"libra";return/^[a-z]+$/.test(S)?{family:"dial",mode:S,url:"/sunmagic/dial/#"+S}:null}if(T.type==="sunshadow-1"||T.state?.parts&&Array.isArray(T.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(T.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof T.mode=="string"&&T.values&&typeof T.values=="object"){let S=T.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(T.mode)?{family:S,mode:T.mode,url:"/sunmagic/"+SunIdentity.hash(S,T.mode)}:null}return null},SunIdentity.project=function({panel:T,here:S,save:E,open:D,restore:V,inset:b=!1}){let y=(oe,fe,Ae)=>{let Le=document.createElement(oe);return fe&&!document.getElementById(fe)&&(Le.id=fe),Ae&&(Le.textContent=Ae),Le},I=y("summary","","Proyecto"),R=y("div"),U=y("p","projectNote"),O=y("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),B=y("button","save","Guardar archivo"),$=y("button","open","Abrir archivo"),W=y("button","","Restaurar modelo"),ye=y("button","share","Copiar enlace"),xe=y("input","load");for(let oe of[B,$,ye,W])oe.type="button";R.className="projectActions",U.setAttribute("role","status"),xe.type="file",xe.accept=".json,application/json",xe.hidden=!0,xe.setAttribute("aria-label","Archivo de proyecto");let ve=y("div");ve.className=b?"projectInset":"",R.append(B,$,ye,W),ve.append(R,xe,U,O),T.append(I,ve);let Y=oe=>U.textContent=oe;I.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),B.onclick=()=>{try{let oe=S(),fe=E(),Ae=document.createElement("a"),Le=new Date,H=ct=>String(ct).padStart(2,"0");Ae.href=URL.createObjectURL(new Blob([JSON.stringify(fe,null,1)],{type:"application/json"})),Ae.download="sun"+oe.family+(oe.mode===oe.family?"":"-"+oe.mode)+"-"+Le.getFullYear()+H(Le.getMonth()+1)+H(Le.getDate())+".json",Ae.click(),setTimeout(()=>URL.revokeObjectURL(Ae.href),3e4),Y("Proyecto guardado en "+Ae.download+".")}catch(oe){Y("No se pudo guardar el proyecto."),console.error(oe)}},$.onclick=()=>xe.click(),W.onclick=()=>{V(),Y("Modelo restaurado.")};async function K(oe){try{return await D(oe),Y("Proyecto abierto."),!0}catch(fe){Y("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(fe)}}xe.onchange=async()=>{let oe=xe.files[0];if(oe)try{if(oe.size>3e7)throw Error("tama\xF1o");let fe=JSON.parse(await oe.text()),Ae=SunIdentity.owner(fe),Le=S();if(!Ae)throw Error("tipo");if(Ae.family===Le.family&&(Ae.mode===Le.mode||!["digital","planar"].includes(Ae.family)))return await K(fe);try{sessionStorage.setItem(d,JSON.stringify(fe))}catch{return Y("Este proyecto es de Sun"+Ae.family[0].toUpperCase()+Ae.family.slice(1)+". \xC1brelo desde ese taller.")}let H=window.top,ct=new URL(Ae.url,location.origin).pathname===H.location.pathname;H.location.href=Ae.url,ct&&H.location.reload()}catch(fe){Y("El archivo no es un proyecto de SunMagic."),console.warn(fe)}finally{xe.value=""}};async function X(){let oe=await SunIdentity.pack(E());if(oe.length>g)throw RangeError("largo");return location.origin+f+"#"+oe}ye.onclick=async()=>{ye.disabled=!0;try{let oe=X(),fe=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":oe.then(Ae=>new Blob([Ae],{type:"text/plain"}))})])}catch{let Ae=await oe;try{await navigator.clipboard.writeText(Ae)}catch{fe=!1,re(Ae)}}await oe,fe&&Y("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(oe){Y(oe instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),oe instanceof RangeError||console.error(oe)}finally{ye.disabled=!1}};function re(oe){let fe=y("input");fe.readOnly=!0,fe.value=oe,fe.setAttribute("aria-label","Enlace del dise\xF1o"),U.replaceChildren("Copia este enlace:",fe),fe.focus(),fe.select()}let ue=()=>{let{family:oe,mode:fe}=S();return p+"."+(["ring","shadow"].includes(oe)?oe:oe+"."+fe)};function he(){let oe=ue(),fe;try{fe=JSON.parse(localStorage.getItem(oe))}catch{}SunIdentity.owner(fe)&&_e("Est\xE1s viendo un dise\xF1o compartido.",fe,oe)}function _e(oe,fe,Ae){document.querySelector(".shareNote")?.remove();let Le=y("div"),H=y("span","",oe),ct=y("button","","Volver al m\xEDo"),ut=y("button","","\xD7");Le.className="shareNote",Le.setAttribute("role","status"),ut.setAttribute("aria-label",fe?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let we of[ct,ut])we.type="button";let ht=()=>{Le.remove(),Ae&&localStorage.removeItem(Ae)};ct.onclick=async()=>{ct.disabled=!0,await K(fe),ht()},ut.onclick=ht,Le.append(...fe?[H,ct,ut]:[H,ut]),document.body.append(Le)}return{say:Y,resume(){let oe;try{oe=JSON.parse(sessionStorage.getItem(d))}catch{}let fe=SunIdentity.owner(oe),Ae=S();if(!fe||fe.family!==Ae.family||["digital","planar"].includes(fe.family)&&fe.mode!==Ae.mode)return he(),!1;let Le=sessionStorage.getItem(d+".shared");if(sessionStorage.removeItem(d),sessionStorage.removeItem(d+".shared"),T.open=!0,Le){let H=ue();try{localStorage.getItem(H)||localStorage.setItem(H,JSON.stringify(E()))}catch{}K(oe).then(ct=>{ct?he():(localStorage.removeItem(H),_e("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else K(oe);return!0}}},SunIdentity.chooser=function(T,S,E){let D=document.createElement("dialog");D.className="modeMenu",D.setAttribute("aria-label",T);let V=document.createElement("div"),b=document.createElement("strong"),y=document.createElement("button"),I=document.createElement("div");return V.className="menuBar",b.textContent=T,y.type="button",y.textContent="\xD7",y.setAttribute("aria-label","Cerrar"),y.onclick=()=>D.close(),V.append(b,y),I.className="menuGrid",D.append(V,I),document.body.append(D),D.onclick=R=>{R.target===D&&D.close()},D.fill=R=>{I.replaceChildren();for(let U of S()){let O=document.createElement("button"),B=document.createElement("span"),$=document.createElement("strong"),W=document.createElement("small"),ye=document.createElement("i");O.type="button",O.dataset.model=U.key,ye.innerHTML=u(U.key),$.textContent=U.name,W.textContent=U.text||n[U.key][0],B.append($,W),O.append(ye,B),O.setAttribute("aria-pressed",String(U.key===R)),O.onclick=()=>{D.close(),U.key!==R&&E(U.key)},I.append(O)}},D.show_=R=>{D.fill(R),D.showModal(),D.querySelector("[aria-pressed=true]")?.focus()},D},SunIdentity.face=(T,S,E)=>{T.innerHTML=u(S)+'<span></span><em aria-hidden="true">\u25BE</em>',T.children[1].textContent=E};function M(T){let S=document.createElement("button");S.type="button",S.className="modeOpen",S.setAttribute("aria-haspopup","dialog");let E=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",D=SunIdentity.chooser(E+" \xB7 Elige modalidad",()=>[...T.options].map(y=>({key:y.value,name:y.text})),y=>{T.value=y,T.dispatchEvent(new Event("change",{bubbles:!0}))});T.after(S),T.classList.add("enhanced"),T.tabIndex=-1,T.setAttribute("aria-hidden","true");function V(){let y=T.selectedOptions[0];!y||!n[y.value]||(SunIdentity.face(S,y.value,y.text),S.setAttribute("aria-label","Modo \xB7 "+y.text))}T.addEventListener("change",()=>queueMicrotask(V)),T.syncMenu=V,V(),S.onclick=y=>{y.preventDefault(),D.show_(T.value)};let b=new MutationObserver(()=>{T.isConnected||(D.remove(),b.disconnect())});b.observe(T.closest("h1")||T.parentNode,{childList:!0,subtree:!0})}function A(){for(let T of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))T.options.length&&[...T.options].every(S=>n[S.value])&&M(T)}addEventListener("DOMContentLoaded",()=>{A(),new MutationObserver(A).observe(document.body,{childList:!0,subtree:!0})})})();var Yt=n=>document.getElementById(n),Ed=()=>Fp(n=>Yt(n).value);function Bp({receptor:n,height:e,check:t},i,r){Yt("scene").hidden=i,Yt("unfold").hidden=!i,Yt("surfaceInfo").hidden=!n,Yt("controls").hidden=Yt("flat").hidden=Yt("wallFormats").hidden=!n,Yt("shadow").hidden=!!n,Yt("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let s=n?.o.kind==="screen";for(let o of["radius","tilt","rx","ry","rz"])Yt(o).closest("label").hidden=s;if(Yt("screenSize").closest("label").hidden=!s,Yt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?"":" Elige la geometr\xEDa del receptor."),!!n){if(r&&oo(n.o.kind)&&n.o.kind!=="axial"){let{edge:o,clear:a}=kp(n.o.r,r);Yt("wallInfo").textContent+=" Los bordes se difuminan "+o.toFixed(1).replace(".",",")+" mm."+(a<.35?" Las cifras no se leer\xE1n bien. Reduce el di\xE1metro de la pantalla.":a<.6?" Las cifras pierden contraste. Con una pantalla menor se leen mejor.":""),Yt("wallInfo").classList.toggle("warn",a<.6)}else Yt("wallInfo").classList.remove("warn");n.o.back&&(Yt("wallInfo").textContent+=" La hora se lee por detr\xE1s. Las cifras del "+(document.body.dataset.family==="planar"?"par de l\xE1minas":"gnomon")+" van invertidas y por delante se ven en espejo."),Yt("mounts").options[0].text=oo(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",Yt("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",Yt("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.back?"Vista desde atr\xE1s":n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 ")}}function zp({refresh:n,save:e,viewer:t,get:i,stop:r}){Yt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),c=o.width,l=o.height*(o.o.back?1+o.o.thick/o.o.r:1),u='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><rect id="contorno" fill="none" stroke="black" stroke-width=".08" width="'+c+'" height="'+l+'"/>'+yd(o,l)+"</svg>";e(a,a==="svg"?u:a==="step"?Zr(o.mesh):Ai(o.mesh),"receptor")},Yt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:c}=i();if(!s)return;r();let l,u=Yt("searchResult");Yt("searchWall").disabled=!0;try{let d=o.filter((p,f)=>f%Math.ceil(o.length/7)===0);for(let p of["coax","cylinder","sphere","spiral","flat"])for(let f of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Ed(),kind:p,r:f,arc:p==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(f<10||f>180)continue;let v=Ml(g,s,a(o[0])),m=0,h=0,w=0;for(let M of d){let A=co(v,s,a(M));h+=A.hits,w+=A.open,m+=(A.hits*(1-.35*A.stretch)-A.blocked)/(A.open||1)}if(m=m/d.length-8e-4*(2*f+Math.max(0,-v.minY)),v.dispose(),w&&h&&(!l||l.score<m)&&(l={o:g,score:m,hits:h,total:w}),u.textContent="Comparando "+p+" \xB7 "+f+" mm\u2026",await new Promise(M=>setTimeout(M,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}Yt("receiver").value=l.o.kind,Yt("radius").value=l.o.r,Yt("aperture").value=l.o.arc;for(let p of["rx","ry","rz","tilt"])Yt(p).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{Yt("searchWall").disabled=!1}}}async function Sb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:x}=await import("node:module");var o=x(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function x(z,j,pe=(Ie=>Ie)){if(j)for(let Ie of j)z.push_back(pe(Ie));return z}function _(z=0){return typeof z!="object"&&(z={segments:z}),{...t._DefaultCircularQuality(),...z}}t.segmentsFor=function(z,j){return t._SegmentsFor(_(j),z)},t.forDivisions=function(z,j){return t._ForDivisions(z,j)};function L(z,j=(pe=>pe)){let pe=[],Ie=z.size();for(let ze=0;ze<Ie;ze++)pe.push(j(z.get(ze)));return pe}function F(z,j,pe){let Ie={failed:!1,failure:void 0},ze=Xd(z(Ie),j),nt;try{nt=pe(ze)}finally{jd(ze)}if(Ie.failed)throw nt.delete(),Ie.failure;return nt}function G(z){return z._IsEmpty()?z.status():"NoError"}function ee(z){let j=G(z);if(j!=="NoError")throw new t.ManifoldError(j)}function ie(z){for(let j of z){let pe=G(j);if(pe!=="NoError"){for(let Ie of z)Ie.delete();throw new t.ManifoldError(pe)}}return z}function te(z){return ie([z])[0]}function me(z){return typeof z?.[0]=="number"||typeof z?.x=="number"}function Ce(z){let j=Array.isArray(z)?z:[...z];if(j.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};me(j[0])&&(j=[j]);let pe=j.length,Ie=0,ze=j!==z;for(let an=0;an<pe;an++){let ii=j[an];Array.isArray(ii)||(ze||(j=j.slice(),ze=!0),ii=[...ii],j[an]=ii),Ie+=ii.length}let nt=new Float64Array(Ie*2),zt=new Uint32Array(pe+1),Mt=0,Zt=0;for(let an=0;an<pe;an++){let ii=j[an],en=ii.length;for(let vo=0;vo<en;vo++){let xo=ii[vo];Array.isArray(xo)?(nt[Mt++]=xo[0],nt[Mt++]=xo[1]):(nt[Mt++]=xo.x,nt[Mt++]=xo.y)}Zt+=en,zt[an+1]=Zt}return{points:nt,offsets:zt}}function Pe(z){return z[0]instanceof Array?{x:z[0][0],y:z[0][1]}:typeof z[0]=="number"?{x:z[0],y:z[1]??0}:z[0]}function De(z){return z[0]instanceof Array?{x:z[0][0],y:z[0][1],z:z[0][2]}:typeof z[0]=="number"?{x:z[0],y:z[1]??0,z:z[2]??0}:z[0]}function je(z){if(z==="Square")return 0;if(z==="Round")return 1;if(z==="Miter")return 2;if(z==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ze(z,j){if(z.length!==j)throw new TypeError(`Expected matrix with ${j} elements`)}let et=t.CrossSection;function at(z,j){if(z instanceof et)return j(z);let pe=new t.CrossSection(z);try{return j(pe)}finally{pe.delete()}}t.CrossSection.prototype.translate=function(...z){return this._Translate(Pe(z))},t.CrossSection.prototype.scale=function(z){return typeof z=="number"?this._Scale({x:z,y:z}):this._Scale(Pe([z]))},t.CrossSection.prototype.transform=function(z){return Ze(z,9),this._Transform(z)},t.CrossSection.prototype.mirror=function(z){return this._Mirror(Pe([z]))},t.CrossSection.prototype.warp=function(z){return F(j=>function(pe){if(!j.failed)try{let Ie=Ge(pe,"double"),ze=Ge(pe+8,"double"),nt=[Ie,ze];z(nt),P(pe,nt[0],"double"),P(pe+8,nt[1],"double")}catch(Ie){j.failed=!0,j.failure=Ie}},"vi",j=>this._Warp(j))},t.CrossSection.prototype.warpBatch=function(z){return F(j=>function(pe,Ie){if(!j.failed)try{let ze=t.HEAPF64??O;if(!ze)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let nt=new Float64Array(ze.buffer,pe,Ie*2).slice();z(nt,Ie);let zt=t.HEAPF64??O;new Float64Array(zt.buffer,pe,Ie*2).set(nt)}catch(ze){j.failed=!0,j.failure=ze}},"vii",j=>this._WarpBatch(j))},t.CrossSection.prototype.decompose=function(){let z=this._Decompose(),j=L(z);return z.delete(),j},t.CrossSection.prototype.bounds=function(){let z=this._Bounds();return{min:["x","y"].map(j=>z.min[j]),max:["x","y"].map(j=>z.max[j])}},t.CrossSection.prototype.windingNumber=function(z){let j=new t.Vector_vec2;for(let ze of z)j.push_back(Pe([ze]));let pe=this._WindingNumber(j);j.delete();let Ie=L(pe);return pe.delete(),Ie},t.CrossSection.prototype.offset=function(z,j="Round",pe=2,Ie=0){return this._Offset(z,je(j),pe,_(Ie))},t.CrossSection.prototype.simplify=function(z=0){return this._Simplify(z)},t.CrossSection.prototype.extrude=function(z,j=0,pe=0,Ie=[1,1],ze=!1){typeof Ie=="number"&&(Ie=[Ie,Ie]),Ie=Pe([Ie]);let nt=this._ToPolygons(),zt=t._Extrude(nt,z,j,pe,Ie);nt.delete();let Mt=te(zt);if(!ze)return Mt;let Zt=Mt._Translate({x:0,y:0,z:-z/2});return Mt.delete(),Zt},t.CrossSection.prototype.revolve=function(z=0,j=360){let pe=this._ToPolygons(),Ie=t._Revolve(pe,_(z),j);return pe.delete(),te(Ie)},t.CrossSection.prototype.add=function(z){return at(z,j=>this._add(j))},t.CrossSection.prototype.subtract=function(z){return at(z,j=>this._subtract(j))},t.CrossSection.prototype.intersect=function(z){return at(z,j=>this._intersect(j))},t.CrossSection.prototype.toPolygons=function(){let{points:z,offsets:j}=this._ToPolygonsPacked(),pe=j.length-1,Ie=new Array(pe);for(let ze=0;ze<pe;ze++){let nt=j[ze],zt=j[ze+1],Mt=new Array(zt-nt);for(let Zt=nt,an=0;Zt<zt;Zt++,an++)Mt[an]=[z[Zt*2],z[Zt*2+1]];Ie[ze]=Mt}return Ie},t.Manifold.prototype.warp=function(z){let j=F(pe=>function(Ie){if(!pe.failed)try{let ze=Ge(Ie,"double"),nt=Ge(Ie+8,"double"),zt=Ge(Ie+16,"double"),Mt=[ze,nt,zt];z(Mt),P(Ie,Mt[0],"double"),P(Ie+8,Mt[1],"double"),P(Ie+16,Mt[2],"double")}catch(ze){pe.failed=!0,pe.failure=ze}},"vi",pe=>this._Warp(pe));return te(j)},t.Manifold.prototype.warpBatch=function(z){let j=F(pe=>function(Ie,ze){if(!pe.failed)try{let nt=t.HEAPF64??O;if(!nt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let zt=new Float64Array(nt.buffer,Ie,ze*3).slice();z(zt,ze);let Mt=t.HEAPF64??O;new Float64Array(Mt.buffer,Ie,ze*3).set(zt)}catch(nt){pe.failed=!0,pe.failure=nt}},"vii",pe=>this._WarpBatch(pe));return te(j)};for(let z of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let j=t.Manifold.prototype["_"+z[0].toUpperCase()+z.slice(1)];t.Manifold.prototype[z]=function(...pe){return te(j.apply(this,pe))}}t.Manifold.prototype.asOriginal=function(z=-1){return te(this._AsOriginal(z))};for(let z of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let j=t.Manifold.prototype["_"+z[0].toUpperCase()+z.slice(1)];t.Manifold.prototype[z]=function(...pe){return ee(this),j.apply(this,pe)}}t.Manifold.prototype.getPrecision=function(){let z=this._GetPrecision();return ee(this),z},t.Manifold.prototype.minGap=function(z,j){return ee(this),ee(z),this._MinGap(z,j)},t.Manifold.prototype.calculateNormals=function(z=52.5){return te(this._CalculateNormals(z))},t.Manifold.prototype.smoothByNormals=function(){return te(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(z,j){let pe=this._NumProp(),Ie=F(ze=>function(nt,zt,Mt){if(!ze.failed)try{let Zt=[];for(let en=0;en<z;++en)Zt[en]=Ge(nt+8*en,"double");let an=[];for(let en=0;en<3;++en)an[en]=Ge(zt+8*en,"double");let ii=[];for(let en=0;en<pe;++en)ii[en]=Ge(Mt+8*en,"double");j(Zt,an,ii);for(let en=0;en<z;++en)P(nt+8*en,Zt[en],"double")}catch(Zt){ze.failed=!0,ze.failure=Zt}},"viii",ze=>this._SetProperties(z,ze));return te(Ie)},t.Manifold.prototype.translate=function(...z){return this._Translate(De(z))},t.Manifold.prototype.rotate=function(z,j,pe){return Array.isArray(z)?this._Rotate(...z):this._Rotate(z,j??0,pe??0)},t.Manifold.prototype.scale=function(z){return typeof z=="number"?this._Scale({x:z,y:z,z}):this._Scale(De([z]))},t.Manifold.prototype.transform=function(z){return Ze(z,16),this._Transform(z)},t.Manifold.prototype.mirror=function(z){return this._Mirror(De([z]))},t.Manifold.prototype.trimByPlane=function(z,j=0){return this._TrimByPlane(De([z]),j)},t.Manifold.prototype.slice=function(z=0){ee(this);let j=this._Slice(z),pe=new et(j);return j.delete(),pe},t.Manifold.prototype.project=function(){ee(this);let z=this._Project(),j=new et(z);return z.delete(),j},t.Manifold.prototype.windingNumber=function(z){ee(this);let j=new t.Vector_vec3;for(let ze of z)j.push_back(De([ze]));let pe=this._WindingNumber(j);j.delete();let Ie=L(pe);return pe.delete(),Ie},t.Manifold.prototype.rayCast=function(z,j){ee(this);let pe=this._RayCast(De([z]),De([j])),Ie=L(pe,ze=>({originalID:ze.originalID,faceID:ze.faceID,distance:ze.distance,position:["x","y","z"].map(nt=>ze.position[nt]),normal:["x","y","z"].map(nt=>ze.normal[nt]),crossing:ze.crossing}));return pe.delete(),Ie},t.Manifold.prototype.split=function(z){let j=this._Split(z),pe=L(j);return j.delete(),ie(pe)},t.Manifold.prototype.splitByPlane=function(z,j=0){let pe=this._SplitByPlane(De([z]),j),Ie=L(pe);return pe.delete(),ie(Ie)},t.Manifold.prototype.decompose=function(){let z=this._Decompose(),j=L(z);return z.delete(),ie(j)},t.Manifold.prototype.boundingBox=function(){ee(this);let z=this._boundingBox();return{min:["x","y","z"].map(j=>z.min[j]),max:["x","y","z"].map(j=>z.max[j])}},t.Manifold.prototype.simplify=function(z=0){return te(this._Simplify(z))};class mt{constructor(j,{numProp:pe=3,triVerts:Ie=new Uint32Array,vertProperties:ze=new j,mergeFromVert:nt=new Uint32Array,mergeToVert:zt=new Uint32Array,runIndex:Mt=new Uint32Array,runOriginalID:Zt=new Uint32Array,faceID:an=new Uint32Array,halfedgeTangent:ii=new j,runTransform:en=new j,runFlags:vo=new Uint8Array}={}){this.numProp=pe,this.triVerts=Ie,this.vertProperties=ze,this.mergeFromVert=nt,this.mergeToVert=zt,this.runIndex=Mt,this.runOriginalID=Zt,this.faceID=an,this.halfedgeTangent=ii,this.runTransform=en,this.runFlags=vo}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(j){return this.triVerts.subarray(3*j,3*(j+1))}position(j){return this.vertProperties.subarray(this.numProp*j,this.numProp*j+3)}extras(j){return this.vertProperties.subarray(this.numProp*j+3,this.numProp*(j+1))}tangent(j){return this.halfedgeTangent.subarray(4*j,4*(j+1))}transform(j){let pe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(j>=0&&12*(j+1)<=(this.runTransform?.length??0)))return pe;for(let Ie of[0,1,2,3])for(let ze of[0,1,2])pe[4*Ie+ze]=this.runTransform[12*j+3*Ie+ze];return pe}backside(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&1)!==0}hasNormals(j){return this.runFlags!=null&&j<this.runFlags.length&&(this.runFlags[j]&2)!==0}}class bt extends mt{constructor(j){super(Float32Array,j)}merge(j=0){return new bt(t._Merge(this,j))}}class Ht extends mt{constructor(j){super(Float64Array,j)}merge(j=0){return new Ht(t._Merge64(this,j))}}let Gt=Symbol.for("manifold-3d.Mesh64");Ht.prototype[Gt]=!0,t.Mesh=bt,t.Mesh64=Ht,t.Manifold.prototype.getMesh=function(){return ee(this),new bt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return ee(this),new Ht(this._GetMesh64JS())},t.ManifoldError=function(j,...pe){let Ie=t._ErrorMessage(t.status[j]?.value??-1),ze=Error.apply(this,[Ie,...pe]);ze.name=this.name="ManifoldError",this.message=ze.message,this.stack=ze.stack,this.code=j},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(z){let{points:j,offsets:pe}=Ce(z);return t._OfPolygonsPacked(j,pe)},t.CrossSection.evenOdd=function(z){let{points:j,offsets:pe}=Ce(z);return t._EvenOdd(j,pe)},t.CrossSection.nonZero=function(z){let{points:j,offsets:pe}=Ce(z);return t._NonZero(j,pe)},t.CrossSection.square=function(...z){let j;z.length==0?j={x:1,y:1}:typeof z[0]=="number"?j={x:z[0],y:z[0]}:j=Pe(z);let pe=z[1]||!1;return t._Square(j,pe)},t.CrossSection.circle=function(z,j=0){return t._Circle(z,_(j))};function An(z){return function(...j){j.length==1&&(j=j[0]);let pe=new t.Vector_crossSection;for(let ze of j)at(ze,nt=>pe.push_back(nt));let Ie=t["_crossSection"+z](pe);return pe.delete(),Ie}}t.CrossSection.union=An("UnionN"),t.CrossSection.difference=An("DifferenceN"),t.CrossSection.intersection=An("IntersectionN");function _n(z,j){x(z,j,pe=>pe instanceof Array?{x:pe[0],y:pe[1]}:pe)}t.CrossSection.hull=function(...z){z.length==1&&(z=z[0]);let j=new t.Vector_vec2;for(let Ie of z)if(Ie instanceof et)t._crossSectionCollectVertices(j,Ie);else if(me(Ie))_n(j,[Ie]);else{let ze=me(Ie[0])?[Ie]:Ie;for(let nt of ze)_n(j,nt)}let pe=t._crossSectionHullPoints(j);return j.delete(),pe},t.CrossSection.prototype=Object.create(et.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>z=>z instanceof et});let Ln=t.Manifold;t.Manifold=function(z){return te(z?.[Gt]?t._FromMesh64(z):t._FromMesh(z))},t.Manifold.tetrahedron=function(){return te(t._Tetrahedron())},t.Manifold.cube=function(...z){let j;z.length==0?j={x:1,y:1,z:1}:typeof z[0]=="number"?j={x:z[0],y:z[0],z:z[0]}:j=De(z);let pe=z[1]||!1;return te(t._Cube(j,pe))},t.Manifold.cylinder=function(z,j,pe=-1,Ie=0,ze=!1){return te(t._Cylinder(z,j,pe,_(Ie),ze))},t.Manifold.sphere=function(z,j=0){return te(t._Sphere(z,_(j)))},t.Manifold.extrude=function(z,j,pe=0,Ie=0,ze=[1,1],nt=!1){return at(z,zt=>zt.extrude(j,pe,Ie,ze,nt))},t.Manifold.revolve=function(z,j=0,pe=360){return at(z,Ie=>Ie.revolve(j,pe))},t.Manifold.reserveIDs=function(z){return t._ReserveIDs(z)};function Dn(z){return function(...j){j.length==1&&(j=j[0]);let pe=new t.Vector_manifold;for(let ze of j)pe.push_back(ze);let Ie=t["_manifold"+z+"N"](pe);return pe.delete(),Ie}}t.Manifold.union=Dn("Union"),t.Manifold.difference=Dn("Difference"),t.Manifold.intersection=Dn("Intersection");function Kn(z,j,pe){return F(Ie=>function(ze){if(Ie.failed)return j-1;try{let nt=Ge(ze,"double"),zt=Ge(ze+8,"double"),Mt=Ge(ze+16,"double");return z([nt,zt,Mt])}catch(nt){return Ie.failed=!0,Ie.failure=nt,j-1}},"di",pe)}t.Manifold.levelSet=function(z,j,pe,Ie=0,ze=-1){let nt={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return te(Kn(z,Ie,zt=>t._LevelSet(zt,nt,pe,Ie,ze)))},t.ExecutionContext.prototype.fromMesh=function(z){return te(z?.[Gt]?this._FromMesh64(z):this._FromMesh(z))},t.ExecutionContext.prototype.levelSet=function(z,j,pe,Ie=0,ze=-1){let nt={min:{x:j.min[0],y:j.min[1],z:j.min[2]},max:{x:j.max[0],y:j.max[1],z:j.max[2]}};return te(Kn(z,Ie,zt=>this._LevelSet(zt,nt,pe,Ie,ze)))};function ni(z,j){x(z,j,pe=>pe instanceof Array?{x:pe[0],y:pe[1],z:pe[2]}:pe)}t.Manifold.hull=function(...z){z.length==1&&(z=z[0]);let j=[],pe=new t.Vector_vec3;for(let Mt of z)Mt instanceof Ln?j.push(Mt):me(Mt)?ni(pe,[Mt]):ni(pe,Mt);if(pe.size()==0){let Mt=new t.Vector_manifold;x(Mt,j),pe.delete();let Zt=t._manifoldHull(Mt);return Mt.delete(),te(Zt)}let Ie=1/0;for(let Mt of j){let Zt=G(Mt);if(Zt!=="NoError")throw pe.delete(),new t.ManifoldError(Zt);t._manifoldCollectVertices(pe,Mt),Mt._IsEmpty()||(Ie=Math.min(Ie,Mt._GetPrecision()))}let ze=t._manifoldHullPoints(pe);if(pe.delete(),!isFinite(Ie)||Ie==ze._GetPrecision())return te(ze);let nt=ze._WithPrecision(Ie);ze.delete();let zt=nt._Hull();return nt.delete(),te(zt)},t.Manifold.prototype=Object.create(Ln.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>z=>z instanceof Ln}),t.triangulate=function(z,j=-1,pe=!0){let{points:Ie,offsets:ze}=Ce(z),nt=t._Triangulate(Ie,ze,j,pe),zt=nt.length/3,Mt=new Array(zt);for(let Zt=0,an=0;Zt<zt;Zt++,an+=3)Mt[Zt]=[nt[an],nt[an+1],nt[an+2]];return Mt},t.version=function(){let z=t._Version();return[z[0],z[1],z[2]]}};var c=[],l="./this.program",u=(x,_)=>{throw _},d=document.currentScript.src,p="";function f(x){return t.locateFile?t.locateFile(x,p):p+x}var g,v;if(s){var m=o("node:fs");d.startsWith("file:")&&(p=o("node:path").dirname(o("node:url").fileURLToPath(d))+"/"),v=x=>{x=T(x)?new URL(x):x;var _=m.readFileSync(x);return _},g=async(x,_=!0)=>{x=T(x)?new URL(x):x;var L=m.readFileSync(x,_?void 0:"utf8");return L},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(x,_)=>{throw process.exitCode=x,_}}else if(i||r){try{p=new URL(".",d).href}catch{}r&&(v=x=>{var _=new XMLHttpRequest;return _.open("GET",x,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),g=async x=>{if(T(x))return new Promise((L,F)=>{var G=new XMLHttpRequest;G.open("GET",x,!0),G.responseType="arraybuffer",G.onload=()=>{if(G.status==200||G.status==0&&G.response){L(G.response);return}F(G.status)},G.onerror=F,G.send(null)});var _=await fetch(x,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var h=console.log.bind(console),w=console.error.bind(console),M,A=!1,T=x=>x.startsWith("file://"),S,E,D,V,b,y,I,R,U,O,B,$,W=!1;function ye(){var x=Qo.buffer;D=new Int8Array(x),b=new Int16Array(x),V=new Uint8Array(x),y=new Uint16Array(x),I=new Int32Array(x),R=new Uint32Array(x),U=new Float32Array(x),O=new Float64Array(x),B=new BigInt64Array(x),$=new BigUint64Array(x)}function xe(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)we(t.preRun.shift());H(ht)}function ve(){W=!0,qr.K()}function Y(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ut(t.postRun.shift());H(ct)}function K(x){t.onAbort?.(x),x="Aborted("+x+")",w(x),A=!0,x+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(x);throw E?.(_),_}var X;function re(){return t.locateFile?f("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ue(x){if(x==X&&M)return new Uint8Array(M);if(v)return v(x);throw"both async and sync fetching of the wasm failed"}async function he(x){if(!M)try{var _=await g(x);return new Uint8Array(_)}catch{}return ue(x)}async function _e(x,_){try{var L=await he(x),F=await WebAssembly.instantiate(L,_);return F}catch(G){w(`failed to asynchronously prepare wasm: ${G}`),K(G)}}async function oe(x,_,L){if(!x&&!T(_)&&!s)try{var F=fetch(_,{credentials:"same-origin"}),G=await WebAssembly.instantiateStreaming(F,L);return G}catch(ee){w(`wasm streaming compile failed: ${ee}`),w("falling back to ArrayBuffer instantiation")}return _e(_,L)}function fe(){var x={a:lg};return x}async function Ae(){function x(ee,ie){return qr=ee.exports,qr=cg(qr),ag(qr),ye(),qr}function _(ee){return x(ee.instance)}var L=fe();if(t.instantiateWasm)return new Promise((ee,ie)=>{t.instantiateWasm(L,(te,me)=>{ee(x(te,me))})});X??(X=re());var F=await oe(M,X,L),G=_(F);return G}class Le{constructor(_){Zd(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var H=x=>{for(;x.length>0;)x.shift()(t)},ct=[],ut=x=>ct.push(x),ht=[],we=x=>ht.push(x);function Ge(x,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return D[x>>>0];case"i8":return D[x>>>0];case"i16":return b[x>>>1>>>0];case"i32":return I[x>>>2>>>0];case"i64":return B[x>>>3>>>0];case"float":return U[x>>>2>>>0];case"double":return O[x>>>3>>>0];case"*":return R[x>>>2>>>0];default:K(`invalid type for getValue: ${_}`)}}var Re=!0;function P(x,_,L="i8"){switch(L.endsWith("*")&&(L="*"),L){case"i1":D[x>>>0]=_;break;case"i8":D[x>>>0]=_;break;case"i16":b[x>>>1>>>0]=_;break;case"i32":I[x>>>2>>>0]=_;break;case"i64":B[x>>>3>>>0]=BigInt(_);break;case"float":U[x>>>2>>>0]=_;break;case"double":O[x>>>3>>>0]=_;break;case"*":R[x>>>2>>>0]=_;break;default:K(`invalid type for setValue: ${L}`)}}class C{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){R[this.ptr+4>>>2>>>0]=_}get_type(){return R[this.ptr+4>>>2>>>0]}set_destructor(_){R[this.ptr+8>>>2>>>0]=_}get_destructor(){return R[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,D[this.ptr+12>>>0]=_}get_caught(){return D[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,D[this.ptr+13>>>0]=_}get_rethrown(){return D[this.ptr+13>>>0]!=0}init(_,L){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(L)}set_adjusted_ptr(_){R[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return R[this.ptr+16>>>2>>>0]}}var J=0,se=0;function be(x,_,L){x>>>=0,_>>>=0,L>>>=0;var F=new C(x);throw F.init(_,L),J=x,se++,J}var ge=()=>K(""),Ue={},Oe=x=>{for(;x.length;){var _=x.pop(),L=x.pop();L(_)}};function Be(x){return this.fromWireType(R[x>>>2>>>0])}var st={},Te={},He={},ot=class extends Error{constructor(_){super(_),this.name="InternalError"}},$e=x=>{throw new ot(x)},Ne=(x,_,L)=>{x.forEach(te=>He[te]=_);function F(te){var me=L(te);me.length!==x.length&&$e("Mismatched type converter count");for(var Ce=0;Ce<x.length;++Ce)ce(x[Ce],me[Ce])}var G=new Array(_.length),ee=[],ie=0;for(let[te,me]of _.entries())Te.hasOwnProperty(me)?G[te]=Te[me]:(ee.push(me),st.hasOwnProperty(me)||(st[me]=[]),st[me].push(()=>{G[te]=Te[me],++ie,ie===ee.length&&F(G)}));ee.length===0&&F(G)},pt=function(x){x>>>=0;var _=Ue[x];delete Ue[x];var L=_.rawConstructor,F=_.rawDestructor,G=_.fields,ee=G.map(ie=>ie.getterReturnType).concat(G.map(ie=>ie.setterArgumentType));Ne([x],ee,ie=>{var te={};for(var[me,Ce]of G.entries()){let Pe=ie[me],De=Ce.getter,je=Ce.getterContext,Ze=ie[me+G.length],et=Ce.setter,at=Ce.setterContext;te[Ce.fieldName]={read:mt=>Pe.fromWireType(De(je,mt)),write:(mt,bt)=>{var Ht=[];et(at,mt,Ze.toWireType(Ht,bt)),Oe(Ht)},optional:Pe.optional}}return[{name:_.name,fromWireType:Pe=>{var De={};for(var je in te)De[je]=te[je].read(Pe);return F(Pe),De},toWireType:(Pe,De)=>{for(var je in te)if(!(je in De)&&!te[je].optional)throw new TypeError(`Missing field: "${je}"`);var Ze=L();for(je in te)te[je].write(Ze,De[je]);return Pe!==null&&Pe.push(F,Ze),Ze},readValueFromPointer:Be,destructorFunction:F}]})},We=x=>{x>>>=0;for(var _="";;){var L=V[x++>>>0];if(!L)return _;_+=String.fromCharCode(L)}},Rt=class extends Error{constructor(_){super(_),this.name="BindingError"}},q=x=>{throw new Rt(x)};function Xe(x,_,L={}){var F=_.name;if(x||q(`type "${F}" must have a positive integer typeid pointer`),Te.hasOwnProperty(x)){if(L.ignoreDuplicateRegistrations)return;q(`Cannot register type '${F}' twice`)}if(Te[x]=_,delete He[x],st.hasOwnProperty(x)){var G=st[x];delete st[x],G.forEach(ee=>ee())}}function ce(x,_,L={}){return Xe(x,_,L)}var Se=(x,_,L)=>{switch(_){case 1:return L?F=>D[F>>>0]:F=>V[F>>>0];case 2:return L?F=>b[F>>>1>>>0]:F=>y[F>>>1>>>0];case 4:return L?F=>I[F>>>2>>>0]:F=>R[F>>>2>>>0];case 8:return L?F=>B[F>>>3>>>0]:F=>$[F>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${x}`)}},ae=function(x,_,L,F,G){x>>>=0,_>>>=0,L>>>=0,_=We(_);let ee=F===0n,ie=te=>te;if(ee){let te=L*8;ie=me=>BigInt.asUintN(te,me),G=ie(G)}ce(x,{name:_,fromWireType:ie,toWireType:(te,me)=>(typeof me=="number"&&(me=BigInt(me)),me),readValueFromPointer:Se(_,L,!ee),destructorFunction:null})};function Me(x,_,L,F){x>>>=0,_>>>=0,_=We(_),ce(x,{name:_,fromWireType:function(G){return!!G},toWireType:function(G,ee){return ee?L:F},readValueFromPointer:function(G){return this.fromWireType(V[G>>>0])},destructorFunction:null})}var Fe=x=>({count:x.count,deleteScheduled:x.deleteScheduled,preservePointerOnDelete:x.preservePointerOnDelete,ptr:x.ptr,ptrType:x.ptrType,smartPtr:x.smartPtr,smartPtrType:x.smartPtrType}),it=x=>{function _(L){return L.$$.ptrType.registeredClass.name}q(_(x)+" instance already deleted")},xt=!1,Ke=x=>{},Dt=x=>{x.smartPtr?x.smartPtrType.rawDestructor(x.smartPtr):x.ptrType.registeredClass.rawDestructor(x.ptr)},Bt=x=>{x.count.value-=1;var _=x.count.value===0;_&&Dt(x)},ln=x=>globalThis.FinalizationRegistry?(xt=new FinalizationRegistry(_=>{Bt(_.$$)}),ln=_=>{var L=_.$$,F=!!L.smartPtr;if(F){var G={$$:L};xt.register(_,G,_)}return _},Ke=_=>xt.unregister(_),ln(x)):(ln=_=>_,x),hi=[],Rn=()=>{for(;hi.length;){var x=hi.pop();x.$$.deleteScheduled=!1,x.delete()}},Mi,wi=()=>{let x=Si.prototype;Object.assign(x,{isAliasOf(L){if(!(this instanceof Si)||!(L instanceof Si))return!1;var F=this.$$.ptrType.registeredClass,G=this.$$.ptr;L.$$=L.$$;for(var ee=L.$$.ptrType.registeredClass,ie=L.$$.ptr;F.baseClass;)G=F.upcast(G),F=F.baseClass;for(;ee.baseClass;)ie=ee.upcast(ie),ee=ee.baseClass;return F===ee&&G===ie},clone(){if(this.$$.ptr||it(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var L=ln(Object.create(Object.getPrototypeOf(this),{$$:{value:Fe(this.$$)}}));return L.$$.count.value+=1,L.$$.deleteScheduled=!1,L},delete(){this.$$.ptr||it(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&q("Object already scheduled for deletion"),Ke(this),Bt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||it(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&q("Object already scheduled for deletion"),hi.push(this),hi.length===1&&Mi&&Mi(Rn),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(x[_]=x.delete)};function Si(){}var Ei=(x,_)=>Object.defineProperty(_,"name",{value:x}),on={},Pn=(x,_,L)=>{if(x[_].overloadTable===void 0){var F=x[_];x[_]=function(...G){return x[_].overloadTable.hasOwnProperty(G.length)||q(`Function '${L}' called with an invalid number of arguments (${G.length}) - expects one of (${x[_].overloadTable})!`),x[_].overloadTable[G.length].apply(this,G)},x[_].overloadTable=[],x[_].overloadTable[F.argCount]=F}},Zn=(x,_,L)=>{t.hasOwnProperty(x)?((L===void 0||t[x].overloadTable!==void 0&&t[x].overloadTable[L]!==void 0)&&q(`Cannot register public name '${x}' twice`),Pn(t,x,x),t[x].overloadTable.hasOwnProperty(L)&&q(`Cannot register multiple overloads of a function with the same number of arguments (${L})!`),t[x].overloadTable[L]=_):(t[x]=_,t[x].argCount=L)},Vr=48,ys=57,kl=x=>{x=x.replace(/[^a-zA-Z0-9_]/g,"$");var _=x.charCodeAt(0);return _>=Vr&&_<=ys?`_${x}`:x};function Ol(x,_,L,F,G,ee,ie,te){this.name=x,this.constructor=_,this.instancePrototype=L,this.rawDestructor=F,this.baseClass=G,this.getActualType=ee,this.upcast=ie,this.downcast=te,this.pureVirtualFunctions=[]}var N=(x,_,L)=>{for(;_!==L;)_.upcast||q(`Expected null or instance of ${L.name}, got an instance of ${_.name}`),x=_.upcast(x),_=_.baseClass;return x},Q=x=>{if(x===null)return"null";var _=typeof x;return _==="object"||_==="array"||_==="function"?x.toString():""+x};function le(x,_){if(_===null)return this.isReference&&q(`null is not a valid ${this.name}`),0;_.$$||q(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`);var L=_.$$.ptrType.registeredClass,F=N(_.$$.ptr,L,this.registeredClass);return F}function de(x,_){var L;if(_===null)return this.isReference&&q(`null is not a valid ${this.name}`),this.isSmartPointer?(L=this.rawConstructor(),x!==null&&x.push(this.rawDestructor,L),L):0;(!_||!_.$$)&&q(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&q(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var F=_.$$.ptrType.registeredClass;if(L=N(_.$$.ptr,F,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&q("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?L=_.$$.smartPtr:q(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:L=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)L=_.$$.smartPtr;else{var G=_.clone();L=this.rawShare(L,fn.toHandle(()=>G.delete())),x!==null&&x.push(this.rawDestructor,L)}break;default:q("Unsupported sharing policy")}return L}function ne(x,_){if(_===null)return this.isReference&&q(`null is not a valid ${this.name}`),0;_.$$||q(`Cannot pass "${Q(_)}" as a ${this.name}`),_.$$.ptr||q(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&q(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var L=_.$$.ptrType.registeredClass,F=N(_.$$.ptr,L,this.registeredClass);return F}var ke=(x,_,L)=>{if(_===L)return x;if(L.baseClass===void 0)return null;var F=ke(x,_,L.baseClass);return F===null?null:L.downcast(F)},Ye={},Qe=(x,_)=>{for(_===void 0&&q("ptr should not be undefined");x.baseClass;)_=x.upcast(_),x=x.baseClass;return _},tt=(x,_)=>(_=Qe(x,_),Ye[_]),ft=(x,_)=>{(!_.ptrType||!_.ptr)&&$e("makeClassHandle requires ptr and ptrType");var L=!!_.smartPtrType,F=!!_.smartPtr;return L!==F&&$e("Both smartPtrType and smartPtr must be specified"),_.count={value:1},ln(Object.create(x,{$$:{value:_,writable:!0}}))};function gt(x){var _=this.getPointee(x);if(!_)return this.destructor(x),null;var L=tt(this.registeredClass,_);if(L!==void 0){if(L.$$.count.value===0)return L.$$.ptr=_,L.$$.smartPtr=x,L.clone();var F=L.clone();return this.destructor(x),F}function G(){return this.isSmartPointer?ft(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:x}):ft(this.registeredClass.instancePrototype,{ptrType:this,ptr:x})}var ee=this.registeredClass.getActualType(_),ie=on[ee];if(!ie)return G.call(this);var te;this.isConst?te=ie.constPointerType:te=ie.pointerType;var me=ke(_,this.registeredClass,te.registeredClass);return me===null?G.call(this):this.isSmartPointer?ft(te.registeredClass.instancePrototype,{ptrType:te,ptr:me,smartPtrType:this,smartPtr:x}):ft(te.registeredClass.instancePrototype,{ptrType:te,ptr:me})}var rt=()=>{Object.assign(Ut.prototype,{getPointee(x){return this.rawGetPointee&&(x=this.rawGetPointee(x)),x},destructor(x){this.rawDestructor?.(x)},readValueFromPointer:Be,fromWireType:gt})};function Ut(x,_,L,F,G,ee,ie,te,me,Ce,Pe){this.name=x,this.registeredClass=_,this.isReference=L,this.isConst=F,this.isSmartPointer=G,this.pointeeType=ee,this.sharingPolicy=ie,this.rawGetPointee=te,this.rawConstructor=me,this.rawShare=Ce,this.rawDestructor=Pe,!G&&_.baseClass===void 0?F?(this.toWireType=le,this.destructorFunction=null):(this.toWireType=ne,this.destructorFunction=null):this.toWireType=de}var Xt=(x,_,L)=>{t.hasOwnProperty(x)||$e("Replacing nonexistent public symbol"),t[x].overloadTable!==void 0&&L!==void 0?t[x].overloadTable[L]=_:(t[x]=_,t[x].argCount=L)},$t=x=>go.get(x),Wn=(x,_,L=[],F=!1)=>{var G=$t(_),ee=G(...L);function ie(te){return x[0]=="p"?te>>>0:te}return ie(ee)},kt=(x,_,L=!1)=>(...F)=>Wn(x,_,F,L),Je=(x,_,L=!1)=>{x=We(x);function F(){if(x.includes("p"))return kt(x,_,L);var ee=$t(_);return ee}var G=F();return typeof G!="function"&&q(`unknown function pointer with signature ${x}: ${_}`),G};class yn extends Error{}var Ft=x=>{var _=Yd(x),L=We(_);return ji(_),L},On=(x,_)=>{var L=[],F={};function G(ee){if(!F[ee]&&!Te[ee]){if(He[ee]){He[ee].forEach(G);return}L.push(ee),F[ee]=!0}}throw _.forEach(G),new yn(`${x}: `+L.map(Ft).join([", "]))};function fr(x,_,L,F,G,ee,ie,te,me,Ce,Pe,De,je){x>>>=0,_>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0,ie>>>=0,te>>>=0,me>>>=0,Ce>>>=0,Pe>>>=0,De>>>=0,je>>>=0,Pe=We(Pe),ee=Je(G,ee),te&&(te=Je(ie,te)),Ce&&(Ce=Je(me,Ce)),je=Je(De,je);var Ze=kl(Pe);Zn(Ze,function(){On(`Cannot construct ${Pe} due to unbound types`,[F])}),Ne([x,_,L],F?[F]:[],et=>{var Dn;et=et[0];var at,mt;F?(at=et.registeredClass,mt=at.instancePrototype):mt=Si.prototype;var bt=Ei(Pe,function(...Kn){if(Object.getPrototypeOf(this)!==Ht)throw new Rt(`Use 'new' to construct ${Pe}`);if(Gt.constructor_body===void 0)throw new Rt(`${Pe} has no accessible constructor`);var ni=Gt.constructor_body[Kn.length];if(ni===void 0)throw new Rt(`Tried to invoke ctor of ${Pe} with invalid number of parameters (${Kn.length}) - expected (${Object.keys(Gt.constructor_body).toString()}) parameters instead!`);return ni.apply(this,Kn)}),Ht=Object.create(mt,{constructor:{value:bt}});bt.prototype=Ht;var Gt=new Ol(Pe,bt,Ht,je,at,ee,te,Ce);Gt.baseClass&&((Dn=Gt.baseClass).__derivedClasses??(Dn.__derivedClasses=[]),Gt.baseClass.__derivedClasses.push(Gt));var An=new Ut(Pe,Gt,!0,!1,!1),_n=new Ut(Pe+"*",Gt,!1,!1,!1),Ln=new Ut(Pe+" const*",Gt,!1,!0,!1);return on[x]={pointerType:_n,constPointerType:Ln},Xt(Ze,bt),[An,_n,Ln]})}var In=(x,_)=>{for(var L=[],F=0;F<x;F++)L.push(R[_+F*4>>>2>>>0]);return L};function mo(x){for(var _=1;_<x.length;++_)if(x[_]!==null&&x[_].destructorFunction===void 0)return!0;return!1}var rn={ftfn:function(_,L,F,G,ee,ie,te,me){return function(Ce){var Pe=me(null,Ce),De=F(G,Pe),je=ie(De);return je}},ftf:function(_,L,F,G,ee,ie,te){return function(){var me=F(G),Ce=ie(me);return Ce}},tffn:function(_,L,F,G,ee,ie,te){return function(){var me=te(null,this);F(G,me)}},ttfn:function(_,L,F,G,ee,ie,te){return function(){var me=te(null,this),Ce=F(G,me),Pe=ie(Ce);return Pe}},ttfnn:function(_,L,F,G,ee,ie,te,me){return function(Ce){var Pe=te(null,this),De=me(null,Ce),je=F(G,Pe,De),Ze=ie(je);return Ze}},ttfnntnnn:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De,je,Ze){return function(et,at,mt,bt,Ht){var Gt=te(null,this),An=me(null,et),_n=Ce(null,at),Ln=Pe(null,mt),Dn=De(null,bt),Kn=je(null,Ht),ni=F(G,Gt,An,_n,Ln,Dn,Kn);Ze(_n);var z=ie(ni);return z}},tffnt:function(_,L,F,G,ee,ie,te,me,Ce){return function(Pe){var De=te(null,this),je=me(null,Pe);F(G,De,je),Ce(je)}},tffnnt:function(_,L,F,G,ee,ie,te,me,Ce,Pe){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Ce(null,je);F(G,Ze,et,at),Pe(at)}},ttfnnt:function(_,L,F,G,ee,ie,te,me,Ce,Pe){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Ce(null,je),mt=F(G,Ze,et,at);Pe(at);var bt=ie(mt);return bt}},tffnn:function(_,L,F,G,ee,ie,te,me){return function(Ce){var Pe=te(null,this),De=me(null,Ce);F(G,Pe,De)}},tffnnn:function(_,L,F,G,ee,ie,te,me,Ce){return function(Pe,De){var je=te(null,this),Ze=me(null,Pe),et=Ce(null,De);F(G,je,Ze,et)}},ttfnnn:function(_,L,F,G,ee,ie,te,me,Ce){return function(Pe,De){var je=te(null,this),Ze=me(null,Pe),et=Ce(null,De),at=F(G,je,Ze,et),mt=ie(at);return mt}},ttfnt:function(_,L,F,G,ee,ie,te,me,Ce){return function(Pe){var De=te(null,this),je=me(null,Pe),Ze=F(G,De,je);Ce(je);var et=ie(Ze);return et}},ttfnnnnt:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De,je){return function(Ze,et,at,mt){var bt=te(null,this),Ht=me(null,Ze),Gt=Ce(null,et),An=Pe(null,at),_n=De(null,mt),Ln=F(G,bt,Ht,Gt,An,_n);je(_n);var Dn=ie(Ln);return Dn}},ftfnn:function(_,L,F,G,ee,ie,te,me,Ce){return function(Pe,De){var je=me(null,Pe),Ze=Ce(null,De),et=F(G,je,Ze),at=ie(et);return at}},ftftn:function(_,L,F,G,ee,ie,te,me,Ce,Pe){return function(De,je){var Ze=me(null,De),et=Ce(null,je),at=F(G,Ze,et);Pe(Ze);var mt=ie(at);return mt}},ftfnt:function(_,L,F,G,ee,ie,te,me,Ce,Pe){return function(De,je){var Ze=me(null,De),et=Ce(null,je),at=F(G,Ze,et);Pe(et);var mt=ie(at);return mt}},fffnn:function(_,L,F,G,ee,ie,te,me,Ce){return function(Pe,De){var je=me(null,Pe),Ze=Ce(null,De);F(G,je,Ze)}},ttfntn:function(_,L,F,G,ee,ie,te,me,Ce,Pe){return function(De,je){var Ze=te(null,this),et=me(null,De),at=Ce(null,je),mt=F(G,Ze,et,at);Pe(et);var bt=ie(mt);return bt}},ttfnnnn:function(_,L,F,G,ee,ie,te,me,Ce,Pe){return function(De,je,Ze){var et=te(null,this),at=me(null,De),mt=Ce(null,je),bt=Pe(null,Ze),Ht=F(G,et,at,mt,bt),Gt=ie(Ht);return Gt}},ttfntt:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De){return function(je,Ze){var et=te(null,this),at=me(null,je),mt=Ce(null,Ze),bt=F(G,et,at,mt);Pe(at),De(mt);var Ht=ie(bt);return Ht}},ftfnnntn:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De,je,Ze){return function(et,at,mt,bt,Ht){var Gt=me(null,et),An=Ce(null,at),_n=Pe(null,mt),Ln=De(null,bt),Dn=je(null,Ht),Kn=F(G,Gt,An,_n,Ln,Dn);Ze(Ln);var ni=ie(Kn);return ni}},ftfnnnnt:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De,je,Ze){return function(et,at,mt,bt,Ht){var Gt=me(null,et),An=Ce(null,at),_n=Pe(null,mt),Ln=De(null,bt),Dn=je(null,Ht),Kn=F(G,Gt,An,_n,Ln,Dn);Ze(Dn);var ni=ie(Kn);return ni}},ftfnnnn:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De){return function(je,Ze,et,at){var mt=me(null,je),bt=Ce(null,Ze),Ht=Pe(null,et),Gt=De(null,at),An=F(G,mt,bt,Ht,Gt),_n=ie(An);return _n}},ftfntn:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De){return function(je,Ze,et){var at=me(null,je),mt=Ce(null,Ze),bt=Pe(null,et),Ht=F(G,at,mt,bt);De(mt);var Gt=ie(Ht);return Gt}},ftfntnnn:function(_,L,F,G,ee,ie,te,me,Ce,Pe,De,je,Ze){return function(et,at,mt,bt,Ht){var Gt=me(null,et),An=Ce(null,at),_n=Pe(null,mt),Ln=De(null,bt),Dn=je(null,Ht),Kn=F(G,Gt,An,_n,Ln,Dn);Ze(An);var ni=ie(Kn);return ni}},fff:function(_,L,F,G,ee,ie,te){return function(){F(G)}}};function ki(x,_,L,F){let G=[_?"t":"f",L?"t":"f",F?"t":"f"];for(let ee=_?1:2;ee<x.length;++ee){let ie=x[ee],te="";ie.destructorFunction===void 0?te="u":ie.destructorFunction===null?te="n":te="t",G.push(te)}return G.join("")}function Hr(x,_,L,F,G,ee){var ie=_.length;ie<2&&q("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var te=_[1]!==null&&L!==null,me=mo(_),Ce=!_[0].isVoid,Pe=_[0],De=_[1],je=[x,q,F,G,Oe,Pe.fromWireType.bind(Pe),De?.toWireType.bind(De)],Ze=2;Ze<ie;++Ze){var et=_[Ze];je.push(et.toWireType.bind(et))}if(!me)for(var Ze=te?1:2;Ze<_.length;++Ze)_[Ze].destructorFunction!==null&&je.push(_[Ze].destructorFunction);var at=ki(_,te,Ce,ee),mt=rn[at](...je);return Ei(x,mt)}var Jn=function(x,_,L,F,G,ee){x>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0;var ie=In(_,L);G=Je(F,G),Ne([],[x],te=>{te=te[0];var me=`constructor ${te.name}`;if(te.registeredClass.constructor_body===void 0&&(te.registeredClass.constructor_body=[]),te.registeredClass.constructor_body[_-1]!==void 0)throw new Rt(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${te.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return te.registeredClass.constructor_body[_-1]=()=>{On(`Cannot construct ${te.name} due to unbound types`,ie)},Ne([],ie,Ce=>(Ce.splice(1,0,null),te.registeredClass.constructor_body[_-1]=Hr(me,Ce,null,G,ee),[])),[]})},_s=x=>{x=x.trim();let _=x.indexOf("(");return _===-1?x:x.slice(0,_)},Bl=function(x,_,L,F,G,ee,ie,te,me,Ce){x>>>=0,_>>>=0,F>>>=0,G>>>=0,ee>>>=0,ie>>>=0;var Pe=In(L,F);_=We(_),_=_s(_),ee=Je(G,ee,me),Ne([],[x],De=>{De=De[0];var je=`${De.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),te&&De.registeredClass.pureVirtualFunctions.push(_);function Ze(){On(`Cannot call ${je} due to unbound types`,Pe)}var et=De.registeredClass.instancePrototype,at=et[_];return at===void 0||at.overloadTable===void 0&&at.className!==De.name&&at.argCount===L-2?(Ze.argCount=L-2,Ze.className=De.name,et[_]=Ze):(Pn(et,_,je),et[_].overloadTable[L-2]=Ze),Ne([],Pe,mt=>{var bt=Hr(je,mt,De,ee,ie,me);return et[_].overloadTable===void 0?(bt.argCount=L-2,et[_]=bt):et[_].overloadTable[L-2]=bt,[]}),[]})},Ko=function(x,_,L){x>>>=0,_>>>=0,x=We(x),Ne([],[_],F=>(F=F[0],t[x]=F.fromWireType(L),[]))},kd=[],Gr=[0,1,,1,null,1,!0,1,!1,1];function zl(x){x>>>=0,x>9&&--Gr[x+1]===0&&(Gr[x]=void 0,kd.push(x))}var fn={toValue:x=>(x||q(`Cannot use deleted val. handle = ${x}`),Gr[x]),toHandle:x=>{switch(x){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=kd.pop()||Gr.length;return Gr[_]=x,Gr[_+1]=1,_}}}},Od={name:"emscripten::val",fromWireType:x=>{var _=fn.toValue(x);return zl(x),_},toWireType:(x,_)=>fn.toHandle(_),readValueFromPointer:Be,destructorFunction:null};function am(x){return x>>>=0,ce(x,Od)}var Vl=(x,_,L)=>{switch(_){case 1:return L?function(F){return this.fromWireType(D[F>>>0])}:function(F){return this.fromWireType(V[F>>>0])};case 2:return L?function(F){return this.fromWireType(b[F>>>1>>>0])}:function(F){return this.fromWireType(y[F>>>1>>>0])};case 4:return L?function(F){return this.fromWireType(I[F>>>2>>>0])}:function(F){return this.fromWireType(R[F>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${x}`)}};function lm(x){return x===0?"object":x===1?"number":"string"}function cm(x,_,L,F,G){x>>>=0,_>>>=0,L>>>=0,_=We(_);let ee=lm(G);switch(ee){case"object":{let Ce=function(){};Ce.values={},ce(x,{name:_,constructor:Ce,valueType:ee,fromWireType:function(Pe){return this.constructor.values[Pe]},toWireType:(Pe,De)=>De.value,readValueFromPointer:Vl(_,L,F),destructorFunction:null}),Zn(_,Ce);break}case"number":{var ie={};ce(x,{name:_,keysMap:ie,valueType:ee,fromWireType:Ce=>Ce,toWireType:(Ce,Pe)=>Pe,readValueFromPointer:Vl(_,L,F),destructorFunction:null}),Zn(_,ie),delete t[_].argCount;break}case"string":{var te={},me={},ie={};ce(x,{name:_,valuesMap:te,reverseMap:me,keysMap:ie,valueType:ee,fromWireType:function(Pe){return this.reverseMap[Pe]},toWireType:function(Pe,De){return this.valuesMap[De]},readValueFromPointer:Vl(_,L,F),destructorFunction:null}),Zn(_,ie),delete t[_].argCount;break}}}var Bd=(x,_)=>{var L=Te[x];return L===void 0&&q(`${_} has unknown type ${Ft(x)}`),L};function um(x,_,L){x>>>=0,_>>>=0;var F=Bd(x,"enum");switch(_=We(_),F.valueType){case"object":{var G=F.constructor,ee=Object.create(F.constructor.prototype,{value:{value:L},constructor:{value:Ei(`${F.name}_${_}`,function(){})}});G.values[L]=ee,G[_]=ee;break}case"number":{F.keysMap[_]=L;break}case"string":{F.valuesMap[_]=L,F.reverseMap[L]=_,F.keysMap[_]=_;break}}}var dm=(x,_)=>{switch(_){case 4:return function(L){return this.fromWireType(U[L>>>2>>>0])};case 8:return function(L){return this.fromWireType(O[L>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${x}`)}},hm=function(x,_,L){x>>>=0,_>>>=0,L>>>=0,_=We(_),ce(x,{name:_,fromWireType:F=>F,toWireType:(F,G)=>G,readValueFromPointer:dm(_,L),destructorFunction:null})};function fm(x,_,L,F,G,ee,ie,te){x>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0;var me=In(_,L);x=We(x),x=_s(x),G=Je(F,G,ie),Zn(x,function(){On(`Cannot call ${x} due to unbound types`,me)},_-1),Ne([],me,Ce=>{var Pe=[Ce[0],null].concat(Ce.slice(1));return Xt(x,Hr(x,Pe,null,G,ee,ie),_-1),[]})}var pm=function(x,_,L,F,G){x>>>=0,_>>>=0,L>>>=0,_=We(_);let ee=F===0,ie=me=>me;if(ee){var te=32-8*L;ie=me=>me<<te>>>te,G=ie(G)}ce(x,{name:_,fromWireType:ie,toWireType:(me,Ce)=>Ce,readValueFromPointer:Se(_,L,F!==0),destructorFunction:null})},mm=(x,_,L)=>{let F=(G,ee)=>{let ie=0;return{next(){if(ie>=G)return{done:!0};let te=ie;return ie++,{value:ee(te),done:!1}},[Symbol.iterator](){return this}}};x[Symbol.iterator]||(x[Symbol.iterator]=function(){let G=this[_]();return F(G,ee=>this[L](ee))})},gm=function(x,_,L,F){x>>>=0,_>>>=0,L>>>=0,F>>>=0,L=We(L),F=We(F),Ne([],[x,_],G=>{let ee=G[0];return mm(ee.registeredClass.instancePrototype,L,F),[]})};function vm(x,_,L){x>>>=0,L>>>=0;var F=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],G=F[_];function ee(ie){var te=R[ie>>>2>>>0],me=R[ie+4>>>2>>>0];return new G(D.buffer,me,te)}L=We(L),ce(x,{name:L,fromWireType:ee,readValueFromPointer:ee},{ignoreDuplicateRegistrations:!0})}var xm=Object.assign({optional:!0},Od);function ym(x,_){x>>>=0,_>>>=0,ce(x,xm)}var _m=(x,_,L,F)=>{if(L>>>=0,!(F>0))return 0;for(var G=L,ee=L+F-1,ie=0;ie<x.length;++ie){var te=x.codePointAt(ie);if(te<=127){if(L>=ee)break;_[L++>>>0]=te}else if(te<=2047){if(L+1>=ee)break;_[L++>>>0]=192|te>>6,_[L++>>>0]=128|te&63}else if(te<=65535){if(L+2>=ee)break;_[L++>>>0]=224|te>>12,_[L++>>>0]=128|te>>6&63,_[L++>>>0]=128|te&63}else{if(L+3>=ee)break;_[L++>>>0]=240|te>>18,_[L++>>>0]=128|te>>12&63,_[L++>>>0]=128|te>>6&63,_[L++>>>0]=128|te&63,ie++}}return _[L>>>0]=0,L-G},bm=(x,_,L)=>_m(x,V,_,L),Mm=x=>{for(var _=0,L=0;L<x.length;++L){var F=x.charCodeAt(L);F<=127?_++:F<=2047?_+=2:F>=55296&&F<=57343?(_+=4,++L):_+=3}return _},zd=globalThis.TextDecoder&&new TextDecoder,Vd=(x,_,L,F)=>{var G=_+L;if(F)return G;for(;x[_]&&!(_>=G);)++_;return _},wm=(x,_=0,L,F)=>{_>>>=0;var G=Vd(x,_,L,F);if(G-_>16&&x.buffer&&zd)return zd.decode(x.subarray(_,G));for(var ee="";_<G;){var ie=x[_++];if(!(ie&128)){ee+=String.fromCharCode(ie);continue}var te=x[_++]&63;if((ie&224)==192){ee+=String.fromCharCode((ie&31)<<6|te);continue}var me=x[_++]&63;if((ie&240)==224?ie=(ie&15)<<12|te<<6|me:ie=(ie&7)<<18|te<<12|me<<6|x[_++]&63,ie<65536)ee+=String.fromCharCode(ie);else{var Ce=ie-65536;ee+=String.fromCharCode(55296|Ce>>10,56320|Ce&1023)}}return ee},Sm=(x,_,L)=>(x>>>=0,x?wm(V,x,_,L):"");function Em(x,_){x>>>=0,_>>>=0,_=We(_);var L=!0;ce(x,{name:_,fromWireType(F){var G=R[F>>>2>>>0],ee=F+4,ie;if(L)ie=Sm(ee,G,!0);else{ie="";for(var te=0;te<G;++te)ie+=String.fromCharCode(V[ee+te>>>0])}return ji(F),ie},toWireType(F,G){G instanceof ArrayBuffer&&(G=new Uint8Array(G));var ee,ie=typeof G=="string";ie||ArrayBuffer.isView(G)&&G.BYTES_PER_ELEMENT==1||q("Cannot pass non-string to std::string"),L&&ie?ee=Mm(G):ee=G.length;var te=ql(4+ee+1),me=te+4;if(R[te>>>2>>>0]=ee,ie)if(L)bm(G,me,ee+1);else for(var Ce=0;Ce<ee;++Ce){var Pe=G.charCodeAt(Ce);Pe>255&&(ji(te),q("String has UTF-16 code units that do not fit in 8 bits")),V[me+Ce>>>0]=Pe}else V.set(G,me>>>0);return F!==null&&F.push(ji,te),te},readValueFromPointer:Be,destructorFunction(F){ji(F)}})}var Hd=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Am=(x,_,L)=>{var F=x>>>1,G=Vd(y,F,_/2,L);if(G-F>16&&Hd)return Hd.decode(y.subarray(F>>>0,G>>>0));for(var ee="",ie=F;ie<G;++ie){var te=y[ie>>>0];ee+=String.fromCharCode(te)}return ee},Tm=(x,_,L)=>{if(L??(L=2147483647),L<2)return 0;L-=2;for(var F=_,G=L<x.length*2?L/2:x.length,ee=0;ee<G;++ee){var ie=x.charCodeAt(ee);b[_>>>1>>>0]=ie,_+=2}return b[_>>>1>>>0]=0,_-F},Cm=x=>x.length*2,Rm=(x,_,L)=>{for(var F="",G=x>>>2,ee=0;!(ee>=_/4);ee++){var ie=R[G+ee>>>0];if(!ie&&!L)break;F+=String.fromCodePoint(ie)}return F},Pm=(x,_,L)=>{if(_>>>=0,L??(L=2147483647),L<4)return 0;for(var F=_,G=F+L-4,ee=0;ee<x.length;++ee){var ie=x.codePointAt(ee);if(ie>65535&&ee++,I[_>>>2>>>0]=ie,_+=4,_+4>G)break}return I[_>>>2>>>0]=0,_-F},Im=x=>{for(var _=0,L=0;L<x.length;++L){var F=x.codePointAt(L);F>65535&&L++,_+=4}return _};function Lm(x,_,L){x>>>=0,_>>>=0,L>>>=0,L=We(L);var F,G,ee;_===2?(F=Am,G=Tm,ee=Cm):(F=Rm,G=Pm,ee=Im),ce(x,{name:L,fromWireType:ie=>{var te=R[ie>>>2>>>0],me=F(ie+4,te*_,!0);return ji(ie),me},toWireType:(ie,te)=>{typeof te!="string"&&q(`Cannot pass non-string to C++ string type ${L}`);var me=ee(te),Ce=ql(4+me+_);return R[Ce>>>2>>>0]=me/_,G(te,Ce+4,me+_),ie!==null&&ie.push(ji,Ce),Ce},readValueFromPointer:Be,destructorFunction(ie){ji(ie)}})}function Dm(x,_,L,F,G,ee){x>>>=0,_>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0,Ue[x]={name:We(_),rawConstructor:Je(L,F),rawDestructor:Je(G,ee),fields:[]}}function Nm(x,_,L,F,G,ee,ie,te,me,Ce){x>>>=0,_>>>=0,L>>>=0,F>>>=0,G>>>=0,ee>>>=0,ie>>>=0,te>>>=0,me>>>=0,Ce>>>=0,Ue[x].fields.push({fieldName:We(_),getterReturnType:L,getter:Je(F,G),getterContext:ee,setterArgumentType:ie,setter:Je(te,me),setterContext:Ce})}var Um=function(x,_){x>>>=0,_>>>=0,_=We(_),ce(x,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(L,F)=>{}})};function Fm(x,_){x>>>=0,_>>>=0,x=fn.toValue(x),_=fn.toValue(_),x.set(_)}var Hl=[],km=x=>{var _=Hl.length;return Hl.push(x),_},Om=(x,_)=>{for(var L=new Array(x),F=0;F<x;++F)L[F]=Bd(R[_+F*4>>>2>>>0],`parameter ${F}`);return L},Bm=(x,_,L)=>{var F=[],G=x(F,L);return F.length&&(R[_>>>2>>>0]=fn.toHandle(F)),G},zm={},Gd=x=>{var _=zm[x];return _===void 0?We(x):_},Vm=function(x,_,L){_>>>=0;var F=8,[G,...ee]=Om(x,_),ie=G.toWireType.bind(G),te=ee.map(De=>De.readValueFromPointer.bind(De));x--;var me=new Array(x),Ce=(De,je,Ze,et)=>{for(var at=0,mt=0;mt<x;++mt)me[mt]=te[mt](et+at),at+=F;var bt;switch(L){case 0:bt=fn.toValue(De).apply(null,me);break;case 2:bt=Reflect.construct(fn.toValue(De),me);break;case 3:bt=me[0];break;case 1:bt=fn.toValue(De)[Gd(je)](...me);break}return Bm(ie,Ze,bt)},Pe=`methodCaller<(${ee.map(De=>De.name)}) => ${G.name}>`;return km(Ei(Pe,Ce))};function Hm(x,_){return x>>>=0,_>>>=0,x=fn.toValue(x),_=fn.toValue(_),x==_}function Gm(x,_){return x>>>=0,_>>>=0,x=fn.toValue(x),_=fn.toValue(_),fn.toHandle(x[_])}function Wm(x){x>>>=0,x>9&&(Gr[x+1]+=1)}function qm(x,_,L,F,G){return x>>>=0,_>>>=0,L>>>=0,F>>>=0,G>>>=0,Hl[x](_,L,F,G)}function Xm(x){return x>>>=0,fn.toHandle(Gd(x))}function jm(){return fn.toHandle({})}function Ym(x){x>>>=0;var _=fn.toValue(x);Oe(_),zl(x)}function $m(x,_,L){x>>>=0,_>>>=0,L>>>=0,x=fn.toValue(x),_=fn.toValue(_),L=fn.toValue(L),x[_]=L}var Zm=()=>4294901760,Jm=(x,_)=>Math.ceil(x/_)*_,Km=x=>{var _=Qo.buffer.byteLength,L=(x-_+65535)/65536|0;try{return Qo.grow(L),ye(),1}catch{}};function Qm(x){x>>>=0;var _=V.length,L=Zm();if(x>L)return!1;for(var F=1;F<=4;F*=2){var G=_*(1+.2/F);G=Math.min(G,x+100663296);var ee=Math.min(L,Jm(Math.max(x,G),65536)),ie=Km(ee);if(ie)return!0}return!1}var eg=(x,_)=>{if(Wr)for(var L=x;L<x+_;L++){var F=$t(L);F&&Wr.set(F,L)}},Wr,tg=x=>(Wr||(Wr=new WeakMap,eg(0,go.length)),Wr.get(x)||0),Gl=[],ng=()=>Gl.length?Gl.pop():go.grow(1),Wl=(x,_)=>go.set(x,_),Wd=x=>{let _=x.length;return[_%128|128,_>>7,...x]},ig={i:127,p:127,j:126,f:125,d:124,e:111},qd=x=>Wd(Array.from(x,_=>{var L=ig[_];return L})),rg=(x,_)=>{var L=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Wd([1,96,...qd(_.slice(1)),...qd(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),F=new WebAssembly.Module(L),G=new WebAssembly.Instance(F,{e:{f:x}}),ee=G.exports.f;return ee},Xd=(x,_)=>{var L=tg(x);if(L)return L;var F=ng();try{Wl(F,x)}catch(ee){if(!(ee instanceof TypeError))throw ee;var G=rg(x,_);Wl(F,G)}return Wr.set(x,F),F},jd=x=>{Wr.delete($t(x)),Wl(x,null),Gl.push(x)};if(wi(),rt(),t.noExitRuntime&&(Re=t.noExitRuntime),t.print&&(h=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Xd,t.removeFunction=jd;var Yd,ql,ji,sg,og,Qo,go;function ag(x){Yd=x.L,ql=x.N,ji=x.O,sg=Qo=x.J,og=go=x.M}var lg={q:be,C:ge,l:pt,x:ae,F:Me,i:fr,k:Jn,a:Bl,I:Ko,D:am,A:cm,z:um,w:hm,c:fm,j:pm,n:gm,d:vm,o:ym,E:Em,s:Lm,m:Dm,h:Nm,G:Um,r:Fm,g:Vm,b:zl,p:Hm,H:Gm,y:Wm,f:qm,t:Xm,u:jm,e:Ym,v:$m,B:Qm};function cg(x){x=Object.assign({},x);var _=F=>G=>F(G)>>>0,L=F=>()=>F()>>>0;return x.L=_(x.L),x.N=_(x.N),x._emscripten_stack_alloc=_(x._emscripten_stack_alloc),x.emscripten_stack_get_current=L(x.emscripten_stack_get_current),x}function ug(){xe();function x(){t.calledRun=!0,!A&&(ve(),S?.(t),t.onRuntimeInitialized?.(),Y())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),x()},1)):x()}var qr;return qr=await Ae(),ug(),W?e=t:e=new Promise((x,_)=>{S=x,E=_}),e}var Vp=Sb;function Hp(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new Z,new Z,new Z],s=new Z,o=new Z,a=new Z,c=new Z;function l(v){let m=~~(v.x*i),h=~~(v.y*i),w=~~(v.z*i);return`${m},${h},${w}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,p={};for(let v=0,m=d.count/3;v<m;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),M=r[1].fromBufferAttribute(d,h+1),A=r[2].fromBufferAttribute(d,h+2);s.subVectors(A,M),o.subVectors(w,M);let T=new Z().crossVectors(s,o).normalize();for(let S=0;S<3;S++){let E=r[S],D=l(E);D in p||(p[D]=[]),p[D].push(T)}}let f=new Float32Array(d.count*3),g=new Mn(f,3,!1);for(let v=0,m=d.count/3;v<m;v++){let h=3*v,w=r[0].fromBufferAttribute(d,h+0),M=r[1].fromBufferAttribute(d,h+1),A=r[2].fromBufferAttribute(d,h+2);s.subVectors(A,M),o.subVectors(w,M),a.crossVectors(s,o).normalize();for(let T=0;T<3;T++){let S=r[T],E=l(S),D=p[E];c.set(0,0,0);for(let V=0,b=D.length;V<b;V++){let y=D[V];a.dot(y)>t&&c.add(y)}c.normalize(),g.setXYZ(h+T,c.x,c.y,c.z)}}return u.setAttribute("normal",g),u}var wl=class extends eo{constructor(){super();let e=new ds;e.deleteAttribute("uv");let t=new Dr({side:Vn}),i=new Dr,r=new ml(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new qt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new qt(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new qt(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new qt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new qt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new qt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new qt(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let p=new qt(e,uo(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let f=new qt(e,uo(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new qt(e,uo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new qt(e,uo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new qt(e,uo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let h=new qt(e,uo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function uo(n){let e=new ci;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(o("pointerdown",d.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:c,begin:l,drag:u,finish:d,interrupt:p,pan:f=!0,anchor:g,direction:v=1}={}){let m=(K,X,re)=>Math.max(X,Math.min(K,re)),h=e.active,w=!1,M,A,T,S=0,E=0,D,V=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function y(){S||(S=requestAnimationFrame(()=>{S=0,t()}))}function I(K,X){if(!f)return;let re=n.clientWidth,ue=n.clientHeight;e.panX=m(e.panX+K,-re*.95,re*.95),e.panY=m(e.panY+X,-ue*.95,ue*.95)}function R(K,X,re){let ue=n.getBoundingClientRect(),he=m(K,i,r),_e=he/e.magnify,[oe,fe]=g?.()||[ue.width/2,ue.height/2];I((X-ue.left-oe-e.panX)*(1-_e),(re-ue.top-fe-e.panY)*(1-_e)),e.magnify=he}function U(){clearTimeout(D),cancelAnimationFrame(E),E=0,e.wheeling=!1}e.cancelCamera=U;function O(){let[K,X]=h.values();return{x:(K.x+X.x)/2,y:(K.y+X.y)/2,d:Math.hypot(K.x-X.x,K.y-X.y)}}function B(){T!=null&&d?.(T),T=null}function $(){U(),B(),w=!1,h.clear(),A=M=null,n.style.cursor=V()?"move":"grab",y()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",K=>{if(!(K.button===2||h.size>=2)){if(U(),p?.(),K.pointerType!=="touch"&&n.setPointerCapture(K.pointerId),h.set(K.pointerId,{x:K.clientX,y:K.clientY}),n.style.cursor="grabbing",h.size===2){w=!0,M=A=null,B(),n.dispatchEvent(new Event("panning"));return}M={x:K.clientX,y:K.clientY,t:K.timeStamp,button:K.button},!V()&&K.button===0&&(T=l?.(K))}}),n.addEventListener("pointermove",K=>{let X=h.get(K.pointerId);if(!X)return;let re=h.size===2?O():null,ue=K.clientX,he=K.clientY,_e=ue-X.x,oe=he-X.y;if(h.set(K.pointerId,{x:ue,y:he}),w){if(!re)return;let fe=O();I(fe.x-re.x,fe.y-re.y),re.d>=10&&fe.d>=10&&R(e.magnify*fe.d/re.d,fe.x,fe.y)}else{if(!M)return;Math.hypot(ue-M.x,he-M.y)>5&&(M.moved=!0,A=null);let fe=V()||M.button===1,Ae=fe?null:a?.();if(T!=null&&!fe){u?.(T,_e,oe,K);return}if(Ae&&Ae!=="camera"){let Le=document.querySelector('[data-joint="'+Ae+'"]');Le&&(Le.value=String(+Le.value+(_e-oe)*.5),Le.dispatchEvent(new Event("input",{bubbles:!0})))}else if(f&&(fe||K.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),I(_e,oe);else{let Le=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*_e*Le,e.pitch=m(e.pitch+oe*Le,s,o)}}y()});function W(K){h.delete(K.pointerId)&&(!w&&M&&!M.moved&&M.button===0&&K.type==="pointerup"&&K.timeStamp-M.t<260&&Math.hypot(K.clientX-M.x,K.clientY-M.y)<7?A&&K.timeStamp-A.t<320&&Math.hypot(M.x-A.x,M.y-A.y)<24?(c?.(),A=null):A=M:A=null,M=null,B(),h.size||(w=!1,n.style.cursor=V()?"move":"grab"),y())}for(let K of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(K,W);window.addEventListener("blur",$);let ye,xe,ve;function Y(){let K=Math.log(ye/e.magnify),X=b()||Math.abs(K)<.002;R(X?ye:e.magnify*Math.exp(.46*K),xe,ve),E=X?0:requestAnimationFrame(Y),t()}return n.addEventListener("wheel",K=>{if(K.preventDefault(),h.size)return;p?.();let X=K.deltaY*(K.deltaMode===1?16:K.deltaMode===2?n.clientHeight:1);ye=m((E?ye:e.magnify)*Math.exp(-m(X,-300,300)*.0015),i,r),xe=K.clientX,ve=K.clientY,E||(E=requestAnimationFrame(Y)),e.wheeling=!0,clearTimeout(D),D=setTimeout(()=>{e.wheeling=!1,y()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(y),e.observer.observe(n)):window.addEventListener("resize",y),e};function Gp(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var Fn=n=>new Z(...n),kw=new Z(0,1,0),Ow=2*Math.PI,Sl=(n,e,t)=>Math.max(e,Math.min(n,t));function Wp(n,e,t,i,r,s,o){let a=jr(e,o),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,p,f]of a){if(p<=0){for(let g=0;g<c.length;g++)c[g]++;continue}l.fill(0);for(let{points:g,indices:v}of n){let m=new Float32Array(g.length);for(let h=0;h<g.length;h+=3)m[h]=(g[h]-g[h+1]*d/p-r)*u+t/2,m[h+1]=(g[h+2]-g[h+1]*f/p-s)*u+t/2;for(let h=0;h<v.length;h+=3){let w=3*v[h],M=3*v[h+1],A=3*v[h+2];m[w+1]>m[M+1]&&([w,M]=[M,w]),m[M+1]>m[A+1]&&([M,A]=[A,M]),m[w+1]>m[M+1]&&([w,M]=[M,w]);let T=m[w+1],S=m[M+1],E=m[A+1];if(!(E<=0||T>=t||T===E))for(let D=Math.max(0,Math.ceil(T-.5));D<Math.min(t,E-.5);D++){let V=D+.5,b=V<S?w:M,y=V<S?M:A,I=m[w]+(V-T)*(m[A]-m[w])/(E-T),R=m[b]+(V-m[b+1])*(m[y]-m[b])/(m[y+1]-m[b+1]),U=Math.max(0,Math.ceil(Math.min(I,R)-.5)),O=Math.min(t,Math.ceil(Math.max(I,R)-.5));U<O&&l.fill(1,D*t+U,D*t+O)}}}for(let g=0;g<c.length;g++)c[g]+=l[g]}return c}function Al(n,e=.34,t=.76){return new Dr({color:n,roughness:e,metalness:t,side:Nn})}function Ad(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function El(n,e,t,i){let r=new qt(e,t);return r.position.copy(Fn(i)),n.add(r),r}function Eb(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}var qp=Al(13145420,.28,.85),Xp=(n=8369062)=>new dl({color:n,roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,side:Nn});function jp(n){let e=new eo,t=new Ks(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new al({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let we=new wl,Ge=new Qs(i);e.environment=Ge.fromScene(we,.04).texture,we.dispose(),Ge.dispose(),e.environmentIntensity=.75,i.toneMapping=sd,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new fl(16775404,9008482,.9),o=new Go(16770747,3),a=new Go(13891327,2.4);a.position.set(-1,1,-2);let c=new Hi,l=new Hi,u=new Hi;e.add(c,l,u,s,o,a);let d=document.createElement("canvas");d.width=d.height=1024;let p=new Vo(d);p.colorSpace=ai;let f=new ci({map:p,side:Nn,toneMapped:!1});p.anisotropy=8;let g=Al(8873025),v=new ci({map:p,side:Nn,toneMapped:!1,color:13816530}),m,h,w,M=0,A=!1,T=document.createElement("canvas"),S=T.getContext("2d"),E=n.clientWidth<500?1152:1536,D=E;T.width=T.height=D;let V=new Vo(T);V.colorSpace=ai,V.anisotropy=4;let b=El(e,new Js(1,1),new ci({map:V,toneMapped:!1,side:Nn}),[0,0,0]);b.rotation.x=-Math.PI/2,e.background=new wt(1449504);let y=Gp(n,ht),I=new gl(c,14920258);I.visible=!1,e.add(I);let R=-1,U=-1;function O(we){if(we===U)return;U=we;let Ge=[c,h,l][we];I.visible=!!Ge,Ge&&I.setFromObject(Ge),ht()}n.addEventListener("part",we=>O(we.detail<0?R:we.detail)),n.addEventListener("pick",we=>{R=we.detail,O(R)}),n.addEventListener("pointerleave",()=>O(R)),n.addEventListener("pointermove",we=>{if(we.buttons||we.pointerType!=="mouse")return;let Ge=n.getBoundingClientRect(),Re=new ps;Re.setFromCamera(new Nt(2*(we.clientX-Ge.left)/Ge.width-1,1-2*(we.clientY-Ge.top)/Ge.height),t);let P=Re.intersectObjects([c,h,l].filter(C=>C?.visible),!0)[0]?.object;for(;P&&![c,h,l].includes(P);)P=P.parent;O(P?[c,h,l].indexOf(P):R)});let B;n.addEventListener("pointerdown",we=>B=y.active.size>1?null:[we.clientX,we.clientY]),n.addEventListener("pointerup",we=>{if(!B||Math.hypot(we.clientX-B[0],we.clientY-B[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Ge=n.getBoundingClientRect(),Re=new ps;Re.setFromCamera(new Nt(2*(we.clientX-Ge.left)/Ge.width-1,1-2*(we.clientY-Ge.top)/Ge.height),t);let P=Re.intersectObjects([c,h,l].filter(C=>C?.visible),!0)[0];P&&n.dispatchEvent(new CustomEvent("pick",{detail:P.object===h?1:P.object.parent===c?0:2}))});let $,W,ye,xe,ve,Y="scene",K=[],X=new Z,re=150,ue,he,_e,oe,fe=!1,Ae,Le=12683846,H=1516327;function ct(we,Ge,Re){ye=we,xe=Ge,Ae=Re,Ad(c);let P=new Un;P.setAttribute("position",new Mn(Ge.points,3)),P.setIndex(new Mn(Ge.indices,1));let C=P.toNonIndexed();C.computeVertexNormals(),P.dispose();let J=new wt(Re),se=[],be=C.attributes.position;for(let Ue=0;Ue<be.count;Ue+=3){let Oe=we.planar||[Ue,Ue+1,Ue+2].every(st=>Math.hypot(be.getY(st),be.getZ(st))>we.radius*.998)||[Ue,Ue+1,Ue+2].every(st=>Math.abs(be.getX(st))>we.length/2-.001)||[Ue,Ue+1,Ue+2].every(st=>be.getY(st)<.001),Be=J.clone().multiplyScalar(Oe?1.38:.055);for(let st=0;st<3;st++)se.push(Be.r,Be.g,Be.b)}C.setAttribute("color",new un(se,3));let ge=Al(16777215,.34,.54);ge.vertexColors=!0,ge.envMapIntensity=.48,El(c,C,ge,[0,0,0]),we.planar&&(C.userData.assembled=be.array.slice())}function ut(we,Ge,Re,P){(Ge!==xe||Ae!==P.finish)&&ct(we,Ge,P.finish),ve=Re,ve.references=P.references,Y=P.view,y.fixed=Y==="shadow"||Y==="sun",fe=P.explode,Ad(u);let C=we.radius,J=we.length,se=[[1,0,0],[0,1,0],[0,0,1]].map(ae=>Fn(Re.forward(ae)));c.quaternion.setFromRotationMatrix(new Jt().makeBasis(...se));let be=se[0].y>=0?-1:1,ge=Math.min(...[0,1].map(ae=>ae*se[1].y))-Math.abs(se[2].y),Ue=JSON.stringify([P.receiver,se,J]);if(A=P.follow,w!==Ue&&(h&&e.remove(h),m?.dispose(),h=null,m=Ml(P.receiver,we,Re),w=Ue,m)){let ae=Fe=>Re.inverse(Fe);(m.vertices.some(Fe=>{let[it,xt,Ke]=ae(Fe);return Math.abs(it)<J/2&&xt>=0&&Math.hypot(xt,Ke)<C})||P.receiver.r<=C&&["coax","spiral"].includes(P.receiver.kind))&&(m.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),h=new qt(m.g,P.receiver.back?[f,v,P.receiver.material==="Cer\xE1mica"?qp:v]:P.receiver.material===Fr?[f,v,v]:P.receiver.material==="Cer\xE1mica"?[f,Xp(16183524),qp]:[f,g,g]),e.add(h),g.color.set({Cer\u00E1mica:16183524,[lo]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[Fr]:1317146}[P.receiver.material]),g.transparent=f.transparent=P.receiver.finish==="Transl\xFAcido"&&!P.receiver.back,g.opacity=f.opacity=g.transparent?.65:1,g.roughness=P.receiver.finish==="Mate"?.84:.32,g.metalness=["Cer\xE1mica",lo].includes(P.receiver.material)?.05:.52}let Oe=JSON.stringify([we.planar,we.separation,we.curved,we.arc,we.bend,we.edge,se,J,C,P.post,P.gap,P.lift,P.lat,P.polar.forward([1,0,0]),P.polar.forward([0,1,0]),P.receiver,P.mounts,P.indexAngle,fe]);if(Oe!==W){Ad(l);let ae=Cp(P.polar),Me=(Fe,it)=>Rp(wd(P.lib,we,P.gap,P.post+P.lift+Fe,0,ae.lat,!1,ae.index,it),we,Re,P.polar,ae.lat,ae.turn);$=Pp(P.lib,we,Re,m,xe,Me,P.mounts),m&&P.mounts&&($.arms?$.mountError:$.mounts?.length!==2)&&(m.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let Fe of $.parts){let it=new Un;it.setAttribute("position",new un(Fe.mesh.vertices.flat(),3)),it.setIndex(Fe.mesh.faces.flat());let xt=Fe.smooth?Hp(it,.7):it.toNonIndexed();Fe.smooth||xt.computeVertexNormals(),xt!==it&&it.dispose();let Ke={Lat\u00F3n:Le,Aluminio:2372408,"Resina opaca":2372408,[lo]:16184558,Cer\u00E1mica:16051424,Bronce:11959875,Acero:11188412}[Fe.material]||H;El(l,xt,Fe.material==="Cer\xE1mica"?Xp():Al(Ke),Fe.dir.map(Dt=>fe?Dt*(Fe.name==="16-soporte"?C*1.5+30:9):0))}W=Oe}let Be=Fn([0,$.H+8,0]);l.position.copy(Be),he=Be.clone().add(Fn($.center));let st=he.y;if(c.position.copy(he),h){h.position.copy(he);let ae=$.parts.find(Me=>Me.name==="16-soporte")?.dir;fe&&ae?h.position.addScaledVector(Fn(ae),C*1.5):fe&&(h.position.z+=C*2)}if(we.planar){let ae=c.children[0].geometry,Me=ae.attributes.position;if(ae.userData.expanded!==fe){let Fe=ae.userData.assembled;for(let it=1;it<Fe.length;it+=3)Me.array[it]=Fe[it]+(fe&&it>=3*xe.split?C*.7:0);Me.needsUpdate=!0,ae.computeBoundingSphere(),ae.userData.expanded=fe}}else fe&&c.position.addScaledVector(se[0],10);if(o.position.copy(Fn(Re.world)).multiplyScalar(200),o.intensity=Re.alt>0?3.5:0,e.updateMatrixWorld(!0),K=[...c.children,...l.children].map(Eb),h){let ae=h.geometry.attributes.position.clone().applyMatrix4(h.matrixWorld).array;K.push({points:ae,indices:h.geometry.index.array,color:g.color,wall:!0}),Op(m,K,Re,he,d,P.fast,Sd(we,Re,he)),p.needsUpdate=!0}if(h&&A&&y.auto&&Y==="scene"&&Re.alt>0&&!we.seasonal){let ae=Fn(Re.world).addScaledVector(se[0],-Fn(Re.world).dot(se[0])).normalize(),Me=Re.world[2]>0?-1:1;M=P.fast&&M?Sl(Me,M-.12,M+.12):Me;let Fe=ae.applyAxisAngle(se[0],48*M*Math.PI/180);P.receiver.back?Fe.copy(Fn(Re.world)).addScaledVector(se[0],-Fn(Re.world).dot(se[0])).normalize().negate():Fe.y+=.35,Fe.normalize(),y.yaw=Math.atan2(Fe.x,Fe.z),y.pitch=Sl(Math.asin(Fe.y),P.receiver.back?.2:.3,1.3)}let Te=Fn(Re.world),He=ae=>ae.clone().addScaledVector(Te,-ae.y/Te.y);ue=Re.alt>.5?He(he):new Z;let ot=new vi;for(let ae of[he,ue,new Z,Be])ot.expandByPoint(ae);let $e=new vi;for(let ae of[-J/2,J/2])for(let Me of[-C,C]){let Fe=he.clone().addScaledVector(se[0],ae).addScaledVector(se[2],Me);ot.expandByPoint(Fe),ot.expandByPoint(Fe.clone().addScaledVector(se[1],C)),Re.alt>2&&$e.expandByPoint(He(Fe))}Re.alt>2&&ot.union($e),X=ot.getCenter(new Z);let Ne=ot.getSize(new Z);if(re=Math.max(Ne.x,Ne.z,Ne.y,J)*1.09,Y==="detail"&&(X=he.clone().addScaledVector(se[1],C*.4),re=J*1.1),Y==="shadow"&&Re.alt>2){X=ue.clone();let ae=$e.getSize(new Z);re=Math.max(ae.x,ae.z,C*2)*1.12}if(oe=X.clone(),oe.y=0,_e=re*2.45,Y==="scene"&&(X=he.clone().multiplyScalar(.5),re=Math.max(J*2,st*2),oe=X.clone(),oe.y=0,_e=Math.max(re*3.2,...Re.references.filter(ae=>ae.alt>=12).map(ae=>2.35*(st+J/2+C)/ae.world[1]))),Y==="scene"&&A&&!h&&Re.alt>0&&(oe.copy(ue).multiplyScalar(.5),oe.y=0,_e=Math.max(_e,2.4*ue.length()+J*2),re=Math.max(re,ue.length())),Y==="scene"&&h&&(_e=Math.max(_e,Math.max(...m.vertices.map(ae=>Fn(ae).length()))*3)),P.rays&&Re.alt>0&&!fe){let ae=0,Me=0;for(let Fe of we.cells){let it=gr(we,Fe,Re.local);if(it.open?ae>=16:Me>=5)continue;it.open?ae++:Me++;let xt=he.clone().add(Fn(Re.forward([Fe.x,Fe.y||0,Fe.z]))),Ke=it.open&&m?.trace(xt.clone().sub(he),Te.clone().negate()),Dt=Ke?Ke.point.clone().add(he):it.open?He(xt):xt,Bt=xt.clone().addScaledVector(Te,it.open?C*2.35:it.end/Math.max(.001,Re.local[1])),ln=new zo(new Un().setFromPoints([Bt,Dt]),new to({color:it.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ln.renderOrder=5,u.add(ln),it.open&&El(u,new ul(.31,8,6),new ci({color:16757557}),Dt)}}let pt=P.fast;D=pt?Math.round(E*2/3):E,T.width!==D&&(V.dispose(),T.width=T.height=D);let We=pt?1:7,Rt=Re.alt>0?Wp(K,Re.world,D,_e,oe.x,oe.z,We):null,q=Re.alt>0&&!h?Wp([Sd(we,Re,he)],Re.world,D,_e,oe.x,oe.z,1):null,Xe=S.createImageData(D,D),ce=Xe.data,Se=327;for(let ae=0;ae<D*D;ae++){let Me=ae%D/D-.5,Fe=Math.floor(ae/D)/D-.5;Se=Se*16807%2147483647;let it=(Se/2147483647*7-3.5)*Sl((.5-Math.max(Math.abs(Me),Math.abs(Fe)))*22,0,1),xt=Rt?1-Rt[ae]/We:0,Ke=(Rt?1:0)+Sl((.5-Math.max(Math.abs(Me),Math.abs(Fe)))*22,0,1)*(xt-(Rt?1:0)+.012*Math.sin(75*Me+12*Fe)),Dt=q?.[ae]?Ur.signal:Ur.table;for(let Bt=0;Bt<3;Bt++)ce[4*ae+Bt]=Ur.shadow[Bt]+(Dt[Bt]-Ur.shadow[Bt])*Ke+it*.35;ce[4*ae+3]=255}return S.putImageData(Xe,0,0),V.wrapS=V.wrapT=rr,b.position.copy(oe),b.scale.set(_e,_e,1),e.background.set(Re.alt>0?1777697:790545),V.needsUpdate=!0,ht(),{receptor:m,height:st,check:m&&!P.fast?co(m,we,Re):null}}function ht(){if(I.visible&&[c,h,l][U]&&I.setFromObject([c,h,l][U]),!ye||!n.clientWidth||!n.clientHeight)return;if(Y==="flat"&&m){let $e=document.getElementById("unfold");$e.width=d.width,$e.height=d.height;let Ne=$e.getContext("2d");m.o.back&&Ne.setTransform(-1,0,0,1,d.width,0),Ne.drawImage(d,0,0),$e.style.aspectRatio=m.width+"/"+m.height;return}let we=n.clientWidth,Ge=n.clientHeight,Re=we/Ge,{yaw:P,pitch:C}=y,J=new Z(Math.sin(P)*Math.cos(C),Math.sin(C),Math.cos(P)*Math.cos(C));Y==="shadow"&&J.set(0,1,1e-5),Y==="sun"&&(J=Fn(ve.world)),b.visible=Y!=="sun",t.up.set(0,1,0),Y==="shadow"&&t.up.set(...ye.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(X).addScaledVector(J,re*3),t.lookAt(X),t.updateMatrixWorld();let se=new vi,be=new Z,ge=Fn(ve.world),Ue=$e=>se.expandByPoint($e.clone().applyMatrix4(t.matrixWorldInverse));for(let $e of K.slice(0,Y==="detail"||Y==="shadow"?1:K.length)){let Ne=$e.points;for(let pt=0;pt<Ne.length;pt+=3)be.fromArray(Ne,pt),Y!=="shadow"&&Ue(be),Y==="scene"&&A&&!h&&ve.alt>2&&Ue(be.clone().addScaledVector(ge,-be.y/ge.y)),Y==="shadow"&&ve.alt>2&&Ue(be.addScaledVector(ge,-be.y/ge.y))}if(Y==="scene"&&!h)for(let $e of A?[ve]:ve.references.slice(0,1)){if($e.alt<=(A?0:12))continue;let Ne=Fn($e.world),pt=K[0].points;for(let We=0;We<pt.length;We+=3)be.fromArray(pt,We),Ue(be.addScaledVector(Ne,-be.y/Math.max(Ne.y,.045)))}se.isEmpty()&&Ue(X);let Oe=se.getSize(new Z),Be=se.getCenter(new Z),st=2*Math.min(48,we*.15),Te=globalThis.solarFrame(we-st,Ge,Oe.x,Math.max(ye.radius*1.6,Oe.y),1.12)/y.magnify,He=Be.x-y.panX*Te/Ge,ot=Be.y+y.panY*Te/Ge;if(Object.assign(t,{left:He-Te*Re/2,right:He+Te*Re/2,top:ot+Te/2,bottom:ot-Te/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),h&&(h.visible=Y!=="shadow"),c.visible=l.visible=Y!=="shadow",u.visible=Y==="scene",i)i.setPixelRatio(y.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(we,Ge,!1),i.render(e,t);else{n.width=we,n.height=Ge;let $e=ae=>{let Me=ae.project(t);return[(1+Me.x)*we/2,(1-Me.y)*Ge/2,Me.z]},Ne=(ae,Me)=>$e(oe.clone().add(new Z(ae,0,Me))),[pt,We]=Ne(-_e/2,-_e/2),[Rt,q]=Ne(_e/2,-_e/2),[Xe,ce]=Ne(-_e/2,_e/2);if(r.fillStyle=ve.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,we,Ge),r.save(),r.setTransform(Rt-pt,q-We,Xe-pt,ce-We,pt,We),b.visible&&r.drawImage(T,0,0,1,1),r.restore(),Y==="shadow")return;let Se=[];for(let{points:ae,indices:Me,color:Fe,wall:it}of K){let xt=[];for(let Ke=0;Ke<ae.length;Ke+=3)xt.push($e(new Z().fromArray(ae,Ke)));for(let Ke=0;Ke<Me.length;Ke+=3){let[Dt,Bt,ln]=[xt[Me[Ke]],xt[Me[Ke+1]],xt[Me[Ke+2]]];if((Bt[0]-Dt[0])*(ln[1]-Dt[1])>(ln[0]-Dt[0])*(Bt[1]-Dt[1]))continue;let hi=new ir(...[0,1,2].map(Rn=>new Z().fromArray(ae,Me[Ke+Rn]*3))).getNormal(new Z);if(it&&Ke<m.inner.length*3){let Rn=m.g.attributes.uv,Mi=[Me[Ke],Me[Ke+1],Me[Ke+2]].map(wi=>[Rn.getX(wi)*d.width,(1-Rn.getY(wi))*d.height]);Se.push([Dt,Bt,ln,Dt[2]+Bt[2]+ln[2],Mi]);continue}Se.push([Dt,Bt,ln,Dt[2]+Bt[2]+ln[2],(ae===K[0].points?new wt(Ae):Fe.clone()).multiplyScalar(.45+Math.max(0,hi.dot(Fn(ve.world)))).getStyle()])}}for(let[ae,Me,Fe,,it]of Se.sort((xt,Ke)=>Ke[3]-xt[3])){if(Array.isArray(it)){let Mi=function(on){let Pn=((Me[on]-ae[on])*(hi-Ke)-(Fe[on]-ae[on])*(Bt-Ke))/Rn,Zn=((Fe[on]-ae[on])*(Dt-xt)-(Me[on]-ae[on])*(ln-xt))/Rn;return[Pn,Zn,ae[on]-Pn*xt-Zn*Ke]},[[xt,Ke],[Dt,Bt],[ln,hi]]=it,Rn=(Dt-xt)*(hi-Ke)-(ln-xt)*(Bt-Ke),wi=Mi(0),Si=Mi(1);r.save(),r.beginPath();let Ei=Math.sign((Me[0]-ae[0])*(Fe[1]-ae[1])-(Fe[0]-ae[0])*(Me[1]-ae[1]));for(let[on,Pn]of[[ae,Me],[Me,Fe],[Fe,ae]]){let Zn=.8*Ei/(Math.hypot(Pn[0]-on[0],Pn[1]-on[1])||1),Vr=(Pn[1]-on[1])*Zn,ys=(on[0]-Pn[0])*Zn;r.lineTo(on[0]+Vr,on[1]+ys),r.lineTo(Pn[0]+Vr,Pn[1]+ys)}r.closePath(),r.clip(),r.setTransform(wi[0],Si[0],wi[1],Si[1],wi[2],Si[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=it,r.lineWidth=.55,r.beginPath(),r.moveTo(...ae.slice(0,2)),r.lineTo(...Me.slice(0,2)),r.lineTo(...Fe.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let ae of u.children.filter(Me=>Me.isLine)){let Me=ae.geometry.attributes.position;r.strokeStyle=ae.material.color.getStyle(),r.beginPath();for(let Fe=0;Fe<2;Fe++)r.lineTo(...$e(new Z().fromBufferAttribute(Me,Fe)).slice(0,2));r.stroke()}}}return{update:ut,state:y,draw:ht,webgl:!!i,get kit(){return $},get receiver(){return m},surface:d}}var Tl,Yp,k=n=>document.getElementById(n),Jp=n=>document.querySelector(n),vn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),$p=n=>Math.round(n*100)+" %",Ab=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function Tb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=Ab[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function Cb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function Cl(n,e,t,i){if(i?.startsWith("Micro"))return jl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,c)=>Array.from({length:e},(l,u)=>+(o[4*(c*e+u)+3]>85)))}var Ld=n=>n.map(e=>k("font").value==="Digital"?Tb(vn(e)):k("font").value==="Typewriter"?Cb(vn(e)):Cl(vn(e),31,13,k("font").value)),Fi=SunIdentity,Rl=Fi.route(),At=Rl.family==="ring"?Fi.last("digital"):Rl.mode,yt=Rl.family==="planar",ho=!1,lt=n=>Number(k(n).value),Fl=new URL(".",document.currentScript.src);Fi.mount(At,yt);k("date").value=new Date().toISOString().slice(0,10);yh();hp();Dp();Nh(k);nh(k);k("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...ra].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="6" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');k("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Pl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),xs=()=>Object.fromEntries(Pl.map(n=>[n.id,n.value])),Zp=xs(),Il,hr;function qi(n){for(let e of Pl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var Rb=["lat","lon","city","zone","date","locality","elev"],Kp=()=>k("reading").value==="back"&&k("receiver").value!=="off",Cd=()=>yt&&k("shape").value==="curved",Qp=()=>(yt?"planar.":"")+At;function em(n){if(n){let{trim:i,offset:r,lift:s,tracking:o,...a}=n;n=a}if(n?.surface==="Blanco mate"&&(n={...n,surface:"Cer\xE1mica"}),n&&!("reading"in n)&&(n={diam:"36",separation:"4",...n}),!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===Fr?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function Pb(n){if(!n||"reading"in n||At==="poem"&&!yt)return n;let e=(i,r)=>!(i in n)||Math.abs(n[i]-r)<1e-6;return e("width",+(hr.width/1.5).toFixed(3))&&(yt?e("separation",4)&&e("foil",.1)&&n.shape!=="curved":e("diam",36))&&(!("screenSize"in n)||e("screenSize",4))&&(!n.receiver||["screen","off"].includes(n.receiver))?{...n,diam:hr.diam,width:hr.width,separation:hr.separation}:n}function tm(){Il=(yt?"sunmagic.planar.3.":"sunmagic.3.")+At;let n=At==="digital";qi(Zp),k("font").value=At==="poem"?"MicroPlus":yt||At==="custom"?"Micro":"Digital",k("count").value=n?19:At==="video"?7:3,k("center").value=n?"13:00":"12:00";let e=At==="poem"&&!yt;e&&(k("diam").value=36),k("width").value=yt?.36:n?.99:At==="calendar"?.96:e?.52:.78,k("webMin").value=n&&!yt?Zp.webMin:.4,k("program").value="custom",hr=xs();try{let r=JSON.parse(localStorage.getItem(Il));qi(em(Pb(r))),qi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=yt?"planar":"digital";let t={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},i=k("defaults");Fi.refresh(document.body.dataset.family,At,t[At]),i.textContent="Restaurar modelo",k("variant").parentElement.after(i),document.title=(yt?"SunPlanar \xB7 ":"")+Fi.program(At)+" \xB7 Taller solar"}tm();function nm(){try{let n=JSON.parse(localStorage.getItem(Il))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var xn=jp(k("scene"));k("render").textContent=xn.webgl?"WebGL 2":"Canvas 3D";var Ot,jo=0,Dd=[],Yo,Ee,bi,Di,Ui,Lt,_i,kn,Ll,Dl,hn=!1,nn=nm(),Ni="scene",sn=0,Rd="",dn,$o,gs=n=>k(n).getAttribute("aria-pressed")==="true",Yn=(n,e)=>k(n).setAttribute("aria-pressed",String(e));function Gn(){clearTimeout(Ll),Ll=null,k("play").textContent="\u25B6 Simular"}function po(){cancelAnimationFrame(Dl),Dl=null,Yn("spin",!1)}function Zo(n){hn=!1,jo++,Gn(),k("status").hidden=!1,k("status").textContent=n,k("scene").hidden=!bi,bi&&(k("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),k("fit").disabled=!0,k("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])k(e).disabled=!0}var Xi=()=>k("program")?.value==="dual",Br=()=>({m:Ee,mesh:bi,frames:Di,times:Xi()&&Lt?[...Lt.slice(0,-1),...Lt.map(n=>n+360)]:Lt,position:$n,target:fo,lib:Yo,sun:dn,viewer:xn,valid:hn,minute:kn,mode:At,center:Ui,step:_i});fp(Br,En,kr,co);var Ib=Np(Br,kr),Lb=_h(Br,En),St,dr,vs;function ms(){if(k("sequenceData").value)return JSON.parse(k("sequenceData").value);let n=k("date").value,e=n.slice(0,4),t=lt("count"),i=parseInt(k("interval").value),r=Array.from({length:t},(o,a)=>k("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=At==="digital"?Ld(r):At==="poem"?aa[0].split(`
`).map(o=>Cl(o,48,14,"MicroPlus")):At==="calendar"?["-23","0","+23"].map(o=>Cl(o,17,5,"Micro")):At==="custom"?[jl("SOL",!1)]:r.map((o,a)=>la(At,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:k("center").value,kind:At==="calendar"?"point":"series",type:At==="digital"?"clock":"custom",preset:k("program").value,font:k("font").value,base:s,art:{},points:At==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:k("center").value,duration:0}]}}function Pd(n,e=0){let t=$i(n),i=k("font").value;k("font").value=n.font;let r=n.type==="clock"?Ld(t.map(u=>u.t+e)):n.base;k("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=k("resolution").value==="native",c=a?Math.max(...s.map(u=>u[0].length)):lt("mx"),l=a?Math.max(...s.map(u=>u.length)):lt("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>a||o&&n.texts[d]!=null?Jd(u,c,l):Ch(u,c,l))}function Nd(n){let e=ga(n,lt("lat"));k("sequenceData").value=JSON.stringify(n),k("program").value=e.point?"custom":n.preset,k("font").value=n.font,k("center").value=vn(e.center),k("count").value=e.slots.length,k("interval").value=n.step+" min",k("designDelta").value=e.slots[0].delta.toFixed(3)}function im(n){hn&&(Gn(),n.date!==k("date").value?(k("date").value=n.date,kn=n.t,En(!1)):ti(n.t))}var Or=Ih(Qp(),Pd,async n=>{let e=xs(),t=nn;Nd(n),k("date").value=$i(n)[0].date,nn=-1;let i=sn+1;if(await En(),sn!==i)return!1;if(!hn){let r=k("status").textContent;throw qi(e),nn=t,await En(!1),Error(r.split(" \xB7 Vista")[0])}return!0},im,ms,(n,e)=>Cl(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Jo(n=!1){let e=ms();Nd(e),Or.recover(e,n)}Jo(!0);function Ud(){dr?.terminate(),dr=null,vs?.(Error("C\xE1lculo cancelado")),vs=null}var di=Ql(At,Fl,()=>{++sn,Ud(),En(!1,!0)},()=>{hn&&ti(kn)});function Db(n){return new Promise((e,t)=>{dr??(dr=new Worker(new URL("worker.js?v=0280",Fl))),vs=t,dr.onmessage=({data:i})=>{vs=null,i.error?t(Error(i.error)):e(i.mesh)},dr.onerror=i=>{vs=null,dr.terminate(),dr=null,t(Error(i.message||"Motor no disponible"))},dr.postMessage(n)})}async function En(n=!0,e=!1){if(!Yo)return;k("fit").disabled=!1;let t=++sn;if(vs&&Ud(),di.idle(),e){if(!Tl){Zo("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),k("generate").disabled=!1;return}qi(Tl),nn=Yp}Gn(),clearTimeout($o),k("report").textContent="";try{for(let u of Pl)u.removeAttribute("aria-invalid");let i=Pl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=ms();St=ga(r,lt("lat")),Ui=St.center,ho=St.calendar,_i=+r.step,Lt=St.slots.map(u=>u.t);let s=Lt.length;if(!St.point&&(s-1)*_i>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(St.point&&St.slots.some((u,d)=>St.slots.slice(0,d).some(p=>Math.hypot(u.delta-p.delta,(u.t-p.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(k("tracking").value==="auto"&&(k("trim").value=(St.point?St.tilt:$r(Kt(k("date").value),(s-1)*_i/2)).toFixed(2)),wo(k("date").value,Ui,lt("lon"),k("zone").value),Di=Pd(r),Xi()){let u=Pd(r,360);Di=Di.map((d,p)=>d.map((f,g)=>[...f,0,0,...u[p][g]]))}Kp()&&(Di=Di.map(u=>u.map(d=>[...d].reverse()))),di.dimensions(Di[0]);let o=lt("webMin"),a=k("lockD").value==="yes",c=yt?{d:lt("diam"),w:lt("width")}:Lh(Di[0].length,lt("diam"),lt("width"),lt("ratio"),o,a,k("lockW").value==="yes");if(a&&c.d>lt("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");a||(k("diam").value=Math.ceil(c.d*1e4)/1e4),k("width").value=Math.max(.05,c.w),di.dimensions(Di[0]);let l=JSON.stringify([o,Di,St.slots,St.point,yt,k("shape").value,k("arc").value,lt("separation"),lt("foil"),lt("diam"),lt("width"),_i,nn,lt("ratio"),lt("designDelta"),k("handover").value]);if(l!==Rd){let u=$l(Di,lt("diam")/2,lt("width"),_i,ho,nn);if(yt)vh(u,St,lt("separation"),lt("foil"),o,k("shape").value,k("arc").value);else{St.point?Ph(u,St):ec(u,St.slots[0].delta,_i),u.seasonal=ho,u.handover=k("handover").value;let p=lt("ratio")/100;u.axial*=p,u.slot=Math.min(u.slot*p,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let f of u.columns)f.x*=p;for(let f of u.cells)f.x*=p;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((p,f)=>p+f.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");hn=!1;for(let p of["play","save","export","generate","fit","auto","audit","minute"])k(p).disabled=!0;di.busy(yt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((p,f)=>p+f.cuts.length,0)+" conductos");let d=await Db(u);if(t!==sn)return;bi=d,d.columns&&(u.columns=d.columns,u.removed=d.removed,u.partitions=d.partitions,u.slivers=d.slivers),Ee=u,Rd=l}Nb();for(let[u,d]of[["col",Ee.cols],["row",Ee.rows]])k(u).max=d,k(u).value=Math.max(1,Math.min(d,Math.round(lt(u))||1));Ot=th(lt("lat"),Kt(k("date").value)),k("minute").min=Ot.start,k("minute").max=Ot.end,k("rise").textContent=Ot.kind==="normal"?"\u2191 "+vn(Ot.start):Ot.kind==="day"?"D\xEDa polar":"Noche polar",k("set").textContent=(Ot.kind==="normal"?"\u2193 ":"")+vn(Ot.end),k("minute").disabled=k("play").disabled=!1,k("strip").replaceChildren();for(let[u,d]of Br().times.entries()){let p=document.createElement("button");p.textContent=(St.point?St.slots[u].date.slice(5)+" \xB7 ":"")+vn(d),p.disabled=!St.point&&(d<Ot.start||d>Ot.end||Ot.kind==="night"),p.onclick=()=>{Gn(),St.point?im(St.slots[u]):ti(d)},k("strip").append(p)}k("span").textContent=Ee.cols+" \xD7 "+Ee.rows+" celdas \xB7 "+vn(Lt[0])+" \u2013 "+vn(Lt[s-1]+(Xi()?360:0)),k("size").textContent=k("dimensions").textContent=Ee.length.toFixed(1)+" \xD7 "+(2*Ee.radius).toFixed(1)+" \xD7 "+(Ee.curved?Ee.separation+Ee.thickness+Ee.bend*(1-Math.cos(Ee.edge)):yt?Ee.separation+Ee.thickness:Ee.radius).toFixed(2)+" mm \xB7 Tabique "+(yt?Ee.web:Ee.axial-Ee.slot).toFixed(2)+(Ee.curved?" mm \xB7 Arco "+Ee.arc+"\xB0 \xB7 Radio interior "+Ee.bend.toFixed(1):"")+" mm \xB7 "+(bi.volume/1e3).toFixed(1)+" cm\xB3",k("status").textContent="",k("status").hidden=!0,k("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])k(u).disabled=!1;if(hn=!0,Lb(),Or.refresh(),di.sync(Ee),Fd(),Hb(),yt){let u=Ee.curved?50*Ee.thickness/Ee.bend:0,d=[Ee.missed?.length?Ee.missed.length===1?"1 hora incompleta":Ee.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",Ee.web<lt("wallLimit")?"tabique fino":"",Ee.width<lt("detailLimit")?"abertura peque\xF1a":"",Ee.merged?Ee.merged+" ventanas unidas":""].filter(Boolean);k("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",k("buildAdvice").textContent=k("exportAdvice").textContent="Dos l\xE1minas de "+Ee.thickness+" mm. Hueco libre "+(Ee.separation-Ee.thickness).toFixed(3)+" mm. Abertura "+Ee.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Ee.web.toFixed(3)+" mm. "+(Ee.curved?"Radio interior "+Ee.bend.toFixed(1)+" mm. Se cortan en plano, con "+Ee.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+Ee.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else ih(k,Ee);Ib(),Dd=[],zb(++jo),ti(n?Lt[St.point?0:Math.floor(s/2)]:kn??Ui),Tl=xs(),Yp=nn;try{localStorage.setItem(Il,JSON.stringify({...xs(),blocked:nn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(Rb.map(u=>[u,k(u).value]))))}catch{}}catch(i){if(t!==sn)return;Zo(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===sn&&(di.idle(),k("generate").disabled=!1,k("fit").disabled=!hn)}}var $n=(n,e)=>Xr(lt("lat"),e,n,Ui+(Xi()&&n>=720?360:0),lt("trim"),ho,lt("offset"));function Nb(){if(k("receiver").value!=="screen")return;let n=Kt(k("date").value),e=[];if(St.point)for(let i of St.slots)e.push({s:$n(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Lt)e.push({s:$n(i,n),label:vn(i),major:i%60===0||Lt.length<8,program:!0});for(let i=Math.ceil(Lt[0]/60)*60;i<=Lt.at(-1);i+=60)Lt.includes(i)||e.push({s:$n(i,n),label:vn(i),major:!0})}let t=dp({m:Ee,marks:e,back:Kp(),scale:lt("screenSize"),color:k("surface").value===Fr?"#e9d9b4":void 0,titles:[St.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+lt("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){k("radius").value=t.r,k("aperture").value=t.arc,k("envelope").value=JSON.stringify(t.profile),k("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])k(i).value=0}}var fo=(n,e)=>St.point?Rh(St,n,e):ho?e<-11.72?0:e>11.72?2:1:Math.round((n-(Xi()&&n>=720?360:0)-Lt[0])/_i);function Ub(n=!1){if(hn){Ni==="shadow"&&k("receiver").value!=="off"&&(Ni="flat",Yn("shadow",!1),Yn("flat",!0)),Ni==="flat"&&k("receiver").value==="off"&&(Ni="scene",Yn("flat",!1),Yn("sceneView",!0)),k("scene").hidden=!1;let e=xn.update(Ee,bi,dn,{receiver:Ed(),indexAngle:-(Ui-720)/4+lt("offset"),mounts:k("mounts").value==="yes",lib:Yo,lat:lt("lat"),post:lt("post"),gap:lt("clearance"),polar:ho?dn:Xr(lt("lat"),0,720,Ui+(Xi()&&kn>=720?360:0),0,!1,lt("offset")),follow:gs("follow"),view:Ni,references:[720,Ui].map(t=>$n(t,Kt(k("date").value))),fast:n,rays:gs("rays"),explode:gs("explode"),lift:lt("lift"),finish:k("finish").value});Bp(e,Ni==="flat",Ee)}}var Td;function Fb(n,e,t,i){let r=SunIdentity,[,s,o]=k("date").value.split("-"),a=Lt.length,c=JSON.parse(k("sequenceData").value||"{}").type==="clock"&&!St.point,l=c&&a>1?_i/2:null;Td||(Td=r.corners(k("viewport"))),Td({state:[r.day(o,s),vn(n)+" solar","Sol "+r.figure(dn.alt)+"\xB0"],reading:l===null?[]:[["Precisi\xF3n ahora",r.margin(["clear","weak"].includes(i)?l:null)],["Precisi\xF3n t\xEDpica",r.margin(l)]],setup:[yt?["L\xE1mina",r.figure(Ee.length)+" \xD7 "+r.figure(Ee.height)+" mm"]:["Cilindro","\xD8 "+r.figure(lt("diam"))+" \xD7 "+r.figure(Ee.length)+" mm"],["Latitud",r.latitude(lt("lat"))],St.point?["Instantes",a]:["Horario",vn(Lt[0])+" a "+vn(Lt[a-1])],!St.point&&a>1&&["Cambia cada",r.figure(_i)+" min"],[yt?"Ventana":"Ranura",r.figure(lt("width"),2)+" mm"],yt&&["Entre l\xE1minas",r.figure(lt("separation"))+" mm"]]})}function ti(n,e=!1){if(!hn)return;kn=n=Math.min(Ot.end,Math.max(Ot.start,Math.round(n))),k("minute").value=n;let t=k("date").value,i=Kt(t);dn=$n(n,i);let r=rm(n,i),s=ri(Ee,dn,r,!e);Dh(Ee,r,s,Id),k("state").textContent=Bb[Yi(dn,s,r>=0)],Ul(),Jp("output").textContent=vn(n),Xi()&&(k("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),k("civil").textContent=wo(t,n,lt("lon"),k("zone").value),k("metrics").innerHTML=["Altura "+dn.alt.toFixed(1)+"\xB0","Se\xF1al "+$p(s.signal),"Fuga "+$p(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),Fb(n,i,r,Yi(dn,s,r>=0)),k("notice").textContent=[Ee.missed?.length?"Con este arco faltan puntos a las "+Ee.missed.map(({k:a})=>(St.point?St.slots[a].date.slice(5)+" ":"")+vn(St.slots[a].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",xn.kit&&xn.receiver&&xn.kit.center[1]+xn.kit.H+8+xn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",dn.alt<=0?"Sol bajo el horizonte":dn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ee.axial-Ee.slot<.35?"Tabiques menores de 0,35 mm":"",gs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",nn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(k("strip").children).forEach((a,c)=>a.setAttribute("aria-pressed",String(Br().times[c]===n&&(!St.point||c===r))));let o=k("strip").querySelector('[aria-pressed="true"]');if(o){let a=k("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}Ub(e),Id()}var Nl=()=>Ee.cells[(lt("row")-1)*Ee.cols+lt("col")-1];function kb(n,e,t){let[i,r,s]=dn.local,o=Math.floor(e.id/Ee.cols),a=230/(Ee.separation+2*Ee.thickness),c=Ee.bend+Ee.separation,l=m=>300+a*(m-e.z),u=m=>285-a*(m-e.y),d=(m,h,w)=>{let M=(A,T)=>{n.beginPath();for(let S of[m,m+Ee.thickness]){let E=Array.from({length:121},(D,V)=>A+(T-A)*(S===m?V:120-V)/120);for(let D of E)n.lineTo(l(S*Math.sin(D)),u(S*Math.cos(D)-Ee.bend))}n.closePath(),n.fill()};n.fillStyle=w,M(-Ee.edge,Ee.edge),n.fillStyle="#efe5cd";for(let[A,T]of h)M(A,T)},p=Ee.rowsAt.flatMap((m,h)=>Ee.cells[h*Ee.cols+e.col].windows.length?[[m.lo,m.hi]]:[]);d(Ee.bend,p,"#223535"),d(c,Ee.rowsAt.flatMap((m,h)=>Ee.cells[h*Ee.cols+e.col].windows.map(w=>[w.lo,w.hi])),"#223535");let f=t.open?Ee.separation*1.35:t.end,g=s/Math.max(1e-4,r),v=t.open?-Ee.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+g*v),u(e.y+v)),n.lineTo(l(e.z+g*f),u(e.y+f)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),k("probe").textContent=(dn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(o+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+Ee.separation+" mm entre l\xE1minas",k("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Id(){if(!hn||!Nl())return;let n=k("cut").getContext("2d"),e=Nl(),t=Ee.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),yt){let o=gr(Ee,e,dn.local);if(Ee.curved)return kb(n,e,o);n.fillStyle="#223535";let a=560/Ee.pitch;for(let[c,l]of[[265,Ee.front],[60,Ee.back]]){n.fillRect(20,c,560,12),n.save(),n.fillStyle="#efe5cd";for(let u of l)e.x+Ee.length/2>=u.x&&e.x+Ee.length/2<=u.x+u.w&&Math.abs(u.y+u.h/2-Ee.height/2-e.z)<Ee.pitch/2&&n.fillRect(300+a*(u.y-Ee.height/2-e.z),c,u.h*a,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+a*o.end*dn.local[2]/Math.max(1e-4,dn.local[1]),277-217*o.end/Ee.separation),n.lineWidth=4,n.strokeStyle=o.open?"#168459":"#b65229",n.stroke(),k("probe").textContent=(dn.alt<=0?"Noche":o.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Ee.separation+" mm",k("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";let r=Ee.columns[e.col];if(r.walls){n.fillRect(-t,0,2*t,t),n.beginPath();for(let o of r.walls)o.forEach(([a,c],l)=>l?n.lineTo(a,c):n.moveTo(a,c)),n.closePath();n.fillStyle="#263437",n.fill()}else for(let{z:o,slope:a}of r.cuts)n.beginPath(),n.moveTo(o-Ee.width/2,0),n.lineTo(o+Ee.width/2,0),n.lineTo(o+Ee.width/2+a*t,t),n.lineTo(o-Ee.width/2+a*t,t),n.fill();n.restore();let s=gr(Ee,e,dn.local);n.lineWidth=3/i,n.strokeStyle=s.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+s.end*dn.local[2]/Math.max(dn.local[1],1e-8),s.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),k("probe").textContent=dn.alt<=0?"Noche":(s.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+s.end.toFixed(2)+" mm",k("block").textContent=nn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}k("block").onclick=()=>{Nl()&&(nn=nn>=0?-1:Nl().id,En(!1))};k("date").onchange=()=>En(!1);Jp("main").onchange=n=>{if(n.target.closest("aside")){if(n.target.id==="shape"){Fd();let[e,t]=Cd()?[["6","0.36"],["7.5","0.45"]]:[["7.5","0.45"],["6","0.36"]];At==="digital"&&+k("separation").value==+e[0]&&+k("width").value==+e[1]&&([k("separation").value,k("width").value]=t)}if(n.target.id==="reading"){let e=n.target.value==="back";if(k("sheen").value=e?"Transl\xFAcido":"Mate",+k("wall").value==(e?1.5:1)&&(k("wall").value=e?1:1.5),e&&!["Cer\xE1mica","Resina blanca",Fr].includes(k("surface").value)&&(k("surface").value="Cer\xE1mica"),k("art").value){k("art").value="",En(!1).then(()=>{hn&&k("applyArt").click()});return}}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&At==="digital"){let e=(lt("count")-1)*_i/2;k("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(k("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(k("city").value="Personalizada"),["row","col"].includes(n.target.id))return Id();["count","center","interval","font"].includes(n.target.id)&&(nn=-1),En(["count","center","interval","program"].includes(n.target.id))}}};k("align").onclick=()=>{k("tracking").value="auto",En(!1)};k("auto").onclick=async()=>{if(Gn(),k("lockW").value==="yes"){k("notice").textContent="Libera la ranura para optimizar.";return}let n=++sn,e=Kt(k("date").value),t=Math.min(6,Ee.pitch*.89,Ee.pitch-lt("webMin"),Ee.radius*Math.tan(_i*Math.PI/720)*1.32),i=-1/0,r=Ee.width;k("auto").disabled=!0,k("audit").disabled=!0,k("fit").disabled=!0;let s=Math.max(1,Math.ceil((Lt[Lt.length-1]-Lt[0])*Ee.cells.length*Lt.length/18e4));for(let o=4;o<=13;o++){if(k("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==sn)return;let a={...Ee,width:Math.max(.05,o*t/13)},c=0,l=new Set(Br().times);for(let d=Lt[0];d<=Lt[Lt.length-1];d+=s)l.add(d);let u=St.point?St.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:p}of u){let f=ri(a,$n(d,p),fo(d,p),!0);c+=(Lt.includes(d)?3:1)*((Ss(f)?1:0)+f.signal*.1-f.leak*.25)}c>i&&(i=c,r=a.width)}k("width").value=r.toFixed(3),await En(!1),!(!hn||sn!==n+1)&&(k("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};k("minute").oninput=n=>{Gn(),ti(+n.target.value,!0),clearTimeout($o),$o=setTimeout(()=>ti(kn),160)};k("play").onclick=()=>{if(Yn("explode",!1),clearTimeout($o),Ll){Gn(),ti(kn);return}kn>=Ot.end&&ti(Ot.start,!0),k("play").textContent="\u2161 Pausa";let n=performance.now(),e=kn>=Ot.end?Ot.start:kn;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*lt("speed"),n=i,e>=Ot.end){Gn(),ti(Ot.end);return}Math.floor(e)!==kn&&ti(Math.floor(e),!0),Ll=setTimeout(t,32)}t()};k("scene").addEventListener("pointerdown",po);document.addEventListener("visibilitychange",()=>{document.hidden&&(Gn(),po())});function zr(n){Ni=n;for(let e of["sceneView","shadow","sun","detail","flat"])Yn(e,(e==="sceneView"?"scene":e)===Ni);n!=="scene"&&(po(),Yn("explode",!1),Yn("rays",!1)),xn.state.home(),ti(kn)}k("flat").onclick=()=>zr("flat");k("follow").onclick=()=>{Yn("follow",!gs("follow")),xn.state.auto=!0,ti(kn)};k("sceneView").onclick=()=>zr("scene");k("detail").onclick=()=>zr("detail");k("shadow").onclick=()=>zr("shadow");k("sun").onclick=()=>zr("sun");for(let n of["rays","explode"])k(n).onclick=()=>{Gn();let e=gs(n);Ni!=="scene"&&zr("scene"),Yn(n,!e),Yn(n==="rays"?"explode":"rays",!1),ti(kn)};k("spin").onclick=()=>{if(Dl)return po();Ni!=="scene"&&zr("scene"),Yn("spin",!0);function n(){xn.state.auto=!1,xn.state.yaw+=.009,xn.draw(),Dl=requestAnimationFrame(n)}n()};k("reset").onclick=()=>{po(),Yn("explode",!1),Yn("rays",!1),zr("scene")};for(let n of["minus","plus"])k(n).onclick=()=>{xn.state.cancelCamera(),xn.state.magnify=Math.max(.32,Math.min(8,xn.state.magnify*(n==="plus"?1.25:.8))),xn.draw()};k("audit").onclick=async()=>{if(St.point){let d=0,p=++sn;for(let[f,g]of St.slots.entries()){if(await new Promise(m=>setTimeout(m,0)),sn!==p)return;let v=$n(g.t,g.delta);v.alt>0&&Ss(ri(Ee,v,f,!0))&&d++}k("report").textContent=d+" de "+St.slots.length+" fechas con lectura clara";return}let n=++sn,e=+k("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=Ss,r=Br().times,s=[],o=0,a=0,c=0;k("audit").disabled=!0,k("auto").disabled=!0,k("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(k("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==sn))return;let p=Kt(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(ri(Ee,$n(Ui,p),fo(Ui,p),!1))&&o++}let u=Kt(k("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(k("report").textContent="Comprobando "+vn(d),await l(),n!==sn))return;let p=i(ri(Ee,$n(d,u),fo(d,u),!0));p||a++,r.includes(d)&&(p?c++:s.push(vn(d)))}k("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",k("audit").disabled=!1,k("auto").disabled=!1,k("fit").disabled=!1};function kr(n,e,t="gnomon"){if(!hn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:At,planar:yt,releases:Oi})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(yt?"sunplanar-":"sun")+At+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}k("help").onclick=()=>{Gn(),location.href=new URL("guia.html?instrument="+At+(yt?"&family=planar":""),Fl)};k("export").onclick=()=>k("files").showModal();k("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!hn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return k("save").click();if(e==="png")return xn.draw(),(Ni==="flat"?xn.surface:k("scene")).toBlob(r=>kr(e,r));if(yt&&["stl","step","svg"].includes(e)){let r=k("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return kr(e,oa(Ee,r),s);let o=sa(Ee,r);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):kr(e,(e==="step"?Zr:Ai)(o),s)}if(e==="step"&&bi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<bi.points.length;r+=3)t.push(Array.from(bi.points.subarray(r,r+3)));for(let r=0;r<bi.indices.length;r+=3)i.push(Array.from(bi.indices.subarray(r,r+3)));if(e==="openscad")return kr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");kr(e,(e==="step"?Zr:Ai)({vertices:t,faces:i}))};var Ob=Fi.project({panel:k("project"),here:()=>({family:yt?"planar":"digital",mode:At}),save:()=>({mode:At,planar:yt,version:3,releases:Oi,values:xs(),blocked:nn}),restore:()=>k("defaults").click(),async open(n){let e=xs(),t=nn;try{if(n.mode!==At||n.version!==2&&!!n.planar!==yt||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(qi(hr),n.version===2&&(yt?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):n.values.width=String(At==="poem"?hr.width:+(hr.width/1.5).toFixed(3))),n.values.designDelta||(k("designDelta").value=0),qi(em(n.values)),nn=Number.isInteger(n.blocked)?n.blocked:-1,Jo(),await En(),!hn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw qi(e),nn=t,Jo(),await En(),i}}});k("defaults").onclick=()=>{Gn(),Or.pause(),di.profile(At,yt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>k(e)).map(e=>[e,k(e).value]));qi(hr),qi(n),gs("pan")&&k("pan").click(),nn=-1,Jo(),En(),k("reset").click()};k("tone").addEventListener("click",()=>{hn&&Ul()});var Bb={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},rm=(n,e)=>St.point?fo(n,e):n<Lt[0]||n>Lt[Lt.length-1]+(Xi()?360:0)?-1:fo(n,e);function Ul(){let n=k("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Ot.start)/Math.max(1,Ot.end-Ot.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Lt[0]),0,s(Lt[Lt.length-1]+(Xi()?360:0))-s(Lt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,p]of Dd)t.fillStyle=a[d],t.fillRect(s(c),109,Math.ceil(s(c+p)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+p)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+p)-s(c)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(vn(c),s(c),145);Number.isFinite(kn)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(kn)),0,3,118))}async function zb(n){let e=Kt(k("date").value),t=Math.max(1,Math.ceil((Ot.end-Ot.start)/350));k("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Br().times.filter(a=>a>=Ot.start&&a<=Ot.end),Ot.end])];for(let a=Ot.start;a<Ot.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,c)=>a-c),s=0,o=performance.now();for(let[a,c]of r.entries()){if(n!==jo)return;let l=$n(c,e),u=rm(c,e),d=ri(Ee,l,u,!1),p=Yi(l,d,u>=0);Dd.push([c,d.signal,d.leak,p,(r[a+1]??c+1)-c]),p==="clear"&&s++,performance.now()-o>14&&(Ul(),await new Promise(f=>setTimeout(f,10)),o=performance.now())}n===jo&&(Ul(),k("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}k("curve").onclick=n=>{if(!hn)return;Gn();let e=n.target.getBoundingClientRect();ti(Ot.start+(Ot.end-Ot.start)*(n.clientX-e.left)/e.width)};k("six").hidden=At!=="digital";k("six").onclick=()=>{k("program").value="custom",k("center").value="13:00",k("count").value=1+360/parseInt(k("interval").value),nn=-1,k("lockW").value!=="yes"&&(k("width").value=(.66*lt("diam")/30).toFixed(3)),k("designDelta").value=Kt(k("date").value).toFixed(2),k("align").click()};k("fit").onclick=async()=>{if(!hn)return;if(St.point||ms().type!=="clock"||Object.keys(ms().art).length||k("lockW").value==="yes"){k("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Xi()||k("resolution").value!=="native"||lt("webMin")){k("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Gn();let n=++sn,e=Kt(k("date").value),t=(Lt[Lt.length-1]-Lt[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];k("fit").disabled=!0,k("auto").disabled=k("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(l,u)=>Ui-t+u*o),c=Ld(a);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(k("lockD").value==="yes"?[lt("diam")]:[18,24,30,40,lt("diam")])]){let u=$l(c,l/2,.5,o,!1,nn);ec(u,lt("designDelta"),o);let d=lt("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let p of k("lockW").value==="yes"?[lt("width")]:[.32,.48,.66,.72,1.05]){if(p>=u.pitch*.9)continue;u.width=p;let f=0,g=0,v=Math.ceil(a.length/13),m=0;for(let h=0;h<a.length;h+=v){let w=ri(u,$n(a[h],e),h,!1),M=Ss(w);if(M&&g++,f+=Number(M)+w.signal*.3-w.leak*.45,m++,h+1<a.length){let A=ri(u,$n(a[h]+o*.35,e),h,!1);f+=.2*A.signal-.15*A.leak}}f=f/m-.003*l-.003*o,s.push({score:f,diameter:l,width:p,interval:o,count:a.length,clear:g,n:m,base:{...u},seq:a})}if(k("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+o+" min\u2026",await new Promise(p=>setTimeout(p,0)),n!==sn)return}}}for(let o of s.sort((a,c)=>c.score-a.score).slice(0,4)){let a=0;for(let[l,u]of o.seq.entries()){let d=ri(o.base,$n(u,e),l,!0);if(Ss(d)&&a++,l%3===0&&(k("notice").textContent="Validando finalistas \xB7 "+vn(u),await new Promise(p=>setTimeout(p,0)),n!==sn))return}let c=o.score+2*a/o.count;(!r||c>r.score)&&(r={...o,score:c,clear:a,n:o.count})}if(!r){k("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}k("diam").value=r.diameter,k("width").value=r.width,k("count").value=r.count,k("interval").value=r.interval+" min",Nd({...ms(),n:r.count,step:r.interval,preset:"custom"}),Or.recover(ms()),await En(!1),k("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{hn&&(k("fit").disabled=k("audit").disabled=k("auto").disabled=!1)}};zp({refresh:()=>En(!1),save:kr,viewer:xn,get:()=>({m:Ee,times:Lt,position:n=>$n(n,Kt(k("date").value)),token:sn}),stop:Gn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=k(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=sn;di.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===sn&&await t(i)}finally{r===sn&&di.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=k(n).onclick;e&&(k(n).onclick=async t=>{di.busy(k(n).title||k(n).textContent);try{await e(t)}finally{vs||di.idle()}})}k("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');k("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');k("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');var Vb={full:"Cada estado desaparece antes del siguiente.",partial:"La luz baja entre estados sin llegar a apagarse.",continuous:"Los puntos comunes siguen encendidos en el cambio."};function Hb(){k("handoverBox").hidden=yt||!!St?.point,k("handoverNote").textContent=Vb[k("handover").value]+(Ee?.partitions?" "+Ee.partitions+" paredes interiores, "+Ee.slivers+" de menos de 0,4 mm.":"")}function Fd(){k("arcLabel").hidden=!Cd(),k("sheetLabel").previousElementSibling.textContent=yt?Cd()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function sm(){di.profile(At,yt),k("sheetLabel").hidden=k("laser").hidden=!yt,k("files").querySelector("h2").textContent=yt?"Exportar SunPlanar":"Exportar gnomon",Fd(),k("formats").nextElementSibling.hidden=yt,k("transfer").textContent="Copiar a "+(yt?"SunDigital":"SunPlanar"),k("generate").textContent=yt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",k("width").closest("label").firstChild.textContent=yt?"Abertura \xB7 mm":"Ranura \xB7 mm",k("six").hidden=yt||At!=="digital"}var Xo,yi;k("transfer").onclick=()=>{try{let n=yt?"digital":"planar",e=(yt?"":"planar.")+At,t=Or.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Xo={dest:n,mode:At,draft:t},location.hash=Fi.hash(n,At)}catch(n){k("pending").textContent=n.message}};function om(){let n=Fi.route();++sn,++jo,Gn(),po(),Or.pause(),clearTimeout($o),Ud(),di.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(yi)return;yi=document.createElement("iframe"),yi.title="SunRing",yi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",yi.src="/sunring-design/?v="+encodeURIComponent(Oi.ring),document.body.append(yi);return}if(yi){yi.remove(),yi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(At=n.mode,yt=n.family==="planar",nn=-1,Tl=null,Rd="",bi=null,Ee=null,hn=!1,tm(),nn=nm(),sm(),Or.profile(Qp()),Jo(!0),Xo?.dest===n.family&&Xo.mode===At)try{Or.loadDraft(Xo.draft),k("sequence").open=!0,k("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){k("pending").textContent=e.message}Xo=null,k("reset").click(),Zo("Preparando "+Fi.label(n.family)+"\u2026"),En()}addEventListener("message",n=>{if(n.origin!==location.origin||!yi||n.source!==yi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Fi.hash(e,Fi.last(e)))});addEventListener("hashchange",om);sm();Rl.family==="ring"&&(history.replaceState(null,"","#ring"),om());Zo("Preparando geometr\xEDa\u2026");Vp({locateFile:()=>new URL("geometry.wasm",Fl).href}).then(n=>{Yo=n,Yo.setup(),yi||Promise.resolve(En()).then(()=>Ob.resume())}).catch(n=>{Zo("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
