(()=>{var om=Object.create;var Sl=Object.defineProperty;var am=Object.getOwnPropertyDescriptor;var lm=Object.getOwnPropertyNames;var cm=Object.getPrototypeOf,um=Object.prototype.hasOwnProperty;var hm=(n,e,t)=>e in n?Sl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var dm=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var ss=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var fm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of lm(e))!um.call(n,r)&&r!==t&&Sl(n,r,{get:()=>e[r],enumerable:!(i=am(e,r))||i.enumerable});return n};var mh=(n,e,t)=>(t=n!=null?om(cm(n)):{},fm(e||!n||!n.__esModule?Sl(t,"default",{value:n,enumerable:!0}):t,n));var gh=(n,e,t)=>hm(n,typeof e!="symbol"?e+"":e,t);var Il=ss(ar=>{"use strict";Object.defineProperty(ar,"__esModule",{value:!0});ar.loop=ar.conditional=ar.parse=void 0;var Tm=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(o){return n(e,o,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};ar.parse=Tm;var Cm=function(e,t){return function(i,r,s,o){t(i,r,s)&&o(i,e,r,s)}};ar.conditional=Cm;var Rm=function(e,t){return function(i,r,s,o){for(var a=[],l=i.pos;t(i,r,s);){var c={};if(o(i,e,r,c),i.pos===l)break;l=i.pos,a.push(c)}return a}};ar.loop=Rm});var Ll=ss(ln=>{"use strict";Object.defineProperty(ln,"__esModule",{value:!0});ln.readBits=ln.readArray=ln.readUnsigned=ln.readString=ln.peekBytes=ln.readBytes=ln.peekByte=ln.readByte=ln.buildStream=void 0;var Pm=function(e){return{data:e,pos:0}};ln.buildStream=Pm;var Dh=function(){return function(e){return e.data[e.pos++]}};ln.readByte=Dh;var Im=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};ln.peekByte=Im;var Vo=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};ln.readBytes=Vo;var Lm=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};ln.peekBytes=Lm;var Dm=function(e){return function(t){return Array.from(Vo(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};ln.readString=Dm;var Um=function(e){return function(t){var i=Vo(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};ln.readUnsigned=Um;var Nm=function(e,t){return function(i,r,s){for(var o=typeof t=="function"?t(i,r,s):t,a=Vo(e),l=new Array(o),c=0;c<o;c++)l[c]=a(i);return l}};ln.readArray=Nm;var Fm=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},Om=function(e){return function(t){for(var i=Dh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(o,a){var l=e[a];return l.length?o[a]=Fm(r,l.index,l.length):o[a]=r[l.index],o},{})}};ln.readBits=Om});var Uh=ss(Go=>{"use strict";Object.defineProperty(Go,"__esModule",{value:!0});Go.default=void 0;var lr=Il(),Et=Ll(),Ho={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,o=(0,Et.readByte)()(e);o!==t&&o;o=(0,Et.readByte)()(e)){if(e.pos+o>=r){var a=r-e.pos;i.push((0,Et.readBytes)(a)(e)),s+=a;break}i.push((0,Et.readBytes)(o)(e)),s+=o}for(var l=new Uint8Array(s),c=0,u=0;u<i.length;u++)l.set(i[u],c),c+=i[u].length;return l}},km=(0,lr.conditional)({gce:[{codes:(0,Et.readBytes)(2)},{byteSize:(0,Et.readByte)()},{extras:(0,Et.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Et.readUnsigned)(!0)},{transparentColorIndex:(0,Et.readByte)()},{terminator:(0,Et.readByte)()}]},function(n){var e=(0,Et.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Bm=(0,lr.conditional)({image:[{code:(0,Et.readByte)()},{descriptor:[{left:(0,Et.readUnsigned)(!0)},{top:(0,Et.readUnsigned)(!0)},{width:(0,Et.readUnsigned)(!0)},{height:(0,Et.readUnsigned)(!0)},{lct:(0,Et.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,lr.conditional)({lct:(0,Et.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Et.readByte)()},Ho]}]},function(n){return(0,Et.peekByte)()(n)===44}),zm=(0,lr.conditional)({text:[{codes:(0,Et.readBytes)(2)},{blockSize:(0,Et.readByte)()},{preData:function(e,t,i){return(0,Et.readBytes)(i.text.blockSize)(e)}},Ho]},function(n){var e=(0,Et.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Vm=(0,lr.conditional)({application:[{codes:(0,Et.readBytes)(2)},{blockSize:(0,Et.readByte)()},{id:function(e,t,i){return(0,Et.readString)(i.blockSize)(e)}},Ho]},function(n){var e=(0,Et.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),Hm=(0,lr.conditional)({comment:[{codes:(0,Et.readBytes)(2)},Ho]},function(n){var e=(0,Et.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Gm=[{header:[{signature:(0,Et.readString)(3)},{version:(0,Et.readString)(3)}]},{lsd:[{width:(0,Et.readUnsigned)(!0)},{height:(0,Et.readUnsigned)(!0)},{gct:(0,Et.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Et.readByte)()},{pixelAspectRatio:(0,Et.readByte)()}]},(0,lr.conditional)({gct:(0,Et.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,lr.loop)([km,Vm,Hm,Bm,zm],function(n){var e=(0,Et.peekByte)()(n);return e===33||e===44})}],Wm=Gm;Go.default=Wm});var Nh=ss(Wo=>{"use strict";Object.defineProperty(Wo,"__esModule",{value:!0});Wo.deinterlace=void 0;var Xm=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(f,d){var g=e.slice(d*t,(d+1)*t);i.splice.apply(i,[f*t,t].concat(g))},o=[0,4,2,1],a=[8,8,4,2],l=0,c=0;c<4;c++)for(var u=o[c];u<r;u+=a[c])s(u,l),l++;return i};Wo.deinterlace=Xm});var Fh=ss(Xo=>{"use strict";Object.defineProperty(Xo,"__esModule",{value:!0});Xo.lzw=void 0;var qm=function(e,t,i){var r=4096,s=-1,o=i,a,l,c,u,h,f,d,D,g,v,U,p,N,X,M,_,m=new Array(i),w=new Array(r),b=new Array(r),E=new Array(r+1);for(p=e,l=1<<p,h=l+1,a=l+2,d=s,u=p+1,c=(1<<u)-1,g=0;g<l;g++)w[g]=0,b[g]=g;var U,D,R,N,X,_,M;for(U=D=R=N=X=_=M=0,v=0;v<o;){if(X===0){if(D<u){U+=t[M]<<D,D+=8,M++;continue}if(g=U&c,U>>=u,D-=u,g>a||g==h)break;if(g==l){u=p+1,c=(1<<u)-1,a=l+2,d=s;continue}if(d==s){E[X++]=b[g],d=g,N=g;continue}for(f=g,g==a&&(E[X++]=N,g=d);g>l;)E[X++]=b[g],g=w[g];N=b[g]&255,E[X++]=N,a<r&&(w[a]=d,b[a]=N,a++,(a&c)===0&&a<r&&(u++,c+=a)),d=f}X--,m[_++]=E[X],v++}for(v=_;v<o;v++)m[v]=0;return m};Xo.lzw=qm});var kh=ss(cr=>{"use strict";Object.defineProperty(cr,"__esModule",{value:!0});cr.decompressFrames=cr.decompressFrame=cr.parseGIF=void 0;var Ym=Km(Uh()),$m=Il(),jm=Ll(),Zm=Nh(),Jm=Fh();function Km(n){return n&&n.__esModule?n:{default:n}}var Qm=function(e){var t=new Uint8Array(e);return(0,$m.parse)((0,jm.buildStream)(t),Ym.default)};cr.parseGIF=Qm;var eg=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,o=e.pixels[r],a=e.colorTable[o]||[0,0,0];i[s]=a[0],i[s+1]=a[1],i[s+2]=a[2],i[s+3]=o!==e.transparentIndex?255:0}return i},Oh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,o=(0,Jm.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(o=(0,Zm.deinterlace)(o,r.descriptor.width));var a={pixels:o,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?a.colorTable=r.lct:a.colorTable=t,e.gce&&(a.delay=(e.gce.delay||10)*10,a.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(a.transparentIndex=e.gce.transparentColorIndex)),i&&(a.patch=eg(a)),a};cr.decompressFrame=Oh;var tg=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return Oh(i,e.gct,t)})};cr.decompressFrames=tg});var pm={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},mm={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function El(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&mm[r],o=s?5:3,a=s||pm[r];if(!a)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(a,l=>Array.from({length:o},(c,u)=>+l>>o-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(o=>[...o[s],0]).slice(0,-1))}function vh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,o)=>Array.from({length:e},(a,l)=>n[o-r]?.[l-i]||0))}function gm(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),o=[],a=u=>u.toFixed(3)+" mm";i<e-1e-8&&o.push("Tabique axial "+a(i)),r<e-1e-8&&o.push("Tabique transversal "+a(r)),s<t-1e-8&&o.push("Abertura peque\xF1a "+a(s));let l=0,c=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let h=1;h<=16;h++){let f=n.radius*h/17,d=Math.sqrt(n.radius**2-f**2),g=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*f)<=n.slot/2).map(v=>v.z+f*v.slope).filter(v=>Math.abs(v)<d+n.width/2).sort((v,p)=>v-p);for(let v=1;v<g.length;v++){let p=g[v]-g[v-1]-n.width;p>1e-6&&(c++,p<e-1e-8&&l++)}}return l&&o.push("Secciones interiores bajo el l\xEDmite en "+l+" de "+c+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&o.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||o.push("Matriz sin perforaciones"),{messages:o,thin:l,axial:i,transverse:r,detail:s}}function xh(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function yh(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:o}=gm(e,t,i),a=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=a,n("buildReport").classList.toggle("warning",!!r.length);let l=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+o.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=l,n("exportAdvice").textContent=a+". "+l}var Ei={magic:"0.14.0",dial:"0.4.0",digital:"0.9.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.9.0",engine:"0.6.0",custom:"0.7.0",planar:"0.9.0",shadow:"0.4.0"};var xm={planar:"Dos m\xE1scaras independientes con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ke=n=>document.getElementById(n),ym={custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},_h=n=>ym[n]||"Sun"+n[0].toUpperCase()+n.slice(1),bh=[[/matriz|medidas/i,"El di\xE1metro fija el paso entre filas. M\xE1s filas reducen el espacio disponible. El tabique m\xEDnimo limita la abertura y puede exigir mayor di\xE1metro."],[/evaluar|diagnóstico/i,"Compara el objetivo y la luz que alcanza cada celda. El rojo identifica luz par\xE1sita y el naranja, se\xF1al insuficiente."],[/receptor/i,"El radio y la altura cambian d\xF3nde se recoge la proyecci\xF3n. Comprueba los rayos perdidos y la luz bloqueada antes de grabar."],[/mecánica/i,"Elige piezas y holguras para el montaje. Comprueba los ajustes en despiece y contrasta las medidas con una probeta."],[/secuenciador/i,"Secuencia reparte los estados alrededor de la hora central. Puntual asigna una fecha y una hora solar a cada dibujo. Aplica para perforar la matriz."],[/biblioteca|archivo/i,"Guarda los par\xE1metros antes de experimentar. Importar recupera el dise\xF1o y los dibujos. Un JSON de secuencia solo contiene el programa."],[/lugar|ubicación|sol y ubicación/i,"La latitud cambia la trayectoria. Longitud, fecha y huso horario determinan la diferencia entre hora civil y solar."],[/canal/i,"Selecciona fila y columna para examinar los t\xFAneles. Cegar una salida permite localizar su contribuci\xF3n a la imagen."],[/inscrip|trazado|grabado/i,"Ajusta l\xEDneas, textos y marcas sobre la superficie de lectura. Revisa la escala y las interferencias en el desarrollo plano."],[/óptica|aro/i,"El orificio define el haz. Una abertura grande facilita encontrarlo y ensancha el punto. La posici\xF3n estacional desplaza la lectura."]],_m=`
[hidden]{display:none!important}
body :is(button,input,select,textarea,summary,a):focus-visible,body .lit{outline:2px solid var(--gold)!important;outline-offset:-2px}
body :is(input,textarea,select).modified{border-left:3px solid var(--gold)!important}
body [aria-invalid=true],body input:invalid{outline:2px solid #e86c55!important}
body :disabled{opacity:.55}
body summary{position:relative;padding-right:42px!important}
body .infoBtn{position:absolute;right:0;top:50%;transform:translateY(-50%);border:none!important;background:transparent!important;color:var(--gold)!important;min-width:36px;min-height:36px;font:normal bold 18px system-ui;margin:0!important;padding:0!important}
#infobox{max-width:min(440px,93vw);max-height:85vh;overflow:auto;border:1px solid var(--line);border-radius:16px;padding:24px}
#infobox::backdrop{background:#08131399}
#infobox svg{max-width:100%;color:var(--gold)}
#inspection[hidden]{display:none!important}
body #stage #pan{display:grid;place-items:center;padding:0;touch-action:manipulation;min-width:36px;min-height:36px;line-height:1}
body #stage #pan svg{width:21px;height:21px;position:static;transform:none;flex:none}
body #pan svg{display:block!important;color:inherit!important;stroke:currentColor!important;pointer-events:none}
body #pan[aria-pressed=true] svg{stroke:#111!important}
body summary:not(:focus-visible),body .infoBtn:not(:focus-visible){outline:none!important;box-shadow:none!important}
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
#axes{position:absolute;z-index:2;top:5px;left:6px;max-width:calc(100% - 65px);padding:5px;border:0;border-radius:12px;background:var(--paper);max-height:85%;overflow:auto}
#axes summary{font-size:13px;padding:4px!important}#axes label{font-size:12px;margin:1px}#axes input{min-height:18px;height:24px;margin:0;width:100%}
#axes[open]{width:min(270px,calc(100% - 65px));padding:10px}
#axes label,#axes small{display:block;line-height:1.4;margin:5px 0}
#axes label b{display:block;font-variant-numeric:tabular-nums}
#axes button{font:500 13px system-ui;min-height:32px}
#axes svg{display:block;width:170px;height:49px;color:var(--gold)}
body details#axes[open]{box-sizing:border-box;width:min(286px,calc(100% - 62px));max-height:calc(100% - 64px);padding:6px 10px 10px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;border:1px solid var(--line);box-shadow:0 4px 18px #0003}
body #axes summary{position:sticky;top:-6px;z-index:1;background:var(--panel);padding:7px 0!important;min-height:0;margin:0}
body #axes .axisActions{display:flex;gap:4px;margin:4px 0;flex-wrap:wrap}
body #axes .axisActions button{flex:1;min-width:0;min-height:34px;padding:4px;font-size:13px;white-space:normal}
body #axes svg{width:136px;height:62px;margin:0 auto;overflow:hidden}
body #axes,body details#axes[open]{position:static;box-sizing:border-box;width:100%;max-width:none;max-height:none;overflow:visible;border:1px solid var(--line);margin:6px 0;box-shadow:none;background:var(--panel)}
body details#axes summary{position:static}
body #axes .axisActions{justify-content:center;margin:5px auto;max-width:380px}
body #axes .axisGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:4px 16px}
body #axes .axisGrid label{min-width:0}
body #viewport:has(#scene[hidden])~#axes{display:none}
body #axes #dims{text-align:center;margin:0}
body #axes label{display:block;font-size:13px;margin:5px 0 0}
body #axes label b{display:inline;float:right;margin-left:4px;color:var(--gold)}
body #axes label input[type=range]{display:block;clear:both;height:25px;min-height:25px;padding:0;box-sizing:border-box}
#matrix .pair,#sequence .pair{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px}#seriesFields .pair label:first-child{grid-column:span 2}#sequence :is(input,textarea,select,label){min-width:0;max-width:100%;width:100%}#matrix .pair:empty{display:none}#matrix .lock[aria-pressed=true]{background:#e8bc78!important;color:#163037!important}#pending{color:var(--gold)}#frameLabel,#rangeInfo{display:block;margin:10px 0}#matrix .actions button{font-size:21px;min-width:50px}#sequence #generate{width:100%;margin-bottom:6px}#sequence summary{cursor:pointer}
#matrix label{min-width:0}#matrix button.lock{padding:2px;min-width:31px;min-height:28px;float:right;color:var(--gold)}
#history{display:flex;flex-wrap:wrap;align-items:center}#history button{font-size:12px;min-height:34px;padding:5px;border:0;background:transparent}
`;function bm(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),o=r?"side":"height",a="solar.layout."+o;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function c(h,f=!0){let d=Math.round(Math.max(r?310:240,Math.min(h,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",d+"px"):t.style.setProperty("height",d+"px","important"),s.setAttribute("aria-valuenow",d),f&&localStorage.setItem(a,d)}let u=()=>{+localStorage.getItem(a)&&c(+localStorage.getItem(a),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=h=>{if(h.target!==s)return;h.preventDefault(),s.setPointerCapture(h.pointerId);let f=l(),d=r?h.clientX:h.clientY;s.onpointermove=g=>c(f+(r?d-g.clientX:g.clientY-d)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(a),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Al(n,e,t,i){let r=n==="ring",s=ke(r?"stage":"viewport"),o=ke(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:_m})),bm(document.querySelector(r?".workspace":"main"),s,r?s:o),ke("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function a(){ke("follow")?.getAttribute("aria-pressed")==="true"&&ke("follow").click()}ke("pan").onclick=()=>{let P=ke("pan").getAttribute("aria-pressed")!=="true";ke("pan").setAttribute("aria-pressed",P),o.style.cursor=P?"move":"grab",ke("pan").title=P?"Volver a girar":"Desplazar vista",P&&(a(),r&&ke("turn")?.getAttribute("aria-pressed")==="true"&&ke("turn").click())},o.addEventListener("panning",a),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=ke("infobox"),c=ke("working");c.querySelector("button").onclick=t;function u(P,L){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+L,l.querySelector("h2").textContent=P,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=r?"guia.html":new URL("guia.html?instrument="+n,e).href;function f(){for(let P of document.querySelectorAll("aside summary,#orn summary")){if(P.querySelector(".infoBtn"))continue;let L=P.textContent.trim(),k=document.createElement("button");k.className="infoBtn",k.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v2"/></svg>',k.setAttribute("aria-label","Informaci\xF3n \xB7 "+L),k.onclick=B=>{B.preventDefault(),B.stopPropagation();let re=[...P.parentNode.querySelectorAll("label")].filter(ge=>!ge.closest("[hidden]")).map(ge=>ge.firstChild?.textContent.trim()).filter(Boolean).slice(0,6),ee=bh.findIndex(([ge])=>ge.test(L));u(L,'<svg viewBox="0 0 300 108" fill="none" stroke="currentColor" stroke-width="2"><path d="'+(ee===2?"M85 34Q150 134 215 34":ee===9?"M100 48a50 43 0 1 1 100 0a50 43 0 1 1-100 0":"M100 21h100v42H100z M120 21v42M140 21v42M160 21v42M180 21v42")+'"/><path stroke-dasharray="4 4" d="M40 95H260"/><path d="M100 1L190 95" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="-20 150 51;25 150 51;-20 150 51" dur="5s" repeatCount="indefinite"/></path></svg><p></p><small></small><p><a href="'+h+'">Manual \xB7 '+_h(n)+"</a></p>"),l.querySelector("p").textContent=ee===0&&document.body.dataset.family==="planar"?"Separar las l\xE1minas distancia las ventanas. Un espesor alto bloquea los rayos oblicuos. Comprueba las fugas en Diagn\xF3stico de lectura.":bh[ee]?.[1]||"Ajusta los par\xE1metros y comprueba su efecto en el modelo antes de exportar.",l.querySelector("small").textContent=re.join(" \xB7 ")},P.append(k)}}f(),new MutationObserver(f).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",P=>P.target.classList.add("modified"));let d=document.createElement("div");d.id="history",(r?document.querySelector(".left"):ke("render").parentElement).append(d);function g(P){d.replaceChildren();for(let L of["magic",...P?["planar"]:[],n,...r?[]:["engine"]]){let k=document.createElement("button"),B="read."+L,re=_h(L)+" "+Ei[L];k.textContent=re+(localStorage.getItem(B)===Ei[L]?"":" \u2022"),k.onclick=()=>{localStorage.setItem(B,Ei[L]),k.textContent=re,u(re,"<p>"+(Ei[L]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+xm[L]+"</p><a href='"+new URL("changelog.html#"+L,e)+"'>Historial completo</a>")},d.append(k)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(P=>P.json()).then(P=>{if(P[n]!==Ei[n]){let L=document.createElement("button");L.textContent="Actualizar a "+P[n],L.onclick=()=>location.reload(),d.append(L)}}).catch(()=>{});let v=document.createElement("a");if(v.textContent="Cuaderno de uso \xB7 PDF",v.href=h+"#pdf",r?ke("outputs").before(v):ke("files").append(v),r)return;let p=P=>ke(P).closest("label");for(let P of["finish","lockD","lockW","tracking","trim","offset","lift"])p(P).hidden=!0;ke("dial").hidden=!0;let m=document.createElement("div");m.className="pair",ke("matrix").querySelector("summary").after(m),m.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(p)),m.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let w=!1,b=!1,E=1;function U(P,L){let k=document.createElement("button");k.className="lock",k.type="button";function B(){let re=L?ke(L).value==="yes":P==="lengthMm"?w:b;k.title=(re?"Desbloquear ":"Bloquear ")+(P==="mx"?"proporciones":p(P).firstChild.textContent),k.setAttribute("aria-label",k.title),k.setAttribute("aria-pressed",re);let ee=P==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(re?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):re?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";k.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+ee+'"/></svg>'}return k.onclick=re=>{re.preventDefault(),L?ke(L).value=ke(L).value==="yes"?"no":"yes":P==="lengthMm"?w=!w:(b=!b,E=+ke("mx").value/+ke("my").value),B(),L&&ke(L).dispatchEvent(new Event("change",{bubbles:!0}))},ke(P).before(k),B(),B}let D=[U("diam","lockD"),U("width","lockW"),U("lengthMm"),U("mx")];for(let P of["mx","my"])ke(P).addEventListener("change",()=>{b&&(P==="mx"?ke("my").value=Math.round(ke("mx").value/E):ke("mx").value=Math.round(ke("my").value*E))},!0);ke("lengthMm").onchange=()=>{w=!0,D[2]()},ke("ratio").step="any",ke("trim").disabled=!1;let R=ke("align").parentElement;ke("matrix").append(R);for(let[P,L]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let k=ke(P);k.hidden=!1,k.title=k.textContent,k.setAttribute("aria-label",k.title),k.textContent=L}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let N=document.createElement("div");N.className="axisActions",ke("axes").querySelector("summary").after(N),N.append(ke("axisReset"),ke("tiltAuto"));function X(){ke("needle").setAttribute("transform","rotate("+ke("trim").value+" 85 42)"),ke("tiltAuto").setAttribute("aria-pressed",ke("tracking").value==="auto");for(let P of["trim","offset","lift"]){let L=ke(P).value;ke(P+"Range").value=L,ke(P+"Num").textContent=L+(P==="lift"?" mm":"\xB0")+(P==="offset"?" \xB7 "+(+L*4).toFixed(1)+" min":"")}}for(let[P,L]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let k=ke(P);ke("axes").insertAdjacentHTML("beforeend","<label>"+L+' <b id="'+P+'Num"></b><input type="range" min="'+k.min+'" max="'+k.max+'" step="'+(P==="lift"?1:.1)+'" id="'+P+'Range"></label>');let B=ke(P+"Range");B.oninput=()=>{k.value=B.value,P==="trim"&&(ke("tracking").value="manual"),X(),i()},B.onchange=()=>k.dispatchEvent(new Event("change",{bubbles:!0}))}ke("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let _=document.createElement("div");_.className="axisGrid",_.append(...ke("axes").querySelectorAll("label")),ke("axes").append(_),s.after(ke("axes")),ke("axisReset").onclick=()=>{for(let P of["trim","offset","lift"])ke(P).value=ke(P).defaultValue;ke("tracking").value="auto",X(),ke("reset").click(),ke("align").click()},ke("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",ke("tiltAuto").onclick=()=>ke("align").click(),document.querySelector("aside").prepend(ke("matrix"),ke("sequence"));let M=[ke("matrix"),ke("panel"),document.querySelector("#matrix")];M[2]=[...document.querySelectorAll("aside details")].find(P=>/Mecánica/.test(P.querySelector("summary")?.textContent))||M[0],M.forEach((P,L)=>{for(let k of["pointerenter","pointerleave"])P.addEventListener(k,()=>o.dispatchEvent(new CustomEvent("part",{detail:k==="pointerenter"?L:-1})))}),o.addEventListener("pick",P=>{let L=M[P.detail];L.open=!0,L.scrollIntoView({block:"nearest"}),L.classList.add("lit"),setTimeout(()=>L.classList.remove("lit"),1300)});let Y;return{profile(P,L){n=P,h=new URL("guia.html?instrument="+n+(L?"&family=planar":""),e).href,v.href=h+"#pdf",g(L),b=w=!1;for(let k of["diam","ratio","lengthMm"])p(k).hidden=L;p("width").querySelector("button").hidden=L;for(let k of["machine","exportKit","fit","auto","reviewLimits"])ke(k).hidden=L;ke("plates").hidden=!L},dimensions(P){if(w){let L=+ke("diam").value,k=(ke("lengthMm").value-.22*L)*100*P.length/(P[0].length*L*.68*.96);if(k<45||k>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ke("ratio").value=k}},sync(P){D.forEach(L=>L()),X(),ke("resolution").value==="native"&&(ke("mx").value=P.cols,ke("my").value=P.rows),ke("lengthMm").value=P.length.toFixed(5),ke("dims").textContent=(P.planar?P.height.toFixed(1):" \xD8 "+P.radius*2)+" \xD7 "+P.length.toFixed(1)+" mm",ke("dimensions").textContent+=" \xB7 Paso "+P.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(P.pitch-P.width).toFixed(3)+" mm"},busy(P,L=!0){c.querySelector("button").hidden=!L,clearInterval(Y);let k=performance.now();c.hidden=!1;function B(){c.firstChild.textContent=P+" \xB7 "+((performance.now()-k)/1e3).toFixed(1)+" s"}B(),Y=setInterval(B,200)},idle(){clearInterval(Y),c.hidden=!0}}}if(ke("stage")&&ke("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0140",document.head.append(n);let e=ke("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}Al("ring",new URL("/sunmagic/",location.href))}var Mm=Math.PI/180,{sin:Js,cos:Ks,tan:bb,atan2:Mb,asin:wb,max:Sb,min:Eb,abs:Ab}=Math;function jt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*Ks(r)+.070257*Js(r)-.006758*Ks(2*r)+907e-6*Js(2*r)-.002697*Ks(3*r)+.00148*Js(3*r))/Mm}function Qs(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(n+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*Ks(a)-.032077*Js(a)-.014615*Ks(2*a)-.040849*Js(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var sr=Math.PI/180,{sin:eo,cos:to,tan:wm,sqrt:Mh,abs:Tl,min:no,max:Lr}=Math;function ko(n,e,t){let i=t*sr,r=to(i),s=eo(i),o=(e+1)%3,a=(e+2)%3,l=[...n];return l[o]=r*n[o]-s*n[a],l[a]=s*n[o]+r*n[a],l}function Dr(n,e,t,i,r,s=!1,o=0){let a=(t-720)/4,l=e*sr,c=ko(ko([eo(l),to(l),0],0,-a),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+o],[2,n]],h=d=>u.reduce((g,[v,p])=>ko(g,v,p),d),f=d=>u.reduceRight((g,[v,p])=>ko(g,v,-p),d);return{world:c,forward:h,inverse:f,local:f(c),alt:Math.asin(no(1,Lr(-1,c[1])))/sr}}function Cl(n,e,t,i,r=!1,s=-1){let o=n[0].length,a=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(g=>g.length!==o||g.some(v=>v.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,f=Array.from({length:a},(g,v)=>({x:(v-(a-1)/2)*c,cuts:[]})),d=[];for(let g=0;g<o;g++)for(let v=0;v<a;v++){let p=f[v],m=(g-(o-1)/2)*l,w=g*a+v;d.push({id:w,x:p.x,z:m,col:v}),w!==s&&n.forEach((b,E)=>{b[g][v]&&p.cuts.push({z:m,slope:wm((E-(n.length-1)/2)*(r?23.44:-i/4)*sr),id:w,k:E})})}return{rows:o,cols:a,columns:f,cells:d,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:n,block:s}}function io(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(Mh((1+o*o)*n.radius*n.radius-a*a)-o*a)/(1+o*o);if(n.directions)return Sm(n,e.x+i,a,s,o,l);let c=Tl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Tl(s),u=0,h=[];for(let d of n.columns[e.col].cuts){let g=o-d.slope,v=d.z-a-n.width/2,p=v+n.width;if(Tl(g)<1e-10){v<=0&&p>=0&&h.push([0,l]);continue}let m=no(v/g,p/g),w=Lr(v/g,p/g);w>=0&&m<=l&&h.push([m,w])}h.sort((d,g)=>d[0]-g[0]);for(let[d,g]of h)if(d>u+1e-8||(u=Lr(u,g),u>=l))break;let f=no(l,c,u);return{open:f>=l-1e-8,end:f}}function Sm(n,e,t,i,r,s){let o=[];for(let l of n.columns)for(let c of l.cuts){let u=0,h=s,f=i-c.axialSlope,d=r-c.slope,g=l.x-e,v=c.z-t;if(Math.abs(f)<1e-10){if(Math.abs(g)>n.slot/2)continue}else{let p=g/f,m=n.slot/2/Math.abs(f);if(u=Lr(u,p-m),h=no(h,p+m),u>h)continue}if(Math.abs(d)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let p=v/d,m=n.width/2/Math.abs(d);if(u=Lr(u,p-m),h=no(h,p+m),u>h)continue}if(u===0&&h>=s)return{open:!0,end:s};o.push([u,h])}o.sort((l,c)=>l[0]-c[0]);let a=0;for(let[l,c]of o){if(l>a+1e-8)break;a=Lr(a,c)}return{open:a>=s-1e-8,end:a}}function wh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,o]=e[i.k];i.slope=o/s,i.axialSlope=r/s}return n.directions=e,n}function Ur(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,o=[0,r/s,-i/s],a=[-s,t*i/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*sr)*Mh(c/e);return n.map((f,d)=>f+h*(o[d]*to(u)+a[d]*eo(u)))})}function Sh(n,e,t,i=!0){let r=Ur(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=n.frames[t]?.flat()??[];return{flux:n.cells.map(d=>{let g=0;if(e.alt>0)for(let p of r)for(let[m,w]of s)io(n,d,p,m*n.slot,w*n.width).open&&g++;let v=g/(r.length*s.length);return h[d.id]?(o++,a+=v,v<.25&&c++):(l=Lr(l,v),v>=.25&&u++),v}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function Eh(n,e){let t=n*sr,i=e*sr,r=eo(t)*eo(i),s=to(t)*to(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/sr*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function or(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Nr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function Rl(n,e,t){let i=(n.frames.length-1)/2,r=Nr(e,i*t),s=n.frames.map((o,a)=>{let[l,c,u]=Dr(0,e,720+(a-i)*t,720,r).local;return u/c});for(let o of n.columns)for(let a of o.cuts)a.slope=s[a.k];return n}var Em={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Am(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||Em[e]||""}var Ah=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],Th=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Ch({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:o,commit:a}){n.classList.add("sunPlace");let l=n.querySelector("#atlas"),c=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),l.after(u);let h,f=()=>h?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",f),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function d([v,p,m,w]){if(m<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=v,e.value=(+m).toFixed(4),t.value=(+w).toFixed(4),o.value="Personalizada",r.value=0,c.replaceChildren();let b=Am(v,p,+w);b&&(s.value=b),u.textContent=b?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",f(),a()}if(!o.options.length)for(let v of[...Ah.map(p=>p[0]),"Personalizada"])o.add(new Option(v,v));o.value="Personalizada",o.onchange=v=>{v.stopPropagation();let p=Ah[o.selectedIndex];p&&d(p)};function g(){l.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=l.firstChild;h=v.lastChild,f(),v.onclick=p=>{let m=new DOMPoint(p.clientX,p.clientY).matrixTransform(v.getScreenCTM().inverse());d(["","",Math.max(-90,Math.min(90,90-m.y)),Math.max(-180,Math.min(180,m.x-180))])},i.oninput=()=>{let p=Th(i.value.trim());if(c.replaceChildren(),p.length<2)return;let m={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(b=>Th(b[0]).startsWith(p)||m[b[0]]?.startsWith(p)).slice(0,6)){let b=document.createElement("button");b.type="button",b.textContent=w[0]+" \xB7 "+w[1],b.onclick=()=>d(w),c.append(b)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{g(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return f}function Pl(n,e,t){let i=[],r=[],s=new Map,o=new Map;function a(f,d){let g=f+","+d;return s.has(g)||(s.set(g,i.length),i.push([f,d,0],[f,d,t])),s.get(g)}let l=n[e],c=(f,d)=>f-d,u=[...new Set([0,n.height,...l.flatMap(f=>[f.y,f.y+f.h])])].sort(c),h=u.map(f=>[0,...l.filter(d=>d.y===f||d.y+d.h===f).flatMap(d=>[d.x,d.x+d.w]),n.length].sort(c));for(let f=1;f<u.length;f++){let d=u[f-1],g=u[f],v=[0,...l.filter(p=>p.y<=d&&p.y+p.h>=g).flatMap(p=>[p.x,p.x+p.w]),n.length].sort(c);for(let p=0;p<v.length;p+=2){let m=v[p],w=v[p+1],b=D=>h[D].filter(R=>R>=m&&R<=w).map(R=>a(R,u[D])),E=[...b(f-1),...b(f).reverse()],U=a((m+w)/2,(d+g)/2);E.forEach((D,R)=>{let N=E[(R+1)%E.length];r.push([N,D,U],[D+1,N+1,U+1]),o.delete(N+","+D)||o.set(D+","+N,[D,N])})}}for(let[f,d]of o.values())r.push([f,d,d+1],[f,d+1,f+1]);return{vertices:i,faces:r}}function Ai({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(d=>n[d]),c=a.map((d,g)=>d-o[g]),u=l.map((d,g)=>d-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],f=Math.hypot(...h);if(!f)throw Error("Tri\xE1ngulo degenerado");for(let d of[...h.map(g=>g/f),...o,...a,...l])i.setFloat32(r,d,!0),r+=4;r+=2}return t}function Fr({vertices:n,faces:e}){let t=[];function i(E){let U="#"+(t.length+1);return t.push(U+"="+E+";"),U}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(U=>U.toFixed(8)).join(",")+"))")),s=e.map(E=>{let U=i("POLY_LOOP('',("+E.map(B=>r[B]).join(",")+"))"),D=i("FACE_OUTER_BOUND('',"+U+",.T.)"),[R,N,X]=E.map(B=>n[B]),_=N.map((B,re)=>B-R[re]),M=X.map((B,re)=>B-R[re]),Y=[_[1]*M[2]-_[2]*M[1],_[2]*M[0]-_[0]*M[2],_[0]*M[1]-_[1]*M[0]],P=B=>i("DIRECTION('',("+B.map(re=>(re/Math.hypot(...B)).toFixed(10)).join(",")+"))"),L=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+P(Y)+","+P(_)+")"),k=i("PLANE('',"+L+")");return i("FACE_SURFACE('',("+D+"),"+k+",.T.)")}),o=i("CLOSED_SHELL('',("+s.join(",")+"))"),a=i("FACETED_BREP('SunMagic',"+o+")"),l=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),f=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),d=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+d+")");let g=i("PRODUCT_CONTEXT('',"+d+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+g+"))"),p=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),m=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+d+",'design')"),w=i("PRODUCT_DEFINITION('','',"+p+","+m+")"),b=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+b+","+f+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function Rh(n,e,t,i,r){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");let s=e.vectors.map(({local:[p,m,w]},b)=>{if(m<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[b].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[p/m,w/m]}),o=n.width/2,a=Math.max(.4,r),l=p=>2*(o+Math.max(...s.map(m=>Math.abs(m[p])))*(t+i))+a,c=l(0),u=l(1),h=n.rows*u+4,f=n.cols*c+4;if(Math.max(f,h)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let d=[],g=[];Object.assign(n,{planar:!0,axial:c,pitch:u,length:f,height:h,radius:h/2,slot:n.width,separation:t,thickness:i,front:d,back:g,merged:0,web:a});let v=(p,m,w,b)=>({x:p+f/2,y:m+h/2,w,h:b});for(let p of n.cells){let m=p.x=(p.col-(n.cols-1)/2)*c,w=p.z=(Math.floor(p.id/n.cols)-(n.rows-1)/2)*u;if(n.columns[p.col].x=m,p.windows=[],n.block===p.id)continue;let b=Math.floor(p.id/n.cols);for(let[E,[U,D]]of s.entries()){if(!n.frames[E][b][p.col])continue;let R=t+i/2,N=m+R*U-o-Math.abs(U)*i/2,X=m+R*U+o+Math.abs(U)*i/2,_=w+R*D-o-Math.abs(D)*i/2,M=w+R*D+o+Math.abs(D)*i/2;for(let Y=0;Y<p.windows.length;){let P=p.windows[Y];if(P.l>X+1e-6||N>P.r+1e-6||P.lo>M+1e-6||_>P.hi+1e-6){Y++;continue}N=Math.min(N,P.l),X=Math.max(X,P.r),_=Math.min(_,P.lo),M=Math.max(M,P.hi),p.windows.splice(Y,1),n.merged++,Y=0}p.windows.push({l:N,r:X,lo:_,hi:M})}if(p.windows.length){d.push(v(m-o,w-o,n.width,n.width));for(let E of p.windows){g.push(v(E.l,E.lo,E.r-E.l,E.hi-E.lo));for(let U of p.windows)E!==U&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,E.l-U.r,U.l-E.r),Math.max(0,E.lo-U.hi,U.lo-E.hi))))}}}if(!d.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(g.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function os(n,e,t,i=0,r=0){if(!n.planar)return io(n,e,t,i,r);let[s,o,a]=t,l=n.thickness,c=n.separation;if(o<=0||!e.windows.length)return{open:!1,end:0};let u=s/o,h=a/o;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*l),Math.abs(r+h*l))>n.width/2)return{open:!1,end:0};let f=e.x+i+u*c,d=e.z+r+h*c,g=Math.round(f/n.axial+(n.cols-1)/2),v=Math.round(d/n.pitch+(n.rows-1)/2),p=g<0||g>=n.cols?[]:n.cells[v*n.cols+g]?.windows||[];for(let m of p)if(f>=m.l&&f<=m.r&&d>=m.lo&&d<=m.hi&&f+l*u>=m.l&&f+l*u<=m.r&&d+l*h>=m.lo&&d+l*h<=m.hi)return{open:!0,end:c+l};return{open:!1,end:c}}function Jn(n,e,t,i=!0){if(!n.planar)return Sh(n,e,t,i);let r=Ur(e.local,i?7:1),s=n.width*.32,o=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],a=n.frames[t]?.flat()||[],l=0,c=0,u=0,h=0,f=0;return{flux:n.cells.map(g=>{let v=0;if(e.alt>0)for(let m of r)for(let[w,b]of o)os(n,g,m,w,b).open&&v++;let p=v/(r.length*o.length);return a[g.id]?(l++,c+=p,p<.25&&f++):(u=Math.max(u,p),p>=.25&&h++),p}),signal:c/(l||1),leak:u,ghosts:h,lost:f}}function Ph(n,e){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n.length+'mm" height="'+n.height+'mm" viewBox="0 0 '+n.length+" "+n.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+n.length+'" height="'+n.height+'"/>'+n[e].map(t=>'<rect x="'+t.x+'" y="'+(n.height-t.y-t.h)+'" width="'+t.w+'" height="'+t.h+'"/>').join("")+"</g></svg>"}var ze=n=>document.getElementById(n),vt=n=>ze(n).value,on=n=>+vt(n),ro=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",si=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',Bo=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function zo(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return n==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(i))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(i))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(i),c-.7*Math.sin(i))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([f,d])=>Math.hypot(l-f,c-d)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function Ih(){let n=(e,t)=>ze(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+si("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+ro("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+si("mx","Columnas",24,2,128,1)+si("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",ro("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),ze("trim").closest("label").insertAdjacentHTML("afterend",ro("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Lh(n,e){ze("resolution").onchange=()=>{vt("resolution").includes("\xD7")&&([ze("mx").value,ze("my").value]=vt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||vt("lockW")==="yes"||vt("resolution")!=="native"&&(ze("width").value=Math.max(.05,Math.min(on("width"),on("diam")*.42/on("my"))).toFixed(3))}for(let i of["mx","my"])ze(i).onchange=()=>{ze("resolution").value="Personalizada",t()};return ze("trim").onchange=()=>ze("tracking").value="manual",ze("scan").onclick=async()=>{let{m:i,times:r,position:s,target:o}=n(),a=ze("yearMap").getContext("2d"),l=vt("date").slice(0,4);if(!i)return;let c=i.seasonal?[720]:r;a.fillStyle="#132422",a.fillRect(0,0,540,300),a.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let h=jt(l+"-"+String(u+1).padStart(2,"0")+"-15");a.fillStyle="#ecd5ae",a.fillText(u+1,3,18+u*25),c.forEach((f,d)=>{let g=s(f,h),v=o(f,h),p=or(g,Jn(i,g,v,!1),!0);a.fillStyle=g.alt<=0?"#445255":p==="clear"?"#56be94":p==="weak"?"#e8b769":"#d66954",a.fillRect(32+505*d/c.length,u*25,505/c.length-1,23)}),await new Promise(requestAnimationFrame)}},ze("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:o,target:a}=n();if(!i)return;let l=0,c=0,u=jt(vt("date")),h=i.seasonal?[720]:o;for(let d of h){let g=s(d,u),v=Jn(i,g,a(d,u),!1);c+=v.signal-v.leak,l+=or(g,v,!0)==="clear"}let f=document.createElement("p");f.textContent=vt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+l+"/"+h.length+" claras \xB7 contraste medio "+Math.round(c*100/h.length)+" %",ze("compareRows").prepend(f),ze("compareRows").children.length>2&&ze("compareRows").lastChild.remove()},Ch({root:ze("city").closest("details"),lat:ze("lat"),lon:ze("lon"),name:ze("locality"),elev:ze("elev"),zone:ze("zone"),select:ze("city"),commit:()=>e(!1)}),()=>{ze("lat").dispatchEvent(new Event("input")),ze("programHint").textContent=vt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Yo=mh(kh(),1),mt=n=>document.getElementById(n),Ti=n=>JSON.parse(JSON.stringify(n)),so=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),qo=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},zh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,o)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((o+.5)*n[0].length/e)]));function ki(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:qo(r.hour),delta:jt(r.date)}})}let e=+n.n,t=qo(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:jt(n.date)}))}function $o(n,e){let t=ki(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(l=>l.t))+Math.max(...t.map(l=>l.t)))/2):qo(n.center),s=i&&t.length>1&&t.every(l=>l.t===r),o=s?0:i?t.reduce((l,c)=>l+c.delta,0)/t.length:Nr(t[0].delta,(n.n-1)*n.step/2),a=t.map(({t:l,delta:c})=>Dr(e,c,l,r,o,s));return{slots:t,point:i,calendar:s,center:r,tilt:o,vectors:a}}function Vh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,o)=>{let a=Math.hypot((s.t-e)/4,s.delta-t);a<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=o,i=a)}),r}function Hh(n,e){wh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Bh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Gh(n,e,t,i,r,s){let o=mt("editorTitle").closest("details");o.hidden=!0;let a=document.createElement("details");a.id="sequence",a.open=!0,o.before(a),a.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Bh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Bh([5,10,15,20,30,60].map($=>[$,$+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${mt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map(($,J)=>'<button data-pen="'+J+'">'+$+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map(($,J)=>'<option value="'+J+'">'+$+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let l={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},c,u=0,h,f=[],d=new Set,g=60,v,p=[],m=[],w=1,b=!1,E="sunmagic.sequences",U=0,D="sunmagic.draft."+n;function R($){mt("pending").textContent=$}function N(){b=!0;try{sessionStorage.setItem(D,JSON.stringify(c))}catch{}R("Cambios pendientes de aplicar")}function X(){for(let[J,H]of Object.entries(l))mt(J).value=c[H];let $=c.kind==="point";mt("seriesFields").hidden=$,mt("points").hidden=mt("addPoint").hidden=!$,mt("contentKind").closest("label").hidden=$,mt("preset").closest("label").hidden=c.type!=="clock",mt("points").replaceChildren(),$&&c.points.forEach((J,H)=>{let q=document.createElement("div");q.className="eventRow",q.innerHTML='<button title="Seleccionar">'+(H+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[se,ce,Se]=q.querySelectorAll("button");se.onclick=()=>Y(H),q.querySelectorAll("input").forEach((be,De)=>{let Fe=["date","hour","duration"][De];be.value=J[Fe],be.onchange=()=>{J[Fe]=De===2?+be.value:be.value,u=H,N(),P()}});function Re(be){if(!be&&c.points.length===1||be===2&&c.points.length>=97)return;let De=c.points.map((z,bt)=>c.texts?.[bt]);De.splice(H,1,...Array(be).fill(De[H])),c.texts=Object.fromEntries(De.map((z,bt)=>[bt,z]).filter(z=>z[1]));let Fe=c.points.map((z,bt)=>c.art[bt]||f[bt]);Fe.splice(H,1,...Array(be).fill(Fe[H])),c.points.splice(H,1,...Array.from({length:be},()=>Ti(J))),c.art=Object.fromEntries(Fe.map((z,bt)=>[bt,z]).filter(z=>z[1])),N(),X(),P()}ce.onclick=()=>Re(2),Se.onclick=()=>Re(0),mt("points").append(q)}),$&&mt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function _($,J){let H=$.getContext("2d");H.fillStyle="#101b20",H.fillRect(0,0,$.width,$.height),H.fillStyle="#f1c783";let q=$.width/J[0].length,se=$.height/J.length;J.forEach((ce,Se)=>ce.forEach((Re,be)=>{H.fillStyle=Re?"#f1c783":"#213537",H.fillRect(q*be,se*Se,q*.92,se*.92)}))}function M(){if(!f.length)return;let $=f[u],J=ki(c)[u];_(mt("frame"),$),mt("frameLabel").textContent=u+1+" / "+f.length+" \xB7 "+J.date+" \xB7 "+so(J.t)+" \xB7 "+$[0].length+" \xD7 "+$.length+" \xB7 Declinaci\xF3n de dise\xF1o "+J.delta.toFixed(2)+"\xB0",[...mt("timeline").children].forEach((H,q)=>{if(H.setAttribute("aria-pressed",q===u||d.has(q)),q===u){_(H.firstChild,$);let se=mt("timeline");se.scrollLeft+=H.getBoundingClientRect().left-se.getBoundingClientRect().left-(se.clientWidth-H.offsetWidth)/2}})}function Y($,J=!0){f.length&&(u=($+f.length)%f.length,M(),J&&i(ki(c)[u]))}function P(){try{let{slots:$,vectors:J}=$o(c,+mt("lat").value);f=e(c),u=Math.min(u,f.length-1),mt("rangeInfo").textContent=so($[0].t)+" \u2013 "+so($[$.length-1].t)+" \xB7 "+$.length+" estados"+(c.kind==="series"?" \xB7 "+c.step/4+"\xB0 entre lecturas":""),J.some(H=>H.alt<=0)&&(mt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),c.kind==="point"&&$.some((H,q)=>$.slice(0,q).some(se=>Math.hypot(H.delta-se.delta,(H.t-se.t)/4)<.53))&&(mt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),mt("timeline").replaceChildren(),f.forEach((H,q)=>{let se=document.createElement("button"),ce=document.createElement("canvas");ce.width=100,ce.height=64,_(ce,H),se.append(ce,so($[q].t)),se.onclick=Se=>{Se.ctrlKey||Se.shiftKey||Se.metaKey?d.has(q)?d.delete(q):d.add(q):d.clear(),Y(q)},mt("timeline").append(se)}),M()}catch($){f=[],R($.message)}}function L($,J=!1){if(k(),c=Ti($),b=!1,p=[],m=[],d.clear(),u=0,J||sessionStorage.removeItem(D),J)try{let H=sessionStorage.getItem(D);H&&(c=JSON.parse(H),b=!0)}catch{}X(),R(b?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),P()}a.addEventListener("change",$=>$.stopPropagation());for(let[$,J]of Object.entries(l))mt($).onchange=()=>{if(c[J]=["step","n"].includes(J)?+mt($).value:mt($).value,J==="font")try{let H={...c.art};for(let[q,se]of Object.entries(c.texts||{}))H[q]=s(se,c.font);c.art=H}catch(H){R(H.message);return}["step","center","n","kind","type"].includes(J)&&(c.preset="custom"),J==="preset"&&c.preset!=="custom"&&(c.center=["am","dual"].includes(c.preset)?"09:00":c.preset==="pm"?"15:00":"12:00",c.step=20,c.n=c.preset==="full"?35:19),J==="kind"&&c.kind==="point"&&(c.type==="clock"&&(c.base=Ti(f)),c.type="custom"),N(),X(),P()};mt("addPoint").onclick=()=>{if(c.points.length>=97)return;let $=c.points[c.points.length-1];c.points.push({...$,hour:so((qo($.hour)+20)%1440)}),u=c.points.length-1,N(),X(),P()},mt("prev").onclick=()=>Y(u-1),mt("next").onclick=()=>Y(u+1);function k(){clearInterval(h),h=null,mt("previewPlay").textContent="\u25B6 Vista previa"}mt("previewPlay").onclick=()=>{if(h)return k();h=setInterval(()=>Y(u+1,!1),420),mt("previewPlay").textContent="\u2161 Pausa"};for(let $ of["grow","shrink"])mt($).onclick=()=>{mt("timeline").style.setProperty("--thumb",(g=Math.min(150,Math.max(46,g+($==="grow"?14:-14))))+"px")};function B(){p.push(Ti([c.art,c.texts||{}])),p.length>24&&p.shift(),m=[]}let re=mt("frame"),ee=mt("paintTools");re.onkeydown=$=>{$.key==="Enter"&&(ee.hidden=!1)},re.onpointerdown=$=>{if(!f.length)return;if(k(),ee.hidden){ee.hidden=!1;return}re.setPointerCapture($.pointerId),B(),c.texts&&delete c.texts[u];let J=c.art[u]=Ti(f[u]);f[u]=J;let H=q=>{let se=re.getBoundingClientRect(),ce=Math.floor(J[0].length*(q.clientX-se.left)/se.width),Se=Math.floor(J.length*(q.clientY-se.top)/se.height);J[Se]?.[ce]!=null&&(J[Se][ce]=w,M(),N())};re.onpointermove=H,re.onlostpointercapture=()=>re.onpointermove=null,H($)},ee.onclick=$=>{if(!$.target.dataset.pen||!f.length)return;let J=+$.target.dataset.pen;if(J<2){w=1-J;for(let H of ee.children)H.setAttribute("aria-pressed",H===$.target);return}if(J===8){ee.hidden=!0;return}if(J===4){v=Ti(f[u]);return}if(J===6||J===7){let H=J===6?p:m,q=J===6?m:p;if(!H.length)return;q.push(Ti([c.art,c.texts||{}])),[c.art,c.texts]=H.pop()}else{B();for(let H of new Set([u,...d]))f[H]&&(c.texts&&delete c.texts[H],c.art[H]=J===5&&v?Ti(v):f[H].map(q=>q.map(se=>J===2?1-se:J===3?0:se)))}N(),P()};function ve($,J){!f.length||!$.length||(B(),$.slice(0,f.length-u).forEach((H,q)=>{c.art[u+q]=H,c.texts??(c.texts={}),J?c.texts[u+q]=J[q]:delete c.texts[u+q]}),N(),P(),$.length>f.length-u&&R("Se insertaron "+(f.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}mt("putText").onclick=()=>{try{let $=mt("caption").value.split(`
`);ve($.map(J=>s(J,c.font)),$)}catch($){R($.message)}},mt("examples").onchange=$=>{if(!$.target.value)return;let J=+$.target.value;J>=10?(mt("caption").value=Bo[J-10],mt("putText").click()):ve(Array.from({length:J<5?f.length-u:1},(H,q)=>zo(J<5?"video":"picture",J%5,q/Math.max(1,f.length-u-1)))),$.target.value=""},mt("importMedia").onchange=async $=>{let J=U,H=[...$.target.files];$.target.value="";let q=document.createElement("canvas"),se=q.getContext("2d",{willReadFrequently:!0}),ce=[];if(!f.length)return;q.width=f[0][0].length,q.height=f[0].length;function Se(be){if(J!==U)throw Error();se.fillStyle="#000",se.fillRect(0,0,q.width,q.height),se.drawImage(be,0,0,q.width,q.height);let De=se.getImageData(0,0,q.width,q.height).data;ce.push(f[0].map((Fe,z)=>Fe.map((bt,gt)=>{let dt=4*(gt+z*q.width);return+(De[dt]*.3+De[dt+1]*.59+De[dt+2]*.11>127)})))}let Re=f.length-u;try{R("Leyendo archivos\u2026");for(let be of H){if(ce.length>=Re)break;if(be.type==="image/gif"){let De=(0,Yo.parseGIF)(await be.arrayBuffer()),Fe=document.createElement("canvas"),z=Fe.getContext("2d");if(Fe.width=De.lsd.width,Fe.height=De.lsd.height,Fe.width*Fe.height*De.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let bt of(0,Yo.decompressFrames)(De,!0)){let{left:gt,top:dt,width:_e,height:Xe}=bt.dims,Ce=document.createElement("canvas");Ce.width=_e,Ce.height=Xe,Ce.getContext("2d").putImageData(new ImageData(bt.patch,_e,Xe),0,0);let T=bt.disposalType===3?z.getImageData(0,0,Fe.width,Fe.height):null;if(z.drawImage(Ce,gt,dt),Se(Fe),ce.length>=Re)break;bt.disposalType===2&&z.clearRect(gt,dt,_e,Xe),T&&z.putImageData(T,0,0)}}else if(be.type.startsWith("video")){let De=document.createElement("video"),Fe=URL.createObjectURL(be);try{await new Promise((bt,gt)=>{De.onloadeddata=bt,De.onerror=gt,De.src=Fe});let z=Re-ce.length;for(let bt=0;bt<z;bt++)await new Promise((gt,dt)=>{De.onseeked=gt,De.onerror=dt,De.currentTime=De.duration*(bt+.5)/z}),Se(De)}finally{URL.revokeObjectURL(Fe)}}else{let De=await createImageBitmap(be);Se(De),De.close()}}J===U&&ve(ce)}catch(be){J===U&&R(be.message||"No se pudo leer el archivo.")}};function ge($){if(ki($),!["series","point"].includes($.kind)||!["clock","custom"].includes($.type)||!Array.isArray($.points)||!$.points.length||$.points.length>97)throw Error();if(e($),!Array.isArray($.points)||!$.art||!Array.isArray($.base)||!$.base.length)throw Error("Formato incompatible");L($),N()}function Te(){let $=JSON.parse(localStorage.getItem(E)||"[]");return mt("stored").replaceChildren(),$.forEach((J,H)=>{let q=document.createElement("button");q.textContent=J.name,q.onclick=()=>ge(J.data),mt("stored").append(q)}),$}mt("storeSeq").onclick=()=>{let $=prompt("Nombre de la secuencia");if($)try{localStorage.setItem(E,JSON.stringify([{name:$,data:c},...Te().filter(J=>J.name!==$)])),Te()}catch{R("Sin espacio. Exporta el JSON.")}},mt("downloadSeq").onclick=()=>{let $=document.createElement("a");$.href=URL.createObjectURL(new Blob([JSON.stringify(c)],{type:"application/json"})),$.download="secuencia-solar.json",$.click(),setTimeout(()=>URL.revokeObjectURL($.href),3e3)},mt("loadSeq").onchange=async $=>{try{ge(JSON.parse(await $.target.files[0].text()))}catch{R("Secuencia incompatible.")}$.target.value=""};try{Te()}catch{}return mt("discard").onclick=()=>{k(),sessionStorage.removeItem(D),L(r())},mt("generate").onclick=async()=>{k();let $=U;try{ki(c);let J=JSON.stringify(c);R("Calculando geometr\xEDa\u2026");let H=await t(Ti(c));if($!==U)return;H&&JSON.stringify(c)===J?(b=!1,sessionStorage.removeItem(D),R("Modelo actualizado.")):R("Revisa los cambios pendientes.")}catch(J){R(J.message)}},{recover:L,refresh:P,pause:k,loadDraft:ge,snapshot(){return ki(c),e(c),Ti(c)},profile($){U++,k(),D="sunmagic.draft."+$,v=null,ee.hidden=!0}}}var as=n=>or({alt:1},n,!0)==="clear";function Wh(n,e,t,i,r,s,o){let a=.68/n,l=a*.96*i/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function Xh(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let o=294/n.cols,a=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=n.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let h=10+u%n.cols*o,f=40+Math.floor(u/n.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(h,f,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(h+309,f,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),h=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),f=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(h<0||f<0||h>=n.cols||f>=n.rows)return;let d=document.getElementById("col");d.value=h+1,document.getElementById("row").value=f+1,d.closest("details").open=!0,i(),d.scrollIntoView({block:"center"})}}function qh(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let o of["plus","minus","reset"])n("lens").append(n(o));for(let o of["spin","rays","explode"])n("motion").append(n(o));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var ng=0,Yh=1,ig=2;var Kd=1,rg=2,Wi=3,yr=0,In=1,Pn=2,vr=0,ws=1,$h=2,jh=3,Zh=4,sg=5,Wr=100,og=101,ag=102,lg=103,cg=104,ug=200,hg=201,dg=202,fg=203,fc=204,pc=205,pg=206,mg=207,gg=208,vg=209,xg=210,yg=211,_g=212,bg=213,Mg=214,mc=0,gc=1,vc=2,Ts=3,xc=4,yc=5,_c=6,bc=7,Qd=0,wg=1,Sg=2,xr=0,Eg=1,Ag=2,Tg=3,Pu=4,Cg=5,Rg=6,Pg=7;var ef=300,Cs=301,Rs=302,Mc=303,wc=304,$a=306,Sc=1e3,Yi=1001,Ec=1002,ai=1003,Ig=1004;var jo=1005;var vi=1006,Dl=1007;var qr=1008;var Zi=1009,tf=1010,nf=1011,vo=1012,Iu=1013,Yr=1014,$i=1015,Eo=1016,Lu=1017,Du=1018,Ps=1020,rf=35902,sf=1021,of=1022,xi=1023,af=1024,lf=1025,Ss=1026,Is=1027,cf=1028,Uu=1029,uf=1030,Nu=1031;var Fu=1033,_a=33776,ba=33777,Ma=33778,wa=33779,Ac=35840,Tc=35841,Cc=35842,Rc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37808,Uc=37809,Nc=37810,Fc=37811,Oc=37812,kc=37813,Bc=37814,zc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,Xc=37820,qc=37821,Sa=36492,Yc=36494,$c=36495,hf=36283,jc=36284,Zc=36285,Jc=36286;var Aa=2300,Kc=2301,Ul=2302,Jh=2400,Kh=2401,Qh=2402;var Lg=3200,Dg=3201;var df=0,Ug=1,gr="",ei="srgb",wr="srgb-linear",Ou="display-p3",ja="display-p3-linear",Ta="linear",Zt="srgb",Ca="rec709",Ra="p3";var ls=7680;var ed=519,Ng=512,Fg=513,Og=514,ff=515,kg=516,Bg=517,zg=518,Vg=519,td=35044;var nd="300 es",ji=2e3,Pa=2001,_r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,Qc=180/Math.PI;function Ao(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function Xn(n,e,t){return Math.max(e,Math.min(t,n))}function Hg(n,e){return(n%e+e)%e}function Fl(n,e,t){return(1-t)*n+t*e}function oo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var It=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],v=r[0],p=r[3],m=r[6],w=r[1],b=r[4],E=r[7],U=r[2],D=r[5],R=r[8];return s[0]=o*v+a*w+l*U,s[3]=o*p+a*b+l*D,s[6]=o*m+a*E+l*R,s[1]=c*v+u*w+h*U,s[4]=c*p+u*b+h*D,s[7]=c*m+u*E+h*R,s[2]=f*v+d*w+g*U,s[5]=f*p+d*b+g*D,s[8]=f*m+d*E+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new wt;function pf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gg(){let n=Ia("canvas");return n.style.display="block",n}var id={};function Ea(n){n in id||(id[n]=!0,console.warn(n))}function Wg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Xg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rd=new wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sd=new wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ao={[wr]:{transfer:Ta,primaries:Ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ei]:{transfer:Zt,primaries:Ca,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ja]:{transfer:Ta,primaries:Ra,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(sd),fromReference:n=>n.applyMatrix3(rd)},[Ou]:{transfer:Zt,primaries:Ra,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(sd),fromReference:n=>n.applyMatrix3(rd).convertLinearToSRGB()}},Yg=new Set([wr,ja]),Vt={enabled:!0,_workingColorSpace:wr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Yg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=ao[e].toReference,r=ao[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ao[n].primaries},getTransfer:function(n){return n===gr?Ta:ao[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(ao[e].luminanceCoefficients)}};function Es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=Ia("canvas")),cs.width=e.width,cs.height=e.height;let i=cs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Es(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Es(t[i]/255)*255):t[i]=Es(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,La=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ao(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bl(r[o].image)):s.push(Bl(r[o]))}else s=Bl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jg=0,ti=class n extends _r{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yi,r=Yi,s=vi,o=qr,a=xi,l=Zi,c=n.DEFAULT_ANISOTROPY,u=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Ao(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sc:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sc:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=ef;ti.DEFAULT_ANISOTROPY=1;var Wt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(d+1)/2,U=(m+1)/2,D=(u+f)/4,R=(h+v)/4,N=(g+p)/4;return b>E&&b>U?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=D/i,s=R/i):E>U?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=D/r,s=N/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=R/s,r=N/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(h-v)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tu=class extends _r{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new ti(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new La(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ji=class extends tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nu=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*v,w=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let U=Math.sqrt(b),D=Math.atan2(U,m*w);p=Math.sin(p*D)/U,a=Math.sin(a*D)/U}let E=a*w;if(l=l*p+f*E,c=c*p+d*E,u=u*p+g*E,h=h*p+v*E,p===1-a){let U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new j,od=new br,li=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),Jo.subVectors(this.max,lo),us.subVectors(e.a,lo),hs.subVectors(e.b,lo),ds.subVectors(e.c,lo),ur.subVectors(hs,us),hr.subVectors(ds,hs),Or.subVectors(us,ds);let t=[0,-ur.z,ur.y,0,-hr.z,hr.y,0,-Or.z,Or.y,ur.z,0,-ur.x,hr.z,0,-hr.x,Or.z,0,-Or.x,-ur.y,ur.x,0,-hr.y,hr.x,0,-Or.y,Or.x,0];return!Vl(t,us,hs,ds,Jo)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,us,hs,ds,Jo))?!1:(Ko.crossVectors(ur,hr),t=[Ko.x,Ko.y,Ko.z],Vl(t,us,hs,ds,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new j,new j,new j,new j,new j,new j,new j,new j],pi=new j,Zo=new li,us=new j,hs=new j,ds=new j,ur=new j,hr=new j,Or=new j,lo=new j,Jo=new j,Ko=new j,kr=new j;function Vl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){kr.fromArray(n,s);let a=r.x*Math.abs(kr.x)+r.y*Math.abs(kr.y)+r.z*Math.abs(kr.z),l=e.dot(kr),c=t.dot(kr),u=i.dot(kr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Zg=new li,co=new j,Hl=new j,Ls=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(co,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(Hl)),this.expandByPoint(co.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new j,Gl=new j,Qo=new j,dr=new j,Wl=new j,ea=new j,Xl=new j,xo=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gl.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(Gl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Qo),a=dr.dot(this.direction),l=-dr.dot(Qo),c=dr.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Gl).addScaledVector(Qo,f),d}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,r,s){Wl.subVectors(t,e),ea.subVectors(i,e),Xl.crossVectors(Wl,ea);let o=this.direction.dot(Xl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,e);let l=a*this.direction.dot(ea.crossVectors(dr,ea));if(l<0)return null;let c=a*this.direction.dot(Wl.cross(dr));if(c<0||l+c>o)return null;let u=-a*dr.dot(Xl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,v,p)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),o=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,v=c*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jg,e,Kg)}lookAt(e,t,i){let r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),fr.crossVectors(i,Kn),fr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),fr.crossVectors(i,Kn)),fr.normalize(),ta.crossVectors(Kn,fr),r[0]=fr.x,r[4]=ta.x,r[8]=Kn.x,r[1]=fr.y,r[5]=ta.y,r[9]=Kn.y,r[2]=fr.z,r[6]=ta.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],w=i[3],b=i[7],E=i[11],U=i[15],D=r[0],R=r[4],N=r[8],X=r[12],_=r[1],M=r[5],Y=r[9],P=r[13],L=r[2],k=r[6],B=r[10],re=r[14],ee=r[3],ve=r[7],ge=r[11],Te=r[15];return s[0]=o*D+a*_+l*L+c*ee,s[4]=o*R+a*M+l*k+c*ve,s[8]=o*N+a*Y+l*B+c*ge,s[12]=o*X+a*P+l*re+c*Te,s[1]=u*D+h*_+f*L+d*ee,s[5]=u*R+h*M+f*k+d*ve,s[9]=u*N+h*Y+f*B+d*ge,s[13]=u*X+h*P+f*re+d*Te,s[2]=g*D+v*_+p*L+m*ee,s[6]=g*R+v*M+p*k+m*ve,s[10]=g*N+v*Y+p*B+m*ge,s[14]=g*X+v*P+p*re+m*Te,s[3]=w*D+b*_+E*L+U*ee,s[7]=w*R+b*M+E*k+U*ve,s[11]=w*N+b*Y+E*B+U*ge,s[15]=w*X+b*P+E*re+U*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*d-i*l*d)+v*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+i*o*d+s*a*u-i*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],w=h*p*c-v*f*c+v*l*d-a*p*d-h*l*m+a*f*m,b=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,E=u*v*c-g*h*c+g*a*d-o*v*d-u*a*m+o*h*m,U=g*h*l-u*v*l-g*a*f+o*v*f+u*a*p-o*h*p,D=t*w+i*b+r*E+s*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/D;return e[0]=w*R,e[1]=(v*f*s-h*p*s-v*r*d+i*p*d+h*r*m-i*f*m)*R,e[2]=(a*p*s-v*l*s+v*r*c-i*p*c-a*r*m+i*l*m)*R,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*d-i*l*d)*R,e[4]=b*R,e[5]=(u*p*s-g*f*s+g*r*d-t*p*d-u*r*m+t*f*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*R,e[8]=E*R,e[9]=(g*h*s-u*v*s-g*i*d+t*v*d+u*i*m-t*h*m)*R,e[10]=(o*v*s-g*a*s+g*i*c-t*v*c-o*i*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*d-t*a*d)*R,e[12]=U*R,e[13]=(u*v*r-g*h*r+g*i*f-t*v*f-u*i*p+t*h*p)*R,e[14]=(g*a*r-o*v*r-g*i*l+t*v*l+o*i*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,v=o*u,p=o*h,m=a*h,w=l*c,b=l*u,E=l*h,U=i.x,D=i.y,R=i.z;return r[0]=(1-(v+m))*U,r[1]=(d+E)*U,r[2]=(g-b)*U,r[3]=0,r[4]=(d-E)*D,r[5]=(1-(f+m))*D,r[6]=(p+w)*D,r[7]=0,r[8]=(g+b)*R,r[9]=(p-w)*R,r[10]=(1-(f+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=fs.set(r[0],r[1],r[2]).length(),o=fs.set(r[4],r[5],r[6]).length(),a=fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mi.copy(this);let c=1/s,u=1/o,h=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ji){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),d,g;if(a===ji)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Pa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ji){let l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(o-s),f=(t+e)*c,d=(i+r)*u,g,v;if(a===ji)g=(o+s)*h,v=-2*h;else if(a===Pa)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fs=new j,mi=new $t,Jg=new j(0,0,0),Kg=new j(1,1,1),fr=new j,ta=new j,Kn=new j,ad=new $t,ld=new br,Pi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qg=0,cd=new j,ps=new br,Vi=new $t,na=new j,uo=new j,e0=new j,t0=new br,ud=new j(1,0,0),hd=new j(0,1,0),dd=new j(0,0,1),fd={type:"added"},n0={type:"removed"},ms={type:"childadded",child:null},ql={type:"childremoved",child:null},Ln=class n extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Pi,i=new br,r=new j(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $t},normalMatrix:{value:new wt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?na.copy(e):na.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(uo,na,this.up):Vi.lookAt(na,uo,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(Vi),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),ms.child=e,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n0),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ln.DEFAULT_UP=new j(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new j,Hi=new j,Yl=new j,Gi=new j,gs=new j,vs=new j,pd=new j,$l=new j,jl=new j,Zl=new j,Jl=new Wt,Kl=new Wt,Ql=new Wt,qi=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),gi.subVectors(e,t),r.cross(gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){gi.subVectors(r,t),Hi.subVectors(i,t),Yl.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Hi),l=gi.dot(Yl),c=Hi.dot(Hi),u=Hi.dot(Yl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Jl.setScalar(0),Kl.setScalar(0),Ql.setScalar(0),Jl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,i),Ql.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Jl,s.x),o.addScaledVector(Kl,s.y),o.addScaledVector(Ql,s.z),o}static isFrontFacing(e,t,i,r){return gi.subVectors(i,t),Hi.subVectors(e,t),gi.cross(Hi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),gi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;gs.subVectors(r,i),vs.subVectors(s,i),$l.subVectors(e,i);let l=gs.dot($l),c=vs.dot($l);if(l<=0&&c<=0)return t.copy(i);jl.subVectors(e,r);let u=gs.dot(jl),h=vs.dot(jl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(gs,o);Zl.subVectors(e,s);let d=gs.dot(Zl),g=vs.dot(Zl);if(g>=0&&d<=g)return t.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(vs,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return pd.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(pd,a);let m=1/(p+v+f);return o=v*m,a=f*m,t.copy(i).addScaledVector(gs,o).addScaledVector(vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},ia={h:0,s:0,l:0};function ec(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var At=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Vt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Vt.workingColorSpace){if(e=Hg(e,1),t=Xn(t,0,1),i=Xn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ec(o,s,e+1/3),this.g=ec(o,s,e),this.b=ec(o,s,e-1/3)}return Vt.toWorkingColorSpace(this,r),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let i=mf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}copyLinearToSRGB(e){return this.r=kl(e.r),this.g=kl(e.g),this.b=kl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return Vt.fromWorkingColorSpace(Rn.copy(this),e),Math.round(Xn(Rn.r*255,0,255))*65536+Math.round(Xn(Rn.g*255,0,255))*256+Math.round(Xn(Rn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Rn.copy(this),t);let i=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ei){Vt.fromWorkingColorSpace(Rn.copy(this),e);let t=Rn.r,i=Rn.g,r=Rn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(ia);let i=Fl(pr.h,ia.h,t),r=Fl(pr.s,ia.s,t),s=Fl(pr.l,ia.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new At;At.NAMES=mf;var i0=0,Mr=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ao(),this.name="",this.type="Material",this.blending=ws,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(i.blending=this.blending),this.side!==yr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==pc&&(i.blendDst=this.blendDst),this.blendEquation!==Wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ed&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ni=class extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new j,ra=new It,En=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=td,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),r=Wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),r=Wn(r,this.array),s=Wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==td&&(e.usage=this.usage),e}};var Ua=class extends En{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends En{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var un=class extends En{constructor(e,t,i){super(new Float32Array(e),t,i)}},r0=0,oi=new $t,tc=new Ln,xs=new j,Qn=new li,ho=new li,yn=new j,Dn=class n extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?Na:Ua)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new wt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new un(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Qn.min,ho.min),Qn.expandByPoint(yn),yn.addVectors(Qn.max,ho.max),Qn.expandByPoint(yn)):(Qn.expandByPoint(ho.min),Qn.expandByPoint(ho.max))}Qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(e,c),yn.add(xs)),r=Math.max(r,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<i.count;N++)a[N]=new j,l[N]=new j;let c=new j,u=new j,h=new j,f=new It,d=new It,g=new It,v=new j,p=new j;function m(N,X,_){c.fromBufferAttribute(i,N),u.fromBufferAttribute(i,X),h.fromBufferAttribute(i,_),f.fromBufferAttribute(s,N),d.fromBufferAttribute(s,X),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let M=1/(d.x*g.y-g.x*d.y);isFinite(M)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(M),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(M),a[N].add(v),a[X].add(v),a[_].add(v),l[N].add(p),l[X].add(p),l[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,X=w.length;N<X;++N){let _=w[N],M=_.start,Y=_.count;for(let P=M,L=M+Y;P<L;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new j,E=new j,U=new j,D=new j;function R(N){U.fromBufferAttribute(r,N),D.copy(U);let X=a[N];b.copy(X),b.sub(U.multiplyScalar(U.dot(X))).normalize(),E.crossVectors(D,X);let M=E.dot(l[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,M)}for(let N=0,X=w.length;N<X;++N){let _=w[N],M=_.start,Y=_.count;for(let P=M,L=M+Y;P<L;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new j,s=new j,o=new j,a=new j,l=new j,c=new j,u=new j,h=new j;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new En(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new $t,Br=new xo,sa=new Ls,gd=new j,oa=new j,aa=new j,la=new j,nc=new j,ca=new j,vd=new j,ua=new j,Ht=class extends Ln{constructor(e=new Dn,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(nc.fromBufferAttribute(h,e),o?ca.addScaledVector(nc,u):ca.addScaledVector(nc.sub(t),u))}t.add(ca)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(sa.containsPoint(Br.origin)===!1&&(Br.intersectSphere(sa,gd)===null||Br.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(s).invert(),Br.copy(e.ray).applyMatrix4(md),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let E=w,U=b;E<U;E+=3){let D=a.getX(E),R=a.getX(E+1),N=a.getX(E+2);r=ha(this,m,e,i,c,u,h,D,R,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let w=a.getX(p),b=a.getX(p+1),E=a.getX(p+2);r=ha(this,o,e,i,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],w=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=w,U=b;E<U;E+=3){let D=E,R=E+1,N=E+2;r=ha(this,m,e,i,c,u,h,D,R,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let w=p,b=p+1,E=p+2;r=ha(this,o,e,i,c,u,h,w,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function s0(n,e,t,i,r,s,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===yr,a),l===null)return null;ua.copy(a),ua.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:n}}function ha(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,oa),n.getVertexPosition(l,aa),n.getVertexPosition(c,la);let u=s0(n,e,t,i,oa,aa,la,vd);if(u){let h=new j;qi.getBarycoord(vd,oa,aa,la,h),r&&(u.uv=qi.getInterpolatedAttribute(r,a,l,c,h,new It)),s&&(u.uv1=qi.getInterpolatedAttribute(s,a,l,c,h,new It)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,l,c,h,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new j,materialIndex:0};qi.getNormal(oa,aa,la,f.normal),u.face=f,u.barycoord=h}return u}var $r=class n extends Dn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(h,2));function g(v,p,m,w,b,E,U,D,R,N,X){let _=E/R,M=U/N,Y=E/2,P=U/2,L=D/2,k=R+1,B=N+1,re=0,ee=0,ve=new j;for(let ge=0;ge<B;ge++){let Te=ge*M-P;for(let $=0;$<k;$++){let J=$*_-Y;ve[v]=J*w,ve[p]=Te*b,ve[m]=L,c.push(ve.x,ve.y,ve.z),ve[v]=0,ve[p]=0,ve[m]=D>0?1:-1,u.push(ve.x,ve.y,ve.z),h.push($/R),h.push(1-ge/N),re+=1}}for(let ge=0;ge<N;ge++)for(let Te=0;Te<R;Te++){let $=f+Te+k*ge,J=f+Te+k*(ge+1),H=f+(Te+1)+k*(ge+1),q=f+(Te+1)+k*ge;l.push($,J,q),l.push(J,H,q),ee+=6}a.addGroup(d,ee,X),d+=ee,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let r in i)e[r]=i[r]}return e}function o0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var a0={clone:Ds,merge:kn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Fa=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mr=new j,xd=new It,yd=new It,qn=class extends Fa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,xd,yd),t.subVectors(yd,xd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,_s=1,iu=class extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qn(ys,_s,e,t);r.layers=this.layers,this.add(r);let s=new qn(ys,_s,e,t);s.layers=this.layers,this.add(s);let o=new qn(ys,_s,e,t);o.layers=this.layers,this.add(o);let a=new qn(ys,_s,e,t);a.layers=this.layers,this.add(a);let l=new qn(ys,_s,e,t);l.layers=this.layers,this.add(l);let c=new qn(ys,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oa=class extends ti{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Cs,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends Ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Oa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $r(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:vr});s.uniforms.tEquirect.value=t;let o=new Ht(r,s),a=t.minFilter;return t.minFilter===qr&&(t.minFilter=vi),new iu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ic=new j,u0=new j,h0=new wt,Xi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ic.subVectors(i,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ic),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h0.getNormalMatrix(e),r=this.coplanarPoint(ic).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new Ls,da=new j,_o=class{constructor(e=new Xi,t=new Xi,i=new Xi,r=new Xi,s=new Xi,o=new Xi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],v=r[10],p=r[11],m=r[12],w=r[13],b=r[14],E=r[15];if(i[0].setComponents(l-s,f-c,p-d,E-m).normalize(),i[1].setComponents(l+s,f+c,p+d,E+m).normalize(),i[2].setComponents(l+o,f+u,p+g,E+w).normalize(),i[3].setComponents(l-o,f-u,p-g,E-w).normalize(),i[4].setComponents(l-a,f-h,p-v,E-b).normalize(),t===ji)i[5].setComponents(l+a,f+h,p+v,E+b).normalize();else if(t===Pa)i[5].setComponents(a,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){return zr.center.set(0,0,0),zr.radius=.7071067811865476,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(da.x=r.normal.x>0?e.max.x:e.min.x,da.y=r.normal.y>0?e.max.y:e.min.y,da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function d0(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Us=class n extends Dn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let w=m*f-o;for(let b=0;b<c;b++){let E=b*h-s;g.push(E,-w,0),v.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let b=w+c*m,E=w+c*(m+1),U=w+1+c*(m+1),D=w+1+c*m;d.push(b,E,D),d.push(E,U,D)}this.setIndex(d),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`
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
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ev=`#ifdef USE_GRADIENTMAP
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
}`,tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rv=`uniform bool receiveShadow;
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
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uv=`PhysicalMaterial material;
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
#endif`,hv=`struct PhysicalMaterial {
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
}`,dv=`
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mv=`#if defined( USE_POINTS_UV )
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
#endif`,wv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Av=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`#ifdef USE_MORPHTARGETS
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
#endif`,Rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,Fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qv=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,kx=`#define TOON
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
}`,Bx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Gx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:v0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:b0,batching_vertex:M0,begin_vertex:w0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:T0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:k0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:V0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:sv,envmap_vertex:j0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:K0,fog_pars_fragment:Q0,gradientmap_pars_fragment:ev,lightmap_pars_fragment:tv,lights_lambert_fragment:nv,lights_lambert_pars_fragment:iv,lights_pars_begin:rv,lights_toon_fragment:ov,lights_toon_pars_fragment:av,lights_phong_fragment:lv,lights_phong_pars_fragment:cv,lights_physical_fragment:uv,lights_physical_pars_fragment:hv,lights_fragment_begin:dv,lights_fragment_maps:fv,lights_fragment_end:pv,logdepthbuf_fragment:mv,logdepthbuf_pars_fragment:gv,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:xv,map_fragment:yv,map_pars_fragment:_v,map_particle_fragment:bv,map_particle_pars_fragment:Mv,metalnessmap_fragment:wv,metalnessmap_pars_fragment:Sv,morphinstance_vertex:Ev,morphcolor_vertex:Av,morphnormal_vertex:Tv,morphtarget_pars_vertex:Cv,morphtarget_vertex:Rv,normal_fragment_begin:Pv,normal_fragment_maps:Iv,normal_pars_fragment:Lv,normal_pars_vertex:Dv,normal_vertex:Uv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:Fv,clearcoat_normal_fragment_maps:Ov,clearcoat_pars_fragment:kv,iridescence_pars_fragment:Bv,opaque_fragment:zv,packing:Vv,premultiplied_alpha_fragment:Hv,project_vertex:Gv,dithering_fragment:Wv,dithering_pars_fragment:Xv,roughnessmap_fragment:qv,roughnessmap_pars_fragment:Yv,shadowmap_pars_fragment:$v,shadowmap_pars_vertex:jv,shadowmap_vertex:Zv,shadowmask_pars_fragment:Jv,skinbase_vertex:Kv,skinning_pars_vertex:Qv,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:rx,tonemapping_pars_fragment:sx,transmission_fragment:ox,transmission_pars_fragment:ax,uv_pars_fragment:lx,uv_pars_vertex:cx,uv_vertex:ux,worldpos_vertex:hx,background_vert:dx,background_frag:fx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:vx,depth_vert:xx,depth_frag:yx,distanceRGBA_vert:_x,distanceRGBA_frag:bx,equirect_vert:Mx,equirect_frag:wx,linedashed_vert:Sx,linedashed_frag:Ex,meshbasic_vert:Ax,meshbasic_frag:Tx,meshlambert_vert:Cx,meshlambert_frag:Rx,meshmatcap_vert:Px,meshmatcap_frag:Ix,meshnormal_vert:Lx,meshnormal_frag:Dx,meshphong_vert:Ux,meshphong_frag:Nx,meshphysical_vert:Fx,meshphysical_frag:Ox,meshtoon_vert:kx,meshtoon_frag:Bx,points_vert:zx,points_frag:Vx,shadow_vert:Hx,shadow_frag:Gx,sprite_vert:Wx,sprite_frag:Xx},We={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Ci={basic:{uniforms:kn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:kn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new At(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:kn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:kn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:kn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new At(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:kn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:kn([We.points,We.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:kn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:kn([We.common,We.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:kn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:kn([We.sprite,We.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:kn([We.common,We.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:kn([We.lights,We.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Ci.physical={uniforms:kn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var fa={r:0,b:0,g:0},Vr=new Pi,qx=new $t;function Yx(n,e,t,i,r,s,o){let a=new At(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function v(w){let b=!1,E=g(w);E===null?m(a,l):E&&E.isColor&&(m(E,1),b=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,b){let E=g(b);E&&(E.isCubeTexture||E.mapping===$a)?(u===void 0&&(u=new Ht(new $r(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Ds(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Vr.copy(b.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(Vr)),u.material.toneMapped=Vt.getTransfer(E.colorSpace)!==Zt,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ht(new Us(2,2),new Ii({name:"BackgroundMaterial",uniforms:Ds(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(E.colorSpace)!==Zt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,b){w.getRGB(fa,gf(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:v,addToRenderList:p}}function $x(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(_,M,Y,P,L){let k=!1,B=h(P,Y,M);s!==B&&(s=B,c(s.object)),k=d(_,P,Y,L),k&&g(_,P,Y,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,E(_,M,Y,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,M,Y){let P=Y.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let k=L[M.id];k===void 0&&(k={},L[M.id]=k);let B=k[P];return B===void 0&&(B=f(l()),k[P]=B),B}function f(_){let M=[],Y=[],P=[];for(let L=0;L<t;L++)M[L]=0,Y[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:Y,attributeDivisors:P,object:_,attributes:{},index:null}}function d(_,M,Y,P){let L=s.attributes,k=M.attributes,B=0,re=Y.getAttributes();for(let ee in re)if(re[ee].location>=0){let ge=L[ee],Te=k[ee];if(Te===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),ge===void 0||ge.attribute!==Te||Te&&ge.data!==Te.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function g(_,M,Y,P){let L={},k=M.attributes,B=0,re=Y.getAttributes();for(let ee in re)if(re[ee].location>=0){let ge=k[ee];ge===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor));let Te={};Te.attribute=ge,ge&&ge.data&&(Te.data=ge.data),L[ee]=Te,B++}s.attributes=L,s.attributesNum=B,s.index=P}function v(){let _=s.newAttributes;for(let M=0,Y=_.length;M<Y;M++)_[M]=0}function p(_){m(_,0)}function m(_,M){let Y=s.newAttributes,P=s.enabledAttributes,L=s.attributeDivisors;Y[_]=1,P[_]===0&&(n.enableVertexAttribArray(_),P[_]=1),L[_]!==M&&(n.vertexAttribDivisor(_,M),L[_]=M)}function w(){let _=s.newAttributes,M=s.enabledAttributes;for(let Y=0,P=M.length;Y<P;Y++)M[Y]!==_[Y]&&(n.disableVertexAttribArray(Y),M[Y]=0)}function b(_,M,Y,P,L,k,B){B===!0?n.vertexAttribIPointer(_,M,Y,L,k):n.vertexAttribPointer(_,M,Y,P,L,k)}function E(_,M,Y,P){v();let L=P.attributes,k=Y.getAttributes(),B=M.defaultAttributeValues;for(let re in k){let ee=k[re];if(ee.location>=0){let ve=L[re];if(ve===void 0&&(re==="instanceMatrix"&&_.instanceMatrix&&(ve=_.instanceMatrix),re==="instanceColor"&&_.instanceColor&&(ve=_.instanceColor)),ve!==void 0){let ge=ve.normalized,Te=ve.itemSize,$=e.get(ve);if($===void 0)continue;let J=$.buffer,H=$.type,q=$.bytesPerElement,se=H===n.INT||H===n.UNSIGNED_INT||ve.gpuType===Iu;if(ve.isInterleavedBufferAttribute){let ce=ve.data,Se=ce.stride,Re=ve.offset;if(ce.isInstancedInterleavedBuffer){for(let be=0;be<ee.locationSize;be++)m(ee.location+be,ce.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let be=0;be<ee.locationSize;be++)p(ee.location+be);n.bindBuffer(n.ARRAY_BUFFER,J);for(let be=0;be<ee.locationSize;be++)b(ee.location+be,Te/ee.locationSize,H,ge,Se*q,(Re+Te/ee.locationSize*be)*q,se)}else{if(ve.isInstancedBufferAttribute){for(let ce=0;ce<ee.locationSize;ce++)m(ee.location+ce,ve.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ce=0;ce<ee.locationSize;ce++)p(ee.location+ce);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ce=0;ce<ee.locationSize;ce++)b(ee.location+ce,Te/ee.locationSize,H,ge,Te*q,Te/ee.locationSize*ce*q,se)}}else if(B!==void 0){let ge=B[re];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(ee.location,ge);break;case 3:n.vertexAttrib3fv(ee.location,ge);break;case 4:n.vertexAttrib4fv(ee.location,ge);break;default:n.vertexAttrib1fv(ee.location,ge)}}}}w()}function U(){N();for(let _ in i){let M=i[_];for(let Y in M){let P=M[Y];for(let L in P)u(P[L].object),delete P[L];delete M[Y]}delete i[_]}}function D(_){if(i[_.id]===void 0)return;let M=i[_.id];for(let Y in M){let P=M[Y];for(let L in P)u(P[L].object),delete P[L];delete M[Y]}delete i[_.id]}function R(_){for(let M in i){let Y=i[M];if(Y[_.id]===void 0)continue;let P=Y[_.id];for(let L in P)u(P[L].object),delete P[L];delete Y[_.id]}}function N(){X(),o=!0,s!==r&&(s=r,c(s.object))}function X(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:X,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function jx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v];for(let v=0;v<f.length;v++)t.update(g,i,f[v])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==xi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let N=R===Eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Zi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==$i&&!N)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:E,vertexTextures:U,maxSamples:D}}function Jx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Xi,a=new wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let w=s?0:i,b=w*4,E=m.clippingState||null;l.value=E,E=u(g,f,b,d);for(let U=0;U!==b;++U)E[U]=t[U];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,E=d;b!==v;++b,E+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Kx(n){let e=new WeakMap;function t(o,a){return a===Mc?o.mapping=Cs:a===wc&&(o.mapping=Rs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mc||a===wc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ru(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ns=class extends Fa{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ms=4,_d=[.125,.215,.35,.446,.526,.582],Xr=20,rc=new Ns,bd=new At,sc=null,oc=0,ac=0,lc=!1,Gr=(1+Math.sqrt(5))/2,bs=1/Gr,Md=[new j(-Gr,bs,0),new j(Gr,bs,0),new j(-bs,0,Gr),new j(bs,0,Gr),new j(0,Gr,-bs),new j(0,Gr,bs),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){sc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sc,oc,ac),this._renderer.xr.enabled=lc,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Eo,format:xi,colorSpace:wr,depthBuffer:!1},r=wd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qx(s)),this._blurMaterial=ey(s,e,t)}return r}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,rc)}_sceneToCubeUV(e,t,i,r){let a=new qn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(bd),u.toneMapping=xr,u.autoClear=!1;let d=new ni({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new Ht(new $r,d),v=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,v=!0):(d.color.copy(bd),v=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;pa(r,w*b,m>2?b:0,b,b),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Cs||e.mapping===Rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;pa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,rc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Md[(r-s-1)%Md.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ht(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Xr-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):Xr;p>Xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xr}`);let m=[],w=0;for(let R=0;R<Xr;++R){let N=R/v,X=Math.exp(-N*N/2);m.push(X),R===0?w+=X:R<p&&(w+=2*X)}for(let R=0;R<m.length;R++)m[R]=m[R]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let E=this._sizeLods[r],U=3*E*(r>b-Ms?r-b+Ms:0),D=4*(this._cubeSize-E);pa(t,U,D,3*E,2*E),l.setRenderTarget(t),l.render(h,rc)}};function Qx(n){let e=[],t=[],i=[],r=n,s=n-Ms+1+_d.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ms?l=_d[o-n+Ms-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,p=2,m=1,w=new Float32Array(v*g*d),b=new Float32Array(p*g*d),E=new Float32Array(m*g*d);for(let D=0;D<d;D++){let R=D%3*2/3-1,N=D>2?0:-1,X=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];w.set(X,v*g*D),b.set(f,p*g*D);let _=[D,D,D,D,D,D];E.set(_,m*g*D)}let U=new Dn;U.setAttribute("position",new En(w,v)),U.setAttribute("uv",new En(b,p)),U.setAttribute("faceIndex",new En(E,m)),e.push(U),r>Ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function wd(n,e,t){let i=new Ji(n,e,t);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ey(n,e,t){let i=new Float32Array(Xr),r=new j(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ku(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Sd(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Ed(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function ku(){return`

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
	`}function ty(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Mc||l===wc,u=l===Cs||l===Rs;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Fs(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Fs(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ny(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ea("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function iy(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let v=d[g];for(let p=0,m=v.length;p<m;p++)e.update(v[p],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let b=0,E=w.length;b<E;b+=3){let U=w[b+0],D=w[b+1],R=w[b+2];f.push(U,D,D,R,R,U)}}else if(g!==void 0){let w=g.array;v=g.version;for(let b=0,E=w.length/3-1;b<E;b+=3){let U=b+0,D=b+1,R=b+2;f.push(U,D,D,R,R,U)}}else return;let p=new(pf(f)?Na:Ua)(f,1);p.version=v;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ry(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function h(f,d,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let m=0;for(let w=0;w<g;w++)m+=d[w];for(let w=0;w<v.length;w++)t.update(m,i,v[w])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function oy(n,e,t){let i=new WeakMap,r=new Wt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let X=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let E=a.attributes.position.count*b,U=1;E>e.maxTextureSize&&(U=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let D=new Float32Array(E*U*4*h),R=new Da(D,E,U,h);R.type=$i,R.needsUpdate=!0;let N=b*4;for(let _=0;_<h;_++){let M=p[_],Y=m[_],P=w[_],L=E*U*4*_;for(let k=0;k<M.count;k++){let B=k*N;d===!0&&(r.fromBufferAttribute(M,k),D[L+B+0]=r.x,D[L+B+1]=r.y,D[L+B+2]=r.z,D[L+B+3]=0),g===!0&&(r.fromBufferAttribute(Y,k),D[L+B+4]=r.x,D[L+B+5]=r.y,D[L+B+6]=r.z,D[L+B+7]=0),v===!0&&(r.fromBufferAttribute(P,k),D[L+B+8]=r.x,D[L+B+9]=r.y,D[L+B+10]=r.z,D[L+B+11]=P.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new It(E,U)},i.set(a,f),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function ay(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ka=class extends ti{constructor(e,t,i,r,s,o,a,l,c,u=Ss){if(u!==Ss&&u!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ss&&(i=Yr),i===void 0&&u===Is&&(i=Ps),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xf=new ti,Ad=new ka(1,1),yf=new Da,_f=new nu,bf=new Oa,Td=[],Cd=[],Rd=new Float32Array(16),Pd=new Float32Array(9),Id=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Za(n,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Id.set(i),n.uniformMatrix2fv(this.addr,!1,Id),vn(t,i)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),vn(t,i)}}function py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),vn(t,i)}}function my(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function wy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ad.compareFunction=ff,s=Ad):s=xf,t.setTexture2D(e||s,r)}function Sy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_f,r)}function Ey(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bf,r)}function Ay(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yf,r)}function Ty(n){switch(n){case 5126:return ly;case 35664:return cy;case 35665:return uy;case 35666:return hy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return vy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return _y;case 36295:return by;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(n,e){n.uniform1fv(this.addr,e)}function Ry(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function Py(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function Iy(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function Ly(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Dy(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Uy(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ny(n,e){n.uniform1iv(this.addr,e)}function Fy(n,e){n.uniform2iv(this.addr,e)}function Oy(n,e){n.uniform3iv(this.addr,e)}function ky(n,e){n.uniform4iv(this.addr,e)}function By(n,e){n.uniform1uiv(this.addr,e)}function zy(n,e){n.uniform2uiv(this.addr,e)}function Vy(n,e){n.uniform3uiv(this.addr,e)}function Hy(n,e){n.uniform4uiv(this.addr,e)}function Gy(n,e,t){let i=this.cache,r=e.length,s=Za(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||xf,s[o])}function Wy(n,e,t){let i=this.cache,r=e.length,s=Za(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_f,s[o])}function Xy(n,e,t){let i=this.cache,r=e.length,s=Za(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bf,s[o])}function qy(n,e,t){let i=this.cache,r=e.length,s=Za(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yf,s[o])}function Yy(n){switch(n){case 5126:return Cy;case 35664:return Ry;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Uy;case 5124:case 35670:return Ny;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return ky;case 5125:return By;case 36294:return zy;case 36295:return Vy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ty(t.type)}},ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yy(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Ld(n,e){n.seq.push(e),n.map[e.id]=e}function $y(n,e,t){let i=n.name,r=i.length;for(cc.lastIndex=0;;){let s=cc.exec(i),o=cc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ld(t,c===void 0?new su(a,n,e):new ou(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new au(a),Ld(t,h)),t=h}}}var As=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);$y(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Dd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jy=37297,Zy=0;function Jy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Ky(n){let e=Vt.getPrimaries(Vt.workingColorSpace),t=Vt.getPrimaries(n),i;switch(e===t?i="":e===Ra&&t===Ca?i="LinearDisplayP3ToLinearSRGB":e===Ca&&t===Ra&&(i="LinearSRGBToLinearDisplayP3"),n){case wr:case ja:return[i,"LinearTransferOETF"];case ei:case Ou:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Jy(n.getShaderSource(e),o)}else return r}function Qy(n,e){let t=Ky(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function e_(n,e){let t;switch(e){case Eg:t="Linear";break;case Ag:t="Reinhard";break;case Tg:t="Cineon";break;case Pu:t="ACESFilmic";break;case Rg:t="AgX";break;case Pg:t="Neutral";break;case Cg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ma=new j;function t_(){Vt.getLuminanceCoefficients(ma);let n=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function i_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function r_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function mo(n){return n!==""}function Nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(n){return n.replace(s_,a_)}var o_=new Map;function a_(n,e){let t=Mt[e];if(t===void 0){let i=o_.get(e);if(i!==void 0)t=Mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lu(t)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(n){return n.replace(l_,c_)}function c_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function u_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function h_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Rs:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rs&&(e="ENVMAP_MODE_REFRACTION"),e}function f_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qd:e="ENVMAP_BLENDING_MULTIPLY";break;case wg:e="ENVMAP_BLENDING_MIX";break;case Sg:e="ENVMAP_BLENDING_ADD";break}return e}function p_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function m_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=u_(t),c=h_(t),u=d_(t),h=f_(t),f=p_(t),d=n_(t),g=i_(s),v=r.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(p=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xr?"#define TONE_MAPPING":"",t.toneMapping!==xr?Mt.tonemapping_pars_fragment:"",t.toneMapping!==xr?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),o=lu(o),o=Nd(o,t),o=Fd(o,t),a=lu(a),a=Nd(a,t),a=Fd(a,t),o=Od(o),a=Od(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=w+p+o,E=w+m+a,U=Dd(r,r.VERTEX_SHADER,b),D=Dd(r,r.FRAGMENT_SHADER,E);r.attachShader(v,U),r.attachShader(v,D),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(M){if(n.debug.checkShaderErrors){let Y=r.getProgramInfoLog(v).trim(),P=r.getShaderInfoLog(U).trim(),L=r.getShaderInfoLog(D).trim(),k=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,U,D);else{let re=Ud(r,U,"vertex"),ee=Ud(r,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+Y+`
`+re+`
`+ee)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(P===""||L==="")&&(B=!1);B&&(M.diagnostics={runnable:k,programLog:Y,vertexShader:{log:P,prefix:p},fragmentShader:{log:L,prefix:m}})}r.deleteShader(U),r.deleteShader(D),N=new As(r,v),X=r_(r,v)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let X;this.getAttributes=function(){return X===void 0&&R(this),X};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,jy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=D,this}var g_=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uu(e),t.set(e,i)),i}},uu=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};function v_(n,e,t,i,r,s,o){let a=new yo,l=new cu,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,Y,P,L){let k=P.fog,B=L.geometry,re=_.isMeshStandardMaterial?P.environment:null,ee=(_.isMeshStandardMaterial?t:e).get(_.envMap||re),ve=ee&&ee.mapping===$a?ee.image.height:null,ge=v[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let Te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=Te!==void 0?Te.length:0,J=0;B.morphAttributes.position!==void 0&&(J=1),B.morphAttributes.normal!==void 0&&(J=2),B.morphAttributes.color!==void 0&&(J=3);let H,q,se,ce;if(ge){let Dt=Ci[ge];H=Dt.vertexShader,q=Dt.fragmentShader}else H=_.vertexShader,q=_.fragmentShader,l.update(_),se=l.getVertexShaderID(_),ce=l.getFragmentShaderID(_);let Se=n.getRenderTarget(),Re=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,De=!!_.map,Fe=!!_.matcap,z=!!ee,bt=!!_.aoMap,gt=!!_.lightMap,dt=!!_.bumpMap,_e=!!_.normalMap,Xe=!!_.displacementMap,Ce=!!_.emissiveMap,T=!!_.metalnessMap,S=!!_.roughnessMap,ie=_.anisotropy>0,he=_.clearcoat>0,ye=_.dispersion>0,pe=_.iridescence>0,Oe=_.sheen>0,Ue=_.transmission>0,Be=ie&&!!_.anisotropyMap,at=he&&!!_.clearcoatMap,we=he&&!!_.clearcoatNormalMap,He=he&&!!_.clearcoatRoughnessMap,st=pe&&!!_.iridescenceMap,je=pe&&!!_.iridescenceThicknessMap,Ie=Oe&&!!_.sheenColorMap,ht=Oe&&!!_.sheenRoughnessMap,Ge=!!_.specularMap,St=!!_.specularColorMap,G=!!_.specularIntensityMap,qe=Ue&&!!_.transmissionMap,ae=Ue&&!!_.thicknessMap,xe=!!_.gradientMap,ue=!!_.alphaMap,me=_.alphaTest>0,Ve=!!_.alphaHash,ct=!!_.extensions,xt=xr;_.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(xt=n.toneMapping);let Ke={shaderID:ge,shaderType:_.type,shaderName:_.name,vertexShader:H,fragmentShader:q,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:Re,instancingColor:Re&&L.instanceColor!==null,instancingMorph:Re&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:wr,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:Fe,envMap:z,envMapMode:z&&ee.mapping,envMapCubeUVHeight:ve,aoMap:bt,lightMap:gt,bumpMap:dt,normalMap:_e,displacementMap:d&&Xe,emissiveMap:Ce,normalMapObjectSpace:_e&&_.normalMapType===Ug,normalMapTangentSpace:_e&&_.normalMapType===df,metalnessMap:T,roughnessMap:S,anisotropy:ie,anisotropyMap:Be,clearcoat:he,clearcoatMap:at,clearcoatNormalMap:we,clearcoatRoughnessMap:He,dispersion:ye,iridescence:pe,iridescenceMap:st,iridescenceThicknessMap:je,sheen:Oe,sheenColorMap:Ie,sheenRoughnessMap:ht,specularMap:Ge,specularColorMap:St,specularIntensityMap:G,transmission:Ue,transmissionMap:qe,thicknessMap:ae,gradientMap:xe,opaque:_.transparent===!1&&_.blending===ws&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:me,alphaHash:Ve,combine:_.combine,mapUv:De&&p(_.map.channel),aoMapUv:bt&&p(_.aoMap.channel),lightMapUv:gt&&p(_.lightMap.channel),bumpMapUv:dt&&p(_.bumpMap.channel),normalMapUv:_e&&p(_.normalMap.channel),displacementMapUv:Xe&&p(_.displacementMap.channel),emissiveMapUv:Ce&&p(_.emissiveMap.channel),metalnessMapUv:T&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:Be&&p(_.anisotropyMap.channel),clearcoatMapUv:at&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:je&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&p(_.sheenRoughnessMap.channel),specularMapUv:Ge&&p(_.specularMap.channel),specularColorMapUv:St&&p(_.specularColorMap.channel),specularIntensityMapUv:G&&p(_.specularIntensityMap.channel),transmissionMapUv:qe&&p(_.transmissionMap.channel),thicknessMapUv:ae&&p(_.thicknessMap.channel),alphaMapUv:ue&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||ie),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(De||ue),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:J,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&Y.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&Vt.getTransfer(_.map.colorSpace)===Zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===In,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function w(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let Y in _.defines)M.push(Y),M.push(_.defines[Y]);return _.isRawShaderMaterial===!1&&(b(M,_),E(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function b(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function E(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),_.push(a.mask)}function U(_){let M=v[_.type],Y;if(M){let P=Ci[M];Y=a0.clone(P.uniforms)}else Y=_.uniforms;return Y}function D(_,M){let Y;for(let P=0,L=u.length;P<L;P++){let k=u[P];if(k.cacheKey===M){Y=k,++Y.usedTimes;break}}return Y===void 0&&(Y=new m_(n,M,_,s),u.push(Y)),Y}function R(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function N(_){l.remove(_)}function X(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:U,acquireProgram:D,releaseProgram:R,releaseShaderCache:N,programs:u,dispose:X}}function x_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,d,g,v,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),e++,m}function a(h,f,d,g,v,p){let m=o(h,f,d,g,v,p);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,f,d,g,v,p){let m=o(h,f,d,g,v,p);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||y_),i.length>1&&i.sort(f||Bd),r.length>1&&r.sort(f||Bd)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function __(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new zd,n.set(i,[o])):r>=s.length?(o=new zd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function b_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new At};break;case"SpotLight":t={position:new j,direction:new j,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new At,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new At,groundColor:new At};break;case"RectAreaLight":t={color:new At,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function M_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var w_=0;function S_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function E_(n){let e=new b_,t=M_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let r=new j,s=new $t,o=new $t;function a(c){let u=0,h=0,f=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,w=0,b=0,E=0,U=0,D=0,R=0;c.sort(S_);for(let X=0,_=c.length;X<_;X++){let M=c[X],Y=M.color,P=M.intensity,L=M.distance,k=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=Y.r*P,h+=Y.g*P,f+=Y.b*P;else if(M.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(M.sh.coefficients[B],P);R++}else if(M.isDirectionalLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let re=M.shadow,ee=t.get(M);ee.shadowIntensity=re.intensity,ee.shadowBias=re.bias,ee.shadowNormalBias=re.normalBias,ee.shadowRadius=re.radius,ee.shadowMapSize=re.mapSize,i.directionalShadow[d]=ee,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=M.shadow.matrix,w++}i.directional[d]=B,d++}else if(M.isSpotLight){let B=e.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(Y).multiplyScalar(P),B.distance=L,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,i.spot[v]=B;let re=M.shadow;if(M.map&&(i.spotLightMap[U]=M.map,U++,re.updateMatrices(M),M.castShadow&&D++),i.spotLightMatrix[v]=re.matrix,M.castShadow){let ee=t.get(M);ee.shadowIntensity=re.intensity,ee.shadowBias=re.bias,ee.shadowNormalBias=re.normalBias,ee.shadowRadius=re.radius,ee.shadowMapSize=re.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=k,E++}v++}else if(M.isRectAreaLight){let B=e.get(M);B.color.copy(Y).multiplyScalar(P),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),i.rectArea[p]=B,p++}else if(M.isPointLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){let re=M.shadow,ee=t.get(M);ee.shadowIntensity=re.intensity,ee.shadowBias=re.bias,ee.shadowNormalBias=re.normalBias,ee.shadowRadius=re.radius,ee.shadowMapSize=re.mapSize,ee.shadowCameraNear=re.camera.near,ee.shadowCameraFar=re.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=M.shadow.matrix,b++}i.point[g]=B,g++}else if(M.isHemisphereLight){let B=e.get(M);B.skyColor.copy(M.color).multiplyScalar(P),B.groundColor.copy(M.groundColor).multiplyScalar(P),i.hemi[m]=B,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let N=i.hash;(N.directionalLength!==d||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==p||N.hemiLength!==m||N.numDirectionalShadows!==w||N.numPointShadows!==b||N.numSpotShadows!==E||N.numSpotMaps!==U||N.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=E+U-D,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,N.directionalLength=d,N.pointLength=g,N.spotLength=v,N.rectAreaLength=p,N.hemiLength=m,N.numDirectionalShadows=w,N.numPointShadows=b,N.numSpotShadows=E,N.numSpotMaps=U,N.numLightProbes=R,i.version=w_++)}function l(c,u){let h=0,f=0,d=0,g=0,v=0,p=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let b=c[m];if(b.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(b.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let E=i.hemi[v];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function Vd(n){let e=new E_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function A_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Vd(n),e.set(r,[a])):s>=o.length?(a=new Vd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hu=class extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},du=class extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function R_(n,e,t){let i=new _o,r=new It,s=new It,o=new Wt,a=new hu({depthPacking:Dg}),l=new du,c={},u=t.maxTextureSize,h={[yr]:In,[In]:yr,[Pn]:Pn},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:T_,fragmentShader:C_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Dn;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kd;let m=this.type;this.render=function(D,R,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;let X=n.getRenderTarget(),_=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(vr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let P=m!==Wi&&this.type===Wi,L=m===Wi&&this.type!==Wi;for(let k=0,B=D.length;k<B;k++){let re=D[k],ee=re.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let ve=ee.getFrameExtents();if(r.multiply(ve),s.copy(ee.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ve.x),r.x=s.x*ve.x,ee.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ve.y),r.y=s.y*ve.y,ee.mapSize.y=s.y)),ee.map===null||P===!0||L===!0){let Te=this.type!==Wi?{minFilter:ai,magFilter:ai}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Ji(r.x,r.y,Te),ee.map.texture.name=re.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();let ge=ee.getViewportCount();for(let Te=0;Te<ge;Te++){let $=ee.getViewport(Te);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),Y.viewport(o),ee.updateMatrices(re,Te),i=ee.getFrustum(),E(R,N,ee.camera,re,this.type)}ee.isPointLightShadow!==!0&&this.type===Wi&&w(ee,N),ee.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(X,_,M)};function w(D,R){let N=e.update(v);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Ji(r.x,r.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(R,null,N,f,v,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(R,null,N,d,v,null)}function b(D,R,N,X){let _=null,M=N.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(M!==void 0)_=M;else if(_=N.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let Y=_.uuid,P=R.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let k=L[P];k===void 0&&(k=_.clone(),L[P]=k,R.addEventListener("dispose",U)),_=k}if(_.visible=R.visible,_.wireframe=R.wireframe,X===Wi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:h[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,N.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Y=n.properties.get(_);Y.light=N}return _}function E(D,R,N,X,_){if(D.visible===!1)return;if(D.layers.test(R.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&_===Wi)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,D.matrixWorld);let P=e.update(D),L=D.material;if(Array.isArray(L)){let k=P.groups;for(let B=0,re=k.length;B<re;B++){let ee=k[B],ve=L[ee.materialIndex];if(ve&&ve.visible){let ge=b(D,ve,X,_);D.onBeforeShadow(n,D,R,N,P,ge,ee),n.renderBufferDirect(N,null,P,ge,D,ee),D.onAfterShadow(n,D,R,N,P,ge,ee)}}}else if(L.visible){let k=b(D,L,X,_);D.onBeforeShadow(n,D,R,N,P,k,null),n.renderBufferDirect(N,null,P,k,D,null),D.onAfterShadow(n,D,R,N,P,k,null)}}let Y=D.children;for(let P=0,L=Y.length;P<L;P++)E(Y[P],R,N,X,_)}function U(D){D.target.removeEventListener("dispose",U);for(let N in c){let X=c[N],_=D.target.uuid;_ in X&&(X[_].dispose(),delete X[_])}}}var P_={[mc]:gc,[vc]:_c,[xc]:bc,[Ts]:yc,[gc]:mc,[_c]:vc,[bc]:xc,[yc]:Ts};function I_(n){function e(){let G=!1,qe=new Wt,ae=null,xe=new Wt(0,0,0,0);return{setMask:function(ue){ae!==ue&&!G&&(n.colorMask(ue,ue,ue,ue),ae=ue)},setLocked:function(ue){G=ue},setClear:function(ue,me,Ve,ct,xt){xt===!0&&(ue*=ct,me*=ct,Ve*=ct),qe.set(ue,me,Ve,ct),xe.equals(qe)===!1&&(n.clearColor(ue,me,Ve,ct),xe.copy(qe))},reset:function(){G=!1,ae=null,xe.set(-1,0,0,0)}}}function t(){let G=!1,qe=!1,ae=null,xe=null,ue=null;return{setReversed:function(me){qe=me},setTest:function(me){me?se(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(me){ae!==me&&!G&&(n.depthMask(me),ae=me)},setFunc:function(me){if(qe&&(me=P_[me]),xe!==me){switch(me){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case vc:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case xc:n.depthFunc(n.EQUAL);break;case yc:n.depthFunc(n.GEQUAL);break;case _c:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=me}},setLocked:function(me){G=me},setClear:function(me){ue!==me&&(n.clearDepth(me),ue=me)},reset:function(){G=!1,ae=null,xe=null,ue=null}}}function i(){let G=!1,qe=null,ae=null,xe=null,ue=null,me=null,Ve=null,ct=null,xt=null;return{setTest:function(Ke){G||(Ke?se(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(Ke){qe!==Ke&&!G&&(n.stencilMask(Ke),qe=Ke)},setFunc:function(Ke,Dt,Ot){(ae!==Ke||xe!==Dt||ue!==Ot)&&(n.stencilFunc(Ke,Dt,Ot),ae=Ke,xe=Dt,ue=Ot)},setOp:function(Ke,Dt,Ot){(me!==Ke||Ve!==Dt||ct!==Ot)&&(n.stencilOp(Ke,Dt,Ot),me=Ke,Ve=Dt,ct=Ot)},setLocked:function(Ke){G=Ke},setClear:function(Ke){xt!==Ke&&(n.clearStencil(Ke),xt=Ke)},reset:function(){G=!1,qe=null,ae=null,xe=null,ue=null,me=null,Ve=null,ct=null,xt=null}}}let r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,w=null,b=null,E=null,U=null,D=new At(0,0,0),R=0,N=!1,X=null,_=null,M=null,Y=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(re)[1]),k=B>=1):re.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),k=B>=2);let ee=null,ve={},ge=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),$=new Wt().fromArray(ge),J=new Wt().fromArray(Te);function H(G,qe,ae,xe){let ue=new Uint8Array(4),me=n.createTexture();n.bindTexture(G,me),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<ae;Ve++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(qe,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(qe+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return me}let q={};q[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(n.DEPTH_TEST),s.setFunc(Ts),gt(!1),dt(Yh),se(n.CULL_FACE),z(vr);function se(G){c[G]!==!0&&(n.enable(G),c[G]=!0)}function ce(G){c[G]!==!1&&(n.disable(G),c[G]=!1)}function Se(G,qe){return u[G]!==qe?(n.bindFramebuffer(G,qe),u[G]=qe,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=qe),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=qe),!0):!1}function Re(G,qe){let ae=f,xe=!1;if(G){ae=h.get(qe),ae===void 0&&(ae=[],h.set(qe,ae));let ue=G.textures;if(ae.length!==ue.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Ve=ue.length;me<Ve;me++)ae[me]=n.COLOR_ATTACHMENT0+me;ae.length=ue.length,xe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ae)}function be(G){return d!==G?(n.useProgram(G),d=G,!0):!1}let De={[Wr]:n.FUNC_ADD,[og]:n.FUNC_SUBTRACT,[ag]:n.FUNC_REVERSE_SUBTRACT};De[lg]=n.MIN,De[cg]=n.MAX;let Fe={[ug]:n.ZERO,[hg]:n.ONE,[dg]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[xg]:n.SRC_ALPHA_SATURATE,[gg]:n.DST_COLOR,[pg]:n.DST_ALPHA,[fg]:n.ONE_MINUS_SRC_COLOR,[pc]:n.ONE_MINUS_SRC_ALPHA,[vg]:n.ONE_MINUS_DST_COLOR,[mg]:n.ONE_MINUS_DST_ALPHA,[yg]:n.CONSTANT_COLOR,[_g]:n.ONE_MINUS_CONSTANT_COLOR,[bg]:n.CONSTANT_ALPHA,[Mg]:n.ONE_MINUS_CONSTANT_ALPHA};function z(G,qe,ae,xe,ue,me,Ve,ct,xt,Ke){if(G===vr){g===!0&&(ce(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),G!==sg){if(G!==v||Ke!==N){if((p!==Wr||b!==Wr)&&(n.blendEquation(n.FUNC_ADD),p=Wr,b=Wr),Ke)switch(G){case ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $h:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $h:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}m=null,w=null,E=null,U=null,D.set(0,0,0),R=0,v=G,N=Ke}return}ue=ue||qe,me=me||ae,Ve=Ve||xe,(qe!==p||ue!==b)&&(n.blendEquationSeparate(De[qe],De[ue]),p=qe,b=ue),(ae!==m||xe!==w||me!==E||Ve!==U)&&(n.blendFuncSeparate(Fe[ae],Fe[xe],Fe[me],Fe[Ve]),m=ae,w=xe,E=me,U=Ve),(ct.equals(D)===!1||xt!==R)&&(n.blendColor(ct.r,ct.g,ct.b,xt),D.copy(ct),R=xt),v=G,N=!1}function bt(G,qe){G.side===Pn?ce(n.CULL_FACE):se(n.CULL_FACE);let ae=G.side===In;qe&&(ae=!ae),gt(ae),G.blending===ws&&G.transparent===!1?z(vr):z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),r.setMask(G.colorWrite);let xe=G.stencilWrite;o.setTest(xe),xe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(G){X!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),X=G)}function dt(G){G!==ng?(se(n.CULL_FACE),G!==_&&(G===Yh?n.cullFace(n.BACK):G===ig?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),_=G}function _e(G){G!==M&&(k&&n.lineWidth(G),M=G)}function Xe(G,qe,ae){G?(se(n.POLYGON_OFFSET_FILL),(Y!==qe||P!==ae)&&(n.polygonOffset(qe,ae),Y=qe,P=ae)):ce(n.POLYGON_OFFSET_FILL)}function Ce(G){G?se(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)}function T(G){G===void 0&&(G=n.TEXTURE0+L-1),ee!==G&&(n.activeTexture(G),ee=G)}function S(G,qe,ae){ae===void 0&&(ee===null?ae=n.TEXTURE0+L-1:ae=ee);let xe=ve[ae];xe===void 0&&(xe={type:void 0,texture:void 0},ve[ae]=xe),(xe.type!==G||xe.texture!==qe)&&(ee!==ae&&(n.activeTexture(ae),ee=ae),n.bindTexture(G,qe||q[G]),xe.type=G,xe.texture=qe)}function ie(){let G=ve[ee];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Oe(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(G){$.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),$.copy(G))}function Ie(G){J.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function ht(G,qe){let ae=l.get(qe);ae===void 0&&(ae=new WeakMap,l.set(qe,ae));let xe=ae.get(G);xe===void 0&&(xe=n.getUniformBlockIndex(qe,G.name),ae.set(G,xe))}function Ge(G,qe){let xe=l.get(qe).get(G);a.get(qe)!==xe&&(n.uniformBlockBinding(qe,xe,G.__bindingPointIndex),a.set(qe,xe))}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ee=null,ve={},u={},h=new WeakMap,f=[],d=null,g=!1,v=null,p=null,m=null,w=null,b=null,E=null,U=null,D=new At(0,0,0),R=0,N=!1,X=null,_=null,M=null,Y=null,P=null,$.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:se,disable:ce,bindFramebuffer:Se,drawBuffers:Re,useProgram:be,setBlending:z,setMaterial:bt,setFlipSided:gt,setCullFace:dt,setLineWidth:_e,setPolygonOffset:Xe,setScissorTest:Ce,activeTexture:T,bindTexture:S,unbindTexture:ie,compressedTexImage2D:he,compressedTexImage3D:ye,texImage2D:He,texImage3D:st,updateUBOMapping:ht,uniformBlockBinding:Ge,texStorage2D:at,texStorage3D:we,texSubImage2D:pe,texSubImage3D:Oe,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Be,scissor:je,viewport:Ie,reset:St}}function Hd(n,e,t,i){let r=L_(i);switch(t){case sf:return n*e;case af:return n*e;case lf:return n*e*2;case cf:return n*e/r.components*r.byteLength;case Uu:return n*e/r.components*r.byteLength;case uf:return n*e*2/r.components*r.byteLength;case Nu:return n*e*2/r.components*r.byteLength;case of:return n*e*3/r.components*r.byteLength;case xi:return n*e*4/r.components*r.byteLength;case Fu:return n*e*4/r.components*r.byteLength;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Rc:return Math.max(n,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(n,8)*Math.max(e,8)/2;case Pc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sa:case Yc:case $c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hf:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L_(n){switch(n){case Zi:case tf:return{byteLength:1,components:1};case vo:case nf:case Eo:return{byteLength:2,components:1};case Lu:case Du:return{byteLength:2,components:4};case Yr:case Iu:case $i:return{byteLength:4,components:1};case rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function D_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return d?new OffscreenCanvas(T,S):Ia("canvas")}function v(T,S,ie){let he=1,ye=Ce(T);if((ye.width>ie||ye.height>ie)&&(he=ie/Math.max(ye.width,ye.height)),he<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pe=Math.floor(he*ye.width),Oe=Math.floor(he*ye.height);h===void 0&&(h=g(pe,Oe));let Ue=S?g(pe,Oe):h;return Ue.width=pe,Ue.height=Oe,Ue.getContext("2d").drawImage(T,0,0,pe,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+pe+"x"+Oe+")."),Ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),T;return T}function p(T){return T.generateMipmaps&&T.minFilter!==ai&&T.minFilter!==vi}function m(T){n.generateMipmap(T)}function w(T,S,ie,he,ye=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe=S;if(S===n.RED&&(ie===n.FLOAT&&(pe=n.R32F),ie===n.HALF_FLOAT&&(pe=n.R16F),ie===n.UNSIGNED_BYTE&&(pe=n.R8)),S===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.R8UI),ie===n.UNSIGNED_SHORT&&(pe=n.R16UI),ie===n.UNSIGNED_INT&&(pe=n.R32UI),ie===n.BYTE&&(pe=n.R8I),ie===n.SHORT&&(pe=n.R16I),ie===n.INT&&(pe=n.R32I)),S===n.RG&&(ie===n.FLOAT&&(pe=n.RG32F),ie===n.HALF_FLOAT&&(pe=n.RG16F),ie===n.UNSIGNED_BYTE&&(pe=n.RG8)),S===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.RG8UI),ie===n.UNSIGNED_SHORT&&(pe=n.RG16UI),ie===n.UNSIGNED_INT&&(pe=n.RG32UI),ie===n.BYTE&&(pe=n.RG8I),ie===n.SHORT&&(pe=n.RG16I),ie===n.INT&&(pe=n.RG32I)),S===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),ie===n.UNSIGNED_INT&&(pe=n.RGB32UI),ie===n.BYTE&&(pe=n.RGB8I),ie===n.SHORT&&(pe=n.RGB16I),ie===n.INT&&(pe=n.RGB32I)),S===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),ie===n.UNSIGNED_INT&&(pe=n.RGBA32UI),ie===n.BYTE&&(pe=n.RGBA8I),ie===n.SHORT&&(pe=n.RGBA16I),ie===n.INT&&(pe=n.RGBA32I)),S===n.RGB&&ie===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),S===n.RGBA){let Oe=ye?Ta:Vt.getTransfer(he);ie===n.FLOAT&&(pe=n.RGBA32F),ie===n.HALF_FLOAT&&(pe=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(pe=Oe===Zt?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function b(T,S){let ie;return T?S===null||S===Yr||S===Ps?ie=n.DEPTH24_STENCIL8:S===$i?ie=n.DEPTH32F_STENCIL8:S===vo&&(ie=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yr||S===Ps?ie=n.DEPTH_COMPONENT24:S===$i?ie=n.DEPTH_COMPONENT32F:S===vo&&(ie=n.DEPTH_COMPONENT16),ie}function E(T,S){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==ai&&T.minFilter!==vi?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function U(T){let S=T.target;S.removeEventListener("dispose",U),R(S),S.isVideoTexture&&u.delete(S)}function D(T){let S=T.target;S.removeEventListener("dispose",D),X(S)}function R(T){let S=i.get(T);if(S.__webglInit===void 0)return;let ie=T.source,he=f.get(ie);if(he){let ye=he[S.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&N(T),Object.keys(he).length===0&&f.delete(ie)}i.remove(T)}function N(T){let S=i.get(T);n.deleteTexture(S.__webglTexture);let ie=T.source,he=f.get(ie);delete he[S.__cacheKey],o.memory.textures--}function X(T){let S=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(S.__webglFramebuffer[he]))for(let ye=0;ye<S.__webglFramebuffer[he].length;ye++)n.deleteFramebuffer(S.__webglFramebuffer[he][ye]);else n.deleteFramebuffer(S.__webglFramebuffer[he]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[he])}else{if(Array.isArray(S.__webglFramebuffer))for(let he=0;he<S.__webglFramebuffer.length;he++)n.deleteFramebuffer(S.__webglFramebuffer[he]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let he=0;he<S.__webglColorRenderbuffer.length;he++)S.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[he]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=T.textures;for(let he=0,ye=ie.length;he<ye;he++){let pe=i.get(ie[he]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(ie[he])}i.remove(T)}let _=0;function M(){_=0}function Y(){let T=_;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),_+=1,T}function P(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function L(T,S){let ie=i.get(T);if(T.isVideoTexture&&_e(T),T.isRenderTargetTexture===!1&&T.version>0&&ie.__version!==T.version){let he=T.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ie,T,S);return}}t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+S)}function k(T,S){let ie=i.get(T);if(T.version>0&&ie.__version!==T.version){J(ie,T,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+S)}function B(T,S){let ie=i.get(T);if(T.version>0&&ie.__version!==T.version){J(ie,T,S);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+S)}function re(T,S){let ie=i.get(T);if(T.version>0&&ie.__version!==T.version){H(ie,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+S)}let ee={[Sc]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Ec]:n.MIRRORED_REPEAT},ve={[ai]:n.NEAREST,[Ig]:n.NEAREST_MIPMAP_NEAREST,[jo]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[Dl]:n.LINEAR_MIPMAP_NEAREST,[qr]:n.LINEAR_MIPMAP_LINEAR},ge={[Ng]:n.NEVER,[Vg]:n.ALWAYS,[Fg]:n.LESS,[ff]:n.LEQUAL,[Og]:n.EQUAL,[zg]:n.GEQUAL,[kg]:n.GREATER,[Bg]:n.NOTEQUAL};function Te(T,S){if(S.type===$i&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===vi||S.magFilter===Dl||S.magFilter===jo||S.magFilter===qr||S.minFilter===vi||S.minFilter===Dl||S.minFilter===jo||S.minFilter===qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ee[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ee[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ee[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ve[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ve[S.minFilter]),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ai||S.minFilter!==jo&&S.minFilter!==qr||S.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function $(T,S){let ie=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",U));let he=S.source,ye=f.get(he);ye===void 0&&(ye={},f.set(he,ye));let pe=P(S);if(pe!==T.__cacheKey){ye[pe]===void 0&&(ye[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),ye[pe].usedTimes++;let Oe=ye[T.__cacheKey];Oe!==void 0&&(ye[T.__cacheKey].usedTimes--,Oe.usedTimes===0&&N(S)),T.__cacheKey=pe,T.__webglTexture=ye[pe].texture}return ie}function J(T,S,ie){let he=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(he=n.TEXTURE_3D);let ye=$(T,S),pe=S.source;t.bindTexture(he,T.__webglTexture,n.TEXTURE0+ie);let Oe=i.get(pe);if(pe.version!==Oe.__version||ye===!0){t.activeTexture(n.TEXTURE0+ie);let Ue=Vt.getPrimaries(Vt.workingColorSpace),Be=S.colorSpace===gr?null:Vt.getPrimaries(S.colorSpace),at=S.colorSpace===gr||Ue===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let we=v(S.image,!1,r.maxTextureSize);we=Xe(S,we);let He=s.convert(S.format,S.colorSpace),st=s.convert(S.type),je=w(S.internalFormat,He,st,S.colorSpace,S.isVideoTexture);Te(he,S);let Ie,ht=S.mipmaps,Ge=S.isVideoTexture!==!0,St=Oe.__version===void 0||ye===!0,G=pe.dataReady,qe=E(S,we);if(S.isDepthTexture)je=b(S.format===Is,S.type),St&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,je,we.width,we.height):t.texImage2D(n.TEXTURE_2D,0,je,we.width,we.height,0,He,st,null));else if(S.isDataTexture)if(ht.length>0){Ge&&St&&t.texStorage2D(n.TEXTURE_2D,qe,je,ht[0].width,ht[0].height);for(let ae=0,xe=ht.length;ae<xe;ae++)Ie=ht[ae],Ge?G&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ie.width,Ie.height,He,st,Ie.data):t.texImage2D(n.TEXTURE_2D,ae,je,Ie.width,Ie.height,0,He,st,Ie.data);S.generateMipmaps=!1}else Ge?(St&&t.texStorage2D(n.TEXTURE_2D,qe,je,we.width,we.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we.width,we.height,He,st,we.data)):t.texImage2D(n.TEXTURE_2D,0,je,we.width,we.height,0,He,st,we.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,je,ht[0].width,ht[0].height,we.depth);for(let ae=0,xe=ht.length;ae<xe;ae++)if(Ie=ht[ae],S.format!==xi)if(He!==null)if(Ge){if(G)if(S.layerUpdates.size>0){let ue=Hd(Ie.width,Ie.height,S.format,S.type);for(let me of S.layerUpdates){let Ve=Ie.data.subarray(me*ue/Ie.data.BYTES_PER_ELEMENT,(me+1)*ue/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,me,Ie.width,Ie.height,1,He,Ve,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ie.width,Ie.height,we.depth,He,Ie.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,je,Ie.width,Ie.height,we.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Ie.width,Ie.height,we.depth,He,st,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,je,Ie.width,Ie.height,we.depth,0,He,st,Ie.data)}else{Ge&&St&&t.texStorage2D(n.TEXTURE_2D,qe,je,ht[0].width,ht[0].height);for(let ae=0,xe=ht.length;ae<xe;ae++)Ie=ht[ae],S.format!==xi?He!==null?Ge?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Ie.width,Ie.height,He,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,je,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?G&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ie.width,Ie.height,He,st,Ie.data):t.texImage2D(n.TEXTURE_2D,ae,je,Ie.width,Ie.height,0,He,st,Ie.data)}else if(S.isDataArrayTexture)if(Ge){if(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,je,we.width,we.height,we.depth),G)if(S.layerUpdates.size>0){let ae=Hd(we.width,we.height,S.format,S.type);for(let xe of S.layerUpdates){let ue=we.data.subarray(xe*ae/we.data.BYTES_PER_ELEMENT,(xe+1)*ae/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,we.width,we.height,1,He,st,ue)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,He,st,we.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,we.width,we.height,we.depth,0,He,st,we.data);else if(S.isData3DTexture)Ge?(St&&t.texStorage3D(n.TEXTURE_3D,qe,je,we.width,we.height,we.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,He,st,we.data)):t.texImage3D(n.TEXTURE_3D,0,je,we.width,we.height,we.depth,0,He,st,we.data);else if(S.isFramebufferTexture){if(St)if(Ge)t.texStorage2D(n.TEXTURE_2D,qe,je,we.width,we.height);else{let ae=we.width,xe=we.height;for(let ue=0;ue<qe;ue++)t.texImage2D(n.TEXTURE_2D,ue,je,ae,xe,0,He,st,null),ae>>=1,xe>>=1}}else if(ht.length>0){if(Ge&&St){let ae=Ce(ht[0]);t.texStorage2D(n.TEXTURE_2D,qe,je,ae.width,ae.height)}for(let ae=0,xe=ht.length;ae<xe;ae++)Ie=ht[ae],Ge?G&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,He,st,Ie):t.texImage2D(n.TEXTURE_2D,ae,je,He,st,Ie);S.generateMipmaps=!1}else if(Ge){if(St){let ae=Ce(we);t.texStorage2D(n.TEXTURE_2D,qe,je,ae.width,ae.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,st,we)}else t.texImage2D(n.TEXTURE_2D,0,je,He,st,we);p(S)&&m(he),Oe.__version=pe.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function H(T,S,ie){if(S.image.length!==6)return;let he=$(T,S),ye=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+ie);let pe=i.get(ye);if(ye.version!==pe.__version||he===!0){t.activeTexture(n.TEXTURE0+ie);let Oe=Vt.getPrimaries(Vt.workingColorSpace),Ue=S.colorSpace===gr?null:Vt.getPrimaries(S.colorSpace),Be=S.colorSpace===gr||Oe===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let at=S.isCompressedTexture||S.image[0].isCompressedTexture,we=S.image[0]&&S.image[0].isDataTexture,He=[];for(let xe=0;xe<6;xe++)!at&&!we?He[xe]=v(S.image[xe],!0,r.maxCubemapSize):He[xe]=we?S.image[xe].image:S.image[xe],He[xe]=Xe(S,He[xe]);let st=He[0],je=s.convert(S.format,S.colorSpace),Ie=s.convert(S.type),ht=w(S.internalFormat,je,Ie,S.colorSpace),Ge=S.isVideoTexture!==!0,St=pe.__version===void 0||he===!0,G=ye.dataReady,qe=E(S,st);Te(n.TEXTURE_CUBE_MAP,S);let ae;if(at){Ge&&St&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,ht,st.width,st.height);for(let xe=0;xe<6;xe++){ae=He[xe].mipmaps;for(let ue=0;ue<ae.length;ue++){let me=ae[ue];S.format!==xi?je!==null?Ge?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue,0,0,me.width,me.height,je,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue,ht,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue,0,0,me.width,me.height,je,Ie,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue,ht,me.width,me.height,0,je,Ie,me.data)}}}else{if(ae=S.mipmaps,Ge&&St){ae.length>0&&qe++;let xe=Ce(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,ht,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){Ge?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,He[xe].width,He[xe].height,je,Ie,He[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ht,He[xe].width,He[xe].height,0,je,Ie,He[xe].data);for(let ue=0;ue<ae.length;ue++){let Ve=ae[ue].image[xe].image;Ge?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue+1,0,0,Ve.width,Ve.height,je,Ie,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue+1,ht,Ve.width,Ve.height,0,je,Ie,Ve.data)}}else{Ge?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,je,Ie,He[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ht,je,Ie,He[xe]);for(let ue=0;ue<ae.length;ue++){let me=ae[ue];Ge?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue+1,0,0,je,Ie,me.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue+1,ht,je,Ie,me.image[xe])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),pe.__version=ye.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function q(T,S,ie,he,ye,pe){let Oe=s.convert(ie.format,ie.colorSpace),Ue=s.convert(ie.type),Be=w(ie.internalFormat,Oe,Ue,ie.colorSpace);if(!i.get(S).__hasExternalTextures){let we=Math.max(1,S.width>>pe),He=Math.max(1,S.height>>pe);ye===n.TEXTURE_3D||ye===n.TEXTURE_2D_ARRAY?t.texImage3D(ye,pe,Be,we,He,S.depth,0,Oe,Ue,null):t.texImage2D(ye,pe,Be,we,He,0,Oe,Ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ye,i.get(ie).__webglTexture,0,gt(S)):(ye===n.TEXTURE_2D||ye>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ye,i.get(ie).__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(T,S,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer){let he=S.depthTexture,ye=he&&he.isDepthTexture?he.type:null,pe=b(S.stencilBuffer,ye),Oe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=gt(S);dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,pe,S.width,S.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,pe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,T)}else{let he=S.textures;for(let ye=0;ye<he.length;ye++){let pe=he[ye],Oe=s.convert(pe.format,pe.colorSpace),Ue=s.convert(pe.type),Be=w(pe.internalFormat,Oe,Ue,pe.colorSpace),at=gt(S);ie&&dt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Be,S.width,S.height):dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,Be,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Be,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);let he=i.get(S.depthTexture).__webglTexture,ye=gt(S);if(S.depthTexture.format===Ss)dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(S.depthTexture.format===Is)dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Se(T){let S=i.get(T),ie=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let he=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),he){let ye=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,he.removeEventListener("dispose",ye)};he.addEventListener("dispose",ye),S.__depthDisposeCallback=ye}S.__boundDepthTexture=he}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");ce(S.__webglFramebuffer,T)}else if(ie){S.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[he]),S.__webglDepthbuffer[he]===void 0)S.__webglDepthbuffer[he]=n.createRenderbuffer(),se(S.__webglDepthbuffer[he],T,!1);else{let ye=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),se(S.__webglDepthbuffer,T,!1);else{let he=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(T,S,ie){let he=i.get(T);S!==void 0&&q(he.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&Se(T)}function be(T){let S=T.texture,ie=i.get(T),he=i.get(S);T.addEventListener("dispose",D);let ye=T.textures,pe=T.isWebGLCubeRenderTarget===!0,Oe=ye.length>1;if(Oe||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=S.version,o.memory.textures++),pe){ie.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(S.mipmaps&&S.mipmaps.length>0){ie.__webglFramebuffer[Ue]=[];for(let Be=0;Be<S.mipmaps.length;Be++)ie.__webglFramebuffer[Ue][Be]=n.createFramebuffer()}else ie.__webglFramebuffer[Ue]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Ue=0;Ue<S.mipmaps.length;Ue++)ie.__webglFramebuffer[Ue]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let Ue=0,Be=ye.length;Ue<Be;Ue++){let at=i.get(ye[Ue]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&dt(T)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Ue=0;Ue<ye.length;Ue++){let Be=ye[Ue];ie.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[Ue]);let at=s.convert(Be.format,Be.colorSpace),we=s.convert(Be.type),He=w(Be.internalFormat,at,we,Be.colorSpace,T.isXRRenderTarget===!0),st=gt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,He,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),se(ie.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Te(n.TEXTURE_CUBE_MAP,S);for(let Ue=0;Ue<6;Ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)q(ie.__webglFramebuffer[Ue][Be],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Be);else q(ie.__webglFramebuffer[Ue],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);p(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Ue=0,Be=ye.length;Ue<Be;Ue++){let at=ye[Ue],we=i.get(at);t.bindTexture(n.TEXTURE_2D,we.__webglTexture),Te(n.TEXTURE_2D,at),q(ie.__webglFramebuffer,T,at,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,0),p(at)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ue,he.__webglTexture),Te(Ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Be=0;Be<S.mipmaps.length;Be++)q(ie.__webglFramebuffer[Be],T,S,n.COLOR_ATTACHMENT0,Ue,Be);else q(ie.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,Ue,0);p(S)&&m(Ue),t.unbindTexture()}T.depthBuffer&&Se(T)}function De(T){let S=T.textures;for(let ie=0,he=S.length;ie<he;ie++){let ye=S[ie];if(p(ye)){let pe=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Oe=i.get(ye).__webglTexture;t.bindTexture(pe,Oe),m(pe),t.unbindTexture()}}}let Fe=[],z=[];function bt(T){if(T.samples>0){if(dt(T)===!1){let S=T.textures,ie=T.width,he=T.height,ye=n.COLOR_BUFFER_BIT,pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(T),Ue=S.length>1;if(Ue)for(let Be=0;Be<S.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Be=0;Be<S.length;Be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ye|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ye|=n.STENCIL_BUFFER_BIT)),Ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Be]);let at=i.get(S[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,ie,he,0,0,ie,he,ye,n.NEAREST),l===!0&&(Fe.length=0,z.length=0,Fe.push(n.COLOR_ATTACHMENT0+Be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Fe.push(pe),z.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let Be=0;Be<S.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Be]);let at=i.get(S[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function gt(T){return Math.min(r.maxSamples,T.samples)}function dt(T){let S=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _e(T){let S=o.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function Xe(T,S){let ie=T.colorSpace,he=T.format,ye=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||ie!==wr&&ie!==gr&&(Vt.getTransfer(ie)===Zt?(he!==xi||ye!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),S}function Ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=M,this.setTexture2D=L,this.setTexture2DArray=k,this.setTexture3D=B,this.setTextureCube=re,this.rebindTextures=Re,this.setupRenderTarget=be,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=q,this.useMultisampledRTT=dt}function U_(n,e){function t(i,r=gr){let s,o=Vt.getTransfer(r);if(i===Zi)return n.UNSIGNED_BYTE;if(i===Lu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tf)return n.BYTE;if(i===nf)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===Iu)return n.INT;if(i===Yr)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===Eo)return n.HALF_FLOAT;if(i===sf)return n.ALPHA;if(i===of)return n.RGB;if(i===xi)return n.RGBA;if(i===af)return n.LUMINANCE;if(i===lf)return n.LUMINANCE_ALPHA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===Is)return n.DEPTH_STENCIL;if(i===cf)return n.RED;if(i===Uu)return n.RED_INTEGER;if(i===uf)return n.RG;if(i===Nu)return n.RG_INTEGER;if(i===Fu)return n.RGBA_INTEGER;if(i===_a||i===ba||i===Ma||i===wa)if(o===Zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===Tc||i===Cc||i===Rc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ac)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Ic||i===Lc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pc||i===Ic)return o===Zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Dc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sa||i===Yc||i===$c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sa)return o===Zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hf||i===jc||i===Zc||i===Jc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Sa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var fu=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ri=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},N_={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new ti,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ii({vertexShader:F_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends _r{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,v=new pu,p=t.getContextAttributes(),m=null,w=null,b=[],E=[],U=new It,D=null,R=new qn;R.layers.enable(1),R.viewport=new Wt;let N=new qn;N.layers.enable(2),N.viewport=new Wt;let X=[R,N],_=new fu;_.layers.enable(1),_.layers.enable(2);let M=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=b[H];return q===void 0&&(q=new go,b[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=b[H];return q===void 0&&(q=new go,b[H]=q),q.getGripSpace()},this.getHand=function(H){let q=b[H];return q===void 0&&(q=new go,b[H]=q),q.getHandSpace()};function P(H){let q=E.indexOf(H.inputSource);if(q===-1)return;let se=b[q];se!==void 0&&(se.update(H.inputSource,H.frame,c||o),se.dispatchEvent({type:H.type,data:H.inputSource}))}function L(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",k);for(let H=0;H<b.length;H++){let q=E[H];q!==null&&(E[H]=null,b[H].disconnect(q))}M=null,Y=null,v.reset(),e.setRenderTarget(m),d=null,f=null,h=null,r=null,w=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",L),r.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){let q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ji(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let q=null,se=null,ce=null;p.depth&&(ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=p.stencil?Is:Ss,se=p.stencil?Ps:Yr);let Se={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Ji(f.textureWidth,f.textureHeight,{format:xi,type:Zi,depthTexture:new ka(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(H){for(let q=0;q<H.removed.length;q++){let se=H.removed[q],ce=E.indexOf(se);ce>=0&&(E[ce]=null,b[ce].disconnect(se))}for(let q=0;q<H.added.length;q++){let se=H.added[q],ce=E.indexOf(se);if(ce===-1){for(let Re=0;Re<b.length;Re++)if(Re>=E.length){E.push(se),ce=Re;break}else if(E[Re]===null){E[Re]=se,ce=Re;break}if(ce===-1)break}let Se=b[ce];Se&&Se.connect(se)}}let B=new j,re=new j;function ee(H,q,se){B.setFromMatrixPosition(q.matrixWorld),re.setFromMatrixPosition(se.matrixWorld);let ce=B.distanceTo(re),Se=q.projectionMatrix.elements,Re=se.projectionMatrix.elements,be=Se[14]/(Se[10]-1),De=Se[14]/(Se[10]+1),Fe=(Se[9]+1)/Se[5],z=(Se[9]-1)/Se[5],bt=(Se[8]-1)/Se[0],gt=(Re[8]+1)/Re[0],dt=be*bt,_e=be*gt,Xe=ce/(-bt+gt),Ce=Xe*-bt;if(q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ce),H.translateZ(Xe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Se[10]===-1)H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let T=be+Xe,S=De+Xe,ie=dt-Ce,he=_e+(ce-Ce),ye=Fe*De/S*T,pe=z*De/S*T;H.projectionMatrix.makePerspective(ie,he,ye,pe,T,S),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ve(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let q=H.near,se=H.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(se=v.depthFar)),_.near=N.near=R.near=q,_.far=N.far=R.far=se,(M!==_.near||Y!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,Y=_.far);let ce=H.parent,Se=_.cameras;ve(_,ce);for(let Re=0;Re<Se.length;Re++)ve(Se[Re],ce);Se.length===2?ee(_,R,N):_.projectionMatrix.copy(R.projectionMatrix),ge(H,_,ce)};function ge(H,q,se){se===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(se.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Qc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Te=null;function $(H,q){if(u=q.getViewerPose(c||o),g=q,u!==null){let se=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ce=!1;se.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let Re=0;Re<se.length;Re++){let be=se[Re],De=null;if(d!==null)De=d.getViewport(be);else{let z=h.getViewSubImage(f,be);De=z.viewport,Re===0&&(e.setRenderTargetTextures(w,z.colorTexture,f.ignoreDepthValues?void 0:z.depthStencilTexture),e.setRenderTarget(w))}let Fe=X[Re];Fe===void 0&&(Fe=new qn,Fe.layers.enable(Re),Fe.viewport=new Wt,X[Re]=Fe),Fe.matrix.fromArray(be.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(be.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(De.x,De.y,De.width,De.height),Re===0&&(_.matrix.copy(Fe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(Fe)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Re=h.getDepthInformation(se[0]);Re&&Re.isValid&&Re.texture&&v.init(e,Re,r.renderState)}}for(let se=0;se<b.length;se++){let ce=E[se],Se=b[se];ce!==null&&Se!==void 0&&Se.update(ce,q,c||o)}Te&&Te(H,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let J=new vf;J.setAnimationLoop($),this.setAnimationLoop=function(H){Te=H},this.dispose=function(){}}},Hr=new Pi,k_=new $t;function B_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,gf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,w,b,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,E)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),b=w.envMap,E=w.envMapRotation;b&&(p.envMap.value=b,Hr.copy(E),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),p.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(Hr)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function z_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let E=b.program;i.uniformBlockBinding(w,E)}function c(w,b){let E=r[w.id];E===void 0&&(g(w),E=u(w),r[w.id]=E,w.addEventListener("dispose",p));let U=b.program;i.updateUBOMapping(w,U);let D=e.render.frame;s[w.id]!==D&&(f(w),s[w.id]=D)}function u(w){let b=h();w.__bindingPointIndex=b;let E=n.createBuffer(),U=w.__size,D=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,U,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,E),E}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=r[w.id],E=w.uniforms,U=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let D=0,R=E.length;D<R;D++){let N=Array.isArray(E[D])?E[D]:[E[D]];for(let X=0,_=N.length;X<_;X++){let M=N[X];if(d(M,D,X,U)===!0){let Y=M.__offset,P=Array.isArray(M.value)?M.value:[M.value],L=0;for(let k=0;k<P.length;k++){let B=P[k],re=v(B);typeof B=="number"||typeof B=="boolean"?(M.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,Y+L,M.__data)):B.isMatrix3?(M.__data[0]=B.elements[0],M.__data[1]=B.elements[1],M.__data[2]=B.elements[2],M.__data[3]=0,M.__data[4]=B.elements[3],M.__data[5]=B.elements[4],M.__data[6]=B.elements[5],M.__data[7]=0,M.__data[8]=B.elements[6],M.__data[9]=B.elements[7],M.__data[10]=B.elements[8],M.__data[11]=0):(B.toArray(M.__data,L),L+=re.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,b,E,U){let D=w.value,R=b+"_"+E;if(U[R]===void 0)return typeof D=="number"||typeof D=="boolean"?U[R]=D:U[R]=D.clone(),!0;{let N=U[R];if(typeof D=="number"||typeof D=="boolean"){if(N!==D)return U[R]=D,!0}else if(N.equals(D)===!1)return N.copy(D),!0}return!1}function g(w){let b=w.uniforms,E=0,U=16;for(let R=0,N=b.length;R<N;R++){let X=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,M=X.length;_<M;_++){let Y=X[_],P=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,k=P.length;L<k;L++){let B=P[L],re=v(B),ee=E%U,ve=ee%re.boundary,ge=ee+ve;E+=ve,ge!==0&&U-ge<re.storage&&(E+=U-ge),Y.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=re.storage}}}let D=E%U;return D>0&&(E+=U-D),w.__size=E,w.__cache={},this}function v(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function p(w){let b=w.target;b.removeEventListener("dispose",p);let E=o.indexOf(b.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Ba=class{constructor(e={}){let{canvas:t=Gg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=xr,this.toneMappingExposure=1;let b=this,E=!1,U=0,D=0,R=null,N=-1,X=null,_=new Wt,M=new Wt,Y=null,P=new At(0),L=0,k=t.width,B=t.height,re=1,ee=null,ve=null,ge=new Wt(0,0,k,B),Te=new Wt(0,0,k,B),$=!1,J=new _o,H=!1,q=!1,se=new $t,ce=new $t,Se=new j,Re=new Wt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Fe(){return R===null?re:1}let z=i;function bt(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",me,!1),z===null){let Z="webgl2";if(z=bt(Z,C),z===null)throw bt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let gt,dt,_e,Xe,Ce,T,S,ie,he,ye,pe,Oe,Ue,Be,at,we,He,st,je,Ie,ht,Ge,St,G;function qe(){gt=new ny(z),gt.init(),Ge=new U_(z,gt),dt=new Zx(z,gt,e,Ge),_e=new I_(z),dt.reverseDepthBuffer&&_e.buffers.depth.setReversed(!0),Xe=new sy(z),Ce=new x_,T=new D_(z,gt,_e,Ce,dt,Ge,Xe),S=new Kx(b),ie=new ty(b),he=new d0(z),St=new $x(z,he),ye=new iy(z,he,Xe,St),pe=new ay(z,ye,he,Xe),je=new oy(z,dt,T),we=new Jx(Ce),Oe=new v_(b,S,ie,gt,dt,St,we),Ue=new B_(b,Ce),Be=new __,at=new A_(gt),st=new Yx(b,S,ie,_e,pe,f,l),He=new R_(b,pe,dt),G=new z_(z,Xe,dt,_e),Ie=new jx(z,gt,Xe),ht=new ry(z,gt,Xe),Xe.programs=Oe.programs,b.capabilities=dt,b.extensions=gt,b.properties=Ce,b.renderLists=Be,b.shadowMap=He,b.state=_e,b.info=Xe}qe();let ae=new mu(b,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(C){C!==void 0&&(re=C,this.setSize(k,B,!1))},this.getSize=function(C){return C.set(k,B)},this.setSize=function(C,Z,oe=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,B=Z,t.width=Math.floor(C*re),t.height=Math.floor(Z*re),oe===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(k*re,B*re).floor()},this.setDrawingBufferSize=function(C,Z,oe){k=C,B=Z,re=oe,t.width=Math.floor(C*oe),t.height=Math.floor(Z*oe),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(_)},this.getViewport=function(C){return C.copy(ge)},this.setViewport=function(C,Z,oe,le){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,Z,oe,le),_e.viewport(_.copy(ge).multiplyScalar(re).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,Z,oe,le){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,Z,oe,le),_e.scissor(M.copy(Te).multiplyScalar(re).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(C){_e.setScissorTest($=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){ve=C},this.getClearColor=function(C){return C.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(C=!0,Z=!0,oe=!0){let le=0;if(C){let te=!1;if(R!==null){let Le=R.texture.format;te=Le===Fu||Le===Nu||Le===Uu}if(te){let Le=R.texture.type,$e=Le===Zi||Le===Yr||Le===vo||Le===Ps||Le===Lu||Le===Du,et=st.getClearColor(),nt=st.getClearAlpha(),ut=et.r,pt=et.g,rt=et.b;$e?(d[0]=ut,d[1]=pt,d[2]=rt,d[3]=nt,z.clearBufferuiv(z.COLOR,0,d)):(g[0]=ut,g[1]=pt,g[2]=rt,g[3]=nt,z.clearBufferiv(z.COLOR,0,g))}else le|=z.COLOR_BUFFER_BIT}Z&&(le|=z.DEPTH_BUFFER_BIT,z.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),oe&&(le|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Be.dispose(),at.dispose(),Ce.dispose(),S.dispose(),ie.dispose(),pe.dispose(),St.dispose(),G.dispose(),Oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",sn),ae.removeEventListener("sessionend",ri),bn.stop()};function xe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Xe.autoReset,Z=He.enabled,oe=He.autoUpdate,le=He.needsUpdate,te=He.type;qe(),Xe.autoReset=C,He.enabled=Z,He.autoUpdate=oe,He.needsUpdate=le,He.type=te}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ve(C){let Z=C.target;Z.removeEventListener("dispose",Ve),ct(Z)}function ct(C){xt(C),Ce.remove(C)}function xt(C){let Z=Ce.get(C).programs;Z!==void 0&&(Z.forEach(function(oe){Oe.releaseProgram(oe)}),C.isShaderMaterial&&Oe.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,oe,le,te,Le){Z===null&&(Z=be);let $e=te.isMesh&&te.matrixWorld.determinant()<0,et=pl(C,Z,oe,le,te);_e.setMaterial(le,$e);let nt=oe.index,ut=1;if(le.wireframe===!0){if(nt=ye.getWireframeAttribute(oe),nt===void 0)return;ut=2}let pt=oe.drawRange,rt=oe.attributes.position,Pt=pt.start*ut,Gt=(pt.start+pt.count)*ut;Le!==null&&(Pt=Math.max(Pt,Le.start*ut),Gt=Math.min(Gt,(Le.start+Le.count)*ut)),nt!==null?(Pt=Math.max(Pt,0),Gt=Math.min(Gt,nt.count)):rt!=null&&(Pt=Math.max(Pt,0),Gt=Math.min(Gt,rt.count));let Xt=Gt-Pt;if(Xt<0||Xt===1/0)return;St.setup(te,le,et,oe,nt);let On,Nt=Ie;if(nt!==null&&(On=he.get(nt),Nt=ht,Nt.setIndex(On)),te.isMesh)le.wireframe===!0?(_e.setLineWidth(le.wireframeLinewidth*Fe()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if(te.isLine){let Je=le.linewidth;Je===void 0&&(Je=1),_e.setLineWidth(Je*Fe()),te.isLineSegments?Nt.setMode(z.LINES):te.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else te.isPoints?Nt.setMode(z.POINTS):te.isSprite&&Nt.setMode(z.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Nt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Je=te._multiDrawStarts,pn=te._multiDrawCounts,Ut=te._multiDrawCount,Tn=nt?he.get(nt).bytesPerElement:1,rr=Ce.get(le).currentProgram.getUniforms();for(let Mn=0;Mn<Ut;Mn++)rr.setValue(z,"_gl_DrawID",Mn),Nt.render(Je[Mn]/Tn,pn[Mn])}else if(te.isInstancedMesh)Nt.renderInstances(Pt,Xt,te.count);else if(oe.isInstancedBufferGeometry){let Je=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,pn=Math.min(oe.instanceCount,Je);Nt.renderInstances(Pt,Xt,pn)}else Nt.render(Pt,Xt)};function Ke(C,Z,oe){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=In,C.needsUpdate=!0,wi(C,Z,oe),C.side=yr,C.needsUpdate=!0,wi(C,Z,oe),C.side=Pn):wi(C,Z,oe)}this.compile=function(C,Z,oe=null){oe===null&&(oe=C),p=at.get(oe),p.init(Z),w.push(p),oe.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),C!==oe&&C.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights();let le=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Le=te.material;if(Le)if(Array.isArray(Le))for(let $e=0;$e<Le.length;$e++){let et=Le[$e];Ke(et,oe,te),le.add(et)}else Ke(Le,oe,te),le.add(Le)}),w.pop(),p=null,le},this.compileAsync=function(C,Z,oe=null){let le=this.compile(C,Z,oe);return new Promise(te=>{function Le(){if(le.forEach(function($e){Ce.get($e).currentProgram.isReady()&&le.delete($e)}),le.size===0){te(C);return}setTimeout(Le,10)}gt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Dt=null;function Ot(C){Dt&&Dt(C)}function sn(){bn.stop()}function ri(){bn.start()}let bn=new vf;bn.setAnimationLoop(Ot),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(C){Dt=C,ae.setAnimationLoop(C),C===null?bn.stop():bn.start()},ae.addEventListener("sessionstart",sn),ae.addEventListener("sessionend",ri),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(Z),Z=ae.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Z,R),p=at.get(C,w.length),p.init(Z),w.push(p),ce.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(ce),q=this.localClippingEnabled,H=we.init(this.clippingPlanes,q),v=Be.get(C,m.length),v.init(),m.push(v),ae.enabled===!0&&ae.isPresenting===!0){let Le=b.xr.getDepthSensingMesh();Le!==null&&hi(Le,Z,-1/0,b.sortObjects)}hi(C,Z,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(ee,ve),De=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,De&&st.addToRenderList(v,C),this.info.render.frame++,H===!0&&we.beginShadows();let oe=p.state.shadowsArray;He.render(oe,C,Z),H===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=v.opaque,te=v.transmissive;if(p.setupLights(),Z.isArrayCamera){let Le=Z.cameras;if(te.length>0)for(let $e=0,et=Le.length;$e<et;$e++){let nt=Le[$e];fi(le,te,C,nt)}De&&st.render(C);for(let $e=0,et=Le.length;$e<et;$e++){let nt=Le[$e];di(v,C,nt,nt.viewport)}}else te.length>0&&fi(le,te,C,Z),De&&st.render(C),di(v,C,Z);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(b,C,Z),St.resetDefaultState(),N=-1,X=null,w.pop(),w.length>0?(p=w[w.length-1],H===!0&&we.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function hi(C,Z,oe,le){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){le&&Re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ce);let $e=pe.update(C),et=C.material;et.visible&&v.push(C,$e,et,oe,Re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){let $e=pe.update(C),et=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Re.copy(C.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Re.copy($e.boundingSphere.center)),Re.applyMatrix4(C.matrixWorld).applyMatrix4(ce)),Array.isArray(et)){let nt=$e.groups;for(let ut=0,pt=nt.length;ut<pt;ut++){let rt=nt[ut],Pt=et[rt.materialIndex];Pt&&Pt.visible&&v.push(C,$e,Pt,oe,Re.z,rt)}}else et.visible&&v.push(C,$e,et,oe,Re.z,null)}}let Le=C.children;for(let $e=0,et=Le.length;$e<et;$e++)hi(Le[$e],Z,oe,le)}function di(C,Z,oe,le){let te=C.opaque,Le=C.transmissive,$e=C.transparent;p.setupLightsView(oe),H===!0&&we.setGlobalState(b.clippingPlanes,oe),le&&_e.viewport(_.copy(le)),te.length>0&&fn(te,Z,oe),Le.length>0&&fn(Le,Z,oe),$e.length>0&&fn($e,Z,oe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function fi(C,Z,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[le.id]===void 0&&(p.state.transmissionRenderTarget[le.id]=new Ji(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Eo:Zi,minFilter:qr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let Le=p.state.transmissionRenderTarget[le.id],$e=le.viewport||_;Le.setSize($e.z,$e.w);let et=b.getRenderTarget();b.setRenderTarget(Le),b.getClearColor(P),L=b.getClearAlpha(),L<1&&b.setClearColor(16777215,.5),b.clear(),De&&st.render(oe);let nt=b.toneMapping;b.toneMapping=xr;let ut=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),p.setupLightsView(le),H===!0&&we.setGlobalState(b.clippingPlanes,le),fn(C,oe,le),T.updateMultisampleRenderTarget(Le),T.updateRenderTargetMipmap(Le),gt.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let rt=0,Pt=Z.length;rt<Pt;rt++){let Gt=Z[rt],Xt=Gt.object,On=Gt.geometry,Nt=Gt.material,Je=Gt.group;if(Nt.side===Pn&&Xt.layers.test(le.layers)){let pn=Nt.side;Nt.side=In,Nt.needsUpdate=!0,nr(Xt,oe,le,On,Nt,Je),Nt.side=pn,Nt.needsUpdate=!0,pt=!0}}pt===!0&&(T.updateMultisampleRenderTarget(Le),T.updateRenderTargetMipmap(Le))}b.setRenderTarget(et),b.setClearColor(P,L),ut!==void 0&&(le.viewport=ut),b.toneMapping=nt}function fn(C,Z,oe){let le=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Le=C.length;te<Le;te++){let $e=C[te],et=$e.object,nt=$e.geometry,ut=le===null?$e.material:le,pt=$e.group;et.layers.test(oe.layers)&&nr(et,Z,oe,nt,ut,pt)}}function nr(C,Z,oe,le,te,Le){C.onBeforeRender(b,Z,oe,le,te,Le),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(b,Z,oe,le,C,Le),te.transparent===!0&&te.side===Pn&&te.forceSinglePass===!1?(te.side=In,te.needsUpdate=!0,b.renderBufferDirect(oe,Z,le,te,C,Le),te.side=yr,te.needsUpdate=!0,b.renderBufferDirect(oe,Z,le,te,C,Le),te.side=Pn):b.renderBufferDirect(oe,Z,le,te,C,Le),C.onAfterRender(b,Z,oe,le,te,Le)}function wi(C,Z,oe){Z.isScene!==!0&&(Z=be);let le=Ce.get(C),te=p.state.lights,Le=p.state.shadowsArray,$e=te.state.version,et=Oe.getParameters(C,te.state,Le,Z,oe),nt=Oe.getProgramCacheKey(et),ut=le.programs;le.environment=C.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(C.isMeshStandardMaterial?ie:S).get(C.envMap||le.environment),le.envMapRotation=le.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,ut===void 0&&(C.addEventListener("dispose",Ve),ut=new Map,le.programs=ut);let pt=ut.get(nt);if(pt!==void 0){if(le.currentProgram===pt&&le.lightsStateVersion===$e)return No(C,et),pt}else et.uniforms=Oe.getUniforms(C),C.onBeforeCompile(et,b),pt=Oe.acquireProgram(et,nt),ut.set(nt,pt),le.uniforms=et.uniforms;let rt=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(rt.clippingPlanes=we.uniform),No(C,et),le.needsLights=gl(C),le.lightsStateVersion=$e,le.needsLights&&(rt.ambientLightColor.value=te.state.ambient,rt.lightProbe.value=te.state.probe,rt.directionalLights.value=te.state.directional,rt.directionalLightShadows.value=te.state.directionalShadow,rt.spotLights.value=te.state.spot,rt.spotLightShadows.value=te.state.spotShadow,rt.rectAreaLights.value=te.state.rectArea,rt.ltc_1.value=te.state.rectAreaLTC1,rt.ltc_2.value=te.state.rectAreaLTC2,rt.pointLights.value=te.state.point,rt.pointLightShadows.value=te.state.pointShadow,rt.hemisphereLights.value=te.state.hemi,rt.directionalShadowMap.value=te.state.directionalShadowMap,rt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,rt.spotShadowMap.value=te.state.spotShadowMap,rt.spotLightMatrix.value=te.state.spotLightMatrix,rt.spotLightMap.value=te.state.spotLightMap,rt.pointShadowMap.value=te.state.pointShadowMap,rt.pointShadowMatrix.value=te.state.pointShadowMatrix),le.currentProgram=pt,le.uniformsList=null,pt}function ir(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=As.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function No(C,Z){let oe=Ce.get(C);oe.outputColorSpace=Z.outputColorSpace,oe.batching=Z.batching,oe.batchingColor=Z.batchingColor,oe.instancing=Z.instancing,oe.instancingColor=Z.instancingColor,oe.instancingMorph=Z.instancingMorph,oe.skinning=Z.skinning,oe.morphTargets=Z.morphTargets,oe.morphNormals=Z.morphNormals,oe.morphColors=Z.morphColors,oe.morphTargetsCount=Z.morphTargetsCount,oe.numClippingPlanes=Z.numClippingPlanes,oe.numIntersection=Z.numClipIntersection,oe.vertexAlphas=Z.vertexAlphas,oe.vertexTangents=Z.vertexTangents,oe.toneMapping=Z.toneMapping}function pl(C,Z,oe,le,te){Z.isScene!==!0&&(Z=be),T.resetTextureUnits();let Le=Z.fog,$e=le.isMeshStandardMaterial?Z.environment:null,et=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wr,nt=(le.isMeshStandardMaterial?ie:S).get(le.envMap||$e),ut=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pt=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),rt=!!oe.morphAttributes.position,Pt=!!oe.morphAttributes.normal,Gt=!!oe.morphAttributes.color,Xt=xr;le.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xt=b.toneMapping);let On=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Nt=On!==void 0?On.length:0,Je=Ce.get(le),pn=p.state.lights;if(H===!0&&(q===!0||C!==X)){let Hn=C===X&&le.id===N;we.setState(le,C,Hn)}let Ut=!1;le.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==pn.state.version||Je.outputColorSpace!==et||te.isBatchedMesh&&Je.batching===!1||!te.isBatchedMesh&&Je.batching===!0||te.isBatchedMesh&&Je.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Je.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Je.instancing===!1||!te.isInstancedMesh&&Je.instancing===!0||te.isSkinnedMesh&&Je.skinning===!1||!te.isSkinnedMesh&&Je.skinning===!0||te.isInstancedMesh&&Je.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Je.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Je.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Je.instancingMorph===!1&&te.morphTexture!==null||Je.envMap!==nt||le.fog===!0&&Je.fog!==Le||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==we.numPlanes||Je.numIntersection!==we.numIntersection)||Je.vertexAlphas!==ut||Je.vertexTangents!==pt||Je.morphTargets!==rt||Je.morphNormals!==Pt||Je.morphColors!==Gt||Je.toneMapping!==Xt||Je.morphTargetsCount!==Nt)&&(Ut=!0):(Ut=!0,Je.__version=le.version);let Tn=Je.currentProgram;Ut===!0&&(Tn=wi(le,Z,te));let rr=!1,Mn=!1,Ys=!1,Qt=Tn.getUniforms(),Si=Je.uniforms;if(_e.useProgram(Tn.program)&&(rr=!0,Mn=!0,Ys=!0),le.id!==N&&(N=le.id,Mn=!0),rr||X!==C){dt.reverseDepthBuffer?(se.copy(C.projectionMatrix),Xg(se),qg(se),Qt.setValue(z,"projectionMatrix",se)):Qt.setValue(z,"projectionMatrix",C.projectionMatrix),Qt.setValue(z,"viewMatrix",C.matrixWorldInverse);let Hn=Qt.map.cameraPosition;Hn!==void 0&&Hn.setValue(z,Se.setFromMatrixPosition(C.matrixWorld)),dt.logarithmicDepthBuffer&&Qt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Qt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,Mn=!0,Ys=!0)}if(te.isSkinnedMesh){Qt.setOptional(z,te,"bindMatrix"),Qt.setOptional(z,te,"bindMatrixInverse");let Hn=te.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Qt.setValue(z,"boneTexture",Hn.boneTexture,T))}te.isBatchedMesh&&(Qt.setOptional(z,te,"batchingTexture"),Qt.setValue(z,"batchingTexture",te._matricesTexture,T),Qt.setOptional(z,te,"batchingIdTexture"),Qt.setValue(z,"batchingIdTexture",te._indirectTexture,T),Qt.setOptional(z,te,"batchingColorTexture"),te._colorsTexture!==null&&Qt.setValue(z,"batchingColorTexture",te._colorsTexture,T));let Cr=oe.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0)&&je.update(te,oe,Tn),(Mn||Je.receiveShadow!==te.receiveShadow)&&(Je.receiveShadow=te.receiveShadow,Qt.setValue(z,"receiveShadow",te.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Si.envMap.value=nt,Si.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Z.environment!==null&&(Si.envMapIntensity.value=Z.environmentIntensity),Mn&&(Qt.setValue(z,"toneMappingExposure",b.toneMappingExposure),Je.needsLights&&ml(Si,Ys),Le&&le.fog===!0&&Ue.refreshFogUniforms(Si,Le),Ue.refreshMaterialUniforms(Si,le,re,B,p.state.transmissionRenderTarget[C.id]),As.upload(z,ir(Je),Si,T)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(As.upload(z,ir(Je),Si,T),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Qt.setValue(z,"center",te.center),Qt.setValue(z,"modelViewMatrix",te.modelViewMatrix),Qt.setValue(z,"normalMatrix",te.normalMatrix),Qt.setValue(z,"modelMatrix",te.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let Hn=le.uniformsGroups;for(let rs=0,vl=Hn.length;rs<vl;rs++){let Fo=Hn[rs];G.update(Fo,Tn),G.bind(Fo,Tn)}}return Tn}function ml(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function gl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Z,oe){Ce.get(C.texture).__webglTexture=Z,Ce.get(C.depthTexture).__webglTexture=oe;let le=Ce.get(C);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=oe===void 0,le.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){let oe=Ce.get(C);oe.__webglFramebuffer=Z,oe.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,oe=0){R=C,U=Z,D=oe;let le=!0,te=null,Le=!1,$e=!1;if(C){let nt=Ce.get(C);if(nt.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(z.FRAMEBUFFER,null),le=!1;else if(nt.__webglFramebuffer===void 0)T.setupRenderTarget(C);else if(nt.__hasExternalTextures)T.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let rt=C.depthTexture;if(nt.__boundDepthTexture!==rt){if(rt!==null&&Ce.has(rt)&&(C.width!==rt.image.width||C.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(C)}}let ut=C.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&($e=!0);let pt=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(pt[Z])?te=pt[Z][oe]:te=pt[Z],Le=!0):C.samples>0&&T.useMultisampledRTT(C)===!1?te=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(pt)?te=pt[oe]:te=pt,_.copy(C.viewport),M.copy(C.scissor),Y=C.scissorTest}else _.copy(ge).multiplyScalar(re).floor(),M.copy(Te).multiplyScalar(re).floor(),Y=$;if(_e.bindFramebuffer(z.FRAMEBUFFER,te)&&le&&_e.drawBuffers(C,te),_e.viewport(_),_e.scissor(M),_e.setScissorTest(Y),Le){let nt=Ce.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,nt.__webglTexture,oe)}else if($e){let nt=Ce.get(C.texture),ut=Z||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,nt.__webglTexture,oe||0,ut)}N=-1},this.readRenderTargetPixels=function(C,Z,oe,le,te,Le,$e){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){_e.bindFramebuffer(z.FRAMEBUFFER,et);try{let nt=C.texture,ut=nt.format,pt=nt.type;if(!dt.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-le&&oe>=0&&oe<=C.height-te&&z.readPixels(Z,oe,le,te,Ge.convert(ut),Ge.convert(pt),Le)}finally{let nt=R!==null?Ce.get(R).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,oe,le,te,Le,$e){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){let nt=C.texture,ut=nt.format,pt=nt.type;if(!dt.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=C.width-le&&oe>=0&&oe<=C.height-te){_e.bindFramebuffer(z.FRAMEBUFFER,et);let rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.bufferData(z.PIXEL_PACK_BUFFER,Le.byteLength,z.STREAM_READ),z.readPixels(Z,oe,le,te,Ge.convert(ut),Ge.convert(pt),0);let Pt=R!==null?Ce.get(R).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,Pt);let Gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wg(z,Gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Le),z.deleteBuffer(rt),z.deleteSync(Gt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,oe=0){C.isTexture!==!0&&(Ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1]);let le=Math.pow(2,-oe),te=Math.floor(C.image.width*le),Le=Math.floor(C.image.height*le),$e=Z!==null?Z.x:0,et=Z!==null?Z.y:0;T.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,oe,0,0,$e,et,te,Le),_e.unbindTexture()},this.copyTextureToTexture=function(C,Z,oe=null,le=null,te=0){C.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,C=arguments[1],Z=arguments[2],te=arguments[3]||0,oe=null);let Le,$e,et,nt,ut,pt;oe!==null?(Le=oe.max.x-oe.min.x,$e=oe.max.y-oe.min.y,et=oe.min.x,nt=oe.min.y):(Le=C.image.width,$e=C.image.height,et=0,nt=0),le!==null?(ut=le.x,pt=le.y):(ut=0,pt=0);let rt=Ge.convert(Z.format),Pt=Ge.convert(Z.type);T.setTexture2D(Z,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let Gt=z.getParameter(z.UNPACK_ROW_LENGTH),Xt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),On=z.getParameter(z.UNPACK_SKIP_PIXELS),Nt=z.getParameter(z.UNPACK_SKIP_ROWS),Je=z.getParameter(z.UNPACK_SKIP_IMAGES),pn=C.isCompressedTexture?C.mipmaps[te]:C.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,pn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,et),z.pixelStorei(z.UNPACK_SKIP_ROWS,nt),C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,te,ut,pt,Le,$e,rt,Pt,pn.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,te,ut,pt,pn.width,pn.height,rt,pn.data):z.texSubImage2D(z.TEXTURE_2D,te,ut,pt,Le,$e,rt,Pt,pn),z.pixelStorei(z.UNPACK_ROW_LENGTH,Gt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,On),z.pixelStorei(z.UNPACK_SKIP_ROWS,Nt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Je),te===0&&Z.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,oe=null,le=null,te=0){C.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,le=arguments[1]||null,C=arguments[2],Z=arguments[3],te=arguments[4]||0);let Le,$e,et,nt,ut,pt,rt,Pt,Gt,Xt=C.isCompressedTexture?C.mipmaps[te]:C.image;oe!==null?(Le=oe.max.x-oe.min.x,$e=oe.max.y-oe.min.y,et=oe.max.z-oe.min.z,nt=oe.min.x,ut=oe.min.y,pt=oe.min.z):(Le=Xt.width,$e=Xt.height,et=Xt.depth,nt=0,ut=0,pt=0),le!==null?(rt=le.x,Pt=le.y,Gt=le.z):(rt=0,Pt=0,Gt=0);let On=Ge.convert(Z.format),Nt=Ge.convert(Z.type),Je;if(Z.isData3DTexture)T.setTexture3D(Z,0),Je=z.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)T.setTexture2DArray(Z,0),Je=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let pn=z.getParameter(z.UNPACK_ROW_LENGTH),Ut=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Tn=z.getParameter(z.UNPACK_SKIP_PIXELS),rr=z.getParameter(z.UNPACK_SKIP_ROWS),Mn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Xt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,nt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ut),z.pixelStorei(z.UNPACK_SKIP_IMAGES,pt),C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Je,te,rt,Pt,Gt,Le,$e,et,On,Nt,Xt.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(Je,te,rt,Pt,Gt,Le,$e,et,On,Xt.data):z.texSubImage3D(Je,te,rt,Pt,Gt,Le,$e,et,On,Nt,Xt),z.pixelStorei(z.UNPACK_ROW_LENGTH,pn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ut),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Tn),z.pixelStorei(z.UNPACK_SKIP_ROWS,rr),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Mn),te===0&&Z.generateMipmaps&&z.generateMipmap(Je),_e.unbindTexture()},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&T.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?T.setTextureCube(C,0):C.isData3DTexture?T.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?T.setTexture2DArray(C,0):T.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){U=0,D=0,R=null,_e.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ou?"display-p3":"srgb",t.unpackColorSpace=Vt.workingColorSpace===ja?"display-p3":"srgb"}};var Os=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ks=class extends Mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new j,Va=new j,Gd=new $t,fo=new xo,ga=new Ls,uc=new j,Wd=new j,bo=class extends Ln{constructor(e=new Dn,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)za.fromBufferAttribute(t,r-1),Va.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=za.distanceTo(Va);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),ga.radius+=s,e.ray.intersectsSphere(ga)===!1)return;Gd.copy(r).invert(),fo.copy(e.ray).applyMatrix4(Gd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){let m=u.getX(v),w=u.getX(v+1),b=va(this,e,fo,l,m,w);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(d),m=va(this,e,fo,l,v,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){let m=va(this,e,fo,l,v,v+1);m&&t.push(m)}if(this.isLineLoop){let v=va(this,e,fo,l,g-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function va(n,e,t,i,r,s){let o=n.geometry.attributes.position;if(za.fromBufferAttribute(o,r),Va.fromBufferAttribute(o,s),t.distanceSqToSegment(za,Va,uc,Wd)>i)return;uc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(uc);if(!(l<e.near||l>e.far))return{distance:l,point:Wd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Xd=new j,qd=new j,gu=class extends bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Xd.fromBufferAttribute(t,r),qd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Xd.distanceTo(qd);e.setAttribute("lineDistance",new un(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mo=class extends ti{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ha=class n extends Dn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new j,f=new j,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let w=[],b=m/i,E=0;m===0&&o===0?E=.5/t:m===i&&l===Math.PI&&(E=-.5/t);for(let U=0;U<=t;U++){let D=U/t;h.x=-e*Math.cos(r+D*s)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(r+D*s)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),p.push(D+E,1-b),w.push(c++)}u.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let b=u[m][w+1],E=u[m][w],U=u[m+1][w],D=u[m+1][w+1];(m!==0||o>0)&&d.push(b,E,D),(m!==i-1||l<Math.PI)&&d.push(E,U,D)}this.setIndex(d),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(v,3)),this.setAttribute("uv",new un(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function xa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function V_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Bs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vu=class extends Bs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:s=e,a=2*t-i;break;case Qh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:o=e,l=2*i-t;break;case Qh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,w=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*v+.5*g,E=d*p-d*v;for(let U=0;U!==a;++U)s[U]=m*o[u+U]+w*o[c+U]+b*o[l+U]+E*o[h+U];return s}},xu=class extends Bs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},yu=class extends Bs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Aa:t=this.InterpolantFactoryMethodDiscrete;break;case Kc:t=this.InterpolantFactoryMethodLinear;break;case Ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&V_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ul,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Kc;var Zr=class extends yi{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Aa;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends yi{};_u.prototype.ValueTypeName="color";var bu=class extends yi{};bu.prototype.ValueTypeName="number";var Mu=class extends Bs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)br.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ga=class extends yi{InterpolantFactoryMethodLinear(e){return new Mu(this.times,this.values,this.getValueSize(),e)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends yi{constructor(e,t,i){super(e,t,i)}};Jr.prototype.ValueTypeName="string";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=Aa;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends yi{};wu.prototype.ValueTypeName="vector";var Su=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},H_=new Su,Eu=class{constructor(e){this.manager=e!==void 0?e:H_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Eu.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new At(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wa=class extends wo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hc=new $t,Yd=new j,$d=new j,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var jd=new $t,po=new j,dc=new j,Au=class extends Xa{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),i.position.copy(po),dc.copy(i.position),dc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(dc),i.updateMatrixWorld(),r.makeTranslation(-po.x,-po.y,-po.z),jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}},qa=class extends wo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tu=class extends Xa{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bu="\\[\\]\\.:\\/",G_=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",W_="[^"+Bu.replace("\\.","")+"]",X_=/((?:WC+[\/:])*)/.source.replace("WC",zu),q_=/(WCOD+)?/.source.replace("WCOD",W_),Y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),$_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),j_=new RegExp("^"+X_+q_+Y_+$_+"$"),Z_=["material","materials","bones","map"],Cu=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(e){let t=j_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Z_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Cu;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);var Zd=new $t,Kr=class{constructor(e,t,i=0,r=1/0){this.ray=new xo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(e,t=!0,i=[]){return Ru(e,this,i,t),i.sort(Jd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Ru(e[r],this,i,t);return i.sort(Jd),i}};function Jd(n,e){return n.distance-e.distance}function Ru(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Ru(s[o],e,t,!0)}}var ya=new li,Ya=class extends gu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Dn;s.setIndex(new En(i,1)),s.setAttribute("position",new En(r,3)),super(s,new ks({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ya.setFromObject(this.object),ya.isEmpty())return;let t=ya.min,i=ya.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Vs=(n,e,t)=>ro(n,e,Object.entries(t)),Ki=Math.PI/180,Li=n=>+n.toFixed(3),J_=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Qr=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Vu(){let n=vt("date"),e=Date.parse(vt("fromDay")),t=Date.parse(vt("toDay"));if(vt("period")==="day")return[n];if(vt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function Hu(n,e,t,i){let[r,s,o]=n.local,a=s*s+o*o;if(a<1e-8||n.alt<=0||s<=0)return null;let l=(i*o+Math.sqrt(Math.max(0,i*i*o*o+a*(e*e-i*i))))/a;return[t-r*l,Math.atan2(i-o*l,s*l)/Ki]}function K_({m:n,times:e,position:t,mode:i}){let r=Math.max(on("radius"),Math.ceil(n.radius+3)),s=on("margin"),o=[],a=i==="calendar"?[720]:e;for(let h of Vu())for(let f of a){let d=t(f,jt(h));for(let g of[-1,1])for(let v=-6;v<=6;v++){let p=Hu(d,r,g*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,f)=>Math.max(h,Math.abs(f[1])*2),15)+2*s/r/Ki)),c=Array.from({length:41},(h,f)=>{let d=(f/40-.5)*l,g=o.filter(m=>Math.abs(d-m[1])<l/40+8+s/r/Ki);g.length||(g=[o.reduce((m,w)=>Math.abs(m[1]-d)<Math.abs(w[1]-d)?m:w)]);let v=g.reduce((m,w)=>Math.min(m,w[0]),1/0)-s,p=g.reduce((m,w)=>Math.max(m,w[0]),-1/0)+s;return[Li((v+p)/2),Li(Math.max(n.length*.55,p-v))]}),u=Math.max(...c.map(([h,f])=>2*Math.abs(h)+f));if(u>on("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");ze("radius").value=r,ze("aperture").value=l;for(let h of["rx","ry","rz","tilt"])ze(h).value=0;return["orbit","sella","petal","double"].includes(vt("receiver"))||(ze("receiver").value="orbit"),ze("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+Vu().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function wf({m:n,marks:e,scale:t,titles:i}){let r=Math.min(180,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),s=14,o=n.planar?n.height/2:n.radius,a=[];for(let{s:p}of e.filter(m=>m.program))for(let m of[-1,1])for(let w of[-1,1]){let b=Hu(p,r,m*n.length/2,w*o);b&&Math.abs(b[1])<150&&a.push(b)}if(!a.length)return null;let l=Math.min(300,Math.ceil(2*Math.max(...a.map(p=>Math.abs(p[1])))+22/r/Ki)),c=Math.min(...a.map(p=>p[0]))-s,u=Math.max(...a.map(p=>p[0]))+s,h=Li(u-c),f=r*l*Ki,d={hours:[],frame:[],signature:[]},g=3.6;d.frame.push([[1,1],[h-1,1],[h-1,f-1],[1,f-1],[1,1]]);let v=[];for(let{s:p,label:m,major:w}of e){let b=Hu(p,r,0,0);if(!b)continue;let E=Li((b[1]/l+.5)*f);if(E<9||E>f-9)continue;let U=w?3.4:1.7;d.hours.push([[1,E],[1+U,E]],[[h-1-U,E],[h-1,E]]),w&&m&&v.every(D=>Math.abs(D-E)>g*1.25)&&v.push(E)&&d.signature.push({x:5.4,y:E+g*.35,t:m,f:g},{x:h-5.4,y:E+g*.35,t:m,f:g,a:"end"})}return d.signature.push({x:h/2,y:6,t:i[0],f:g*.86,a:"middle"},{x:h/2,y:f-4,t:i[1],f:g*.86,a:"middle"}),{r,arc:l,profile:{rows:[[Li((c+u)/2),h],[Li((c+u)/2),h]],width:h},art:{layers:d,w:h,h:f,stroke:.3,font:g,exclusion:0,color:"#e9d9b4"}}}function Gu(n,{position:e}){let t=n.width,i=n.height,r=vt("date").slice(0,4),s=vt("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(v,p,m)=>o.signature.push({x:v,y:p,t:m}),l=(v,p)=>{p.length>1&&o[v].push(p)};function c(v,p){let m=e(v,jt(p));if(m.alt<=0)return null;let w=n.trace(new j,new j(...m.world).negate());return w?.face.materialIndex===0?[Li(w.uv.x*t),Li((1-w.uv.y)*i)]:null}function u(v,p){let m=[];for(let w of p)(!w||m.length&&Math.abs(m.at(-1)[1]-w[1])>i*.55)&&(l(v,m),m=[]),w&&m.push(w);l(v,m)}let h=Math.max(1,on("spacing"));if(vt("grid")==="polar"){for(let v=0;v<360;v+=30)l("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(v*Ki),i/2+Math.min(t,i)*.47*Math.sin(v*Ki)]]);for(let v=h;v<Math.min(t,i)/2;v+=h)l("grid",Array.from({length:73},(p,m)=>[t/2+v*Math.cos(m*5*Ki),i/2+v*Math.sin(m*5*Ki)]))}else if(vt("grid")!=="off"){for(let v=h;v<t;v+=h)l("grid",[[v,0],[v,i]]);for(let v=h;v<i;v+=h)l("grid",[[0,v],[t,v]])}let f=Array.from({length:12},(v,p)=>r+"-"+String(p+1).padStart(2,"0")+"-21"),d=[r+"-12-21",r+"-03-20",r+"-06-21"];if(vt("lines")!=="off"){for(let v of vt("lines")==="monthly"?f:[s,...d])u("tracks",Array.from({length:73},(p,m)=>c(360+m*10,v)));for(let v=360;v<=1080;v+=Math.max(1,on("hourStep")))u("hours",Array.from({length:13},(p,m)=>c(v,new Date(Date.UTC(+r,5,21+m*15)).toISOString().slice(0,10)))),v%60===0&&vt("lines")==="monthly"&&u("analemmas",[...f,f[0]].map(p=>{let m=Qs(p,v,on("lon"),vt("zone")).match(/(\d\d):(\d\d)/);if(!m)return null;let w=60*+m[1]+ +m[2]-v;return w-=1440*Math.round(w/1440),c(v-w,p)}))}if(vt("border")!=="off")for(let v of vt("border")==="two"?[.6,1.2]:[.6])l("frame",[[v,v],[t-v,v],[t-v,i-v],[v,i-v],[v,v]]);let g=n.o.kind==="screen"&&vt("marks")?JSON.parse(vt("marks")):null;return g&&(o.hours.push(...g.layers.hours),o.signature.push(...g.layers.signature),vt("border")==="off"&&o.frame.push(...g.layers.frame)),vt("importArt")&&(o.external=JSON.parse(vt("importArt")).map(v=>v.map(([p,m])=>[p*t,m*i]))),vt("legendText")&&!g&&a(on("tx"),on("ty"),vt("legendText")),vt("coords")==="yes"&&a(2,i-2,vt("lat")+"\xB0  "+vt("lon")+"\xB0  "+vt("elev")+" m"),{layers:o,w:t,h:i,stroke:on("stroke"),font:on("letterSize"),exclusion:on("reserve"),color:g&&vt("inkColor")==="#885627"?g.color:vt("inkColor")}}function To(n,e,t){let{w:i,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=n;if(!/^#[a-f0-9]{6}$/i.test(o)||![i,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,f]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let d of f){if(d.t!=null){if(![d.x,d.y].every(Number.isFinite))continue;let v=Number.isFinite(d.f)?d.f:a,p=["middle","end"].includes(d.a)?d.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=p==="middle"?"center":p,e.fillText(d.t,d.x,d.y)),u+='<text x="'+d.x+'" y="'+d.y+'" font-size="'+v+'" text-anchor="'+p+'" font-family="Georgia" stroke="none" fill="'+o+'">'+J_(d.t)+"</text>";continue}let g="M"+d.map(v=>v.map(Li).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),Qr(i,r,u)}function Sf(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))ze("receiver").add(new Option(e,n));ze("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+Vs("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+si("margin","Margen \xB7 mm",3,0,25)+si("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),ze("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+Vs("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+Vs("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+Vs("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+Vs("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+Vs("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+si("spacing","Paso \xB7 mm",5,1,50)+si("stroke","Trazo \xB7 mm",.12,.02,1)+si("letterSize","Texto \xB7 mm",2,.5,8)+si("reserve","Franja libre \xB7 mm",0,0,100)+si("tx","X \xB7 mm",2,0,600)+si("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function Ef(n,e,t,i){ze("emptyLines").onclick=()=>{ze("importArt").value="",ze("applyArt").click()},ze("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(f=>u.getAttribute(f)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let f of h.split("M").filter(Boolean)){let d=f.trim().split(/[ ,L\s]+/).map(Number);if(d.length<4||d.length%2||!d.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:d.length/2},(g,v)=>[(d[2*v]-l[0])/l[2],(d[2*v+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");ze("importArt").value=JSON.stringify(c),ze("applyArt").click()}catch(o){ze("artInfo").textContent=o.message}finally{s.target.value=""}},ze("adapt").onclick=async()=>{let s=ze("adaptInfo");try{let o=K_(n());ze("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=n(),f=l.receiver,d=h==="calendar"?[720]:c,g=Vu(),v=ze("cover"),p=v.getContext("2d");v.hidden=!1,p.clearRect(0,0,480,180);let m=0,w=0;for(let[b,E]of g.entries()){if(l.receiver!==f)return;for(let[U,D]of d.entries()){let R=i(f,a,u(D,jt(E)));p.fillStyle=R.open?R.hits===R.open?"#479f83":R.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*U/d.length,180*b/g.length,480/d.length-1,180/g.length-1),m+=R.open,w+=R.hits}s.textContent=o+" "+w+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=n().viewer.receiver;if(!s){ze("artInfo").textContent="Activa primero un receptor.";return}return Gu(s,n())}ze("applyArt").onclick=()=>{let s=r();s&&(ze("art").value=JSON.stringify(s),e(!1),ze("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},ze("clearArt").onclick=()=>{ze("art").value="",e(!1)},ze("svgArt").onclick=()=>{let s=r();s&&t("svg",To(s),"inscripciones")}}function Af(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,o=t.H+i.radius+55,a=t.foot+15,l=i.radius+25,c=Li,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(L,k,B,re)=>u+='<rect x="'+L+'" y="'+k+'" width="'+B+'" height="'+re+'"/>';h(a+t.B,l-i.radius*.58,i.length,i.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let f=(L,k,B)=>'<text x="'+L+'" y="'+k+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+B+"</text>";u+=f(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+f(a+t.B,l-i.radius*.58-3,"L "+c(i.length)+" \xD7 R "+i.radius)+f(a+8,l+18,"Eje \xD84 \xB7 Z")+f(a+8,l+20+r/2,"\xD810 \xD7 "+r)+f(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let d={"planos/alzado.svg":Qr(s,o,u)};if(!n)return d;d["receptor/completo.svg"]=To(e);for(let L of Object.keys(e.layers))d["receptor/"+L+".svg"]=To(e,null,L);let{o:g,width:v,height:p}=n,m=["screen","orbit","petal","double"].includes(g.kind),w=Array.from({length:121},(L,k)=>m?n.section(k/120):[0,v]),b=Math.min(...w.map(([L,k])=>L-k/2)),E=Math.max(...w.map(([L,k])=>L+k/2));function U([L,k]){let[B,re]=m?n.section(Math.max(0,Math.min(1,k/p))):[0,v];return[c(B-b+(L/v-.5)*re),c(k)]}let D=[...w.map((L,k)=>U([0,p*k/120])),...w.map((L,k)=>U([v,p*k/120])).reverse()],R=["sphere","sella","spiral"].includes(g.kind),N=R?"receptor/mapa-uv":"receptor/desarrollo-interior";D.push(D[0]);let X=[[R?"UV":"CUT",D]];for(let[L,k]of Object.entries(e.layers))for(let B of k)if(Array.isArray(B)){let re=[];for(let ee=1;ee<B.length;ee++){let[ve,ge]=B[ee-1],[Te,$]=B[ee],J=Math.min(240,Math.max(1,Math.ceil(Math.hypot(Te-ve,$-ge))));for(let H=0;H<=J;H++){let q=[ve+(Te-ve)*H/J,ge+($-ge)*H/J];e.exclusion>0&&Math.abs(q[0]-v/2)<e.exclusion/2?(re.length>1&&X.push([L,re]),re=[]):re.push(U(q))}}re.length>1&&X.push([L,re])}let _=X.map(([L,k])=>'<polyline data-layer="'+L+'" stroke="'+(L==="CUT"?"#d02824":"#175791")+'" points="'+k.map(B=>B.join(",")).join(" ")+'"/>'),M=L=>Qr(c(E-b),c(p),'<g fill="none" stroke-width="'+e.stroke+'">'+L+"</g>");d[N+".svg"]=M(_.join("")),d[N+"-contorno.svg"]=M(_[0]);let Y=["0","SECTION","2","ENTITIES"];for(let[L,k]of X)for(let B=1;B<k.length;B++){let[re,ee]=k[B-1],[ve,ge]=k[B];(re!==ve||ee!==ge)&&Y.push(0,"LINE",8,L,10,c(re),20,c(p-ee),30,0,11,c(ve),21,c(p-ge),31,0)}d[N+".dxf"]=Y.concat(0,"ENDSEC",0,"EOF","").join(`
`);let P=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let L=0;L<=12;L++){let k=0;for(let re=0;re<80;re++)k+=n.point(re/80,L/12).distanceTo(n.point((re+1)/80,L/12));let B=w[L*10][1];P.push([c(L/12),c(B),c(k),c(k-B)].join(";"))}return d["receptor/deformacion.csv"]=P.join(`
`),d}var Tf={magic:"0.14.0",dial:"0.4.0",digital:"0.9.0",video:"0.7.0",picture:"0.7.0",poem:"0.7.0",calendar:"0.7.0",ring:"0.9.0",engine:"0.6.0",custom:"0.7.0",planar:"0.9.0",shadow:"0.4.0"};function Cf(n){let e=new TextEncoder,t=[],i=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,f)=>h+(Array.isArray(f)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(n)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let v of u){h^=v;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let f=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],d=r([67324752],...f),g=r([33639248],20,...f,0,0,0,[0],[s]);t.push(d,c,u),i.push(g,c),s+=d.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[o],[s],0)],{type:"application/zip"})}var qt=n=>+n.toFixed(3),Rf=Math.PI/180;function Di(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function Wu(n,e,t,i,r,s=0,o=!0,a=0){let l=n.Manifold,c=[],u=X=>(c.push(X),X),h=(X,_,M,Y)=>u(X.translate([_,M,Y])),f=(X,_,M,Y,P,L)=>h(u(l.cube([Y,P,L],!0)),X,_,M),d=(X,_,M=0,Y=0,P=0,L=2,k=72)=>{let B=u(l.cylinder(_,X,X,k,!0));return L!==2&&(B=u(B.rotate(L===0?[0,90,0]:[-90,0,0]))),h(B,M,Y,P)},g=(...X)=>u(l.difference(X)),v=(...X)=>u(l.union(X)),p=e.radius,m=e.length,w=19+p*.67,b=i+18,E=Math.max(32,p*1.54+6),U=Math.min(3.2,p*.185),D=[],R=[];function N(X,_,M,Y,P,L=!1){if(M.status()!=="NoError"||M.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+X);let k=L?u(M.rotate([0,0,r])):M,B=k.getMesh(),re={vertices:Di(B.vertProperties),faces:Di(B.triVerts)};return D.push({name:X,material:_,mesh:re,note:Y,dir:P,volume:qt(k.volume())}),M}try{let _=function(be,De){let Fe=be+De*(U-2)/2,z=g(d(p+t+1,U+2,Fe,X,0,0),f(Fe,X-p-2,0,U+4,2*p+2,2*p+8)),bt=d(p+t,U+1,be+De*(U+1)/2,X,0,0);return g(z,bt,f(be+De*(U+1)/2,X-p,0,U+1,2*p,2*p+6))},X=-p*.42,M=u(l.hull([f(14,0,0,1,6,9),f(w-1.6,0,0,1.3,Math.max(3,p*.65),p*1.35)])),Y=g(v(d(5.8,11.8),f(8,0,0,13,6,9),M,_(w,1)),d(3.025,14)),P=h(u(u(l.sphere(p,64)).scale([.68,1,1])),w+m+1,X,0),L=u(l.intersection([P,f(w+m+1+p/2,X+p/2,0,p,p,2*p+2)])),k=v(_(w+m,-1),L);N("01-portacartucho","Aluminio",Y,"Cajera R"+qt(p+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),N("02-nariz","Resina opaca",k,"Cajera R"+qt(p+t)+" \xB7 fondo 2 \xB7 labio "+qt(U),[2,0,0],!0);let B=g(v(f(-9,-15.9,0,9,4.2,12),f(-13,-7,0,5,17,12),d(4,27,-24.5,0,0,0),...[-1,1].map(be=>v(f(0,-7,be*7.8,12,14,3.6),d(6,3.6,0,0,be*7.8))),f(0,-15.9,0,12,4.2,19.2)),d(2.15,24),d(1.05,12,-27,0,0,2),d(1.05,12,-27,0,0,1));N("03-horquilla","Aluminio",B,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let re=g(d(3,11.7),d(2.05,14));N("04-casquillo","Bronce",re,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let ee=(be,De,Fe,z)=>h(u(u(l.cylinder(Fe,be,De,96,!0)).rotate([-90,0,0])),0,z+Fe/2,0),ve=E*.88,ge=i-12,Te=v(ee(ve,ve,3,-b),ee(ve,ve*.95,ge*.49,-b+2),ee(ve*.95,10,ge*.51+1,-b+2+ge*.49),ee(10,8,7,-27.5),d(6,4,0,-20,0,1)),$=g(ee(ve-3,6,ge,-b-.1),d(6,i+1,0,-b+i/2,0,1)),J=g(Te,$,d(1.65,14,0,-24,0,1),d(1.65,14,0,-b+6,0,1));N("05-pedestal","Aluminio",J,"Campana \xD8"+qt(2*ve)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let H=g(v(d(E,5,0,-b-4.5,0,1),ee(E,E-2,2,-b-2)),d(2.2,10,0,-b-3,0,1),d(4,5,0,-b-5.3,0,1));N("06-base","Lat\xF3n",H,"\xD8"+qt(2*E)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),N("07-apoyo","Elast\xF3mero",g(d(E-1,1,0,-b-7.5,0,1),d(5,3,0,-b-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let q=g(d(13,.8,0,0,-10),d(2.25,2,0,0,-10));N("08-limbo","Lat\xF3n",q,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),N("09-eje","Acero",v(d(2,25,0,0,2.1),d(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),N("10-tuerca","Acero",g(d(4.04,3.2,0,0,11.2,2,6),d(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let se=(be,De,Fe)=>v(d(3.5,Fe,0,be+De*Fe/2,0,1),d(1.63,12.1,0,be-De*5.95,0,1));N("11-fijacion-superior","Acero",d(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),N("12-fijacion-inferior","Acero",se(-b-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let ce=u(d(4.075,65,0,0,0,0).rotate([0,0,s])),Se=(be,De)=>u(u(d(be,De).rotate([a,0,0])).rotate([0,0,s])),Re=g(v(u(d(9,18,0,0,0,0).rotate([0,0,s])),d(5,15,0,-10.5,0,1)),ce,Se(1.1,28),d(1.65,10,0,-14,0,1));N("14-cojinete-polar","Bronce",Re,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),N("15-pasador","Acero",Se(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+qt(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let be of o?[...new Set([...Array.from({length:61},(De,Fe)=>Fe-30),r])]:[]){let De=u(Y.rotate([0,0,be])),Fe=u(l.intersection([De,B])).volume();R.push([be,qt(Fe)])}return{parts:D,tests:R,B:w,H:b,y:X,angle:r,foot:E,gap:t}}finally{c.reverse().forEach(X=>X.delete())}}function Lf(n,e,t,i,r){let s=i.forward([-27,0,0]),o=s.map(l=>-l),a=(l,c)=>l.map((u,h)=>u+c[h]);n.center=a(t.forward([n.B+e.length/2,n.y,0]),o);for(let l of n.parts){let c=parseInt(l.name),u=c<=2?t.forward:[3,4,8,9,10].includes(c)?i.forward:null;u&&(l.mesh.vertices=l.mesh.vertices.map(h=>a(u(h),o)),l.dir=u(l.dir))}return n.lat=r,n}function Ja(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function Df(n,e,t){let i=n.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(Ja(n,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(f=>Array.from({length:15},(d,g)=>t.point(f,.15+.05*g,t.o.thick).toArray().map((v,p)=>v+e.center[p]))).sort((f,d)=>f[1]-d[1]),u=[],h=0;for(let[f,d,g]of c){if(d-o<12||Math.hypot(f,g)<e.foot+8||u.some(R=>Math.hypot(R[0]-f,R[1]-g)<18))continue;if(++h>24)break;let v=(R,N,X)=>s(s(i.cylinder(N,R,R,32)).rotate([-90,0,0])).translate([f,X,g]),p=s(v(2.5,d-o+10,o)),m=s(v(7,3,o)),w=s(v(1.25,10,o-1)),U=s(i.difference([s(i.union([p,m])),w,l])).decompose().map(s).find(R=>R.boundingBox().min[1]<o+.01);if(!U||U.boundingBox().max[1]>d+9.99)continue;let D=U.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:U.volume(),mesh:{vertices:Di(D.vertProperties),faces:Di(D.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+qt(f)+" Z "+qt(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([f,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function eb(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=Ja(n,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((f,d)=>f>=u.max[d]-1e-5||a[d]<=u.min[d]+1e-5))continue;let h=n.Manifold.intersection([s,c]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let f=h.volume();f>1e-4&&i.push([e[l].name,r.name,f.toFixed(5)].join(";"))}finally{h.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function Pf(n,e,t,i){let r=(l,c)=>[qt(13+c*Math.sin(l*Rf)),qt(13-c*Math.cos(l*Rf))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,f]=r(l,12-c),[d,g]=r(l,12);if(s+='<path d="M'+h+" "+f+"L"+d+" "+g+'"/>',u!=null){let[v,p]=r(l,9.3);o+='<text x="'+v+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let l=1;l<=12;l++){let c=jt(vt("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?Nr(c,Math.min(330,i)):c,h=r(u,12),f=l<7?1.8:24.2,d=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+f+" "+d+'"/>',o+='<text x="'+(f-1)+'" y="'+d+'">'+l+"</text>"}else if(n==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return Qr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function If({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let h=0;h<=e.cols-i;h++){let f=e.columns.slice(h,h+i).reduce((d,g)=>d+g.cuts.length,0);f>s&&(s=f,r=h)}let o=(e.columns[r].x+e.columns[r+i-1].x)/2,a=Ja(n,{vertices:Di(t.points),faces:Di(t.indices)}),l=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),c=l.translate([o,0,0]),u=n.Manifold.intersection([a,c]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let h=u.getMesh();return{first:r+1,count:i,mesh:{vertices:Di(h.vertProperties).map(([f,d,g])=>[f-o,-g,d]),faces:Di(h.triVerts)}}}finally{for(let h of[u,c,l,a])h.delete()}}function Uf(){ze("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),ze("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Nf(n,e){let t;function i(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=n();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=Wu(a,s,u.gap,u.H-18,-on("trim"),on("lat")).tests;let h={vertices:Di(o.points).map(([U,D,R])=>n().sun.forward([U,D,R]).map((N,X)=>N+u.center[X])),faces:Di(o.indices)};u.parts.unshift({name:"00-matriz",mesh:h,volume:o.volume,material:vt("process")==="filament"?"Filamento opaco":vt("process")==="own"?"Material personalizado":"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(U=>U.map((D,R)=>D+u.center[R])),faces:c.receiver.mesh.faces},material:vt("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=eb(a,t);let f=u.tests.some(U=>U[1]>1e-4),d=s.axial-s.slot,g=h.vertices.reduce((U,D)=>Math.min(U,D[1]),1/0)+u.H+8;ze("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+qt(d)+" mm"+(d<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+qt(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let v={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2},p=0,m=0,w=0;u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let U of t){let{vertices:D,faces:R}=U.mesh,N=0,X=0,_=0;for(let[k,B,re]of R){let[ee,ve,ge]=D[k],[Te,$,J]=D[B],[H,q,se]=D[re],ce=ee*($*se-J*q)-ve*(Te*se-J*H)+ge*(Te*q-$*H);N+=ce,X+=ce*(ee+Te+H),_+=ce*(ge+J+se)}if(Math.abs(N)<1e-8)throw Error("Volumen nulo \xB7 "+U.name);let M=v[U.material]||1,Y=M*Math.abs(N)/6e3,P=X/(4*N),L=_/(4*N);u.mass.push([U.name,M,qt(Y),qt(P),qt(L)].join(";")),p+=Y,m+=Y*P,w+=Y*L}let b=u.foot-1-Math.hypot(m,w)/p;u.balance="Masa estimada "+qt(p)+" g \xB7 margen est\xE1tico "+qt(b)+" mm sobre el apoyo. "+(b<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",ze("measures").textContent+=" "+u.balance+(c.receiver?" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. "+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=ze("parts");E.replaceChildren();for(let U of t){let D=document.createElement("button");D.textContent=U.name+" \xB7 STL",D.onclick=()=>e("stl",Ai(U.mesh),U.name);let R=document.createElement("p");R.textContent=U.note,E.append(D,R)}return u}function r(s){try{s()}catch(o){ze("measures").textContent=o.message,console.error(o)}}return ze("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let o=If(s);e("stl",Ai(o.mesh),"probeta-"+o.first+"-"+(o.first+o.count-1))}),ze("inspect").onclick=()=>r(i),ze("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][ze("collection").selectedIndex];ze("finish").value=s,ze("surface").value=o,ze("sheen").value=a,ze("inkColor").value=l},ze("scale").onclick=()=>e("svg",Pf("angular",on("tick")),"limbo"),ze("exportKit").onclick=()=>{ze("files").close(),ze("machine").open=!0,ze("machine").scrollIntoView(),ze("package").click()},ze("package").onclick=()=>r(()=>{let s=i(),o=n(),a=o.viewer.receiver,l={"versiones.json":JSON.stringify({instrumento:o.mode,versiones:Tf},null,2)},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,f]of t.entries()){let d=(h===0||f.name==="02-nariz"?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":f.name.startsWith("13-")?"receptor/":f.name.startsWith("15-")?"comerciales/":"cnc/")+f.name;l[d+".stl"]=Ai(f.mesh),f.mesh.faces.length<=35e3&&(l[d+".step"]=Fr(f.mesh)),c.push([f.name,1,f.material,f.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+d+'.stl");')}if(a){let h=(s.mounts||[]).map(([f,d])=>'<circle cx="'+qt(f+300)+'" cy="'+qt(d+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=Qr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}try{let h=If(o);l["control/probeta.stl"]=Ai(h.mesh),l["control/probeta.txt"]="Columnas "+h.first+" a "+(h.first+h.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(h){l["control/probeta.txt"]=h.message}l["solapes.csv"]=s.clashes.join(`
`),l["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,l["masas.csv"]=s.mass.join(`
`),l["equilibrio.txt"]=s.balance,l["limites-de-fabricacion.txt"]=ze("buildAdvice").textContent+`
`+ze("measures").textContent,l["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",l["bom.csv"]=c.join(`
`),l["montaje.scad"]=u.join(`
`),l["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(h=>h.join(";")).join(`
`),l["montaje.txt"]=["SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","","1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla la base desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.","6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.","","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF no llevan texto.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let h of["angular","calendar","vernier"])l["escalas/"+h+".svg"]=Pf(h,on("tick"),o.mode,(on("count")-1)*o.step/2);Object.assign(l,Af(a,a?Gu(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=tb(o.lib,t),e("zip",Cf(l),"fabricacion")}),()=>{ze("parts").replaceChildren(),ze("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function tb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=Ja(n,c.mesh);try{let h=u.project();try{let f="";for(let d of h.toPolygons()){for(let[g,[v,p]]of d.entries())t=Math.min(t,v),i=Math.max(i,v),r=Math.min(r,p),s=Math.max(s,p),f+=(g?"L":"M")+qt(v)+" "+qt(-p);f+="Z"}o.push('<path id="p-'+c.name+'" d="'+f+'"/>')}finally{h.delete()}}finally{u.delete()}}let a=qt(i-t),l=qt(s-r);return Qr(Math.max(110,a+16),l+26,'<g transform="translate('+qt(8-t)+" "+qt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var Xu=Math.PI/180,Bn=(...n)=>new j(...n),Ka="Negro de proyecci\xF3n",Sr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Of(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function Qa(n,e,t){let{kind:i,r,arc:s,thick:o}=n;if(i==="off")return null;let a=i==="flat"||i==="axial",l=i==="sphere",c=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),h=u?n.profile:null,f=s*Xu,d=h?.width||e.length+6,g=Math.min(2.6,d/r),[v,p,m]=i==="cylinder"||i==="flat"?[Bn(0,1,0),Bn(-1,0,0),Bn(0,0,1)]:[Bn(...t.forward([1,0,0])),Bn(...t.forward([0,1,0])),Bn(...t.forward([0,0,1]))];p.applyAxisAngle(v,n.tilt*Xu),m.applyAxisAngle(v,n.tilt*Xu);let w=Bn(n.x,n.y,n.z),b=s===360&&!a&&!c,E=l?32:i==="sella"?12:1,U=a?1:Math.max(8,Math.ceil(s/3)),D=l?r*g:d,R=a?d:r*f*(c?1.2:1);function N(q){let se=h?.rows.length-1,ce=Math.floor(q*se),Se=q*se-ce,[Re,be]=h?h.rows[ce].map((Fe,z)=>Fe*(1-Se)+h.rows[Math.min(ce+1,se)][z]*Se):[0,d],De=i==="double"?1+.15*Math.sin(2*Math.PI*q)**2:i==="petal"?1+.12*Math.sin(Math.PI*q):1;return[Re,be*De]}function X(q,se,ce=0){let Se=(se-.5)*f,Re=(q-.5)*g,be=r*(c?1+.4*se:i==="sella"?1+.12*((2*q-1)**2-Math.sin(Math.PI*se)**2):1)+ce,De=be*(l?Math.cos(Re):1),[Fe,z]=N(se);return w.clone().addScaledVector(v,l?be*Math.sin(Re):Fe+(q-.5)*z).addScaledVector(p,a?-be:-De*Math.cos(Se)).addScaledVector(m,a?(se-.5)*d:De*Math.sin(Se))}let _=[],M=[],Y=[],P=[],L=[];for(let q=0;q<2;q++)for(let se=0;se<=U;se++)for(let ce=0;ce<=E;ce++)_.push(X(ce/E,se/U,q*o).toArray()),Y.push(ce/E,1-se/U);let k=(E+1)*(U+1);function B(q,se,ce,Se,Re){q.push([se,ce,Se],[se,Se,Re])}for(let q=0;q<U;q++)for(let se=0;se<E;se++){let ce=q*(E+1)+se,Se=ce+1,Re=Se+E+1,be=Re-1;B(P,ce,be,Re,Se),B(L,ce+k,Se+k,Re+k,be+k),se===0&&B(L,ce,ce+k,be+k,be),se===E-1&&B(L,Se,Re,Re+k,Se+k),!b&&q===0&&B(L,ce,Se,Se+k,ce+k),!b&&q===U-1&&B(L,be,be+k,Re+k,Re)}let re=new Map,ee=[],ve=_.map((q,se)=>{let ce=b&&se%k>=k-(E+1)?se-U*(E+1):se;return re.has(ce)||(re.set(ce,ee.length),ee.push(_[ce])),re.get(ce)});for(let q of[...P,...L])M.push(q.map(se=>ve[se]));let ge=new Dn;ge.setAttribute("position",new un(_.flat(),3)),ge.setAttribute("uv",new un(Y,2)),ge.setIndex([...P,...L].flat()),ge.addGroup(0,P.length*3,0),ge.addGroup(P.length*3,L.length*3,1),ge.computeVertexNormals();let Te=new ni({side:Pn}),$=new Ht(ge,[Te,Te]),J=Math.min(..._.map(q=>q[1]));function H(q,se){return new Kr(q,se,.001).intersectObject($,!1)[0]}return{point:X,section:N,width:D,height:R,minY:J,g:ge,trace:H,inner:P,vertices:_,mesh:{vertices:ee,faces:M},o:n,dispose(){ge.dispose(),Te.dispose()}}}function Ff(n,e,t,i,r){let s=Bn(...e).normalize(),o=Bn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/i);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:f}of n){let d=new Float32Array(h.length),g=Bn();for(let v=0;v<h.length;v+=3)g.fromArray(h,v),d[v]=g.dot(o)+l,d[v+1]=g.dot(a)+c,d[v+2]=g.dot(s);for(let v=0;v<f.length;v+=3){let p=3*f[v],m=3*f[v+1],w=3*f[v+2];d[p+1]>d[m+1]&&([p,m]=[m,p]),d[m+1]>d[w+1]&&([m,w]=[w,m]),d[p+1]>d[m+1]&&([p,m]=[m,p]);let b=d[p+1],E=d[m+1],U=d[w+1];for(let D=Math.max(0,Math.ceil(b-.5));D<Math.min(r,U-.5);D++){let R=D+.5,N=R<E?p:m,X=R<E?m:w,_=(R-b)/(U-b),M=(R-d[N+1])/(d[X+1]-d[N+1]),Y=d[p]+(d[w]-d[p])*_,P=d[N]+(d[X]-d[N])*M,L=d[p+2]+(d[w+2]-d[p+2])*_,k=d[N+2]+(d[X+2]-d[N+2])*M;Y>P&&([Y,P]=[P,Y],[L,k]=[k,L]);let B=(k-L)/(P-Y);for(let re=Math.max(0,Math.ceil(Y-.5));re<Math.min(r,P-.5);re++){let ee=D*r+re;u[ee]=Math.max(u[ee],L+(re+.5-Y)*B)}}}}return(h,f)=>{let d=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return d>=0&&d<r&&g>=0&&g<r&&u[g*r+d]>h.dot(s)+f}}function qu(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius,s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([o,a])=>Bn(...e.forward([o,0,a])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var Hs;function kf(n,e,t,i,r,s,o){let a=r,l=a.getContext("2d");Hs??(Hs=document.createElement("canvas"));let c=Hs.width=s?a.width/2:a.width,u=Hs.height=s?a.height/2:a.height,h=Hs.getContext("2d"),f=h.createImageData(c,u),d=f.data,g=2.1*Math.max(...n.vertices.map(R=>Bn(...R).length())),v=o?.fine&&!s?2048:1024,p=Ur(t.world,s?1:7),m=new Uint8Array(c*u),w=new Uint8Array(c*u),b=Bn();if(n.coords?.length!==c*u*3){let R=n.coords=new Float32Array(c*u*3);for(let N=0;N<u;N++)for(let X=0;X<c;X++)n.point((X+.5)/c,(N+.5)/u).toArray(R,3*(N*c+X))}if(t.alt>0)for(let R of p){if(R[1]<=0)continue;let N=Ff(e,R,i,g,v),X=o&&Ff([o],R,i,g,v);for(let _=0;_<m.length;_++)N(b.fromArray(n.coords,3*_).add(i),g/v*1.6)||(m[_]++,X?.(b,g/v*1.6)&&w[_]++)}let E={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[n.o.material],U=n.o.material===Ka,D=p.length;for(let R=0;R<m.length;R++){if(U){let X=(m[R]-w[R])/D,_=(w[R]/D)**(o?.fine?.5:.8);for(let M=0;M<3;M++)d[4*R+M]=Sr.shadow[M]*Math.max(0,1-X-_)+Sr.direct[M]*X+Sr.signal[M]*_;d[4*R+3]=255;continue}let N=.17+.83*m[R]/p.length;for(let X=0;X<3;X++)d[4*R+X]=E[X]*N;d[4*R+3]=255}if(h.putImageData(f,0,0),l.imageSmoothingEnabled=!0,l.drawImage(Hs,0,0,a.width,a.height),n.o.art&&To(JSON.parse(n.o.art),l),n.o.engrave!=="Ninguno"){let{width:R,height:N}=a;l.fillStyle=U?"#e9d9b4":"#765235";for(let X=0;X<=20;X++)l.fillRect(0,X*(N-2)/20,X%5?7:15,2);n.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function Gs(n,e,t,i=!1){let r=0,s=0,o=0,a=0,l=Bn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!io(e,u,t.local).open)continue;r++;let h=Bn(...t.forward([u.x,0,u.z])),f=n.trace(h,c);if(!(!f||f.face.materialIndex!==0)){if(n.trace(h,l)){o++;continue}s++,a+=1-Math.abs(f.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=d=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[d]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=d=>d==="custom"?n[d]:"Sun"+n[d];function a(d){try{return localStorage.getItem("solar.nav."+d)}catch{}}function l(d,g){try{localStorage.setItem("solar.nav."+d,g)}catch{}}function c(d){let g=a(d);return r.includes(g)?g:"digital"}function u(d,g){return"#"+(d==="ring"?"ring":(d==="planar"?"planar/":"")+g)}function h(){let d=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||a("last")||"digital",[g,v]=d.split("/"),p=g==="planar"||g==="lab"?"planar":g==="ring"?"ring":"digital",m=p==="planar"||v&&g==="digital"?v:g;return{family:p,mode:r.includes(m)?m:c(p)}}function f(d,g=!1,v=!1){let p=L=>document.querySelector(L),m=g?"lab":d,w=document.createElement("style");w.textContent=`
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
@media print{header#bar,nav#tools{display:none}}`,w.textContent+=`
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
`,document.head.append(w);let b=document.createElement("button"),E=matchMedia("(prefers-color-scheme: light)");b.id="tone",p("#help").before(b);let U="auto";try{U=localStorage.getItem("solar.theme")||U}catch{}function D(){document.documentElement.dataset.theme=U==="auto"?E.matches?"light":"dark":U;let L=B=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+B+"</svg>";b.innerHTML=L({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[U]);let k=p("button#reset[aria-label*=Restablecer]");k&&(k.innerHTML=L('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),b.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[U]+" \xB7 Cambiar",b.setAttribute("aria-label",b.title)}b.onclick=()=>{U={auto:"light",light:"dark",dark:"auto"}[U];try{localStorage.setItem("solar.theme",U)}catch{}D()},E.addListener(D),D(),document.addEventListener("DOMContentLoaded",D),addEventListener("storage",L=>{L.key==="solar.theme"&&(U=L.newValue||"auto",D())}),p("header").id="bar",p("#brand").href="/sunmagic/",p("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",p("#help").textContent=v?"Taller":"Manual";let R=p("nav");R.id="tools",R.setAttribute("aria-label","Instrumentos");let N=p("h1");N.className=v?"guideTitle":"instrument",w.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let X=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,_={};for(let L of i){let k=_[L]=document.createElement("a");k.innerHTML=t(L)+"<span>"+o(L)+"</span>",k.onclick=B=>{B.ctrlKey||B.metaKey||B.shiftKey||B.altKey||(L==="shadow"||L==="dial")&&d!==L||(X&&L!=="ring"?(B.preventDefault(),parent.postMessage({sunFamily:L},location.origin)):!v&&k.hasAttribute("aria-current")&&B.preventDefault())},R.append(k)}let M=p("link[rel=icon]")||document.createElement("link");M.rel="icon",document.head.append(M);function Y(L,k,B=""){let re=L==="ring";!v&&L!=="shadow"&&L!=="dial"&&(l("last",u(L,k).slice(1)),re||l(L,k));for(let ve of i){let ge=_[ve];ge.removeAttribute("aria-current"),ve===L&&ge.setAttribute("aria-current","page"),ge.href=ve==="dial"||ve==="shadow"?"/sunmagic/"+ve+"/":(v||re||d==="shadow"||d==="dial"?"/sunmagic/":"")+u(ve,c(ve)),X&&(ge.target="_top")}N.innerHTML="";let ee=re?"ring":k;if(v)N.innerHTML=t(ee)+"Manual \xB7 "+(L==="planar"?"SunPlanar \xB7 ":"")+o(ee);else if(L==="dial"){N.innerHTML="";let ve=document.createElement("span");ve.className="caption",ve.textContent=B,N.append(ve)}else{let ve=document.createElement("label"),ge=document.createElement("select");ve.innerHTML=t(ee),ge.id="variant",ge.setAttribute("aria-label","Modo de "+o(L));for(let $ of re?Object.keys(s):r)ge.add(new Option(re?s[$]:o($),$));ge.value=k,ge.onchange=()=>{re?p('#forms [data-mode="'+ge.value+'"]')?.click():location.hash=u(L,ge.value)},ve.append(ge),N.append(ve);let Te=document.createElement("span");Te.className="caption",Te.textContent=B,N.append(Te)}M.href="data:image/svg+xml,"+encodeURIComponent(t(L).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=Y,Y(d==="dial"?"dial":d==="shadow"?"shadow":d==="ring"?"ring":g?"planar":"digital",d==="ring"?"movil1":d),p("#brand").href="/sunmagic/changelog.html#magic",p("#brand").title="Versiones e historial de SunMagic",v&&X&&(p("#help").href="./")}globalThis.SunIdentity={mount:f,icon:t,route:h,last:c,hash:u,label:o}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M24 36L42 4"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M8 32a22 22 0 0 1 44 0ZM16 6L30 32 42 16"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
@media(min-width:961px){
body .adjust>.splitter{align-self:stretch!important;position:relative;display:flex;align-items:center;justify-content:center;min-height:100%;background:linear-gradient(90deg,transparent 45%,var(--line) 45% 55%,transparent 55%)}
body .adjust>.splitter button{position:sticky;top:48vh;align-self:flex-start;flex:none;margin:0;min-height:54px;border-radius:12px}
body .adjust>.splitter:is(:hover,:focus-within,:active){background:linear-gradient(90deg,transparent,#d5994844 35%,var(--gold) 48% 52%,#d5994844 65%,transparent)}
}
html body :is(button,select,a,input):is(:hover,:focus-visible),html body .infoBtn:hover{box-shadow:0 0 0 2px var(--gold,#dcad62),0 3px 12px #cd873944!important;z-index:2}
html body button:active,html body button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #ad712c!important;filter:brightness(1.09)}
body #tipBox{width:min(440px,93vw);max-width:93vw;max-height:82dvh;overflow:auto;padding:16px;border:1px solid var(--line);border-radius:18px;background:var(--panel);color:var(--ink);box-sizing:border-box}
#tipBox::backdrop{background:#07171999}
.touchPending{box-shadow:inset 0 0 0 3px #efc477;outline:2px solid #efc47788;outline-offset:-3px}
body #tipBox form{position:sticky;bottom:0;background:var(--panel);text-align:right;box-shadow:0 6px 0 6px var(--panel)}
body .modeMenu{box-sizing:border-box;width:min(760px,94vw);max-width:94vw;max-height:88dvh;margin:auto;padding:0;overflow:auto;border:1px solid var(--line);border-radius:18px;background:var(--panel);color:var(--ink)}
body .modeMenu::backdrop{background:#071719b0;touch-action:none}
.menuGrid{position:relative;z-index:0;isolation:isolate}
.menuBar{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:12px 14px 12px 18px;background:var(--panel);border-bottom:1px solid var(--line)}
.menuBar strong{font:normal 20px Georgia,serif}
body .menuBar button{width:40px;min-height:40px;padding:0;font:22px/1 system-ui;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink);cursor:pointer}
.menuGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(158px,44%),1fr));gap:10px;padding:14px}
body .menuGrid button{display:flex;flex-direction:column;align-items:stretch;gap:9px;width:100%;margin:0;padding:8px 8px 11px;text-align:left;white-space:normal;border-radius:13px;cursor:pointer}
.menuGrid i{display:grid;place-items:center;aspect-ratio:3/2;overflow:hidden;border-radius:9px;background:radial-gradient(ellipse at 48% 40%,#355357,#15292e 70%,#0d1a1e);color:#f3cd8a}
.menuGrid i img{display:block;width:100%;height:100%;object-fit:cover}.menuGrid i svg{width:44%;height:auto;color:#f3cd8a!important}
.menuGrid span{display:grid;gap:3px;padding:0 3px}.menuGrid strong{font:600 15px/1.25 system-ui}.menuGrid small{font:13px/1.35 system-ui;color:var(--muted)}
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
html body nav#tools{gap:6px;padding-block:8px;background:transparent!important}
html body nav#tools a{border:1px solid var(--line);background:var(--panel);border-radius:10px;height:46px}
@media(max-width:600px){html body nav#tools{gap:4px}html body nav#tools a{height:50px}html body #bar #tone{width:36px;min-width:36px}html body #bar .actions>*:not(#tone){padding-inline:10px!important;font-size:13px!important}html body #bar .actions{gap:5px!important}}
@media(max-width:540px){body .sizer{height:25px;line-height:24px}body .infoBtn{min-width:36px;min-height:36px}body #stage #scene{height:clamp(240px,45dvh,460px)}}
@media(prefers-reduced-motion:no-preference){button,select{transition:box-shadow .16s,filter .16s}.menuGrid button:is(:hover,:focus-visible) svg,#tipBox svg .moving{animation:solarPulse 2.4s ease-in-out infinite alternate;transform-origin:center;transform-box:fill-box}@keyframes solarPulse{to{transform:translateX(4px) rotate(9deg)}}}
`,document.head.append(e);let t=s=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[s][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=s=>n[s]?.[0]||"",SunIdentity.chooser=function(s,o,a){let l=document.createElement("dialog");l.className="modeMenu",l.setAttribute("aria-label",s);let c=document.createElement("div"),u=document.createElement("strong"),h=document.createElement("button"),f=document.createElement("div");return c.className="menuBar",u.textContent=s,h.type="button",h.textContent="\xD7",h.setAttribute("aria-label","Cerrar"),h.onclick=()=>l.close(),c.append(u,h),f.className="menuGrid",l.append(c,f),document.body.append(l),l.onclick=d=>{d.target===l&&l.close()},l.fill=d=>{f.replaceChildren();for(let g of o()){let v=document.createElement("button"),p=document.createElement("span"),m=document.createElement("strong"),w=document.createElement("small"),b=document.createElement("i");if(v.type="button",v.dataset.model=g.key,g.image){let E=document.createElement("img");E.src=g.image,E.alt="",E.loading="lazy",b.append(E)}else b.innerHTML=t(g.key);m.textContent=g.name,w.textContent=g.text||n[g.key][0],p.append(m,w),v.append(b,p),v.setAttribute("aria-pressed",String(g.key===d)),v.onclick=()=>{l.close(),g.key!==d&&a(g.key)},f.append(v)}},l.show_=d=>{l.fill(d),l.showModal(),l.querySelector("[aria-pressed=true]")?.focus()},l},SunIdentity.face=(s,o,a)=>{s.innerHTML=t(o)+'<span></span><em aria-hidden="true">\u25BE</em>',s.children[1].textContent=a};function i(s){let o=document.createElement("button");o.type="button",o.className="modeOpen",o.setAttribute("aria-haspopup","dialog");let a=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",l=SunIdentity.chooser(a+" \xB7 Elige modalidad",()=>[...s.options].map(h=>({key:h.value,name:h.text})),h=>{s.value=h,s.dispatchEvent(new Event("change",{bubbles:!0}))});s.after(o),s.classList.add("enhanced"),s.tabIndex=-1,s.setAttribute("aria-hidden","true");function c(){let h=s.selectedOptions[0];!h||!n[h.value]||(SunIdentity.face(o,h.value,h.text),o.setAttribute("aria-label","Modo \xB7 "+h.text))}s.addEventListener("change",()=>queueMicrotask(c)),s.syncMenu=c,c(),o.onclick=h=>{h.preventDefault(),l.show_(s.value)};let u=new MutationObserver(()=>{s.isConnected||(l.remove(),u.disconnect())});u.observe(s.closest("h1")||s.parentNode,{childList:!0,subtree:!0})}function r(){for(let s of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))s.options.length&&[...s.options].every(o=>n[o.value])&&i(s)}addEventListener("DOMContentLoaded",()=>{r(),new MutationObserver(r).observe(document.body,{childList:!0,subtree:!0})})})();var en=n=>document.getElementById(n),Yu=()=>Of(n=>en(n).value);function Bf({receptor:n,height:e,check:t},i){en("scene").hidden=i,en("unfold").hidden=!i,en("surfaceInfo").hidden=!n,en("controls").hidden=en("flat").hidden=en("wallFormats").hidden=!n,en("shadow").hidden=!!n,en("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let r=n?.o.kind==="screen";for(let s of["radius","tilt","rx","ry","rz"])en(s).closest("label").hidden=r;en("screenSize").closest("label").hidden=!r,en("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),n&&(en("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",en("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 "))}function zf({refresh:n,save:e,viewer:t,get:i,stop:r}){en("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(f,d)=>'<path d="M0 '+d*c/20+"h"+(d%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?Fr(o.mesh):Ai(o.mesh),"receptor")},en("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=i();if(!s)return;r();let c,u=en("searchResult");en("searchWall").disabled=!0;try{let h=o.filter((f,d)=>d%Math.ceil(o.length/7)===0);for(let f of["coax","cylinder","sphere","spiral","flat"])for(let d of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Yu(),kind:f,r:d,arc:f==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(d<10||d>180)continue;let v=Qa(g,s,a(o[0])),p=0,m=0,w=0;for(let b of h){let E=Gs(v,s,a(b));m+=E.hits,w+=E.open,p+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(p=p/h.length-8e-4*(2*d+Math.max(0,-v.minY)),v.dispose(),w&&m&&(!c||c.score<p)&&(c={o:g,score:p,hits:m,total:w}),u.textContent="Comparando "+f+" \xB7 "+d+" mm\u2026",await new Promise(b=>setTimeout(b,0)),l!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}en("receiver").value=c.o.kind,en("radius").value=c.o.r,en("aperture").value=c.o.arc;for(let f of["rx","ry","rz","tilt"])en(f).value=0;n(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{en("searchWall").disabled=!1}}}async function nb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:x}=await import("node:module");var o=x(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function x(F,W,de=(Ae=>Ae)){if(W)for(let Ae of W)F.push_back(de(Ae));return F}function y(F=0){return typeof F!="object"&&(F={segments:F}),{...t._DefaultCircularQuality(),...F}}t.segmentsFor=function(F,W){return t._SegmentsFor(y(W),F)},t.forDivisions=function(F,W){return t._ForDivisions(F,W)};function A(F,W=(de=>de)){let de=[],Ae=F.size();for(let Ne=0;Ne<Ae;Ne++)de.push(W(F.get(Ne)));return de}function I(F,W,de){let Ae={failed:!1,failure:void 0},Ne=dh(F(Ae),W),it;try{it=de(Ne)}finally{fh(Ne)}if(Ae.failed)throw it.delete(),Ae.failure;return it}function V(F){return F._IsEmpty()?F.status():"NoError"}function K(F){let W=V(F);if(W!=="NoError")throw new t.ManifoldError(W)}function ne(F){for(let W of F){let de=V(W);if(de!=="NoError"){for(let Ae of F)Ae.delete();throw new t.ManifoldError(de)}}return F}function Q(F){return ne([F])[0]}function fe(F){return typeof F?.[0]=="number"||typeof F?.x=="number"}function Me(F){let W=Array.isArray(F)?F:[...F];if(W.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};fe(W[0])&&(W=[W]);let de=W.length,Ae=0,Ne=W!==F;for(let rn=0;rn<de;rn++){let Zn=W[rn];Array.isArray(Zn)||(Ne||(W=W.slice(),Ne=!0),Zn=[...Zn],W[rn]=Zn),Ae+=Zn.length}let it=new Float64Array(Ae*2),kt=new Uint32Array(de+1),_t=0,Yt=0;for(let rn=0;rn<de;rn++){let Zn=W[rn],Jt=Zn.length;for(let js=0;js<Jt;js++){let Zs=Zn[js];Array.isArray(Zs)?(it[_t++]=Zs[0],it[_t++]=Zs[1]):(it[_t++]=Zs.x,it[_t++]=Zs.y)}Yt+=Jt,kt[rn+1]=Yt}return{points:it,offsets:kt}}function Ee(F){return F[0]instanceof Array?{x:F[0][0],y:F[0][1]}:typeof F[0]=="number"?{x:F[0],y:F[1]??0}:F[0]}function Pe(F){return F[0]instanceof Array?{x:F[0][0],y:F[0][1],z:F[0][2]}:typeof F[0]=="number"?{x:F[0],y:F[1]??0,z:F[2]??0}:F[0]}function Ye(F){if(F==="Square")return 0;if(F==="Round")return 1;if(F==="Miter")return 2;if(F==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ze(F,W){if(F.length!==W)throw new TypeError(`Expected matrix with ${W} elements`)}let tt=t.CrossSection;function ot(F,W){if(F instanceof tt)return W(F);let de=new t.CrossSection(F);try{return W(de)}finally{de.delete()}}t.CrossSection.prototype.translate=function(...F){return this._Translate(Ee(F))},t.CrossSection.prototype.scale=function(F){return typeof F=="number"?this._Scale({x:F,y:F}):this._Scale(Ee([F]))},t.CrossSection.prototype.transform=function(F){return Ze(F,9),this._Transform(F)},t.CrossSection.prototype.mirror=function(F){return this._Mirror(Ee([F]))},t.CrossSection.prototype.warp=function(F){return I(W=>function(de){if(!W.failed)try{let Ae=Xe(de,"double"),Ne=Xe(de+8,"double"),it=[Ae,Ne];F(it),T(de,it[0],"double"),T(de+8,it[1],"double")}catch(Ae){W.failed=!0,W.failure=Ae}},"vi",W=>this._Warp(W))},t.CrossSection.prototype.warpBatch=function(F){return I(W=>function(de,Ae){if(!W.failed)try{let Ne=t.HEAPF64??k;if(!Ne)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let it=new Float64Array(Ne.buffer,de,Ae*2).slice();F(it,Ae);let kt=t.HEAPF64??k;new Float64Array(kt.buffer,de,Ae*2).set(it)}catch(Ne){W.failed=!0,W.failure=Ne}},"vii",W=>this._WarpBatch(W))},t.CrossSection.prototype.decompose=function(){let F=this._Decompose(),W=A(F);return F.delete(),W},t.CrossSection.prototype.bounds=function(){let F=this._Bounds();return{min:["x","y"].map(W=>F.min[W]),max:["x","y"].map(W=>F.max[W])}},t.CrossSection.prototype.windingNumber=function(F){let W=new t.Vector_vec2;for(let Ne of F)W.push_back(Ee([Ne]));let de=this._WindingNumber(W);W.delete();let Ae=A(de);return de.delete(),Ae},t.CrossSection.prototype.offset=function(F,W="Round",de=2,Ae=0){return this._Offset(F,Ye(W),de,y(Ae))},t.CrossSection.prototype.simplify=function(F=0){return this._Simplify(F)},t.CrossSection.prototype.extrude=function(F,W=0,de=0,Ae=[1,1],Ne=!1){typeof Ae=="number"&&(Ae=[Ae,Ae]),Ae=Ee([Ae]);let it=this._ToPolygons(),kt=t._Extrude(it,F,W,de,Ae);it.delete();let _t=Q(kt);if(!Ne)return _t;let Yt=_t._Translate({x:0,y:0,z:-F/2});return _t.delete(),Yt},t.CrossSection.prototype.revolve=function(F=0,W=360){let de=this._ToPolygons(),Ae=t._Revolve(de,y(F),W);return de.delete(),Q(Ae)},t.CrossSection.prototype.add=function(F){return ot(F,W=>this._add(W))},t.CrossSection.prototype.subtract=function(F){return ot(F,W=>this._subtract(W))},t.CrossSection.prototype.intersect=function(F){return ot(F,W=>this._intersect(W))},t.CrossSection.prototype.toPolygons=function(){let{points:F,offsets:W}=this._ToPolygonsPacked(),de=W.length-1,Ae=new Array(de);for(let Ne=0;Ne<de;Ne++){let it=W[Ne],kt=W[Ne+1],_t=new Array(kt-it);for(let Yt=it,rn=0;Yt<kt;Yt++,rn++)_t[rn]=[F[Yt*2],F[Yt*2+1]];Ae[Ne]=_t}return Ae},t.Manifold.prototype.warp=function(F){let W=I(de=>function(Ae){if(!de.failed)try{let Ne=Xe(Ae,"double"),it=Xe(Ae+8,"double"),kt=Xe(Ae+16,"double"),_t=[Ne,it,kt];F(_t),T(Ae,_t[0],"double"),T(Ae+8,_t[1],"double"),T(Ae+16,_t[2],"double")}catch(Ne){de.failed=!0,de.failure=Ne}},"vi",de=>this._Warp(de));return Q(W)},t.Manifold.prototype.warpBatch=function(F){let W=I(de=>function(Ae,Ne){if(!de.failed)try{let it=t.HEAPF64??k;if(!it)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let kt=new Float64Array(it.buffer,Ae,Ne*3).slice();F(kt,Ne);let _t=t.HEAPF64??k;new Float64Array(_t.buffer,Ae,Ne*3).set(kt)}catch(it){de.failed=!0,de.failure=it}},"vii",de=>this._WarpBatch(de));return Q(W)};for(let F of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let W=t.Manifold.prototype["_"+F[0].toUpperCase()+F.slice(1)];t.Manifold.prototype[F]=function(...de){return Q(W.apply(this,de))}}t.Manifold.prototype.asOriginal=function(F=-1){return Q(this._AsOriginal(F))};for(let F of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let W=t.Manifold.prototype["_"+F[0].toUpperCase()+F.slice(1)];t.Manifold.prototype[F]=function(...de){return K(this),W.apply(this,de)}}t.Manifold.prototype.getPrecision=function(){let F=this._GetPrecision();return K(this),F},t.Manifold.prototype.minGap=function(F,W){return K(this),K(F),this._MinGap(F,W)},t.Manifold.prototype.calculateNormals=function(F=52.5){return Q(this._CalculateNormals(F))},t.Manifold.prototype.smoothByNormals=function(){return Q(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(F,W){let de=this._NumProp(),Ae=I(Ne=>function(it,kt,_t){if(!Ne.failed)try{let Yt=[];for(let Jt=0;Jt<F;++Jt)Yt[Jt]=Xe(it+8*Jt,"double");let rn=[];for(let Jt=0;Jt<3;++Jt)rn[Jt]=Xe(kt+8*Jt,"double");let Zn=[];for(let Jt=0;Jt<de;++Jt)Zn[Jt]=Xe(_t+8*Jt,"double");W(Yt,rn,Zn);for(let Jt=0;Jt<F;++Jt)T(it+8*Jt,Yt[Jt],"double")}catch(Yt){Ne.failed=!0,Ne.failure=Yt}},"viii",Ne=>this._SetProperties(F,Ne));return Q(Ae)},t.Manifold.prototype.translate=function(...F){return this._Translate(Pe(F))},t.Manifold.prototype.rotate=function(F,W,de){return Array.isArray(F)?this._Rotate(...F):this._Rotate(F,W??0,de??0)},t.Manifold.prototype.scale=function(F){return typeof F=="number"?this._Scale({x:F,y:F,z:F}):this._Scale(Pe([F]))},t.Manifold.prototype.transform=function(F){return Ze(F,16),this._Transform(F)},t.Manifold.prototype.mirror=function(F){return this._Mirror(Pe([F]))},t.Manifold.prototype.trimByPlane=function(F,W=0){return this._TrimByPlane(Pe([F]),W)},t.Manifold.prototype.slice=function(F=0){K(this);let W=this._Slice(F),de=new tt(W);return W.delete(),de},t.Manifold.prototype.project=function(){K(this);let F=this._Project(),W=new tt(F);return F.delete(),W},t.Manifold.prototype.windingNumber=function(F){K(this);let W=new t.Vector_vec3;for(let Ne of F)W.push_back(Pe([Ne]));let de=this._WindingNumber(W);W.delete();let Ae=A(de);return de.delete(),Ae},t.Manifold.prototype.rayCast=function(F,W){K(this);let de=this._RayCast(Pe([F]),Pe([W])),Ae=A(de,Ne=>({originalID:Ne.originalID,faceID:Ne.faceID,distance:Ne.distance,position:["x","y","z"].map(it=>Ne.position[it]),normal:["x","y","z"].map(it=>Ne.normal[it]),crossing:Ne.crossing}));return de.delete(),Ae},t.Manifold.prototype.split=function(F){let W=this._Split(F),de=A(W);return W.delete(),ne(de)},t.Manifold.prototype.splitByPlane=function(F,W=0){let de=this._SplitByPlane(Pe([F]),W),Ae=A(de);return de.delete(),ne(Ae)},t.Manifold.prototype.decompose=function(){let F=this._Decompose(),W=A(F);return F.delete(),ne(W)},t.Manifold.prototype.boundingBox=function(){K(this);let F=this._boundingBox();return{min:["x","y","z"].map(W=>F.min[W]),max:["x","y","z"].map(W=>F.max[W])}},t.Manifold.prototype.simplify=function(F=0){return Q(this._Simplify(F))};class ft{constructor(W,{numProp:de=3,triVerts:Ae=new Uint32Array,vertProperties:Ne=new W,mergeFromVert:it=new Uint32Array,mergeToVert:kt=new Uint32Array,runIndex:_t=new Uint32Array,runOriginalID:Yt=new Uint32Array,faceID:rn=new Uint32Array,halfedgeTangent:Zn=new W,runTransform:Jt=new W,runFlags:js=new Uint8Array}={}){this.numProp=de,this.triVerts=Ae,this.vertProperties=Ne,this.mergeFromVert=it,this.mergeToVert=kt,this.runIndex=_t,this.runOriginalID=Yt,this.faceID=rn,this.halfedgeTangent=Zn,this.runTransform=Jt,this.runFlags=js}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(W){return this.triVerts.subarray(3*W,3*(W+1))}position(W){return this.vertProperties.subarray(this.numProp*W,this.numProp*W+3)}extras(W){return this.vertProperties.subarray(this.numProp*W+3,this.numProp*(W+1))}tangent(W){return this.halfedgeTangent.subarray(4*W,4*(W+1))}transform(W){let de=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(W>=0&&12*(W+1)<=(this.runTransform?.length??0)))return de;for(let Ae of[0,1,2,3])for(let Ne of[0,1,2])de[4*Ae+Ne]=this.runTransform[12*W+3*Ae+Ne];return de}backside(W){return this.runFlags!=null&&W<this.runFlags.length&&(this.runFlags[W]&1)!==0}hasNormals(W){return this.runFlags!=null&&W<this.runFlags.length&&(this.runFlags[W]&2)!==0}}class yt extends ft{constructor(W){super(Float32Array,W)}merge(W=0){return new yt(t._Merge(this,W))}}class Bt extends ft{constructor(W){super(Float64Array,W)}merge(W=0){return new Bt(t._Merge64(this,W))}}let zt=Symbol.for("manifold-3d.Mesh64");Bt.prototype[zt]=!0,t.Mesh=yt,t.Mesh64=Bt,t.Manifold.prototype.getMesh=function(){return K(this),new yt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return K(this),new Bt(this._GetMesh64JS())},t.ManifoldError=function(W,...de){let Ae=t._ErrorMessage(t.status[W]?.value??-1),Ne=Error.apply(this,[Ae,...de]);Ne.name=this.name="ManifoldError",this.message=Ne.message,this.stack=Ne.stack,this.code=W},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(F){let{points:W,offsets:de}=Me(F);return t._OfPolygonsPacked(W,de)},t.CrossSection.evenOdd=function(F){let{points:W,offsets:de}=Me(F);return t._EvenOdd(W,de)},t.CrossSection.nonZero=function(F){let{points:W,offsets:de}=Me(F);return t._NonZero(W,de)},t.CrossSection.square=function(...F){let W;F.length==0?W={x:1,y:1}:typeof F[0]=="number"?W={x:F[0],y:F[0]}:W=Ee(F);let de=F[1]||!1;return t._Square(W,de)},t.CrossSection.circle=function(F,W=0){return t._Circle(F,y(W))};function xn(F){return function(...W){W.length==1&&(W=W[0]);let de=new t.Vector_crossSection;for(let Ne of W)ot(Ne,it=>de.push_back(it));let Ae=t["_crossSection"+F](de);return de.delete(),Ae}}t.CrossSection.union=xn("UnionN"),t.CrossSection.difference=xn("DifferenceN"),t.CrossSection.intersection=xn("IntersectionN");function mn(F,W){x(F,W,de=>de instanceof Array?{x:de[0],y:de[1]}:de)}t.CrossSection.hull=function(...F){F.length==1&&(F=F[0]);let W=new t.Vector_vec2;for(let Ae of F)if(Ae instanceof tt)t._crossSectionCollectVertices(W,Ae);else if(fe(Ae))mn(W,[Ae]);else{let Ne=fe(Ae[0])?[Ae]:Ae;for(let it of Ne)mn(W,it)}let de=t._crossSectionHullPoints(W);return W.delete(),de},t.CrossSection.prototype=Object.create(tt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>F=>F instanceof tt});let wn=t.Manifold;t.Manifold=function(F){return Q(F?.[zt]?t._FromMesh64(F):t._FromMesh(F))},t.Manifold.tetrahedron=function(){return Q(t._Tetrahedron())},t.Manifold.cube=function(...F){let W;F.length==0?W={x:1,y:1,z:1}:typeof F[0]=="number"?W={x:F[0],y:F[0],z:F[0]}:W=Pe(F);let de=F[1]||!1;return Q(t._Cube(W,de))},t.Manifold.cylinder=function(F,W,de=-1,Ae=0,Ne=!1){return Q(t._Cylinder(F,W,de,y(Ae),Ne))},t.Manifold.sphere=function(F,W=0){return Q(t._Sphere(F,y(W)))},t.Manifold.extrude=function(F,W,de=0,Ae=0,Ne=[1,1],it=!1){return ot(F,kt=>kt.extrude(W,de,Ae,Ne,it))},t.Manifold.revolve=function(F,W=0,de=360){return ot(F,Ae=>Ae.revolve(W,de))},t.Manifold.reserveIDs=function(F){return t._ReserveIDs(F)};function Sn(F){return function(...W){W.length==1&&(W=W[0]);let de=new t.Vector_manifold;for(let Ne of W)de.push_back(Ne);let Ae=t["_manifold"+F+"N"](de);return de.delete(),Ae}}t.Manifold.union=Sn("Union"),t.Manifold.difference=Sn("Difference"),t.Manifold.intersection=Sn("Intersection");function Gn(F,W,de){return I(Ae=>function(Ne){if(Ae.failed)return W-1;try{let it=Xe(Ne,"double"),kt=Xe(Ne+8,"double"),_t=Xe(Ne+16,"double");return F([it,kt,_t])}catch(it){return Ae.failed=!0,Ae.failure=it,W-1}},"di",de)}t.Manifold.levelSet=function(F,W,de,Ae=0,Ne=-1){let it={min:{x:W.min[0],y:W.min[1],z:W.min[2]},max:{x:W.max[0],y:W.max[1],z:W.max[2]}};return Q(Gn(F,Ae,kt=>t._LevelSet(kt,it,de,Ae,Ne)))},t.ExecutionContext.prototype.fromMesh=function(F){return Q(F?.[zt]?this._FromMesh64(F):this._FromMesh(F))},t.ExecutionContext.prototype.levelSet=function(F,W,de,Ae=0,Ne=-1){let it={min:{x:W.min[0],y:W.min[1],z:W.min[2]},max:{x:W.max[0],y:W.max[1],z:W.max[2]}};return Q(Gn(F,Ae,kt=>this._LevelSet(kt,it,de,Ae,Ne)))};function jn(F,W){x(F,W,de=>de instanceof Array?{x:de[0],y:de[1],z:de[2]}:de)}t.Manifold.hull=function(...F){F.length==1&&(F=F[0]);let W=[],de=new t.Vector_vec3;for(let _t of F)_t instanceof wn?W.push(_t):fe(_t)?jn(de,[_t]):jn(de,_t);if(de.size()==0){let _t=new t.Vector_manifold;x(_t,W),de.delete();let Yt=t._manifoldHull(_t);return _t.delete(),Q(Yt)}let Ae=1/0;for(let _t of W){let Yt=V(_t);if(Yt!=="NoError")throw de.delete(),new t.ManifoldError(Yt);t._manifoldCollectVertices(de,_t),_t._IsEmpty()||(Ae=Math.min(Ae,_t._GetPrecision()))}let Ne=t._manifoldHullPoints(de);if(de.delete(),!isFinite(Ae)||Ae==Ne._GetPrecision())return Q(Ne);let it=Ne._WithPrecision(Ae);Ne.delete();let kt=it._Hull();return it.delete(),Q(kt)},t.Manifold.prototype=Object.create(wn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>F=>F instanceof wn}),t.triangulate=function(F,W=-1,de=!0){let{points:Ae,offsets:Ne}=Me(F),it=t._Triangulate(Ae,Ne,W,de),kt=it.length/3,_t=new Array(kt);for(let Yt=0,rn=0;Yt<kt;Yt++,rn+=3)_t[Yt]=[it[rn],it[rn+1],it[rn+2]];return _t},t.version=function(){let F=t._Version();return[F[0],F[1],F[2]]}};var l=[],c="./this.program",u=(x,y)=>{throw y},h=document.currentScript.src,f="";function d(x){return t.locateFile?t.locateFile(x,f):f+x}var g,v;if(s){var p=o("node:fs");h.startsWith("file:")&&(f=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),v=x=>{x=U(x)?new URL(x):x;var y=p.readFileSync(x);return y},g=async(x,y=!0)=>{x=U(x)?new URL(x):x;var A=p.readFileSync(x,y?void 0:"utf8");return A},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(x,y)=>{throw process.exitCode=x,y}}else if(i||r){try{f=new URL(".",h).href}catch{}r&&(v=x=>{var y=new XMLHttpRequest;return y.open("GET",x,!1),y.responseType="arraybuffer",y.send(null),new Uint8Array(y.response)}),g=async x=>{if(U(x))return new Promise((A,I)=>{var V=new XMLHttpRequest;V.open("GET",x,!0),V.responseType="arraybuffer",V.onload=()=>{if(V.status==200||V.status==0&&V.response){A(V.response);return}I(V.status)},V.onerror=I,V.send(null)});var y=await fetch(x,{credentials:"same-origin"});if(y.ok)return y.arrayBuffer();throw new Error(y.status+" : "+y.url)}}var m=console.log.bind(console),w=console.error.bind(console),b,E=!1,U=x=>x.startsWith("file://"),D,R,N,X,_,M,Y,P,L,k,B,re,ee=!1;function ve(){var x=Oo.buffer;N=new Int8Array(x),_=new Int16Array(x),X=new Uint8Array(x),M=new Uint16Array(x),Y=new Int32Array(x),P=new Uint32Array(x),L=new Float32Array(x),k=new Float64Array(x),B=new BigInt64Array(x),re=new BigUint64Array(x)}function ge(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)_e(t.preRun.shift());z(dt)}function Te(){ee=!0,Ir.K()}function $(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)gt(t.postRun.shift());z(bt)}function J(x){t.onAbort?.(x),x="Aborted("+x+")",w(x),E=!0,x+=". Build with -sASSERTIONS for more info.";var y=new WebAssembly.RuntimeError(x);throw R?.(y),y}var H;function q(){return t.locateFile?d("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function se(x){if(x==H&&b)return new Uint8Array(b);if(v)return v(x);throw"both async and sync fetching of the wasm failed"}async function ce(x){if(!b)try{var y=await g(x);return new Uint8Array(y)}catch{}return se(x)}async function Se(x,y){try{var A=await ce(x),I=await WebAssembly.instantiate(A,y);return I}catch(V){w(`failed to asynchronously prepare wasm: ${V}`),J(V)}}async function Re(x,y,A){if(!x&&!U(y)&&!s)try{var I=fetch(y,{credentials:"same-origin"}),V=await WebAssembly.instantiateStreaming(I,A);return V}catch(K){w(`wasm streaming compile failed: ${K}`),w("falling back to ArrayBuffer instantiation")}return Se(y,A)}function be(){var x={a:im};return x}async function De(){function x(K,ne){return Ir=K.exports,Ir=rm(Ir),nm(Ir),ve(),Ir}function y(K){return x(K.instance)}var A=be();if(t.instantiateWasm)return new Promise((K,ne)=>{t.instantiateWasm(A,(Q,fe)=>{K(x(Q,fe))})});H??(H=q());var I=await Re(b,H,A),V=y(I);return V}class Fe{constructor(y){gh(this,"name","ExitStatus");this.message=`Program terminated with exit(${y})`,this.status=y}}var z=x=>{for(;x.length>0;)x.shift()(t)},bt=[],gt=x=>bt.push(x),dt=[],_e=x=>dt.push(x);function Xe(x,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":return N[x>>>0];case"i8":return N[x>>>0];case"i16":return _[x>>>1>>>0];case"i32":return Y[x>>>2>>>0];case"i64":return B[x>>>3>>>0];case"float":return L[x>>>2>>>0];case"double":return k[x>>>3>>>0];case"*":return P[x>>>2>>>0];default:J(`invalid type for getValue: ${y}`)}}var Ce=!0;function T(x,y,A="i8"){switch(A.endsWith("*")&&(A="*"),A){case"i1":N[x>>>0]=y;break;case"i8":N[x>>>0]=y;break;case"i16":_[x>>>1>>>0]=y;break;case"i32":Y[x>>>2>>>0]=y;break;case"i64":B[x>>>3>>>0]=BigInt(y);break;case"float":L[x>>>2>>>0]=y;break;case"double":k[x>>>3>>>0]=y;break;case"*":P[x>>>2>>>0]=y;break;default:J(`invalid type for setValue: ${A}`)}}class S{constructor(y){this.excPtr=y,this.ptr=y-24}set_type(y){P[this.ptr+4>>>2>>>0]=y}get_type(){return P[this.ptr+4>>>2>>>0]}set_destructor(y){P[this.ptr+8>>>2>>>0]=y}get_destructor(){return P[this.ptr+8>>>2>>>0]}set_caught(y){y=y?1:0,N[this.ptr+12>>>0]=y}get_caught(){return N[this.ptr+12>>>0]!=0}set_rethrown(y){y=y?1:0,N[this.ptr+13>>>0]=y}get_rethrown(){return N[this.ptr+13>>>0]!=0}init(y,A){this.set_adjusted_ptr(0),this.set_type(y),this.set_destructor(A)}set_adjusted_ptr(y){P[this.ptr+16>>>2>>>0]=y}get_adjusted_ptr(){return P[this.ptr+16>>>2>>>0]}}var ie=0,he=0;function ye(x,y,A){x>>>=0,y>>>=0,A>>>=0;var I=new S(x);throw I.init(y,A),ie=x,he++,ie}var pe=()=>J(""),Oe={},Ue=x=>{for(;x.length;){var y=x.pop(),A=x.pop();A(y)}};function Be(x){return this.fromWireType(P[x>>>2>>>0])}var at={},we={},He={},st=class extends Error{constructor(y){super(y),this.name="InternalError"}},je=x=>{throw new st(x)},Ie=(x,y,A)=>{x.forEach(Q=>He[Q]=y);function I(Q){var fe=A(Q);fe.length!==x.length&&je("Mismatched type converter count");for(var Me=0;Me<x.length;++Me)ae(x[Me],fe[Me])}var V=new Array(y.length),K=[],ne=0;for(let[Q,fe]of y.entries())we.hasOwnProperty(fe)?V[Q]=we[fe]:(K.push(fe),at.hasOwnProperty(fe)||(at[fe]=[]),at[fe].push(()=>{V[Q]=we[fe],++ne,ne===K.length&&I(V)}));K.length===0&&I(V)},ht=function(x){x>>>=0;var y=Oe[x];delete Oe[x];var A=y.rawConstructor,I=y.rawDestructor,V=y.fields,K=V.map(ne=>ne.getterReturnType).concat(V.map(ne=>ne.setterArgumentType));Ie([x],K,ne=>{var Q={};for(var[fe,Me]of V.entries()){let Ee=ne[fe],Pe=Me.getter,Ye=Me.getterContext,Ze=ne[fe+V.length],tt=Me.setter,ot=Me.setterContext;Q[Me.fieldName]={read:ft=>Ee.fromWireType(Pe(Ye,ft)),write:(ft,yt)=>{var Bt=[];tt(ot,ft,Ze.toWireType(Bt,yt)),Ue(Bt)},optional:Ee.optional}}return[{name:y.name,fromWireType:Ee=>{var Pe={};for(var Ye in Q)Pe[Ye]=Q[Ye].read(Ee);return I(Ee),Pe},toWireType:(Ee,Pe)=>{for(var Ye in Q)if(!(Ye in Pe)&&!Q[Ye].optional)throw new TypeError(`Missing field: "${Ye}"`);var Ze=A();for(Ye in Q)Q[Ye].write(Ze,Pe[Ye]);return Ee!==null&&Ee.push(I,Ze),Ze},readValueFromPointer:Be,destructorFunction:I}]})},Ge=x=>{x>>>=0;for(var y="";;){var A=X[x++>>>0];if(!A)return y;y+=String.fromCharCode(A)}},St=class extends Error{constructor(y){super(y),this.name="BindingError"}},G=x=>{throw new St(x)};function qe(x,y,A={}){var I=y.name;if(x||G(`type "${I}" must have a positive integer typeid pointer`),we.hasOwnProperty(x)){if(A.ignoreDuplicateRegistrations)return;G(`Cannot register type '${I}' twice`)}if(we[x]=y,delete He[x],at.hasOwnProperty(x)){var V=at[x];delete at[x],V.forEach(K=>K())}}function ae(x,y,A={}){return qe(x,y,A)}var xe=(x,y,A)=>{switch(y){case 1:return A?I=>N[I>>>0]:I=>X[I>>>0];case 2:return A?I=>_[I>>>1>>>0]:I=>M[I>>>1>>>0];case 4:return A?I=>Y[I>>>2>>>0]:I=>P[I>>>2>>>0];case 8:return A?I=>B[I>>>3>>>0]:I=>re[I>>>3>>>0];default:throw new TypeError(`invalid integer width (${y}): ${x}`)}},ue=function(x,y,A,I,V){x>>>=0,y>>>=0,A>>>=0,y=Ge(y);let K=I===0n,ne=Q=>Q;if(K){let Q=A*8;ne=fe=>BigInt.asUintN(Q,fe),V=ne(V)}ae(x,{name:y,fromWireType:ne,toWireType:(Q,fe)=>(typeof fe=="number"&&(fe=BigInt(fe)),fe),readValueFromPointer:xe(y,A,!K),destructorFunction:null})};function me(x,y,A,I){x>>>=0,y>>>=0,y=Ge(y),ae(x,{name:y,fromWireType:function(V){return!!V},toWireType:function(V,K){return K?A:I},readValueFromPointer:function(V){return this.fromWireType(X[V>>>0])},destructorFunction:null})}var Ve=x=>({count:x.count,deleteScheduled:x.deleteScheduled,preservePointerOnDelete:x.preservePointerOnDelete,ptr:x.ptr,ptrType:x.ptrType,smartPtr:x.smartPtr,smartPtrType:x.smartPtrType}),ct=x=>{function y(A){return A.$$.ptrType.registeredClass.name}G(y(x)+" instance already deleted")},xt=!1,Ke=x=>{},Dt=x=>{x.smartPtr?x.smartPtrType.rawDestructor(x.smartPtr):x.ptrType.registeredClass.rawDestructor(x.ptr)},Ot=x=>{x.count.value-=1;var y=x.count.value===0;y&&Dt(x)},sn=x=>globalThis.FinalizationRegistry?(xt=new FinalizationRegistry(y=>{Ot(y.$$)}),sn=y=>{var A=y.$$,I=!!A.smartPtr;if(I){var V={$$:A};xt.register(y,V,y)}return y},Ke=y=>xt.unregister(y),sn(x)):(sn=y=>y,x),ri=[],bn=()=>{for(;ri.length;){var x=ri.pop();x.$$.deleteScheduled=!1,x.delete()}},hi,di=()=>{let x=fi.prototype;Object.assign(x,{isAliasOf(A){if(!(this instanceof fi)||!(A instanceof fi))return!1;var I=this.$$.ptrType.registeredClass,V=this.$$.ptr;A.$$=A.$$;for(var K=A.$$.ptrType.registeredClass,ne=A.$$.ptr;I.baseClass;)V=I.upcast(V),I=I.baseClass;for(;K.baseClass;)ne=K.upcast(ne),K=K.baseClass;return I===K&&V===ne},clone(){if(this.$$.ptr||ct(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var A=sn(Object.create(Object.getPrototypeOf(this),{$$:{value:Ve(this.$$)}}));return A.$$.count.value+=1,A.$$.deleteScheduled=!1,A},delete(){this.$$.ptr||ct(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&G("Object already scheduled for deletion"),Ke(this),Ot(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ct(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&G("Object already scheduled for deletion"),ri.push(this),ri.length===1&&hi&&hi(bn),this.$$.deleteScheduled=!0,this}});let y=Symbol.dispose;y&&(x[y]=x.delete)};function fi(){}var fn=(x,y)=>Object.defineProperty(y,"name",{value:x}),nr={},wi=(x,y,A)=>{if(x[y].overloadTable===void 0){var I=x[y];x[y]=function(...V){return x[y].overloadTable.hasOwnProperty(V.length)||G(`Function '${A}' called with an invalid number of arguments (${V.length}) - expects one of (${x[y].overloadTable})!`),x[y].overloadTable[V.length].apply(this,V)},x[y].overloadTable=[],x[y].overloadTable[I.argCount]=I}},ir=(x,y,A)=>{t.hasOwnProperty(x)?((A===void 0||t[x].overloadTable!==void 0&&t[x].overloadTable[A]!==void 0)&&G(`Cannot register public name '${x}' twice`),wi(t,x,x),t[x].overloadTable.hasOwnProperty(A)&&G(`Cannot register multiple overloads of a function with the same number of arguments (${A})!`),t[x].overloadTable[A]=y):(t[x]=y,t[x].argCount=A)},No=48,pl=57,ml=x=>{x=x.replace(/[^a-zA-Z0-9_]/g,"$");var y=x.charCodeAt(0);return y>=No&&y<=pl?`_${x}`:x};function gl(x,y,A,I,V,K,ne,Q){this.name=x,this.constructor=y,this.instancePrototype=A,this.rawDestructor=I,this.baseClass=V,this.getActualType=K,this.upcast=ne,this.downcast=Q,this.pureVirtualFunctions=[]}var C=(x,y,A)=>{for(;y!==A;)y.upcast||G(`Expected null or instance of ${A.name}, got an instance of ${y.name}`),x=y.upcast(x),y=y.baseClass;return x},Z=x=>{if(x===null)return"null";var y=typeof x;return y==="object"||y==="array"||y==="function"?x.toString():""+x};function oe(x,y){if(y===null)return this.isReference&&G(`null is not a valid ${this.name}`),0;y.$$||G(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||G(`Cannot pass deleted object as a pointer of type ${this.name}`);var A=y.$$.ptrType.registeredClass,I=C(y.$$.ptr,A,this.registeredClass);return I}function le(x,y){var A;if(y===null)return this.isReference&&G(`null is not a valid ${this.name}`),this.isSmartPointer?(A=this.rawConstructor(),x!==null&&x.push(this.rawDestructor,A),A):0;(!y||!y.$$)&&G(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||G(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&y.$$.ptrType.isConst&&G(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);var I=y.$$.ptrType.registeredClass;if(A=C(y.$$.ptr,I,this.registeredClass),this.isSmartPointer)switch(y.$$.smartPtr===void 0&&G("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:y.$$.smartPtrType===this?A=y.$$.smartPtr:G(`Cannot convert argument of type ${y.$$.smartPtrType?y.$$.smartPtrType.name:y.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:A=y.$$.smartPtr;break;case 2:if(y.$$.smartPtrType===this)A=y.$$.smartPtr;else{var V=y.clone();A=this.rawShare(A,an.toHandle(()=>V.delete())),x!==null&&x.push(this.rawDestructor,A)}break;default:G("Unsupported sharing policy")}return A}function te(x,y){if(y===null)return this.isReference&&G(`null is not a valid ${this.name}`),0;y.$$||G(`Cannot pass "${Z(y)}" as a ${this.name}`),y.$$.ptr||G(`Cannot pass deleted object as a pointer of type ${this.name}`),y.$$.ptrType.isConst&&G(`Cannot convert argument of type ${y.$$.ptrType.name} to parameter type ${this.name}`);var A=y.$$.ptrType.registeredClass,I=C(y.$$.ptr,A,this.registeredClass);return I}var Le=(x,y,A)=>{if(y===A)return x;if(A.baseClass===void 0)return null;var I=Le(x,y,A.baseClass);return I===null?null:A.downcast(I)},$e={},et=(x,y)=>{for(y===void 0&&G("ptr should not be undefined");x.baseClass;)y=x.upcast(y),x=x.baseClass;return y},nt=(x,y)=>(y=et(x,y),$e[y]),ut=(x,y)=>{(!y.ptrType||!y.ptr)&&je("makeClassHandle requires ptr and ptrType");var A=!!y.smartPtrType,I=!!y.smartPtr;return A!==I&&je("Both smartPtrType and smartPtr must be specified"),y.count={value:1},sn(Object.create(x,{$$:{value:y,writable:!0}}))};function pt(x){var y=this.getPointee(x);if(!y)return this.destructor(x),null;var A=nt(this.registeredClass,y);if(A!==void 0){if(A.$$.count.value===0)return A.$$.ptr=y,A.$$.smartPtr=x,A.clone();var I=A.clone();return this.destructor(x),I}function V(){return this.isSmartPointer?ut(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:y,smartPtrType:this,smartPtr:x}):ut(this.registeredClass.instancePrototype,{ptrType:this,ptr:x})}var K=this.registeredClass.getActualType(y),ne=nr[K];if(!ne)return V.call(this);var Q;this.isConst?Q=ne.constPointerType:Q=ne.pointerType;var fe=Le(y,this.registeredClass,Q.registeredClass);return fe===null?V.call(this):this.isSmartPointer?ut(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:fe,smartPtrType:this,smartPtr:x}):ut(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:fe})}var rt=()=>{Object.assign(Pt.prototype,{getPointee(x){return this.rawGetPointee&&(x=this.rawGetPointee(x)),x},destructor(x){this.rawDestructor?.(x)},readValueFromPointer:Be,fromWireType:pt})};function Pt(x,y,A,I,V,K,ne,Q,fe,Me,Ee){this.name=x,this.registeredClass=y,this.isReference=A,this.isConst=I,this.isSmartPointer=V,this.pointeeType=K,this.sharingPolicy=ne,this.rawGetPointee=Q,this.rawConstructor=fe,this.rawShare=Me,this.rawDestructor=Ee,!V&&y.baseClass===void 0?I?(this.toWireType=oe,this.destructorFunction=null):(this.toWireType=te,this.destructorFunction=null):this.toWireType=le}var Gt=(x,y,A)=>{t.hasOwnProperty(x)||je("Replacing nonexistent public symbol"),t[x].overloadTable!==void 0&&A!==void 0?t[x].overloadTable[A]=y:(t[x]=y,t[x].argCount=A)},Xt=x=>$s.get(x),On=(x,y,A=[],I=!1)=>{var V=Xt(y),K=V(...A);function ne(Q){return x[0]=="p"?Q>>>0:Q}return ne(K)},Nt=(x,y,A=!1)=>(...I)=>On(x,y,I,A),Je=(x,y,A=!1)=>{x=Ge(x);function I(){if(x.includes("p"))return Nt(x,y,A);var K=Xt(y);return K}var V=I();return typeof V!="function"&&G(`unknown function pointer with signature ${x}: ${y}`),V};class pn extends Error{}var Ut=x=>{var y=ph(x),A=Ge(y);return Oi(y),A},Tn=(x,y)=>{var A=[],I={};function V(K){if(!I[K]&&!we[K]){if(He[K]){He[K].forEach(V);return}A.push(K),I[K]=!0}}throw y.forEach(V),new pn(`${x}: `+A.map(Ut).join([", "]))};function rr(x,y,A,I,V,K,ne,Q,fe,Me,Ee,Pe,Ye){x>>>=0,y>>>=0,A>>>=0,I>>>=0,V>>>=0,K>>>=0,ne>>>=0,Q>>>=0,fe>>>=0,Me>>>=0,Ee>>>=0,Pe>>>=0,Ye>>>=0,Ee=Ge(Ee),K=Je(V,K),Q&&(Q=Je(ne,Q)),Me&&(Me=Je(fe,Me)),Ye=Je(Pe,Ye);var Ze=ml(Ee);ir(Ze,function(){Tn(`Cannot construct ${Ee} due to unbound types`,[I])}),Ie([x,y,A],I?[I]:[],tt=>{var Sn;tt=tt[0];var ot,ft;I?(ot=tt.registeredClass,ft=ot.instancePrototype):ft=fi.prototype;var yt=fn(Ee,function(...Gn){if(Object.getPrototypeOf(this)!==Bt)throw new St(`Use 'new' to construct ${Ee}`);if(zt.constructor_body===void 0)throw new St(`${Ee} has no accessible constructor`);var jn=zt.constructor_body[Gn.length];if(jn===void 0)throw new St(`Tried to invoke ctor of ${Ee} with invalid number of parameters (${Gn.length}) - expected (${Object.keys(zt.constructor_body).toString()}) parameters instead!`);return jn.apply(this,Gn)}),Bt=Object.create(ft,{constructor:{value:yt}});yt.prototype=Bt;var zt=new gl(Ee,yt,Bt,Ye,ot,K,Q,Me);zt.baseClass&&((Sn=zt.baseClass).__derivedClasses??(Sn.__derivedClasses=[]),zt.baseClass.__derivedClasses.push(zt));var xn=new Pt(Ee,zt,!0,!1,!1),mn=new Pt(Ee+"*",zt,!1,!1,!1),wn=new Pt(Ee+" const*",zt,!1,!0,!1);return nr[x]={pointerType:mn,constPointerType:wn},Gt(Ze,yt),[xn,mn,wn]})}var Mn=(x,y)=>{for(var A=[],I=0;I<x;I++)A.push(P[y+I*4>>>2>>>0]);return A};function Ys(x){for(var y=1;y<x.length;++y)if(x[y]!==null&&x[y].destructorFunction===void 0)return!0;return!1}var Qt={ftfn:function(y,A,I,V,K,ne,Q,fe){return function(Me){var Ee=fe(null,Me),Pe=I(V,Ee),Ye=ne(Pe);return Ye}},ftf:function(y,A,I,V,K,ne,Q){return function(){var fe=I(V),Me=ne(fe);return Me}},tffn:function(y,A,I,V,K,ne,Q){return function(){var fe=Q(null,this);I(V,fe)}},ttfn:function(y,A,I,V,K,ne,Q){return function(){var fe=Q(null,this),Me=I(V,fe),Ee=ne(Me);return Ee}},ttfnn:function(y,A,I,V,K,ne,Q,fe){return function(Me){var Ee=Q(null,this),Pe=fe(null,Me),Ye=I(V,Ee,Pe),Ze=ne(Ye);return Ze}},ttfnntnnn:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe,Ye,Ze){return function(tt,ot,ft,yt,Bt){var zt=Q(null,this),xn=fe(null,tt),mn=Me(null,ot),wn=Ee(null,ft),Sn=Pe(null,yt),Gn=Ye(null,Bt),jn=I(V,zt,xn,mn,wn,Sn,Gn);Ze(mn);var F=ne(jn);return F}},tffnt:function(y,A,I,V,K,ne,Q,fe,Me){return function(Ee){var Pe=Q(null,this),Ye=fe(null,Ee);I(V,Pe,Ye),Me(Ye)}},tffnnt:function(y,A,I,V,K,ne,Q,fe,Me,Ee){return function(Pe,Ye){var Ze=Q(null,this),tt=fe(null,Pe),ot=Me(null,Ye);I(V,Ze,tt,ot),Ee(ot)}},ttfnnt:function(y,A,I,V,K,ne,Q,fe,Me,Ee){return function(Pe,Ye){var Ze=Q(null,this),tt=fe(null,Pe),ot=Me(null,Ye),ft=I(V,Ze,tt,ot);Ee(ot);var yt=ne(ft);return yt}},tffnn:function(y,A,I,V,K,ne,Q,fe){return function(Me){var Ee=Q(null,this),Pe=fe(null,Me);I(V,Ee,Pe)}},tffnnn:function(y,A,I,V,K,ne,Q,fe,Me){return function(Ee,Pe){var Ye=Q(null,this),Ze=fe(null,Ee),tt=Me(null,Pe);I(V,Ye,Ze,tt)}},ttfnnn:function(y,A,I,V,K,ne,Q,fe,Me){return function(Ee,Pe){var Ye=Q(null,this),Ze=fe(null,Ee),tt=Me(null,Pe),ot=I(V,Ye,Ze,tt),ft=ne(ot);return ft}},ttfnt:function(y,A,I,V,K,ne,Q,fe,Me){return function(Ee){var Pe=Q(null,this),Ye=fe(null,Ee),Ze=I(V,Pe,Ye);Me(Ye);var tt=ne(Ze);return tt}},ttfnnnnt:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe,Ye){return function(Ze,tt,ot,ft){var yt=Q(null,this),Bt=fe(null,Ze),zt=Me(null,tt),xn=Ee(null,ot),mn=Pe(null,ft),wn=I(V,yt,Bt,zt,xn,mn);Ye(mn);var Sn=ne(wn);return Sn}},ftfnn:function(y,A,I,V,K,ne,Q,fe,Me){return function(Ee,Pe){var Ye=fe(null,Ee),Ze=Me(null,Pe),tt=I(V,Ye,Ze),ot=ne(tt);return ot}},ftftn:function(y,A,I,V,K,ne,Q,fe,Me,Ee){return function(Pe,Ye){var Ze=fe(null,Pe),tt=Me(null,Ye),ot=I(V,Ze,tt);Ee(Ze);var ft=ne(ot);return ft}},ftfnt:function(y,A,I,V,K,ne,Q,fe,Me,Ee){return function(Pe,Ye){var Ze=fe(null,Pe),tt=Me(null,Ye),ot=I(V,Ze,tt);Ee(tt);var ft=ne(ot);return ft}},fffnn:function(y,A,I,V,K,ne,Q,fe,Me){return function(Ee,Pe){var Ye=fe(null,Ee),Ze=Me(null,Pe);I(V,Ye,Ze)}},ttfntn:function(y,A,I,V,K,ne,Q,fe,Me,Ee){return function(Pe,Ye){var Ze=Q(null,this),tt=fe(null,Pe),ot=Me(null,Ye),ft=I(V,Ze,tt,ot);Ee(tt);var yt=ne(ft);return yt}},ttfnnnn:function(y,A,I,V,K,ne,Q,fe,Me,Ee){return function(Pe,Ye,Ze){var tt=Q(null,this),ot=fe(null,Pe),ft=Me(null,Ye),yt=Ee(null,Ze),Bt=I(V,tt,ot,ft,yt),zt=ne(Bt);return zt}},ttfntt:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe){return function(Ye,Ze){var tt=Q(null,this),ot=fe(null,Ye),ft=Me(null,Ze),yt=I(V,tt,ot,ft);Ee(ot),Pe(ft);var Bt=ne(yt);return Bt}},ftfnnntn:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe,Ye,Ze){return function(tt,ot,ft,yt,Bt){var zt=fe(null,tt),xn=Me(null,ot),mn=Ee(null,ft),wn=Pe(null,yt),Sn=Ye(null,Bt),Gn=I(V,zt,xn,mn,wn,Sn);Ze(wn);var jn=ne(Gn);return jn}},ftfnnnnt:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe,Ye,Ze){return function(tt,ot,ft,yt,Bt){var zt=fe(null,tt),xn=Me(null,ot),mn=Ee(null,ft),wn=Pe(null,yt),Sn=Ye(null,Bt),Gn=I(V,zt,xn,mn,wn,Sn);Ze(Sn);var jn=ne(Gn);return jn}},ftfnnnn:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe){return function(Ye,Ze,tt,ot){var ft=fe(null,Ye),yt=Me(null,Ze),Bt=Ee(null,tt),zt=Pe(null,ot),xn=I(V,ft,yt,Bt,zt),mn=ne(xn);return mn}},ftfntn:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe){return function(Ye,Ze,tt){var ot=fe(null,Ye),ft=Me(null,Ze),yt=Ee(null,tt),Bt=I(V,ot,ft,yt);Pe(ft);var zt=ne(Bt);return zt}},ftfntnnn:function(y,A,I,V,K,ne,Q,fe,Me,Ee,Pe,Ye,Ze){return function(tt,ot,ft,yt,Bt){var zt=fe(null,tt),xn=Me(null,ot),mn=Ee(null,ft),wn=Pe(null,yt),Sn=Ye(null,Bt),Gn=I(V,zt,xn,mn,wn,Sn);Ze(xn);var jn=ne(Gn);return jn}},fff:function(y,A,I,V,K,ne,Q){return function(){I(V)}}};function Si(x,y,A,I){let V=[y?"t":"f",A?"t":"f",I?"t":"f"];for(let K=y?1:2;K<x.length;++K){let ne=x[K],Q="";ne.destructorFunction===void 0?Q="u":ne.destructorFunction===null?Q="n":Q="t",V.push(Q)}return V.join("")}function Cr(x,y,A,I,V,K){var ne=y.length;ne<2&&G("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Q=y[1]!==null&&A!==null,fe=Ys(y),Me=!y[0].isVoid,Ee=y[0],Pe=y[1],Ye=[x,G,I,V,Ue,Ee.fromWireType.bind(Ee),Pe?.toWireType.bind(Pe)],Ze=2;Ze<ne;++Ze){var tt=y[Ze];Ye.push(tt.toWireType.bind(tt))}if(!fe)for(var Ze=Q?1:2;Ze<y.length;++Ze)y[Ze].destructorFunction!==null&&Ye.push(y[Ze].destructorFunction);var ot=Si(y,Q,Me,K),ft=Qt[ot](...Ye);return fn(x,ft)}var Hn=function(x,y,A,I,V,K){x>>>=0,A>>>=0,I>>>=0,V>>>=0,K>>>=0;var ne=Mn(y,A);V=Je(I,V),Ie([],[x],Q=>{Q=Q[0];var fe=`constructor ${Q.name}`;if(Q.registeredClass.constructor_body===void 0&&(Q.registeredClass.constructor_body=[]),Q.registeredClass.constructor_body[y-1]!==void 0)throw new St(`Cannot register multiple constructors with identical number of parameters (${y-1}) for class '${Q.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Q.registeredClass.constructor_body[y-1]=()=>{Tn(`Cannot construct ${Q.name} due to unbound types`,ne)},Ie([],ne,Me=>(Me.splice(1,0,null),Q.registeredClass.constructor_body[y-1]=Cr(fe,Me,null,V,K),[])),[]})},rs=x=>{x=x.trim();let y=x.indexOf("(");return y===-1?x:x.slice(0,y)},vl=function(x,y,A,I,V,K,ne,Q,fe,Me){x>>>=0,y>>>=0,I>>>=0,V>>>=0,K>>>=0,ne>>>=0;var Ee=Mn(A,I);y=Ge(y),y=rs(y),K=Je(V,K,fe),Ie([],[x],Pe=>{Pe=Pe[0];var Ye=`${Pe.name}.${y}`;y.startsWith("@@")&&(y=Symbol[y.substring(2)]),Q&&Pe.registeredClass.pureVirtualFunctions.push(y);function Ze(){Tn(`Cannot call ${Ye} due to unbound types`,Ee)}var tt=Pe.registeredClass.instancePrototype,ot=tt[y];return ot===void 0||ot.overloadTable===void 0&&ot.className!==Pe.name&&ot.argCount===A-2?(Ze.argCount=A-2,Ze.className=Pe.name,tt[y]=Ze):(wi(tt,y,Ye),tt[y].overloadTable[A-2]=Ze),Ie([],Ee,ft=>{var yt=Cr(Ye,ft,Pe,K,ne,fe);return tt[y].overloadTable===void 0?(yt.argCount=A-2,tt[y]=yt):tt[y].overloadTable[A-2]=yt,[]}),[]})},Fo=function(x,y,A){x>>>=0,y>>>=0,x=Ge(x),Ie([],[y],I=>(I=I[0],t[x]=I.fromWireType(A),[]))},ih=[],Rr=[0,1,,1,null,1,!0,1,!1,1];function xl(x){x>>>=0,x>9&&--Rr[x+1]===0&&(Rr[x]=void 0,ih.push(x))}var an={toValue:x=>(x||G(`Cannot use deleted val. handle = ${x}`),Rr[x]),toHandle:x=>{switch(x){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let y=ih.pop()||Rr.length;return Rr[y]=x,Rr[y+1]=1,y}}}},rh={name:"emscripten::val",fromWireType:x=>{var y=an.toValue(x);return xl(x),y},toWireType:(x,y)=>an.toHandle(y),readValueFromPointer:Be,destructorFunction:null};function np(x){return x>>>=0,ae(x,rh)}var yl=(x,y,A)=>{switch(y){case 1:return A?function(I){return this.fromWireType(N[I>>>0])}:function(I){return this.fromWireType(X[I>>>0])};case 2:return A?function(I){return this.fromWireType(_[I>>>1>>>0])}:function(I){return this.fromWireType(M[I>>>1>>>0])};case 4:return A?function(I){return this.fromWireType(Y[I>>>2>>>0])}:function(I){return this.fromWireType(P[I>>>2>>>0])};default:throw new TypeError(`invalid integer width (${y}): ${x}`)}};function ip(x){return x===0?"object":x===1?"number":"string"}function rp(x,y,A,I,V){x>>>=0,y>>>=0,A>>>=0,y=Ge(y);let K=ip(V);switch(K){case"object":{let Me=function(){};Me.values={},ae(x,{name:y,constructor:Me,valueType:K,fromWireType:function(Ee){return this.constructor.values[Ee]},toWireType:(Ee,Pe)=>Pe.value,readValueFromPointer:yl(y,A,I),destructorFunction:null}),ir(y,Me);break}case"number":{var ne={};ae(x,{name:y,keysMap:ne,valueType:K,fromWireType:Me=>Me,toWireType:(Me,Ee)=>Ee,readValueFromPointer:yl(y,A,I),destructorFunction:null}),ir(y,ne),delete t[y].argCount;break}case"string":{var Q={},fe={},ne={};ae(x,{name:y,valuesMap:Q,reverseMap:fe,keysMap:ne,valueType:K,fromWireType:function(Ee){return this.reverseMap[Ee]},toWireType:function(Ee,Pe){return this.valuesMap[Pe]},readValueFromPointer:yl(y,A,I),destructorFunction:null}),ir(y,ne),delete t[y].argCount;break}}}var sh=(x,y)=>{var A=we[x];return A===void 0&&G(`${y} has unknown type ${Ut(x)}`),A};function sp(x,y,A){x>>>=0,y>>>=0;var I=sh(x,"enum");switch(y=Ge(y),I.valueType){case"object":{var V=I.constructor,K=Object.create(I.constructor.prototype,{value:{value:A},constructor:{value:fn(`${I.name}_${y}`,function(){})}});V.values[A]=K,V[y]=K;break}case"number":{I.keysMap[y]=A;break}case"string":{I.valuesMap[y]=A,I.reverseMap[A]=y,I.keysMap[y]=y;break}}}var op=(x,y)=>{switch(y){case 4:return function(A){return this.fromWireType(L[A>>>2>>>0])};case 8:return function(A){return this.fromWireType(k[A>>>3>>>0])};default:throw new TypeError(`invalid float width (${y}): ${x}`)}},ap=function(x,y,A){x>>>=0,y>>>=0,A>>>=0,y=Ge(y),ae(x,{name:y,fromWireType:I=>I,toWireType:(I,V)=>V,readValueFromPointer:op(y,A),destructorFunction:null})};function lp(x,y,A,I,V,K,ne,Q){x>>>=0,A>>>=0,I>>>=0,V>>>=0,K>>>=0;var fe=Mn(y,A);x=Ge(x),x=rs(x),V=Je(I,V,ne),ir(x,function(){Tn(`Cannot call ${x} due to unbound types`,fe)},y-1),Ie([],fe,Me=>{var Ee=[Me[0],null].concat(Me.slice(1));return Gt(x,Cr(x,Ee,null,V,K,ne),y-1),[]})}var cp=function(x,y,A,I,V){x>>>=0,y>>>=0,A>>>=0,y=Ge(y);let K=I===0,ne=fe=>fe;if(K){var Q=32-8*A;ne=fe=>fe<<Q>>>Q,V=ne(V)}ae(x,{name:y,fromWireType:ne,toWireType:(fe,Me)=>Me,readValueFromPointer:xe(y,A,I!==0),destructorFunction:null})},up=(x,y,A)=>{let I=(V,K)=>{let ne=0;return{next(){if(ne>=V)return{done:!0};let Q=ne;return ne++,{value:K(Q),done:!1}},[Symbol.iterator](){return this}}};x[Symbol.iterator]||(x[Symbol.iterator]=function(){let V=this[y]();return I(V,K=>this[A](K))})},hp=function(x,y,A,I){x>>>=0,y>>>=0,A>>>=0,I>>>=0,A=Ge(A),I=Ge(I),Ie([],[x,y],V=>{let K=V[0];return up(K.registeredClass.instancePrototype,A,I),[]})};function dp(x,y,A){x>>>=0,A>>>=0;var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],V=I[y];function K(ne){var Q=P[ne>>>2>>>0],fe=P[ne+4>>>2>>>0];return new V(N.buffer,fe,Q)}A=Ge(A),ae(x,{name:A,fromWireType:K,readValueFromPointer:K},{ignoreDuplicateRegistrations:!0})}var fp=Object.assign({optional:!0},rh);function pp(x,y){x>>>=0,y>>>=0,ae(x,fp)}var mp=(x,y,A,I)=>{if(A>>>=0,!(I>0))return 0;for(var V=A,K=A+I-1,ne=0;ne<x.length;++ne){var Q=x.codePointAt(ne);if(Q<=127){if(A>=K)break;y[A++>>>0]=Q}else if(Q<=2047){if(A+1>=K)break;y[A++>>>0]=192|Q>>6,y[A++>>>0]=128|Q&63}else if(Q<=65535){if(A+2>=K)break;y[A++>>>0]=224|Q>>12,y[A++>>>0]=128|Q>>6&63,y[A++>>>0]=128|Q&63}else{if(A+3>=K)break;y[A++>>>0]=240|Q>>18,y[A++>>>0]=128|Q>>12&63,y[A++>>>0]=128|Q>>6&63,y[A++>>>0]=128|Q&63,ne++}}return y[A>>>0]=0,A-V},gp=(x,y,A)=>mp(x,X,y,A),vp=x=>{for(var y=0,A=0;A<x.length;++A){var I=x.charCodeAt(A);I<=127?y++:I<=2047?y+=2:I>=55296&&I<=57343?(y+=4,++A):y+=3}return y},oh=globalThis.TextDecoder&&new TextDecoder,ah=(x,y,A,I)=>{var V=y+A;if(I)return V;for(;x[y]&&!(y>=V);)++y;return y},xp=(x,y=0,A,I)=>{y>>>=0;var V=ah(x,y,A,I);if(V-y>16&&x.buffer&&oh)return oh.decode(x.subarray(y,V));for(var K="";y<V;){var ne=x[y++];if(!(ne&128)){K+=String.fromCharCode(ne);continue}var Q=x[y++]&63;if((ne&224)==192){K+=String.fromCharCode((ne&31)<<6|Q);continue}var fe=x[y++]&63;if((ne&240)==224?ne=(ne&15)<<12|Q<<6|fe:ne=(ne&7)<<18|Q<<12|fe<<6|x[y++]&63,ne<65536)K+=String.fromCharCode(ne);else{var Me=ne-65536;K+=String.fromCharCode(55296|Me>>10,56320|Me&1023)}}return K},yp=(x,y,A)=>(x>>>=0,x?xp(X,x,y,A):"");function _p(x,y){x>>>=0,y>>>=0,y=Ge(y);var A=!0;ae(x,{name:y,fromWireType(I){var V=P[I>>>2>>>0],K=I+4,ne;if(A)ne=yp(K,V,!0);else{ne="";for(var Q=0;Q<V;++Q)ne+=String.fromCharCode(X[K+Q>>>0])}return Oi(I),ne},toWireType(I,V){V instanceof ArrayBuffer&&(V=new Uint8Array(V));var K,ne=typeof V=="string";ne||ArrayBuffer.isView(V)&&V.BYTES_PER_ELEMENT==1||G("Cannot pass non-string to std::string"),A&&ne?K=vp(V):K=V.length;var Q=wl(4+K+1),fe=Q+4;if(P[Q>>>2>>>0]=K,ne)if(A)gp(V,fe,K+1);else for(var Me=0;Me<K;++Me){var Ee=V.charCodeAt(Me);Ee>255&&(Oi(Q),G("String has UTF-16 code units that do not fit in 8 bits")),X[fe+Me>>>0]=Ee}else X.set(V,fe>>>0);return I!==null&&I.push(Oi,Q),Q},readValueFromPointer:Be,destructorFunction(I){Oi(I)}})}var lh=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,bp=(x,y,A)=>{var I=x>>>1,V=ah(M,I,y/2,A);if(V-I>16&&lh)return lh.decode(M.subarray(I>>>0,V>>>0));for(var K="",ne=I;ne<V;++ne){var Q=M[ne>>>0];K+=String.fromCharCode(Q)}return K},Mp=(x,y,A)=>{if(A??(A=2147483647),A<2)return 0;A-=2;for(var I=y,V=A<x.length*2?A/2:x.length,K=0;K<V;++K){var ne=x.charCodeAt(K);_[y>>>1>>>0]=ne,y+=2}return _[y>>>1>>>0]=0,y-I},wp=x=>x.length*2,Sp=(x,y,A)=>{for(var I="",V=x>>>2,K=0;!(K>=y/4);K++){var ne=P[V+K>>>0];if(!ne&&!A)break;I+=String.fromCodePoint(ne)}return I},Ep=(x,y,A)=>{if(y>>>=0,A??(A=2147483647),A<4)return 0;for(var I=y,V=I+A-4,K=0;K<x.length;++K){var ne=x.codePointAt(K);if(ne>65535&&K++,Y[y>>>2>>>0]=ne,y+=4,y+4>V)break}return Y[y>>>2>>>0]=0,y-I},Ap=x=>{for(var y=0,A=0;A<x.length;++A){var I=x.codePointAt(A);I>65535&&A++,y+=4}return y};function Tp(x,y,A){x>>>=0,y>>>=0,A>>>=0,A=Ge(A);var I,V,K;y===2?(I=bp,V=Mp,K=wp):(I=Sp,V=Ep,K=Ap),ae(x,{name:A,fromWireType:ne=>{var Q=P[ne>>>2>>>0],fe=I(ne+4,Q*y,!0);return Oi(ne),fe},toWireType:(ne,Q)=>{typeof Q!="string"&&G(`Cannot pass non-string to C++ string type ${A}`);var fe=K(Q),Me=wl(4+fe+y);return P[Me>>>2>>>0]=fe/y,V(Q,Me+4,fe+y),ne!==null&&ne.push(Oi,Me),Me},readValueFromPointer:Be,destructorFunction(ne){Oi(ne)}})}function Cp(x,y,A,I,V,K){x>>>=0,y>>>=0,A>>>=0,I>>>=0,V>>>=0,K>>>=0,Oe[x]={name:Ge(y),rawConstructor:Je(A,I),rawDestructor:Je(V,K),fields:[]}}function Rp(x,y,A,I,V,K,ne,Q,fe,Me){x>>>=0,y>>>=0,A>>>=0,I>>>=0,V>>>=0,K>>>=0,ne>>>=0,Q>>>=0,fe>>>=0,Me>>>=0,Oe[x].fields.push({fieldName:Ge(y),getterReturnType:A,getter:Je(I,V),getterContext:K,setterArgumentType:ne,setter:Je(Q,fe),setterContext:Me})}var Pp=function(x,y){x>>>=0,y>>>=0,y=Ge(y),ae(x,{isVoid:!0,name:y,fromWireType:()=>{},toWireType:(A,I)=>{}})};function Ip(x,y){x>>>=0,y>>>=0,x=an.toValue(x),y=an.toValue(y),x.set(y)}var _l=[],Lp=x=>{var y=_l.length;return _l.push(x),y},Dp=(x,y)=>{for(var A=new Array(x),I=0;I<x;++I)A[I]=sh(P[y+I*4>>>2>>>0],`parameter ${I}`);return A},Up=(x,y,A)=>{var I=[],V=x(I,A);return I.length&&(P[y>>>2>>>0]=an.toHandle(I)),V},Np={},ch=x=>{var y=Np[x];return y===void 0?Ge(x):y},Fp=function(x,y,A){y>>>=0;var I=8,[V,...K]=Dp(x,y),ne=V.toWireType.bind(V),Q=K.map(Pe=>Pe.readValueFromPointer.bind(Pe));x--;var fe=new Array(x),Me=(Pe,Ye,Ze,tt)=>{for(var ot=0,ft=0;ft<x;++ft)fe[ft]=Q[ft](tt+ot),ot+=I;var yt;switch(A){case 0:yt=an.toValue(Pe).apply(null,fe);break;case 2:yt=Reflect.construct(an.toValue(Pe),fe);break;case 3:yt=fe[0];break;case 1:yt=an.toValue(Pe)[ch(Ye)](...fe);break}return Up(ne,Ze,yt)},Ee=`methodCaller<(${K.map(Pe=>Pe.name)}) => ${V.name}>`;return Lp(fn(Ee,Me))};function Op(x,y){return x>>>=0,y>>>=0,x=an.toValue(x),y=an.toValue(y),x==y}function kp(x,y){return x>>>=0,y>>>=0,x=an.toValue(x),y=an.toValue(y),an.toHandle(x[y])}function Bp(x){x>>>=0,x>9&&(Rr[x+1]+=1)}function zp(x,y,A,I,V){return x>>>=0,y>>>=0,A>>>=0,I>>>=0,V>>>=0,_l[x](y,A,I,V)}function Vp(x){return x>>>=0,an.toHandle(ch(x))}function Hp(){return an.toHandle({})}function Gp(x){x>>>=0;var y=an.toValue(x);Ue(y),xl(x)}function Wp(x,y,A){x>>>=0,y>>>=0,A>>>=0,x=an.toValue(x),y=an.toValue(y),A=an.toValue(A),x[y]=A}var Xp=()=>4294901760,qp=(x,y)=>Math.ceil(x/y)*y,Yp=x=>{var y=Oo.buffer.byteLength,A=(x-y+65535)/65536|0;try{return Oo.grow(A),ve(),1}catch{}};function $p(x){x>>>=0;var y=X.length,A=Xp();if(x>A)return!1;for(var I=1;I<=4;I*=2){var V=y*(1+.2/I);V=Math.min(V,x+100663296);var K=Math.min(A,qp(Math.max(x,V),65536)),ne=Yp(K);if(ne)return!0}return!1}var jp=(x,y)=>{if(Pr)for(var A=x;A<x+y;A++){var I=Xt(A);I&&Pr.set(I,A)}},Pr,Zp=x=>(Pr||(Pr=new WeakMap,jp(0,$s.length)),Pr.get(x)||0),bl=[],Jp=()=>bl.length?bl.pop():$s.grow(1),Ml=(x,y)=>$s.set(x,y),uh=x=>{let y=x.length;return[y%128|128,y>>7,...x]},Kp={i:127,p:127,j:126,f:125,d:124,e:111},hh=x=>uh(Array.from(x,y=>{var A=Kp[y];return A})),Qp=(x,y)=>{var A=Uint8Array.of(0,97,115,109,1,0,0,0,1,...uh([1,96,...hh(y.slice(1)),...hh(y[0]==="v"?"":y[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),I=new WebAssembly.Module(A),V=new WebAssembly.Instance(I,{e:{f:x}}),K=V.exports.f;return K},dh=(x,y)=>{var A=Zp(x);if(A)return A;var I=Jp();try{Ml(I,x)}catch(K){if(!(K instanceof TypeError))throw K;var V=Qp(x,y);Ml(I,V)}return Pr.set(x,I),I},fh=x=>{Pr.delete(Xt(x)),Ml(x,null),bl.push(x)};if(di(),rt(),t.noExitRuntime&&(Ce=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(b=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=dh,t.removeFunction=fh;var ph,wl,Oi,em,tm,Oo,$s;function nm(x){ph=x.L,wl=x.N,Oi=x.O,em=Oo=x.J,tm=$s=x.M}var im={q:ye,C:pe,l:ht,x:ue,F:me,i:rr,k:Hn,a:vl,I:Fo,D:np,A:rp,z:sp,w:ap,c:lp,j:cp,n:hp,d:dp,o:pp,E:_p,s:Tp,m:Cp,h:Rp,G:Pp,r:Ip,g:Fp,b:xl,p:Op,H:kp,y:Bp,f:zp,t:Vp,u:Hp,e:Gp,v:Wp,B:$p};function rm(x){x=Object.assign({},x);var y=I=>V=>I(V)>>>0,A=I=>()=>I()>>>0;return x.L=y(x.L),x.N=y(x.N),x._emscripten_stack_alloc=y(x._emscripten_stack_alloc),x.emscripten_stack_get_current=A(x.emscripten_stack_get_current),x}function sm(){ge();function x(){t.calledRun=!0,!E&&(Te(),D?.(t),t.onRuntimeInitialized?.(),$())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),x()},1)):x()}var Ir;return Ir=await De(),sm(),ee?e=t:e=new Promise((x,y)=>{D=x,R=y}),e}var Vf=nb;var el=class extends Os{constructor(){super();let e=new $r;e.deleteAttribute("uv");let t=new jr({side:In}),i=new jr,r=new qa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ht(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ht(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ht(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ht(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ht(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Ht(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Ht(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new Ht(e,Ws(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Ht(e,Ws(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Ht(e,Ws(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Ht(e,Ws(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let p=new Ht(e,Ws(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Ht(e,Ws(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ws(n){let e=new ni;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function o(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function a(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,o("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,h=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(a,350)):e.size===2&&a();return}if((!h||!h.sent)&&c.stopImmediatePropagation(),!!h){if(c.type==="pointermove"){if(!i&&Math.hypot(c.clientX-h.start.clientX,c.clientY-h.start.clientY)>7){if(!r&&Math.abs(c.clientX-h.start.clientX)>1.4*Math.abs(c.clientY-h.start.clientY)){a();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&c.type==="pointerup"&&(o("pointerdown",h.start),o("pointerup",c)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let c of e.values())c.sent&&o("pointercancel",c.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:o=1.5,joint:a,home:l,begin:c,drag:u,finish:h,interrupt:f,pan:d=!0,anchor:g,direction:v=1}={}){let p=(J,H,q)=>Math.max(H,Math.min(J,q)),m=e.active,w=!1,b,E,U,D=0,R=0,N,X=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",_=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){D||(D=requestAnimationFrame(()=>{D=0,t()}))}function Y(J,H){if(!d)return;let q=n.clientWidth,se=n.clientHeight;e.panX=p(e.panX+J,-q*.95,q*.95),e.panY=p(e.panY+H,-se*.95,se*.95)}function P(J,H,q){let se=n.getBoundingClientRect(),ce=p(J,i,r),Se=ce/e.magnify,[Re,be]=g?.()||[se.width/2,se.height/2];Y((H-se.left-Re-e.panX)*(1-Se),(q-se.top-be-e.panY)*(1-Se)),e.magnify=ce}function L(){clearTimeout(N),cancelAnimationFrame(R),R=0,e.wheeling=!1}e.cancelCamera=L;function k(){let[J,H]=m.values();return{x:(J.x+H.x)/2,y:(J.y+H.y)/2,d:Math.hypot(J.x-H.x,J.y-H.y)}}function B(){U!=null&&h?.(U),U=null}function re(){L(),B(),w=!1,m.clear(),E=b=null,n.style.cursor=X()?"move":"grab",M()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",J=>{if(!(J.button===2||m.size>=2)){if(L(),f?.(),J.pointerType!=="touch"&&n.setPointerCapture(J.pointerId),m.set(J.pointerId,{x:J.clientX,y:J.clientY}),n.style.cursor="grabbing",m.size===2){w=!0,b=E=null,B(),n.dispatchEvent(new Event("panning"));return}b={x:J.clientX,y:J.clientY,t:J.timeStamp,button:J.button},!X()&&J.button===0&&(U=c?.(J))}}),n.addEventListener("pointermove",J=>{let H=m.get(J.pointerId);if(!H)return;let q=m.size===2?k():null,se=J.clientX,ce=J.clientY,Se=se-H.x,Re=ce-H.y;if(m.set(J.pointerId,{x:se,y:ce}),w){if(!q)return;let be=k();Y(be.x-q.x,be.y-q.y),q.d>=10&&be.d>=10&&P(e.magnify*be.d/q.d,be.x,be.y)}else{if(!b)return;Math.hypot(se-b.x,ce-b.y)>5&&(b.moved=!0,E=null);let be=X()||b.button===1,De=be?null:a?.();if(U!=null&&!be){u?.(U,Se,Re,J);return}if(De&&De!=="camera"){let Fe=document.querySelector('[data-joint="'+De+'"]');Fe&&(Fe.value=String(+Fe.value+(Se-Re)*.5),Fe.dispatchEvent(new Event("input",{bubbles:!0})))}else if(d&&(be||J.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),Y(Se,Re);else{let Fe=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*Se*Fe,e.pitch=p(e.pitch+Re*Fe,s,o)}}M()});function ee(J){m.delete(J.pointerId)&&(!w&&b&&!b.moved&&b.button===0&&J.type==="pointerup"&&J.timeStamp-b.t<260&&Math.hypot(J.clientX-b.x,J.clientY-b.y)<7?E&&J.timeStamp-E.t<320&&Math.hypot(b.x-E.x,b.y-E.y)<24?(l?.(),E=null):E=b:E=null,b=null,B(),m.size||(w=!1,n.style.cursor=X()?"move":"grab"),M())}for(let J of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(J,ee);window.addEventListener("blur",re);let ve,ge,Te;function $(){let J=Math.log(ve/e.magnify),H=_()||Math.abs(J)<.002;P(H?ve:e.magnify*Math.exp(.46*J),ge,Te),R=H?0:requestAnimationFrame($),t()}return n.addEventListener("wheel",J=>{if(J.preventDefault(),m.size)return;f?.();let H=J.deltaY*(J.deltaMode===1?16:J.deltaMode===2?n.clientHeight:1);ve=p((R?ve:e.magnify)*Math.exp(-p(H,-300,300)*.0015),i,r),ge=J.clientX,Te=J.clientY,R||(R=requestAnimationFrame($)),e.wheeling=!0,clearTimeout(N),N=setTimeout(()=>{e.wheeling=!1,M()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(M),e.observer.observe(n)):window.addEventListener("resize",M),e};function Hf(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var Yn=n=>new j(...n),k1=new j(0,1,0),B1=2*Math.PI,tl=(n,e,t)=>Math.max(e,Math.min(n,t));function Gf(n,e,t,i,r,s,o){let a=Ur(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/i;for(let[h,f,d]of a){if(f<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:v}of n){let p=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)p[m]=(g[m]-g[m+1]*h/f-r)*u+t/2,p[m+1]=(g[m+2]-g[m+1]*d/f-s)*u+t/2;for(let m=0;m<v.length;m+=3){let w=3*v[m],b=3*v[m+1],E=3*v[m+2];p[w+1]>p[b+1]&&([w,b]=[b,w]),p[b+1]>p[E+1]&&([b,E]=[E,b]),p[w+1]>p[b+1]&&([w,b]=[b,w]);let U=p[w+1],D=p[b+1],R=p[E+1];if(!(R<=0||U>=t||U===R))for(let N=Math.max(0,Math.ceil(U-.5));N<Math.min(t,R-.5);N++){let X=N+.5,_=X<D?w:b,M=X<D?b:E,Y=p[w]+(X-U)*(p[E]-p[w])/(R-U),P=p[_]+(X-p[_+1])*(p[M]-p[_])/(p[M+1]-p[_+1]),L=Math.max(0,Math.ceil(Math.min(Y,P)-.5)),k=Math.min(t,Math.ceil(Math.max(Y,P)-.5));L<k&&c.fill(1,N*t+L,N*t+k)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function $u(n,e=.34,t=.76){return new jr({color:n,roughness:e,metalness:t,side:Pn})}function ju(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function nl(n,e,t,i){let r=new Ht(e,t);return r.position.copy(Yn(i)),n.add(r),r}function ib(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}function Wf(n){let e=new Os,t=new Ns(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new Ba({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let _e=new el,Xe=new Fs(i);e.environment=Xe.fromScene(_e,.04).texture,_e.dispose(),Xe.dispose(),e.environmentIntensity=.75,i.toneMapping=Pu,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new Wa(16775404,9008482,.9),o=new So(16770747,3),a=new So(13891327,2.4);a.position.set(-1,1,-2);let l=new Ri,c=new Ri,u=new Ri;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=1024;let f=new Mo(h);f.colorSpace=ei;let d=new ni({map:f,side:Pn,toneMapped:!1});f.anisotropy=8;let g=$u(8873025),v=new ni({map:f,side:Pn,toneMapped:!1,color:13816530}),p,m,w,b=0,E=!1,U=document.createElement("canvas"),D=U.getContext("2d"),R=n.clientWidth<500?1152:1536,N=R;U.width=U.height=N;let X=new Mo(U);X.colorSpace=ei,X.anisotropy=4;let _=nl(e,new Us(1,1),new ni({map:X,toneMapped:!1,side:Pn}),[0,0,0]);_.rotation.x=-Math.PI/2,e.background=new At(1449504);let M=Hf(n,dt),Y=new Ya(l,14920258);Y.visible=!1,e.add(Y);let P=-1,L=-1;function k(_e){if(_e===L)return;L=_e;let Xe=[l,m,c][_e];Y.visible=!!Xe,Xe&&Y.setFromObject(Xe),dt()}n.addEventListener("part",_e=>k(_e.detail<0?P:_e.detail)),n.addEventListener("pick",_e=>{P=_e.detail,k(P)}),n.addEventListener("pointerleave",()=>k(P)),n.addEventListener("pointermove",_e=>{if(_e.buttons||_e.pointerType!=="mouse")return;let Xe=n.getBoundingClientRect(),Ce=new Kr;Ce.setFromCamera(new It(2*(_e.clientX-Xe.left)/Xe.width-1,1-2*(_e.clientY-Xe.top)/Xe.height),t);let T=Ce.intersectObjects([l,m,c].filter(S=>S?.visible),!0)[0]?.object;for(;T&&![l,m,c].includes(T);)T=T.parent;k(T?[l,m,c].indexOf(T):P)});let B;n.addEventListener("pointerdown",_e=>B=M.active.size>1?null:[_e.clientX,_e.clientY]),n.addEventListener("pointerup",_e=>{if(!B||Math.hypot(_e.clientX-B[0],_e.clientY-B[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Xe=n.getBoundingClientRect(),Ce=new Kr;Ce.setFromCamera(new It(2*(_e.clientX-Xe.left)/Xe.width-1,1-2*(_e.clientY-Xe.top)/Xe.height),t);let T=Ce.intersectObjects([l,m,c].filter(S=>S?.visible),!0)[0];T&&n.dispatchEvent(new CustomEvent("pick",{detail:T.object===m?1:T.object.parent===l?0:2}))});let re,ee,ve,ge,Te,$="scene",J=[],H=new j,q=150,se,ce,Se,Re,be=!1,De,Fe=12683846,z=1516327;function bt(_e,Xe,Ce){ve=_e,ge=Xe,De=Ce,ju(l);let T=new Dn;T.setAttribute("position",new En(Xe.points,3)),T.setIndex(new En(Xe.indices,1));let S=T.toNonIndexed();S.computeVertexNormals(),T.dispose();let ie=new At(Ce),he=[],ye=S.attributes.position;for(let Oe=0;Oe<ye.count;Oe+=3){let Ue=_e.planar||[Oe,Oe+1,Oe+2].every(at=>Math.hypot(ye.getY(at),ye.getZ(at))>_e.radius*.998)||[Oe,Oe+1,Oe+2].every(at=>Math.abs(ye.getX(at))>_e.length/2-.001)||[Oe,Oe+1,Oe+2].every(at=>ye.getY(at)<.001),Be=ie.clone().multiplyScalar(Ue?1.38:.055);for(let at=0;at<3;at++)he.push(Be.r,Be.g,Be.b)}S.setAttribute("color",new un(he,3));let pe=$u(16777215,.34,.54);pe.vertexColors=!0,pe.envMapIntensity=.48,nl(l,S,pe,[0,0,0]),_e.planar&&(S.userData.assembled=ye.array.slice())}function gt(_e,Xe,Ce,T){(Xe!==ge||De!==T.finish)&&bt(_e,Xe,T.finish),Te=Ce,Te.references=T.references,$=T.view,M.fixed=$==="shadow"||$==="sun",be=T.explode,ju(u);let S=_e.radius,ie=_e.length,he=[[1,0,0],[0,1,0],[0,0,1]].map(ue=>Yn(Ce.forward(ue)));l.quaternion.setFromRotationMatrix(new $t().makeBasis(...he));let ye=he[0].y>=0?-1:1,pe=Math.min(...[0,1].map(ue=>ue*he[1].y))-Math.abs(he[2].y),Oe=JSON.stringify([T.receiver,he,ie]);if(E=T.follow,w!==Oe&&(m&&e.remove(m),p?.dispose(),m=null,p=Qa(T.receiver,_e,Ce),w=Oe,p)){let ue=Ve=>Ce.inverse(Ve);(p.vertices.some(Ve=>{let[ct,xt,Ke]=ue(Ve);return Math.abs(ct)<ie/2&&xt>=0&&Math.hypot(xt,Ke)<S})||T.receiver.r<=S&&["coax","spiral"].includes(T.receiver.kind))&&(p.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),m=new Ht(p.g,[d,T.receiver.material===Ka?v:g]),e.add(m),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[Ka]:1317146}[T.receiver.material]),g.transparent=d.transparent=T.receiver.finish==="Transl\xFAcido",g.opacity=d.opacity=g.transparent?.65:1,g.roughness=T.receiver.finish==="Mate"?.84:.32,g.metalness=T.receiver.material==="Cer\xE1mica"?.05:.52}let Ue=JSON.stringify([_e.planar,_e.separation,he,ie,S,T.post,T.gap,T.lift,T.lat,T.polar.forward([1,0,0]),T.receiver,T.mounts,T.indexAngle,be]);if(Ue!==ee){ju(c);let ue=me=>_e.planar?{H:Math.hypot(S,ie/2,_e.separation+_e.thickness)+T.lift+me,center:[0,0,0],parts:[]}:Lf(Wu(T.lib,_e,T.gap,T.post+T.lift+me,0,T.lat,!1,T.indexAngle),_e,Ce,T.polar,T.lat);if(re=ue(0),T.receiver.kind==="screen"&&p){let me=12-(re.center[1]+re.H+8+p.minY);me>0&&(re=ue(Math.ceil(me)))}if(!_e.planar&&p&&T.mounts){try{Df(T.lib,re,p)}catch(me){re.mountError=me.message}re.mounts?.length!==2&&(p.warning="Apoyos incompletos. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.")}for(let me of re.parts){let Ve=new Dn;Ve.setAttribute("position",new un(me.mesh.vertices.flat(),3)),Ve.setIndex(me.mesh.faces.flat());let ct=Ve.toNonIndexed();ct.computeVertexNormals(),Ve.dispose();let xt={Lat\u00F3n:Fe,Aluminio:2372408,"Resina opaca":2372408,Bronce:11959875,Acero:11188412}[me.material]||z;nl(c,ct,$u(xt),me.dir.map(Ke=>be?Ke*9:0))}ee=Ue}let Be=Yn([0,re.H+8,0]);c.position.copy(Be),ce=Be.clone().add(Yn(re.center));let at=ce.y;if(l.position.copy(ce),m&&(m.position.copy(ce),be&&(m.position.z+=S*2)),_e.planar){let ue=l.children[0].geometry,me=ue.attributes.position;if(ue.userData.expanded!==be){let Ve=ue.userData.assembled;for(let ct=1;ct<Ve.length;ct+=3)me.array[ct]=Ve[ct]+(be&&Ve[ct]>_e.separation/2+_e.thickness/2?S*.7:0);me.needsUpdate=!0,ue.computeBoundingSphere(),ue.userData.expanded=be}}else be&&l.position.addScaledVector(he[0],10);if(o.position.copy(Yn(Ce.world)).multiplyScalar(200),o.intensity=Ce.alt>0?3.5:0,e.updateMatrixWorld(!0),J=[...l.children,...c.children].map(ib),m){let ue=m.geometry.attributes.position.clone().applyMatrix4(m.matrixWorld).array;J.push({points:ue,indices:m.geometry.index.array,color:g.color,wall:!0}),kf(p,J,Ce,ce,h,T.fast,qu(_e,Ce,ce)),f.needsUpdate=!0}if(m&&E&&M.auto&&$==="scene"&&Ce.alt>0&&!_e.seasonal){let ue=Yn(Ce.world).addScaledVector(he[0],-Yn(Ce.world).dot(he[0])).normalize(),me=Ce.world[2]>0?-1:1;b=T.fast&&b?tl(me,b-.12,b+.12):me;let Ve=ue.applyAxisAngle(he[0],48*b*Math.PI/180);Ve.y+=.35,Ve.normalize(),M.yaw=Math.atan2(Ve.x,Ve.z),M.pitch=tl(Math.asin(Ve.y),.3,1.3)}let we=Yn(Ce.world),He=ue=>ue.clone().addScaledVector(we,-ue.y/we.y);se=Ce.alt>.5?He(ce):new j;let st=new li;for(let ue of[ce,se,new j,Be])st.expandByPoint(ue);let je=new li;for(let ue of[-ie/2,ie/2])for(let me of[-S,S]){let Ve=ce.clone().addScaledVector(he[0],ue).addScaledVector(he[2],me);st.expandByPoint(Ve),st.expandByPoint(Ve.clone().addScaledVector(he[1],S)),Ce.alt>2&&je.expandByPoint(He(Ve))}Ce.alt>2&&st.union(je),H=st.getCenter(new j);let Ie=st.getSize(new j);if(q=Math.max(Ie.x,Ie.z,Ie.y,ie)*1.09,$==="detail"&&(H=ce.clone().addScaledVector(he[1],S*.4),q=ie*1.1),$==="shadow"&&Ce.alt>2){H=se.clone();let ue=je.getSize(new j);q=Math.max(ue.x,ue.z,S*2)*1.12}if(Re=H.clone(),Re.y=0,Se=q*2.45,$==="scene"&&(H=ce.clone().multiplyScalar(.5),q=Math.max(ie*2,at*2),Re=H.clone(),Re.y=0,Se=Math.max(q*3.2,...Ce.references.filter(ue=>ue.alt>=12).map(ue=>2.35*(at+ie/2+S)/ue.world[1]))),$==="scene"&&E&&!m&&Ce.alt>0&&(Re.copy(se).multiplyScalar(.5),Re.y=0,Se=Math.max(Se,2.4*se.length()+ie*2),q=Math.max(q,se.length())),$==="scene"&&m&&(Se=Math.max(Se,Math.max(...p.vertices.map(ue=>Yn(ue).length()))*3)),T.rays&&Ce.alt>0&&!be){let ue=0,me=0;for(let Ve of _e.cells){let ct=os(_e,Ve,Ce.local);if(ct.open?ue>=16:me>=5)continue;ct.open?ue++:me++;let xt=ce.clone().add(Yn(Ce.forward([Ve.x,0,Ve.z]))),Ke=ct.open&&p?.trace(xt.clone().sub(ce),we.clone().negate()),Dt=Ke?Ke.point.clone().add(ce):ct.open?He(xt):xt,Ot=xt.clone().addScaledVector(we,ct.open?S*2.35:ct.end/Math.max(.001,Ce.local[1])),sn=new bo(new Dn().setFromPoints([Ot,Dt]),new ks({color:ct.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));sn.renderOrder=5,u.add(sn),ct.open&&nl(u,new Ha(.31,8,6),new ni({color:16757557}),Dt)}}let ht=T.fast;N=ht?Math.round(R*2/3):R,U.width!==N&&(X.dispose(),U.width=U.height=N);let Ge=ht?1:7,St=Ce.alt>0?Gf(J,Ce.world,N,Se,Re.x,Re.z,Ge):null,G=Ce.alt>0&&!m?Gf([qu(_e,Ce,ce)],Ce.world,N,Se,Re.x,Re.z,1):null,qe=D.createImageData(N,N),ae=qe.data,xe=327;for(let ue=0;ue<N*N;ue++){let me=ue%N/N-.5,Ve=Math.floor(ue/N)/N-.5;xe=xe*16807%2147483647;let ct=(xe/2147483647*7-3.5)*tl((.5-Math.max(Math.abs(me),Math.abs(Ve)))*22,0,1),xt=St?1-St[ue]/Ge:0,Ke=(St?1:0)+tl((.5-Math.max(Math.abs(me),Math.abs(Ve)))*22,0,1)*(xt-(St?1:0)+.012*Math.sin(75*me+12*Ve)),Dt=G?.[ue]?Sr.signal:Sr.table;for(let Ot=0;Ot<3;Ot++)ae[4*ue+Ot]=Sr.shadow[Ot]+(Dt[Ot]-Sr.shadow[Ot])*Ke+ct*.35;ae[4*ue+3]=255}return D.putImageData(qe,0,0),X.wrapS=X.wrapT=Yi,_.position.copy(Re),_.scale.set(Se,Se,1),e.background.set(Ce.alt>0?1777697:790545),X.needsUpdate=!0,dt(),{receptor:p,height:at,check:p&&!T.fast?Gs(p,_e,Ce):null}}function dt(){if(Y.visible&&[l,m,c][L]&&Y.setFromObject([l,m,c][L]),!ve||!n.clientWidth||!n.clientHeight)return;if($==="flat"&&p){let je=document.getElementById("unfold");je.width=h.width,je.height=h.height,je.getContext("2d").drawImage(h,0,0),je.style.aspectRatio=p.width+"/"+p.height;return}let _e=n.clientWidth,Xe=n.clientHeight,Ce=_e/Xe,{yaw:T,pitch:S}=M,ie=new j(Math.sin(T)*Math.cos(S),Math.sin(S),Math.cos(T)*Math.cos(S));$==="shadow"&&ie.set(0,1,1e-5),$==="sun"&&(ie=Yn(Te.world)),_.visible=$!=="sun",t.up.set(0,1,0),$==="shadow"&&t.up.set(...ve.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(H).addScaledVector(ie,q*3),t.lookAt(H),t.updateMatrixWorld();let he=new li,ye=new j,pe=Yn(Te.world),Oe=je=>he.expandByPoint(je.clone().applyMatrix4(t.matrixWorldInverse));for(let je of J.slice(0,$==="detail"||$==="shadow"?1:J.length)){let Ie=je.points;for(let ht=0;ht<Ie.length;ht+=3)ye.fromArray(Ie,ht),$!=="shadow"&&Oe(ye),$==="scene"&&E&&!m&&Te.alt>2&&Oe(ye.clone().addScaledVector(pe,-ye.y/pe.y)),$==="shadow"&&Te.alt>2&&Oe(ye.addScaledVector(pe,-ye.y/pe.y))}if($==="scene"&&!m)for(let je of E?[Te]:Te.references.slice(0,1)){if(je.alt<=(E?0:12))continue;let Ie=Yn(je.world),ht=J[0].points;for(let Ge=0;Ge<ht.length;Ge+=3)ye.fromArray(ht,Ge),Oe(ye.addScaledVector(Ie,-ye.y/Math.max(Ie.y,.045)))}he.isEmpty()&&Oe(H);let Ue=he.getSize(new j),Be=he.getCenter(new j),at=Math.min(48,_e*.15),we=globalThis.solarFrame(_e-at,Xe,Ue.x,Math.max(ve.radius*1.6,Ue.y),1.12)/M.magnify,He=Be.x-(M.panX-at/2)*we/Xe,st=Be.y+M.panY*we/Xe;if(Object.assign(t,{left:He-we*Ce/2,right:He+we*Ce/2,top:st+we/2,bottom:st-we/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),m&&(m.visible=$!=="shadow"),l.visible=c.visible=$!=="shadow",u.visible=$==="scene",i)i.setPixelRatio(M.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(_e,Xe,!1),i.render(e,t);else{n.width=_e,n.height=Xe;let je=ue=>{let me=ue.project(t);return[(1+me.x)*_e/2,(1-me.y)*Xe/2,me.z]},Ie=(ue,me)=>je(Re.clone().add(new j(ue,0,me))),[ht,Ge]=Ie(-Se/2,-Se/2),[St,G]=Ie(Se/2,-Se/2),[qe,ae]=Ie(-Se/2,Se/2);if(r.fillStyle=Te.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,_e,Xe),r.save(),r.setTransform(St-ht,G-Ge,qe-ht,ae-Ge,ht,Ge),_.visible&&r.drawImage(U,0,0,1,1),r.restore(),$==="shadow")return;let xe=[];for(let{points:ue,indices:me,color:Ve,wall:ct}of J){let xt=[];for(let Ke=0;Ke<ue.length;Ke+=3)xt.push(je(new j().fromArray(ue,Ke)));for(let Ke=0;Ke<me.length;Ke+=3){let[Dt,Ot,sn]=[xt[me[Ke]],xt[me[Ke+1]],xt[me[Ke+2]]];if((Ot[0]-Dt[0])*(sn[1]-Dt[1])>(sn[0]-Dt[0])*(Ot[1]-Dt[1]))continue;let ri=new qi(...[0,1,2].map(bn=>new j().fromArray(ue,me[Ke+bn]*3))).getNormal(new j);if(ct&&Ke<p.inner.length*3){let bn=p.g.attributes.uv,hi=[me[Ke],me[Ke+1],me[Ke+2]].map(di=>[bn.getX(di)*h.width,(1-bn.getY(di))*h.height]);xe.push([Dt,Ot,sn,Dt[2]+Ot[2]+sn[2],hi]);continue}xe.push([Dt,Ot,sn,Dt[2]+Ot[2]+sn[2],(ue===J[0].points?new At(De):Ve.clone()).multiplyScalar(.45+Math.max(0,ri.dot(Yn(Te.world)))).getStyle()])}}for(let[ue,me,Ve,,ct]of xe.sort((xt,Ke)=>Ke[3]-xt[3])){if(Array.isArray(ct)){let hi=function(fn){let nr=((me[fn]-ue[fn])*(ri-Ke)-(Ve[fn]-ue[fn])*(Ot-Ke))/bn,wi=((Ve[fn]-ue[fn])*(Dt-xt)-(me[fn]-ue[fn])*(sn-xt))/bn;return[nr,wi,ue[fn]-nr*xt-wi*Ke]},[[xt,Ke],[Dt,Ot],[sn,ri]]=ct,bn=(Dt-xt)*(ri-Ke)-(sn-xt)*(Ot-Ke),di=hi(0),fi=hi(1);r.save(),r.beginPath(),r.moveTo(ue[0],ue[1]),r.lineTo(me[0],me[1]),r.lineTo(Ve[0],Ve[1]),r.closePath(),r.clip(),r.setTransform(di[0],fi[0],di[1],fi[1],di[2],fi[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=ct,r.lineWidth=.55,r.beginPath(),r.moveTo(...ue.slice(0,2)),r.lineTo(...me.slice(0,2)),r.lineTo(...Ve.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let ue of u.children.filter(me=>me.isLine)){let me=ue.geometry.attributes.position;r.strokeStyle=ue.material.color.getStyle(),r.beginPath();for(let Ve=0;Ve<2;Ve++)r.lineTo(...je(new j().fromBufferAttribute(me,Ve)).slice(0,2));r.stroke()}}}return{update:gt,state:M,draw:dt,webgl:!!i,get kit(){return re},get receiver(){return p},surface:h}}var il,Xf,O=n=>document.getElementById(n),$f=n=>document.querySelector(n),Nn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),qf=n=>Math.round(n*100)+" %",rb=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function sb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=rb[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function ob(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function rl(n,e,t,i){if(i?.startsWith("Micro"))return El(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var Qu=n=>n.map(e=>O("font").value==="Digital"?sb(Nn(e)):O("font").value==="Typewriter"?ob(Nn(e)):rl(Nn(e),31,13,O("font").value)),Ni=SunIdentity,sl=Ni.route(),Ct=sl.family==="ring"?Ni.last("digital"):sl.mode,Tt=sl.family==="planar",Ro=!1,lt=n=>Number(O(n).value),fl=new URL(".",document.currentScript.src);Ni.mount(Ct,Tt);O("date").value=new Date().toISOString().slice(0,10);Ih();Sf();Uf();qh(O);xh(O);O("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');O("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var ol=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),is=()=>Object.fromEntries(ol.map(n=>[n.id,n.value])),Yf=is(),al,ll;function bi(n){for(let e of ol)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var ab=["lat","lon","city","zone","date","locality","elev"],jf=()=>(Tt?"planar.":"")+Ct;function Zf(){al=(Tt?"sunmagic.planar.3.":"sunmagic.3.")+Ct;let n=Ct==="digital";bi(Yf),O("font").value=Ct==="poem"?"MicroPlus":Tt||Ct==="custom"?"Micro":"Digital",O("count").value=n?19:Ct==="video"?7:3,O("center").value=n?"13:00":"12:00",O("width").value=Tt?.24:n?.66:Ct==="calendar"?.64:.52,O("webMin").value=n&&!Tt?Yf.webMin:.4,O("program").value="custom",ll=is();try{let i=JSON.parse(localStorage.getItem(al));if(i&&!("screenSize"in i)&&i.receiver==="off")for(let r of["receiver","surface","sheen","mounts"])delete i[r];bi(i),bi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=Tt?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=O("defaults");Ni.refresh(document.body.dataset.family,Ct,e[Ct]),t.textContent="Restaurar modelo",O("variant").parentElement.after(t),document.title=(Tt?"SunPlanar \xB7 ":"")+Ni.label(Ct)+" \xB7 Taller solar"}Zf();function Jf(){try{let n=JSON.parse(localStorage.getItem(al))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var hn=Wf(O("scene"));O("render").textContent=hn.webgl?"WebGL 2":"Canvas 3D";var Ft,Po=0,eh=[],Io,Qe,ui,Qi,Mi,Lt,Ui,An,cl,ul,dn=!1,tn=Jf(),_i="scene",nn=0,Zu="",Un,Lo,ts=n=>O(n).getAttribute("aria-pressed")==="true",zn=(n,e)=>O(n).setAttribute("aria-pressed",String(e));function Fn(){clearTimeout(cl),cl=null,O("play").textContent="\u25B6 Simular"}function qs(){cancelAnimationFrame(ul),ul=null,zn("spin",!1)}function Do(n){dn=!1,Po++,Fn(),O("status").hidden=!1,O("status").textContent=n,O("scene").hidden=!ui,ui&&(O("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),O("fit").disabled=!0,O("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])O(e).disabled=!0}var Fi=()=>O("program")?.value==="dual",Ar=()=>({m:Qe,mesh:ui,frames:Qi,times:Fi()&&Lt?[...Lt.slice(0,-1),...Lt.map(n=>n+360)]:Lt,position:Vn,target:Xs,lib:Io,sun:Un,viewer:hn,valid:dn,minute:An,mode:Ct,center:Mi,step:Ui});Ef(Ar,_n,tr,Gs);var lb=Nf(Ar,tr),cb=Lh(Ar,_n),Rt,er,ns;function es(){if(O("sequenceData").value)return JSON.parse(O("sequenceData").value);let n=O("date").value,e=n.slice(0,4),t=lt("count"),i=parseInt(O("interval").value),r=Array.from({length:t},(o,a)=>O("center").valueAsNumber/6e4+(a-(t-1)/2)*i),s=Ct==="digital"?Qu(r):Ct==="poem"?Bo[0].split(`
`).map(o=>rl(o,48,14,"MicroPlus")):Ct==="calendar"?["-23","0","+23"].map(o=>rl(o,17,5,"Micro")):Ct==="custom"?[El("SOL",!1)]:r.map((o,a)=>zo(Ct,0,a/Math.max(1,t-1)));return{date:n,n:t,step:i,center:O("center").value,kind:Ct==="calendar"?"point":"series",type:Ct==="digital"?"clock":"custom",preset:O("program").value,font:O("font").value,base:s,art:{},points:Ct==="calendar"?["12-21","03-20","06-21"].map(o=>({date:e+"-"+o,hour:"12:00",duration:0})):[{date:n,hour:O("center").value,duration:0}]}}function Ju(n,e=0){let t=ki(n),i=O("font").value;O("font").value=n.font;let r=n.type==="clock"?Qu(t.map(u=>u.t+e)):n.base;O("font").value=i;let s=t.map((u,h)=>!e&&n.art[h]||r[h%r.length]),o=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,a=O("resolution").value==="native",l=a?Math.max(...s.map(u=>u[0].length)):lt("mx"),c=a?Math.max(...s.map(u=>u.length)):lt("my");if(!(l>=2&&l<=256&&c>=2&&c<=64))throw Error("Revisa la resoluci\xF3n");if(o&&s.some((u,h)=>n.texts[h]!=null&&(u.length>c||u[0].length>l)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,h)=>a||o&&n.texts[h]!=null?vh(u,l,c):zh(u,l,c))}function th(n){let e=$o(n,lt("lat"));O("sequenceData").value=JSON.stringify(n),O("program").value=e.point?"custom":n.preset,O("font").value=n.font,O("center").value=Nn(e.center),O("count").value=e.slots.length,O("interval").value=n.step+" min",O("designDelta").value=e.slots[0].delta.toFixed(3)}function Kf(n){dn&&(Fn(),n.date!==O("date").value?(O("date").value=n.date,An=n.t,_n(!1)):$n(n.t))}var Er=Gh(jf(),Ju,async n=>{let e=is(),t=tn;th(n),O("date").value=ki(n)[0].date,tn=-1;let i=nn+1;if(await _n(),nn!==i)return!1;if(!dn){let r=O("status").textContent;throw bi(e),tn=t,await _n(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Kf,es,(n,e)=>rl(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Uo(n=!1){let e=es();th(e),Er.recover(e,n)}Uo(!0);function nh(){er?.terminate(),er=null,ns?.(Error("C\xE1lculo cancelado")),ns=null}var ii=Al(Ct,fl,()=>{++nn,nh(),_n(!1,!0)},()=>{dn&&$n(An)});function ub(n){return new Promise((e,t)=>{er??(er=new Worker(new URL("worker.js?v=070",fl))),ns=t,er.onmessage=({data:i})=>{ns=null,i.error?t(Error(i.error)):e(i.mesh)},er.onerror=i=>{ns=null,er.terminate(),er=null,t(Error(i.message||"Motor no disponible"))},er.postMessage(n)})}async function _n(n=!0,e=!1){if(!Io)return;O("fit").disabled=!1;let t=++nn;if(ns&&nh(),ii.idle(),e){if(!il){Do("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),O("generate").disabled=!1;return}bi(il),tn=Xf}Fn(),clearTimeout(Lo),O("report").textContent="";try{for(let u of ol)u.removeAttribute("aria-invalid");let i=ol.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=es();Rt=$o(r,lt("lat")),Mi=Rt.center,Ro=Rt.calendar,Ui=+r.step,Lt=Rt.slots.map(u=>u.t);let s=Lt.length;if(!Rt.point&&(s-1)*Ui>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Rt.point&&Rt.slots.some((u,h)=>Rt.slots.slice(0,h).some(f=>Math.hypot(u.delta-f.delta,(u.t-f.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(O("tracking").value==="auto"&&(O("trim").value=(Rt.point?Rt.tilt:Nr(jt(O("date").value),(s-1)*Ui/2)).toFixed(2)),Qs(O("date").value,Mi,lt("lon"),O("zone").value),Qi=Ju(r),Fi()){let u=Ju(r,360);Qi=Qi.map((h,f)=>h.map((d,g)=>[...d,0,0,...u[f][g]]))}ii.dimensions(Qi[0]);let o=lt("webMin"),a=O("lockD").value==="yes",l=Tt?{d:lt("diam"),w:lt("width")}:Wh(Qi[0].length,lt("diam"),lt("width"),lt("ratio"),o,a,O("lockW").value==="yes");if(a&&l.d>lt("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(l.d*100)/100+" mm o reduce filas.");a||(O("diam").value=Math.ceil(l.d*1e4)/1e4),O("width").value=Math.max(.05,l.w),ii.dimensions(Qi[0]);let c=JSON.stringify([o,Qi,Rt.slots,Rt.point,Tt,lt("separation"),lt("foil"),lt("diam"),lt("width"),Ui,tn,lt("ratio"),lt("designDelta")]);if(c!==Zu){let u=Cl(Qi,lt("diam")/2,lt("width"),Ui,Ro,tn);if(Tt)Rh(u,Rt,lt("separation"),lt("foil"),o);else{Rt.point?Hh(u,Rt):Rl(u,Rt.slots[0].delta,Ui),u.seasonal=Ro;let f=lt("ratio")/100;u.axial*=f,u.slot=Math.min(u.slot*f,u.axial-o),u.length=u.cols*u.axial+u.radius*.44;for(let d of u.columns)d.x*=f;for(let d of u.cells)d.x*=f;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((f,d)=>f+d.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");dn=!1;for(let f of["play","save","export","generate","fit","auto","audit","minute"])O(f).disabled=!0;ii.busy(Tt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((f,d)=>f+d.cuts.length,0)+" conductos");let h=await ub(u);if(t!==nn)return;ui=h,Qe=u,Zu=c}hb();for(let[u,h]of[["col",Qe.cols],["row",Qe.rows]])O(u).max=h,O(u).value=Math.max(1,Math.min(h,Math.round(lt(u))||1));Ft=Eh(lt("lat"),jt(O("date").value)),O("minute").min=Ft.start,O("minute").max=Ft.end,O("rise").textContent=Ft.kind==="normal"?"\u2191 "+Nn(Ft.start):Ft.kind==="day"?"D\xEDa polar":"Noche polar",O("set").textContent=(Ft.kind==="normal"?"\u2193 ":"")+Nn(Ft.end),O("minute").disabled=O("play").disabled=!1,O("strip").replaceChildren();for(let[u,h]of Ar().times.entries()){let f=document.createElement("button");f.textContent=(Rt.point?Rt.slots[u].date.slice(5)+" \xB7 ":"")+Nn(h),f.disabled=!Rt.point&&(h<Ft.start||h>Ft.end||Ft.kind==="night"),f.onclick=()=>{Fn(),Rt.point?Kf(Rt.slots[u]):$n(h)},O("strip").append(f)}O("span").textContent=Qe.cols+" \xD7 "+Qe.rows+" celdas \xB7 "+Nn(Lt[0])+" \u2013 "+Nn(Lt[s-1]+(Fi()?360:0)),O("size").textContent=O("dimensions").textContent=Qe.length.toFixed(1)+" \xD7 "+(2*Qe.radius).toFixed(1)+" \xD7 "+(Tt?Qe.separation+Qe.thickness:Qe.radius).toFixed(2)+" mm \xB7 Tabique "+(Tt?Qe.web:Qe.axial-Qe.slot).toFixed(2)+" mm \xB7 "+(ui.volume/1e3).toFixed(1)+" cm\xB3",O("status").textContent="",O("status").hidden=!0,O("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])O(u).disabled=!1;if(dn=!0,cb(),Er.refresh(),ii.sync(Qe),Tt){let u=[Qe.web<lt("wallLimit")?"tabique fino":"",Qe.width<lt("detailLimit")?"abertura peque\xF1a":"",Qe.merged?Qe.merged+" ventanas unidas":""].filter(Boolean);O("risk").textContent=u.length?"\u26A0 Revisar \xB7 "+u.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",O("buildAdvice").textContent=O("exportAdvice").textContent="Dos l\xE1minas de "+Qe.thickness+" mm. Hueco libre "+(Qe.separation-Qe.thickness).toFixed(3)+" mm. Abertura "+Qe.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Qe.web.toFixed(3)+" mm. Comprueba el ancho de corte y las fugas antes de fabricar."}else yh(O,Qe);lb(),eh=[],pb(++Po),$n(n?Lt[Rt.point?0:Math.floor(s/2)]:An??Mi),il=is(),Xf=tn;try{localStorage.setItem(al,JSON.stringify({...is(),blocked:tn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(ab.map(u=>[u,O(u).value]))))}catch{}}catch(i){if(t!==nn)return;Do(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===nn&&(ii.idle(),O("generate").disabled=!1,O("fit").disabled=!dn)}}var Vn=(n,e)=>Dr(lt("lat"),e,n,Mi+(Fi()&&n>=720?360:0),lt("trim"),Ro,lt("offset"));function hb(){if(O("receiver").value!=="screen")return;let n=jt(O("date").value),e=[];if(Rt.point)for(let i of Rt.slots)e.push({s:Vn(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Lt)e.push({s:Vn(i,n),label:Nn(i),major:i%60===0||Lt.length<8,program:!0});for(let i=Math.ceil(Lt[0]/60)*60;i<=Lt.at(-1);i+=60)Lt.includes(i)||e.push({s:Vn(i,n),label:Nn(i),major:!0})}let t=wf({m:Qe,marks:e,scale:lt("screenSize"),titles:[Rt.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+lt("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){O("radius").value=t.r,O("aperture").value=t.arc,O("envelope").value=JSON.stringify(t.profile),O("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])O(i).value=0}}var Xs=(n,e)=>Rt.point?Vh(Rt,n,e):Ro?e<-11.72?0:e>11.72?2:1:Math.round((n-(Fi()&&n>=720?360:0)-Lt[0])/Ui);function db(n=!1){if(dn){_i==="shadow"&&O("receiver").value!=="off"&&(_i="flat",zn("shadow",!1),zn("flat",!0)),_i==="flat"&&O("receiver").value==="off"&&(_i="scene",zn("flat",!1),zn("sceneView",!0)),O("scene").hidden=!1;let e=hn.update(Qe,ui,Un,{receiver:Yu(),indexAngle:-(Mi-720)/4+lt("offset"),mounts:O("mounts").value==="yes",lib:Io,lat:lt("lat"),post:lt("post"),gap:lt("clearance"),polar:Dr(lt("lat"),0,720,Mi+(Fi()&&An>=720?360:0),0,!1,lt("offset")),follow:ts("follow"),view:_i,references:[720,Mi].map(t=>Vn(t,jt(O("date").value))),fast:n,rays:ts("rays"),explode:ts("explode"),lift:lt("lift"),finish:O("finish").value});Bf(e,_i==="flat")}}function $n(n,e=!1){if(!dn)return;An=n=Math.min(Ft.end,Math.max(Ft.start,Math.round(n))),O("minute").value=n;let t=O("date").value,i=jt(t);Un=Vn(n,i);let r=Qf(n,i),s=Jn(Qe,Un,r,!e);Xh(Qe,r,s,Ku),O("state").textContent=fb[or(Un,s,r>=0)],dl(),$f("output").textContent=Nn(n),Fi()&&(O("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),O("civil").textContent=Qs(t,n,lt("lon"),O("zone").value),O("metrics").innerHTML=["Altura "+Un.alt.toFixed(1)+"\xB0","Se\xF1al "+qf(s.signal),"Fuga "+qf(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),O("notice").textContent=[hn.kit&&hn.receiver&&hn.kit.center[1]+hn.kit.H+8+hn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",Un.alt<=0?"Sol bajo el horizonte":Un.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Qe.axial-Qe.slot<.35?"Tabiques menores de 0,35 mm":"",ts("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",tn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(O("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(Ar().times[l]===n&&(!Rt.point||l===r))));let o=O("strip").querySelector('[aria-pressed="true"]');if(o){let a=O("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}db(e),Ku()}var hl=()=>Qe.cells[(lt("row")-1)*Qe.cols+lt("col")-1];function Ku(){if(!dn||!hl())return;let n=O("cut").getContext("2d"),e=hl(),t=Qe.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),Tt){let s=os(Qe,e,Un.local);n.fillStyle="#223535";let o=560/Qe.pitch;for(let[a,l]of[[265,Qe.front],[60,Qe.back]]){n.fillRect(20,a,560,12),n.save(),n.fillStyle="#efe5cd";for(let c of l)e.x+Qe.length/2>=c.x&&e.x+Qe.length/2<=c.x+c.w&&Math.abs(c.y+c.h/2-Qe.height/2-e.z)<Qe.pitch/2&&n.fillRect(300+o*(c.y-Qe.height/2-e.z),a,c.h*o,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+o*s.end*Un.local[2]/Math.max(1e-4,Un.local[1]),277-217*s.end/Qe.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(Un.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Qe.separation+" mm",O("block").textContent=tn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:o}of Qe.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Qe.width/2,0),n.lineTo(s+Qe.width/2,0),n.lineTo(s+Qe.width/2+o*t,t),n.lineTo(s-Qe.width/2+o*t,t),n.fill();n.restore();let r=os(Qe,e,Un.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*Un.local[2]/Math.max(Un.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),O("probe").textContent=Un.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",O("block").textContent=tn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}O("block").onclick=()=>{hl()&&(tn=tn>=0?-1:hl().id,_n(!1))};O("date").onchange=()=>_n(!1);$f("aside").onchange=n=>{if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&Ct==="digital"){let e=(lt("count")-1)*Ui/2;O("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(O("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(O("city").value="Personalizada"),["row","col"].includes(n.target.id))return Ku();["count","center","interval","font"].includes(n.target.id)&&(tn=-1),_n(["count","center","interval","program"].includes(n.target.id))}};O("align").onclick=()=>{O("tracking").value="auto",_n(!1)};O("auto").onclick=async()=>{if(Fn(),O("lockW").value==="yes"){O("notice").textContent="Libera la ranura para optimizar.";return}let n=++nn,e=jt(O("date").value),t=Math.min(6,Qe.pitch*.89,Qe.pitch-lt("webMin"),Qe.radius*Math.tan(Ui*Math.PI/720)*1.32),i=-1/0,r=Qe.width;O("auto").disabled=!0,O("audit").disabled=!0,O("fit").disabled=!0;let s=Math.max(1,Math.ceil((Lt[Lt.length-1]-Lt[0])*Qe.cells.length*Lt.length/18e4));for(let o=4;o<=13;o++){if(O("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(h=>setTimeout(h,0)),n!==nn)return;let a={...Qe,width:Math.max(.05,o*t/13)},l=0,c=new Set(Ar().times);for(let h=Lt[0];h<=Lt[Lt.length-1];h+=s)c.add(h);let u=Rt.point?Rt.slots:[...c].map(h=>({t:h,delta:e}));for(let{t:h,delta:f}of u){let d=Jn(a,Vn(h,f),Xs(h,f),!0);l+=(Lt.includes(h)?3:1)*((as(d)?1:0)+d.signal*.1-d.leak*.25)}l>i&&(i=l,r=a.width)}O("width").value=r.toFixed(3),await _n(!1),!(!dn||nn!==n+1)&&(O("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};O("minute").oninput=n=>{Fn(),$n(+n.target.value,!0),clearTimeout(Lo),Lo=setTimeout(()=>$n(An),160)};O("play").onclick=()=>{if(zn("explode",!1),clearTimeout(Lo),cl){Fn(),$n(An);return}An>=Ft.end&&$n(Ft.start,!0),O("play").textContent="\u2161 Pausa";let n=performance.now(),e=An>=Ft.end?Ft.start:An;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*lt("speed"),n=i,e>=Ft.end){Fn(),$n(Ft.end);return}Math.floor(e)!==An&&$n(Math.floor(e),!0),cl=setTimeout(t,32)}t()};O("scene").addEventListener("pointerdown",qs);document.addEventListener("visibilitychange",()=>{document.hidden&&(Fn(),qs())});function Tr(n){_i=n;for(let e of["sceneView","shadow","sun","detail","flat"])zn(e,(e==="sceneView"?"scene":e)===_i);n!=="scene"&&(qs(),zn("explode",!1),zn("rays",!1)),hn.state.home(),$n(An)}O("flat").onclick=()=>Tr("flat");O("follow").onclick=()=>{zn("follow",!ts("follow")),hn.state.auto=!0,$n(An)};O("sceneView").onclick=()=>Tr("scene");O("detail").onclick=()=>Tr("detail");O("shadow").onclick=()=>Tr("shadow");O("sun").onclick=()=>Tr("sun");for(let n of["rays","explode"])O(n).onclick=()=>{Fn();let e=ts(n);_i!=="scene"&&Tr("scene"),zn(n,!e),zn(n==="rays"?"explode":"rays",!1),$n(An)};O("spin").onclick=()=>{if(ul)return qs();_i!=="scene"&&Tr("scene"),zn("spin",!0);function n(){hn.state.auto=!1,hn.state.yaw+=.009,hn.draw(),ul=requestAnimationFrame(n)}n()};O("reset").onclick=()=>{qs(),zn("explode",!1),zn("rays",!1),Tr("scene")};for(let n of["minus","plus"])O(n).onclick=()=>{hn.state.cancelCamera(),hn.state.magnify=Math.max(.32,Math.min(8,hn.state.magnify*(n==="plus"?1.25:.8))),hn.draw()};O("audit").onclick=async()=>{if(Rt.point){let h=0,f=++nn;for(let[d,g]of Rt.slots.entries()){if(await new Promise(p=>setTimeout(p,0)),nn!==f)return;let v=Vn(g.t,g.delta);v.alt>0&&as(Jn(Qe,v,d,!0))&&h++}O("report").textContent=h+" de "+Rt.slots.length+" fechas con lectura clara";return}let n=++nn,e=+O("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=as,r=Ar().times,s=[],o=0,a=0,l=0;O("audit").disabled=!0,O("auto").disabled=!0,O("fit").disabled=!0;let c=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(O("report").textContent="D\xEDa "+(h+1)+" de "+t,await c(),n!==nn))return;let f=jt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));i(Jn(Qe,Vn(Mi,f),Xs(Mi,f),!1))&&o++}let u=jt(O("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(O("report").textContent="Comprobando "+Nn(h),await c(),n!==nn))return;let f=i(Jn(Qe,Vn(h,u),Xs(h,u),!0));f||a++,r.includes(h)&&(f?l++:s.push(Nn(h)))}O("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",O("audit").disabled=!1,O("auto").disabled=!1,O("fit").disabled=!1};function tr(n,e,t="gnomon"){if(!dn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:Ct,planar:Tt,releases:Ei})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(Tt?"sunplanar-":"sun")+Ct+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}O("help").onclick=()=>{Fn(),location.href=new URL("guia.html?instrument="+Ct+(Tt?"&family=planar":""),fl)};O("export").onclick=()=>O("files").showModal();O("save").onclick=()=>tr("json",JSON.stringify({mode:Ct,planar:Tt,version:3,releases:Ei,values:is(),blocked:tn}));O("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!dn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return O("save").click();if(e==="png")return hn.draw(),(_i==="flat"?hn.surface:O("scene")).toBlob(r=>tr(e,r));if(Tt&&["stl","step","svg"].includes(e)){let r=O("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return tr(e,Ph(Qe,r),s);let o=Pl(Qe,r,Qe.thickness);return e==="step"&&o.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):tr(e,(e==="step"?Fr:Ai)(o),s)}if(e==="step"&&ui.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<ui.points.length;r+=3)t.push(Array.from(ui.points.subarray(r,r+3)));for(let r=0;r<ui.indices.length;r+=3)i.push(Array.from(ui.indices.subarray(r,r+3)));if(e==="openscad")return tr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");tr(e,(e==="step"?Fr:Ai)({vertices:t,faces:i}))};O("load").onchange=async n=>{let e=is(),t=tn;try{let i=n.target.files[0];if(!i||i.size>3e6)throw Error();let r=JSON.parse(await i.text());if(r.mode!==Ct||r.version!==2&&!!r.planar!==Tt||![2,3].includes(r.version)||typeof r.values!="object"||(bi(ll),r.version===2&&(Tt?(r.values.gap&&(r.values.separation=r.values.gap),r.values.slit&&(r.values.width=r.values.slit),r.values.thickness&&(r.values.foil=r.values.thickness)):delete r.values.width,bi(ll)),r.values.designDelta||(O("designDelta").value=0),bi(r.values),tn=Number.isInteger(r.blocked)?r.blocked:-1,Uo(),await _n(),!dn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Conserva el archivo original para repetir un corte de la versi\xF3n 2.")}catch{bi(e),tn=t,Uo(),await _n(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}n.target.value=""};O("defaults").onclick=()=>{Fn(),Er.pause(),ii.profile(Ct,Tt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>O(e)).map(e=>[e,O(e).value]));bi(ll),bi(n),ts("pan")&&O("pan").click(),tn=-1,Uo(),_n(),O("reset").click()};O("tone").addEventListener("click",()=>{dn&&dl()});var fb={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Qf=(n,e)=>Rt.point?Xs(n,e):n<Lt[0]||n>Lt[Lt.length-1]+(Fi()?360:0)?-1:Xs(n,e);function dl(){let n=O("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=l=>i*(l-Ft.start)/Math.max(1,Ft.end-Ft.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Lt[0]),0,s(Lt[Lt.length-1]+(Fi()?360:0))-s(Lt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,f]of eh)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+f)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+f)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+f)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<i-29&&t.fillText(Nn(l),s(l),145);Number.isFinite(An)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(An)),0,3,118))}async function pb(n){let e=jt(O("date").value),t=Math.max(1,Math.ceil((Ft.end-Ft.start)/350));O("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Ar().times.filter(a=>a>=Ft.start&&a<=Ft.end),Ft.end])];for(let a=Ft.start;a<Ft.end;a+=t)i.push(a);let r=[...new Set(i)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(n!==Po)return;let c=Vn(l,e),u=Qf(l,e),h=Jn(Qe,c,u,!1),f=or(c,h,u>=0);eh.push([l,h.signal,h.leak,f,(r[a+1]??l+1)-l]),f==="clear"&&s++,performance.now()-o>14&&(dl(),await new Promise(d=>setTimeout(d,10)),o=performance.now())}n===Po&&(dl(),O("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}O("curve").onclick=n=>{if(!dn)return;Fn();let e=n.target.getBoundingClientRect();$n(Ft.start+(Ft.end-Ft.start)*(n.clientX-e.left)/e.width)};O("six").hidden=Ct!=="digital";O("six").onclick=()=>{O("program").value="custom",O("center").value="13:00",O("count").value=1+360/parseInt(O("interval").value),tn=-1,O("lockW").value!=="yes"&&(O("width").value=(.66*lt("diam")/30).toFixed(3)),O("designDelta").value=jt(O("date").value).toFixed(2),O("align").click()};O("fit").onclick=async()=>{if(!dn)return;if(Rt.point||es().type!=="clock"||Object.keys(es().art).length||O("lockW").value==="yes"){O("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Fi()||O("resolution").value!=="native"||lt("webMin")){O("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Fn();let n=++nn,e=jt(O("date").value),t=(Lt[Lt.length-1]-Lt[0])/2,i=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];O("fit").disabled=!0,O("auto").disabled=O("audit").disabled=!0;try{for(let o of i){let a=Array.from({length:1+2*t/o},(c,u)=>Mi-t+u*o),l=Qu(a);if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(O("lockD").value==="yes"?[lt("diam")]:[18,24,30,40,lt("diam")])]){let u=Cl(l,c/2,.5,o,!1,tn);Rl(u,lt("designDelta"),o);let h=lt("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let f of O("lockW").value==="yes"?[lt("width")]:[.32,.48,.66,.72,1.05]){if(f>=u.pitch*.9)continue;u.width=f;let d=0,g=0,v=Math.ceil(a.length/13),p=0;for(let m=0;m<a.length;m+=v){let w=Jn(u,Vn(a[m],e),m,!1),b=as(w);if(b&&g++,d+=Number(b)+w.signal*.3-w.leak*.45,p++,m+1<a.length){let E=Jn(u,Vn(a[m]+o*.35,e),m,!1);d+=.2*E.signal-.15*E.leak}}d=d/p-.003*c-.003*o,s.push({score:d,diameter:c,width:f,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(O("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(f=>setTimeout(f,0)),n!==nn)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=Jn(o.base,Vn(u,e),c,!0);if(as(h)&&a++,c%3===0&&(O("notice").textContent="Validando finalistas \xB7 "+Nn(u),await new Promise(f=>setTimeout(f,0)),n!==nn))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){O("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}O("diam").value=r.diameter,O("width").value=r.width,O("count").value=r.count,O("interval").value=r.interval+" min",th({...es(),n:r.count,step:r.interval,preset:"custom"}),Er.recover(es()),await _n(!1),O("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{dn&&(O("fit").disabled=O("audit").disabled=O("auto").disabled=!1)}};zf({refresh:()=>_n(!1),save:tr,viewer:hn,get:()=>({m:Qe,times:Lt,position:n=>Vn(n,jt(O("date").value)),token:nn}),stop:Fn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=O(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=nn;ii.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===nn&&await t(i)}finally{r===nn&&ii.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=O(n).onclick;e&&(O(n).onclick=async t=>{ii.busy(O(n).title||O(n).textContent);try{await e(t)}finally{ns||ii.idle()}})}O("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');O("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');O("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function ep(){ii.profile(Ct,Tt),O("sheetLabel").hidden=O("laser").hidden=!Tt,O("files").querySelector("h2").textContent=Tt?"Exportar SunPlanar":"Exportar gnomon",O("sheetLabel").previousElementSibling.textContent=Tt?"L\xE1minas independientes":"Gnomon",O("formats").nextElementSibling.hidden=Tt,O("transfer").textContent="Copiar a "+(Tt?"SunDigital":"SunPlanar"),O("generate").textContent=Tt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",O("width").closest("label").firstChild.textContent=Tt?"Abertura \xB7 mm":"Ranura \xB7 mm",O("six").hidden=Tt||Ct!=="digital",O("mounts").closest("label").hidden=Tt,Tt&&(O("mounts").value="no")}var Co,ci;O("transfer").onclick=()=>{try{let n=Tt?"digital":"planar",e=(Tt?"":"planar.")+Ct,t=Er.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Co={dest:n,mode:Ct,draft:t},location.hash=Ni.hash(n,Ct)}catch(n){O("pending").textContent=n.message}};function tp(){let n=Ni.route();++nn,++Po,Fn(),qs(),Er.pause(),clearTimeout(Lo),nh(),ii.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(ci)return;ci=document.createElement("iframe"),ci.title="SunRing",ci.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",ci.src="/sunring-design/?v="+encodeURIComponent(Ei.ring),document.body.append(ci);return}if(ci){ci.remove(),ci=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(Ct=n.mode,Tt=n.family==="planar",tn=-1,il=null,Zu="",ui=null,Qe=null,dn=!1,Zf(),tn=Jf(),ep(),Er.profile(jf()),Uo(!0),Co?.dest===n.family&&Co.mode===Ct)try{Er.loadDraft(Co.draft),O("sequence").open=!0,O("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){O("pending").textContent=e.message}Co=null,O("reset").click(),Do("Preparando "+Ni.label(n.family)+"\u2026"),_n()}addEventListener("message",n=>{if(n.origin!==location.origin||!ci||n.source!==ci.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Ni.hash(e,Ni.last(e)))});addEventListener("hashchange",tp);ep();sl.family==="ring"&&(history.replaceState(null,"","#ring"),tp());Do("Preparando geometr\xEDa\u2026");Vf({locateFile:()=>new URL("geometry.wasm",fl).href}).then(n=>{Io=n,Io.setup(),ci||_n()}).catch(n=>{Do("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
